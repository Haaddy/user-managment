const crypto = require('crypto')
const prisma = require('../db/prisma')
const httpError = require('../utils/httpError')
const { sendMail } = require('../utils/mailer')

const VERIFY_TTL_MS = 24 * 60 * 60 * 1000

function createVerifyToken() {
  return crypto.randomBytes(32).toString('hex')
}

function hashVerifyToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex')
}

function buildVerifyLink(token) {
  return `${process.env.FRONTEND_URL}/verify?token=${token}`
}

async function sendVerificationEmail(user) {
  const token = createVerifyToken()

  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerifyTokenHash: hashVerifyToken(token),
      emailVerifyExpiresAt: new Date(Date.now() + VERIFY_TTL_MS),
    },
  })

  const link = buildVerifyLink(token)

  await sendMail({
    to: user.email,
    subject: 'Подтверждение почты',
    text: `Подтвердите почту по ссылке: ${link}`,
    html: `<p>Подтвердите почту:</p><p><a href="${link}">Подтвердить почту</a></p>`,
  })
}

async function verifyEmail(token) {
  if (!token || typeof token !== 'string') {
    throw httpError(400, 'Verification token is required')
  }

  const user = await prisma.user.findFirst({
    where: { emailVerifyTokenHash: hashVerifyToken(token) },
  })

  if (!user || !user.emailVerifyExpiresAt || user.emailVerifyExpiresAt < new Date()) {
    throw httpError(400, 'Invalid or expired verification link')
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      status: 'Active',
      emailVerifyTokenHash: null,
      emailVerifyExpiresAt: null,
    },
  })

  return { message: 'Email confirmed' }
}

module.exports = { sendVerificationEmail, verifyEmail }