const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Atlas Connected!'))
  .catch((err) => console.log('❌ DB Error:', err));

// Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ==================== MANUAL TEST ROUTE ====================
app.get('/test-email', async (req, res) => {
  try {
    await transporter.sendMail({
      from: `"DeadlineGuard" <${process.env.EMAIL_USER}>`,
      to: 'priontydasrattry@gmail.com', // Apnar receiver email
      subject: '⏰ Test Reminder: You have a deadline tomorrow!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0d9488, #0ea5e9); padding: 30px; border-radius: 16px 16px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">DeadlineGuard</h1>
            <p style="color: #ccfbf1; margin: 5px 0 0 0;">Your Academic Deadline Tracker</p>
          </div>
          <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 16px 16px;">
            <h2 style="color: #0f172a; margin-top: 0;">Dear Student,</h2>
            <p style="color: #475569; font-size: 16px; line-height: 1.6;">
              This is a friendly reminder that you have an assignment due <strong style="color: #ef4444;">tomorrow</strong>. Please make sure to complete it on time!
            </p>
            <div style="background: white; padding: 20px; border-radius: 12px; border-left: 4px solid #0d9488; margin: 20px 0;">
              <h3 style="color: #0f172a; margin-top: 0;">Assignment Details:</h3>
              <ul style="color: #475569; padding-left: 20px;">
                <li><strong>WEB Project</strong> (CSE 201) - Priority: High</li>
                <li>Due Date: Tomorrow</li>
              </ul>
            </div>
            <p style="color: #475569; font-size: 16px; line-height: 1.6;">
              Don't forget to submit your assignment on time. You can view all your deadlines on your dashboard.
            </p>
            <a href="http://localhost:5173/dashboard" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 10px;">
              View Dashboard →
            </a>
            <p style="color: #94a3b8; font-size: 14px; margin-top: 30px;">
              — DeadlineGuard Team
            </p>
          </div>
        </div>
      `,
    });
    res.json({ message: 'Test email sent to priontydasrattry@gmail.com!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== CRON JOB (Real Reminder) ====================
const sendDeadlineReminders = async () => {
  try {
    const Assignment = require('./models/Assignment');
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0]; // YYYY-MM-DD

    const upcoming = await Assignment.find({ dueDate: tomorrowStr });
    
    if (upcoming.length === 0) {
      console.log('📧 No reminders to send for tomorrow');
      return;
    }

    // Group assignments by userEmail
    const groupedByUser = {};
    upcoming.forEach(task => {
      const email = task.userEmail || process.env.EMAIL_USER;
      if (!groupedByUser[email]) groupedByUser[email] = [];
      groupedByUser[email].push(task);
    });

    for (const [email, tasks] of Object.entries(groupedByUser)) {
      const taskList = tasks.map(t => `<li><strong>${t.title}</strong> (${t.course}) - Priority: ${t.priority}</li>`).join('');

      await transporter.sendMail({
        from: `"DeadlineGuard" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `⏰ Reminder: You have ${tasks.length} deadline(s) tomorrow!`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #0d9488, #0ea5e9); padding: 30px; border-radius: 16px 16px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">DeadlineGuard</h1>
              <p style="color: #ccfbf1; margin: 5px 0 0 0;">Your Academic Deadline Tracker</p>
            </div>
            <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 16px 16px;">
              <h2 style="color: #0f172a; margin-top: 0;">Dear Student,</h2>
              <p style="color: #475569; font-size: 16px; line-height: 1.6;">
                This is a friendly reminder that you have <strong style="color: #ef4444;">${tasks.length} assignment(s) due tomorrow</strong>. Please make sure to complete them on time!
              </p>
              <div style="background: white; padding: 20px; border-radius: 12px; border-left: 4px solid #0d9488; margin: 20px 0;">
                <h3 style="color: #0f172a; margin-top: 0;">Your Deadlines:</h3>
                <ul style="color: #475569; padding-left: 20px;">
                  ${taskList}
                </ul>
              </div>
              <p style="color: #475569; font-size: 16px; line-height: 1.6;">
                Don't forget to submit your assignments on time. You can view all your deadlines on your dashboard.
              </p>
              <a href="http://localhost:5173/dashboard" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 10px;">
                View Dashboard →
              </a>
              <p style="color: #94a3b8; font-size: 14px; margin-top: 30px;">
                — DeadlineGuard Team
              </p>
            </div>
          </div>
        `,
      });
      console.log(`📧 Reminder email sent to ${email} for ${tasks.length} task(s)`);
    }
  } catch (err) {
    console.log('Cron error:', err);
  }
};

// Prottek 24 ghonta por check korbe
setTimeout(sendDeadlineReminders, 5000);
setInterval(sendDeadlineReminders, 24 * 60 * 60 * 1000);

// Routes
app.use('/api/assignments', require('./routes/assignment'));
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => res.json({ message: 'DeadlineGuard Backend is running!' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));