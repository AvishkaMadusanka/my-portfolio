
// Vercel serverless function: set SENDGRID_API_KEY, SENDGRID_FROM_EMAIL, SENDGRID_TO_EMAIL in environment

interface ContactBody {
  name?: string
  email?: string
  subject?: string
  message?: string
}

interface ReqLike {
  method?: string
  body?: ContactBody
}

interface ResLike {
  status: (code: number) => ResLike
  json: (payload: unknown) => void
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { name, email, subject, message } = req.body ?? {}

  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY ?? ''
  const from = process.env.SENDGRID_FROM_EMAIL ?? 'no-reply@example.com'
  const to = process.env.SENDGRID_TO_EMAIL ?? process.env.SENDGRID_FROM_EMAIL ?? 'your.email@example.com'

  if (!SENDGRID_API_KEY) {
    console.error('Missing SENDGRID_API_KEY')
    res.status(500).json({ error: 'Mailer not configured' })
    return
  }

  const payload = {
    personalizations: [
      {
        to: [{ email: to }],
        subject: `[Portfolio Contact] ${subject}`,
      },
    ],
    from: { email: from },
    reply_to: { email },
    content: [{ type: 'text/plain', value: `Name: ${name}\nEmail: ${email}\n\n${message}` }],
  }

  try {
    const resSend = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (resSend.ok) {
      res.status(200).json({ ok: true })
    } else {
      const text = await resSend.text()
      console.error('SendGrid API error', resSend.status, text)
      res.status(500).json({ error: 'Failed to send email' })
    }
  } catch (err) {
    console.error('SendGrid fetch error', err)
    res.status(500).json({ error: 'Failed to send email' })
  }
}


