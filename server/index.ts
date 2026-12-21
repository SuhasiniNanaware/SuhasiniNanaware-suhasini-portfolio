import 'dotenv/config';
import express from 'express';
import { Resend } from 'resend';
import path from 'node:path';
import { rateLimit } from 'express-rate-limit';

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries. Please try again after 15 minutes.',
  },
});

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '10kb' }));

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running' });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
    try {
    const { fullName, email, subject, message, website } = req.body ?? {};

    if (typeof website === 'string' && website.trim()) {
      return res.json({ success: true, message: 'Your inquiry was sent successfully!' });
    }

    if (
      typeof fullName !== 'string' || !fullName.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof subject !== 'string' || !subject.trim() ||
      typeof message !== 'string' || !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields.',
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    if (!resend || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
      return res.status(500).json({
        success: false,
        message: 'Email service is not configured correctly.',
      });
    }

    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email.trim(),
      subject: `Portfolio Inquiry: ${subject.trim()}`,
      text: `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(502).json({
        success: false,
        message: 'Unable to send your inquiry right now.',
      });
    }

    return res.json({
      success: true,
      message: 'Your inquiry was sent successfully!',
      id: data?.id,
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.',
    });
  }
});


// Serve the production React frontend
app.use(express.static(path.resolve(process.cwd(), 'dist')));

// Handle frontend routes
app.get('*', (_req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
});
app.listen(PORT, () => {
  console.log(`Portfolio API running at http://localhost:${PORT}`);
});



