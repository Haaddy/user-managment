const nodemailer = require('nodemailer')
require('dotenv').config()

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

transporter.verify((err) => {
  if (err) console.error('SMTP failed:', err.message)
  else console.log('SMTP ready to send')
})

async function sendMail({ to, subject, text, html }) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
    html,
  })
}

module.exports = { sendMail }