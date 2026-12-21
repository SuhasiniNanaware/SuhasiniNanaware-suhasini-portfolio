export const RESUME_PDF_PATH = '/Suhasini_Nanaware_Resume.pdf';
export const RESUME_FILENAME = 'Suhasini_Nanaware_Resume.pdf';

const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

export function hasPdfHeader(bytes: Uint8Array): boolean {
  if (bytes.byteLength < PDF_MAGIC.length) return false;
  for (let i = 0; i < PDF_MAGIC.length; i++) {
    if (bytes[i] !== PDF_MAGIC[i]) return false;
  }
  return true;
}

/**
 * Fetches the exact static resume PDF from `/Suhasini_Nanaware_Resume.pdf`
 * and verifies that the response is a non-empty, valid PDF byte stream.
 */
export async function fetchVerifiedResumeBytes(signal?: AbortSignal): Promise<Uint8Array> {
  const response = await fetch(RESUME_PDF_PATH, {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch resume PDF (HTTP ${response.status}).`);
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html')) {
    throw new Error('The server returned an HTML page instead of the PDF file.');
  }

  const buffer = await response.arrayBuffer();
  if (buffer.byteLength === 0) {
    throw new Error('The resume PDF file is empty.');
  }

  const bytes = new Uint8Array(buffer);
  if (!hasPdfHeader(bytes)) {
    throw new Error('The downloaded file does not appear to be a valid PDF document.');
  }

  return bytes;
}

/**
 * Creates an unmodified `application/pdf` Blob from the verified static PDF bytes.
 */
export function createResumePdfBlob(bytes: Uint8Array): Blob {
  // Copy into a clean ArrayBuffer slice to satisfy strict BlobPart typing
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return new Blob([copy], { type: 'application/pdf' });
}

/**
 * Downloads the exact uploaded `Suhasini_Nanaware_Resume.pdf` byte-for-byte
 * with verified `application/pdf` MIME type and filename.
 */
export async function downloadVerifiedResume(): Promise<void> {
  const bytes = await fetchVerifiedResumeBytes();
  const blob = createResumePdfBlob(bytes);
  const blobUrl = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = RESUME_FILENAME;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    // Allow mobile and desktop browsers ample time to initiate the download
    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 60000);
  }
}
