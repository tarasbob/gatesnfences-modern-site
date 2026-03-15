import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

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

describe("Homepage", () => {
  it("renders the hero section with tagline", () => {
    render(<HomePage />);
    expect(
      screen.getByText(/Crafting Elegant Custom Gates & Fences/i)
    ).toBeInTheDocument();
  });

  it("renders the product categories", () => {
    render(<HomePage />);
    expect(screen.getByText("Driveway Gates")).toBeInTheDocument();
    expect(screen.getByText("Fencing")).toBeInTheDocument();
    expect(screen.getByText("Railings")).toBeInTheDocument();
    expect(screen.getByText("Gate Openers")).toBeInTheDocument();
  });

  it("renders the Why Aluminum benefits section", () => {
    render(<HomePage />);
    expect(screen.getByText("Why Choose Aluminum?")).toBeInTheDocument();
    expect(screen.getByText("Cost Effective")).toBeInTheDocument();
    expect(screen.getByText("Lightweight")).toBeInTheDocument();
    expect(screen.getByText("Superior Durability")).toBeInTheDocument();
    expect(screen.getByText("Stunning Appearance")).toBeInTheDocument();
    expect(screen.getByText("Zero Maintenance")).toBeInTheDocument();
  });

  it("renders a CTA section with quote link", () => {
    render(<HomePage />);
    expect(
      screen.getByText("Ready to Transform Your Property?")
    ).toBeInTheDocument();
  });

  it("renders the stats section", () => {
    render(<HomePage />);
    expect(screen.getByText("35+")).toBeInTheDocument();
    expect(screen.getByText("Years Experience")).toBeInTheDocument();
  });
});
