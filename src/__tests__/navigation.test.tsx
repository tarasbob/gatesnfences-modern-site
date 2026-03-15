import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";

// Filter framer-motion specific props so they don't leak to DOM elements
function filterMotionProps(props: Record<string, unknown>) {
  const filtered = { ...props };
  const motionKeys = ["initial", "animate", "exit", "transition", "whileInView", "viewport", "whileHover", "whileTap", "variants", "layout", "layoutId"];
  motionKeys.forEach((key) => delete filtered[key]);
  return filtered;
}

// Mock framer-motion with a Proxy to handle any motion.* element
jest.mock("framer-motion", () => ({
  motion: new Proxy({} as Record<string, unknown>, {
    get: (_target, prop: string) => {
      return ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
        const Tag = prop as keyof React.JSX.IntrinsicElements;
        const filtered = filterMotionProps(props);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const Element = Tag as any;
        return <Element {...filtered}>{children}</Element>;
      };
    },
  }),
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

describe("Navigation", () => {
  it("renders the company name/logo", () => {
    render(<Header />);
    // The logo is "Gates <span>N</span> Fences" — use aria-label on the link
    expect(screen.getByLabelText("Gates N Fences Home")).toBeInTheDocument();
    // Also check the inner "N" span is present
    expect(screen.getByText("N")).toBeInTheDocument();
  });

  it("renders all navigation links", () => {
    render(<Header />);
    const expectedLinks = [
      "Home",
      "Driveway Gates",
      "Fencing",
      "Railings",
      "Gate Openers",
      "Access Control",
      "About",
      "Contact",
    ];

    expectedLinks.forEach((linkText) => {
      const links = screen.getAllByText(linkText);
      expect(links.length).toBeGreaterThan(0);
    });
  });

  it("renders the phone number", () => {
    render(<Header />);
    const phones = screen.getAllByText("305-696-0419");
    expect(phones.length).toBeGreaterThan(0);
  });

  it("renders the Get a Quote button", () => {
    render(<Header />);
    const quoteBtns = screen.getAllByText("Get a Quote");
    expect(quoteBtns.length).toBeGreaterThan(0);
  });
});
