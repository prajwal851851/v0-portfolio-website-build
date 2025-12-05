import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import ContactForm from "@/components/contact-form"
import jest from "jest"

// Mock fetch
global.fetch = jest.fn()

describe("ContactForm Component", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders form fields", () => {
    render(<ContactForm />)

    expect(screen.getByLabelText("Name")).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText("Subject")).toBeInTheDocument()
    expect(screen.getByLabelText("Message")).toBeInTheDocument()
  })

  it("submits form with valid data", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Success" }),
    })

    render(<ContactForm />)

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "John Doe" } })
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "john@example.com" } })
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Test" } })
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Test message content" } })

    fireEvent.click(screen.getByText("Send Message"))

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/contact",
        expect.objectContaining({
          method: "POST",
          body: expect.stringContaining("John Doe"),
        }),
      )
    })
  })

  it("displays success message on successful submission", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Success" }),
    })

    render(<ContactForm />)

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "John Doe" } })
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "john@example.com" } })
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Test" } })
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Test message" } })

    fireEvent.click(screen.getByText("Send Message"))

    await waitFor(() => {
      expect(screen.getByText("Message Sent!")).toBeInTheDocument()
    })
  })
})
