import { render, screen, fireEvent } from "@testing-library/react";
import QuoteForm from "@/components/QuoteForm";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const filtered = { ...props };
      delete filtered.initial;
      delete filtered.animate;
      delete filtered.exit;
      delete filtered.transition;
      return <div {...filtered}>{children}</div>;
    },
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

describe("Quote Form", () => {
  it("renders the form title", () => {
    render(<QuoteForm />);
    expect(screen.getByText("Request a Free Quote")).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    render(<QuoteForm />);
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Product Interest/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Project Details/i)).toBeInTheDocument();
  });

  it("renders product options in select", () => {
    render(<QuoteForm />);
    expect(screen.getByText("Driveway Gates")).toBeInTheDocument();
    expect(screen.getByText("Gate Openers")).toBeInTheDocument();
    expect(screen.getByText("Access Control")).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    render(<QuoteForm />);
    expect(screen.getByText("Submit Quote Request")).toBeInTheDocument();
  });

  it("shows success message after form submission", () => {
    render(<QuoteForm />);
    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone/i);
    const productSelect = screen.getByLabelText(/Product Interest/i);

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "john@test.com" } });
    fireEvent.change(phoneInput, { target: { value: "3055551234" } });
    fireEvent.change(productSelect, { target: { value: "Driveway Gates" } });

    const submitButton = screen.getByText("Submit Quote Request");
    fireEvent.click(submitButton);

    expect(screen.getByText("Thank You!")).toBeInTheDocument();
  });
});
