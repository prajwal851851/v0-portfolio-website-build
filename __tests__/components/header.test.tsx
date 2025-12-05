import { render, screen } from "@testing-library/react"
import Header from "@/components/header"
import jest from "jest" // Import jest to fix the undeclared variable error

// Mock next/navigation
jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}))

describe("Header Component", () => {
  it("renders navigation links", () => {
    render(<Header />)

    expect(screen.getByText("Home")).toBeInTheDocument()
    expect(screen.getByText("About")).toBeInTheDocument()
    expect(screen.getByText("Skills")).toBeInTheDocument()
    expect(screen.getByText("Projects")).toBeInTheDocument()
    expect(screen.getByText("Contact")).toBeInTheDocument()
  })

  it("renders logo with initials", () => {
    render(<Header />)
    expect(screen.getByText("PD")).toBeInTheDocument()
  })

  it("renders theme toggle button", () => {
    render(<Header />)
    const themeButton = screen.getByLabelText("Toggle theme")
    expect(themeButton).toBeInTheDocument()
  })

  it("has proper ARIA labels", () => {
    render(<Header />)
    const themeButton = screen.getByLabelText("Toggle theme")
    expect(themeButton).toHaveAttribute("aria-label")
  })
})
