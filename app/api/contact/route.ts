import { type NextRequest, NextResponse } from "next/server"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Send email via Resend or fallback to console
async function sendEmail(data: ContactFormData): Promise<void> {
  const { name, email, subject, message } = data

  // In development, log to console
  if (process.env.NODE_ENV === "development") {
    console.log("[v0] Contact form submission received:")
    console.log(`From: ${name} (${email})`)
    console.log(`Subject: ${subject}`)
    console.log(`Message: ${message}`)
    return
  }

  // In production, you can integrate with email services like:
  // 1. Resend (recommended)
  // 2. SendGrid
  // 3. Mailgun
  // 4. AWS SES

  // Example with Resend (uncomment to use):
  /*
  if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY is not configured')
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: 'noreply@yourdomain.com',
      to: 'prajwaldhital851@gmail.com',
      replyTo: email,
      subject: `New contact form submission: ${subject}`,
      html: `
        <h2>New Message from ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    }),
  })

  if (!res.ok) {
    throw new Error('Failed to send email')
  }
  */
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const data: ContactFormData = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    if (!isValidEmail(data.email)) {
      return NextResponse.json({ message: "Please provide a valid email address" }, { status: 400 })
    }

    // Validate message length
    if (data.message.length < 10) {
      return NextResponse.json({ message: "Message must be at least 10 characters long" }, { status: 400 })
    }

    if (data.message.length > 5000) {
      return NextResponse.json({ message: "Message must be less than 5000 characters" }, { status: 400 })
    }

    // Send email
    await sendEmail(data)

    return NextResponse.json({ message: "Message sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Contact form error:", error)
    return NextResponse.json({ message: "Failed to send message. Please try again later." }, { status: 500 })
  }
}
