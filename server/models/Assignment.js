const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

const otpStore = {};

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return res.status(400).json({ error: 'Invalid email address' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = { otp, expiresAt: Date.now() + 5 * 60 * 1000 };

  try {
    await transporter.sendMail({
      from: `"DeadlineGuard" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your DeadlineGuard OTP Code',
      html: `
        <div style="font-family: Arial; padding: 20px; background: #f8fafc; border-radius: 12px;">
          <h2 style="color: #0d9488;">DeadlineGuard Verification</h2>
          <p>Your OTP code is:</p>
          <h1 style="color: #0f172a; letter-spacing: 8px; font-size: 36px;">${otp}</h1>
          <p style="color: #64748b;">This code expires in 5 minutes.</p>
        </div>
      `,
    });
    res.json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  const stored = otpStore[email];
  if (!stored) return res.status(400).json({ error: 'No OTP found for this email' });
  if (Date.now() > stored.expiresAt) return res.status(400).json({ error: 'OTP expired' });
  if (stored.otp !== otp) return res.status(400).json({ error: 'Invalid OTP' });
  delete otpStore[email];
  res.json({ message: 'OTP verified', name: email.split('@')[0], email });
});

module.exports = router;