import { POST } from "@/app/api/contact/route"
import { NextRequest } from "next/server"

describe("/api/contact", () => {
  it("validates required fields", async () => {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      body: JSON.stringify({ name: "John" }),
    })

    const response = await POST(request)
    expect(response.status).toBe(400)
  })

  it("validates email format", async () => {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "John Doe",
        email: "invalid-email",
        subject: "Test",
        message: "Test message",
      }),
    })

    const response = await POST(request)
    expect(response.status).toBe(400)
  })

  it("validates message length", async () => {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "John Doe",
        email: "john@example.com",
        subject: "Test",
        message: "short",
      }),
    })

    const response = await POST(request)
    expect(response.status).toBe(400)
  })

  it("accepts valid contact form submission", async () => {
    const request = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "John Doe",
        email: "john@example.com",
        subject: "Test Subject",
        message: "This is a valid test message",
      }),
    })

    const response = await POST(request)
    expect(response.status).toBe(200)
  })
})
