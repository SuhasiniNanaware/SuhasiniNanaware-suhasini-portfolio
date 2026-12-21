import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Download,
  Loader2,
  Maximize2,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PROFILE } from '../data/portfolioData';
import {
  RESUME_FILENAME,
  RESUME_PDF_PATH,
  createResumePdfBlob,
  downloadVerifiedResume,
  fetchVerifiedResumeBytes,
} from '../utils/resumeAsset';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PdfLinkOverlay {
  id: string;
  href: string;
  isMailto: boolean;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  label: string;
}

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.2;
const ZOOM_STEP = 0.2;

type ViewerMode = 'canvas' | 'embed';

function getSafeHref(rawUrl: unknown): { href: string; isMailto: boolean } | null {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'mailto:') {
      return { href: trimmed, isMailto: true };
    }
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { href: parsed.toString(), isMailto: false };
    }
    return null;
  } catch {
    return null;
  }
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const renderTasksRef = useRef<RenderTask[]>([]);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  const [viewerMode, setViewerMode] = useState<ViewerMode>('canvas');
  const [embedBlobUrl, setEmbedBlobUrl] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageLinks, setPageLinks] = useState<PdfLinkOverlay[][]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [activePage, setActivePage] = useState(1);
  const [retryToken, setRetryToken] = useState(0);

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // Measure viewer container width for responsive fit-to-width rendering
  useEffect(() => {
    if (!isOpen || !viewportRef.current) return;
    const el = viewportRef.current;

    const updateWidth = () => {
      const style = window.getComputedStyle(el);
      const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const innerWidth = Math.max(240, Math.floor(el.clientWidth - padX));
      setContainerWidth(innerWidth);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen]);

  // Fetch, validate, load PDF pages, and extract embedded hyperlink annotations
  useEffect(() => {
    if (!isOpen) return;

    const abortController = new AbortController();
    let cancelled = false;
    let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null = null;

    setLoading(true);
    setError(null);
    setDownloadError(null);
    setNumPages(0);
    setPageLinks([]);
    setActivePage(1);
    setZoom(1);
    setViewerMode('canvas');

    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
      setEmbedBlobUrl(null);
    }

    const load = async () => {
      // Step 1: Fetch verified raw PDF bytes directly from /Suhasini_Nanaware_Resume.pdf
      let bytes: Uint8Array;
      try {
        bytes = await fetchVerifiedResumeBytes(abortController.signal);
      } catch (fetchErr) {
        if (cancelled || abortController.signal.aborted) return;
        console.error('Resume PDF fetch failed:', fetchErr);
        const detail =
          fetchErr instanceof Error ? fetchErr.message : 'Unable to load the resume PDF file.';
        setError(detail);
        setLoading(false);
        return;
      }

      if (cancelled) return;

      // Keep a verified application/pdf Blob URL ready for fallback display
      const blob = createResumePdfBlob(bytes);
      const verifiedBlobUrl = URL.createObjectURL(blob);
      blobUrlRef.current = verifiedBlobUrl;
      setEmbedBlobUrl(verifiedBlobUrl);

      // Step 2: Load via pdf.js with interactive embedded hyperlink overlay
      try {
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

        // Pass an independent copy so worker transfer cannot detach the original buffer
        const docData = new Uint8Array(bytes.byteLength);
        docData.set(bytes);

        loadingTask = pdfjsLib.getDocument({
          data: docData,
          useWorkerFetch: false,
        });

        const doc = await loadingTask.promise;
        if (cancelled) return;

        // Extract exact embedded Link annotations for every page as percentage coordinates
        const extractedLinks: PdfLinkOverlay[][] = [];
        for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
          const page = await doc.getPage(pageNum);
          if (cancelled) return;
          const baseViewport = page.getViewport({ scale: 1 });
          const annotations = await page.getAnnotations({ intent: 'display' });
          if (cancelled) return;

          const overlays: PdfLinkOverlay[] = [];
          annotations.forEach((annot, index) => {
            if (annot.subtype !== 'Link' || !Array.isArray(annot.rect) || annot.rect.length !== 4) {
              return;
            }
            const safe = getSafeHref(annot.url ?? annot.unsafeUrl);
            if (!safe) return;

            const [x1, y1, x2, y2] = annot.rect as [number, number, number, number];
            const [vx1, vy1] = baseViewport.convertToViewportPoint(x1, y1);
            const [vx2, vy2] = baseViewport.convertToViewportPoint(x2, y2);

            const left = Math.min(vx1, vx2);
            const top = Math.min(vy1, vy2);
            const width = Math.abs(vx2 - vx1);
            const height = Math.abs(vy2 - vy1);

            if (width <= 0 || height <= 0) return;

            overlays.push({
              id: annot.id || `p${pageNum}-link-${index}`,
              href: safe.href,
              isMailto: safe.isMailto,
              leftPct: (left / baseViewport.width) * 100,
              topPct: (top / baseViewport.height) * 100,
              widthPct: (width / baseViewport.width) * 100,
              heightPct: (height / baseViewport.height) * 100,
              label: safe.isMailto
                ? `Email ${safe.href.replace(/^mailto:/i, '')}`
                : `Open ${safe.href}`,
            });
          });

          extractedLinks.push(overlays);
        }

        pdfDocRef.current = doc;
        canvasRefs.current = new Array(doc.numPages).fill(null);
        setPageLinks(extractedLinks);
        setNumPages(doc.numPages);
        setViewerMode('canvas');
        setLoading(false);
      } catch (pdfErr) {
        if (cancelled) return;
        console.warn('pdf.js canvas viewer unavailable; falling back to embedded PDF object:', pdfErr);
        // Verified PDF bytes are already loaded — browser native PDF object also preserves links
        setViewerMode('embed');
        setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
      abortController.abort();
      renderTasksRef.current.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // Ignore cancellation errors
        }
      });
      renderTasksRef.current = [];
      pdfDocRef.current = null;
      if (loadingTask) {
        void loadingTask.destroy();
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [isOpen, retryToken]);

  // Render all pages onto high-DPI canvases with zero native browser PDF toolbar
  const renderPages = useCallback(async () => {
    const doc = pdfDocRef.current;
    if (!doc || viewerMode !== 'canvas' || numPages === 0 || containerWidth === 0) return;

    renderTasksRef.current.forEach((task) => {
      try {
        task.cancel();
      } catch {
        // Ignore cancellation errors
      }
    });
    renderTasksRef.current = [];

    const maxDisplayWidth = Math.min(containerWidth, 900);
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
      const canvas = canvasRefs.current[pageNum - 1];
      if (!canvas) continue;

      try {
        const page = await doc.getPage(pageNum);
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = maxDisplayWidth / baseViewport.width;
        const targetScale = fitScale * zoom;
        const displayViewport = page.getViewport({ scale: targetScale });
        const renderViewport = page.getViewport({ scale: targetScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(displayViewport.width)}px`;
        canvas.style.height = `${Math.floor(displayViewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // pdfjs-dist v6 recommends passing only `canvas` (not both canvas and canvasContext)
        const task = page.render({
          canvas,
          viewport: renderViewport,
        });
        renderTasksRef.current.push(task);
        await task.promise;
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          console.error(`Error rendering page ${pageNum}:`, err);
          setViewerMode('embed');
          break;
        }
      }
    }
  }, [containerWidth, numPages, viewerMode, zoom]);

  useEffect(() => {
    if (!isOpen || loading || error || viewerMode !== 'canvas' || numPages === 0 || containerWidth === 0) {
      return;
    }
    void renderPages();
  }, [isOpen, loading, error, viewerMode, numPages, containerWidth, renderPages]);

  const handleScroll = () => {
    if (!viewportRef.current || numPages <= 1) return;
    const container = viewportRef.current;
    const midpoint = container.scrollTop + container.clientHeight / 2;
    let closest = 1;
    let minDist = Infinity;

    for (let i = 0; i < numPages; i++) {
      const canvas = canvasRefs.current[i];
      if (!canvas) continue;
      const center = canvas.offsetTop + canvas.offsetHeight / 2;
      const dist = Math.abs(center - midpoint);
      if (dist < minDist) {
        minDist = dist;
        closest = i + 1;
      }
    }
    setActivePage(closest);
  };

  const handleDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadVerifiedResume();
    } catch (err) {
      console.error('Resume download failed:', err);
      setDownloadError(
        err instanceof Error
          ? err.message
          : 'Could not download the resume PDF. Please try again.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (!isOpen) return null;

  const zoomPercent = Math.round(zoom * 100);
  const showCanvasControls = viewerMode === 'canvas' && !loading && !error && numPages > 0;
  const totalEmbeddedLinks = pageLinks.reduce((sum, list) => sum + list.length, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-dark-scrim/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative w-full max-w-5xl h-[94vh] sm:h-[92vh] flex flex-col rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Custom Header Bar (No Print button, no browser PDF chrome) */}
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low shrink-0">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Back to portfolio"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary hidden sm:block">
                Resume Preview
              </p>
              <h2
                id="resume-modal-title"
                className="font-title text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface truncate"
              >
                {PROFILE.fullName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILENAME}
              onClick={handleDownloadClick}
              aria-busy={isDownloading}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs sm:py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isDownloading ? 'Downloading…' : 'Download Resume'}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Custom Document Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md sm:px-gutter-lg py-gutter-xs border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface shrink-0">
          <div className="flex items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="truncate max-w-[160px] sm:max-w-none">{RESUME_FILENAME}</span>
            {showCanvasControls && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums whitespace-nowrap shrink-0">
                  Page {activePage} of {numPages}
                </span>
                {totalEmbeddedLinks > 0 && (
                  <>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="hidden sm:inline tabular-nums whitespace-nowrap shrink-0">
                      {totalEmbeddedLinks} clickable links
                    </span>
                  </>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
              disabled={!showCanvasControls || zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums min-w-[44px] text-center">
              {showCanvasControls ? `${zoomPercent}%` : 'Fit'}
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
              disabled={!showCanvasControls || zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              disabled={!showCanvasControls || zoom === 1}
              aria-label="Fit to width"
              className="inline-flex items-center gap-1 px-gutter-sm h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary disabled:opacity-40 disabled:pointer-events-none font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Fit Width</span>
            </button>
          </div>
        </div>

        {/* Download Error Banner */}
        {downloadError && (
          <div
            role="alert"
            className="flex items-center justify-between gap-gutter-sm px-gutter-md sm:px-gutter-lg py-gutter-xs bg-light-error-container/40 dark:bg-dark-error-container/40 border-b border-light-error/40 dark:border-dark-error/40 text-body-sm text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="flex items-center gap-gutter-xs">
              <AlertCircle className="w-4 h-4 text-light-error dark:text-dark-error shrink-0" aria-hidden="true" />
              {downloadError}
            </span>
            <button
              type="button"
              onClick={() => setDownloadError(null)}
              className="font-label text-label-sm underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Custom Embedded PDF Surface with Interactive Link Layer */}
        <div
          ref={viewportRef}
          onScroll={handleScroll}
          className="flex-1 overflow-auto bg-light-surface-container dark:bg-dark-surface-container-lowest p-gutter-md sm:p-gutter-lg"
        >
          {loading && (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center gap-gutter-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <Loader2
                className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <p className="font-body text-body-sm">Loading resume PDF…</p>
            </div>
          )}

          {error && !loading && (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center gap-gutter-md text-center max-w-md mx-auto">
              <AlertCircle className="w-8 h-8 text-light-error dark:text-dark-error" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Could not preview resume
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {error}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setRetryToken((t) => t + 1)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" aria-hidden="true" />
                  <span>Retry</span>
                </button>
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_FILENAME}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container font-body text-label-lg transition-colors duration-state-change"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          )}

          {!loading && !error && viewerMode === 'canvas' && numPages > 0 && (
            <div className="flex flex-col items-center gap-gutter-lg min-w-fit mx-auto">
              {Array.from({ length: numPages }, (_, idx) => {
                const linksForPage = pageLinks[idx] ?? [];
                return (
                  <div
                    key={idx}
                    className="relative bg-white rounded-sm shadow-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
                  >
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[idx] = el;
                      }}
                      aria-label={`${PROFILE.fullName} resume page ${idx + 1}`}
                      className="block max-w-none select-none"
                    />
                    {/* Interactive Embedded Hyperlink Annotation Layer */}
                    {linksForPage.length > 0 && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        aria-label={`Links on page ${idx + 1}`}
                      >
                        {linksForPage.map((link) => (
                          <a
                            key={link.id}
                            href={link.href}
                            target={link.isMailto ? undefined : '_blank'}
                            rel={link.isMailto ? undefined : 'noopener noreferrer'}
                            aria-label={link.label}
                            title={link.href.replace(/^mailto:/i, '')}
                            style={{
                              left: `${link.leftPct}%`,
                              top: `${link.topPct}%`,
                              width: `${link.widthPct}%`,
                              height: `${link.heightPct}%`,
                            }}
                            className="absolute pointer-events-auto rounded-[2px] cursor-pointer hover:bg-[#674BB5]/15 focus-visible:bg-[#674BB5]/20 focus-visible:outline-2 focus-visible:outline-[#674BB5] transition-colors duration-150"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {!loading && !error && viewerMode === 'embed' && embedBlobUrl && (
            <div className="w-full h-full min-h-[70vh] flex flex-col items-center gap-gutter-sm">
              <object
                data={`${embedBlobUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                type="application/pdf"
                aria-label={`${PROFILE.fullName} resume PDF`}
                className="w-full h-full min-h-[70vh] rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-white"
              >
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center gap-gutter-md p-gutter-lg text-center">
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    Your browser cannot display the PDF inline. You can download the original file directly below.
                  </p>
                  <a
                    href={RESUME_PDF_PATH}
                    download={RESUME_FILENAME}
                    onClick={handleDownloadClick}
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container font-body text-label-lg transition-colors duration-state-change"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download {RESUME_FILENAME}</span>
                  </a>
                </div>
              </object>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
