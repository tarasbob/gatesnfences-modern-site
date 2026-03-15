import { render, screen } from "@testing-library/react";
import BenefitsSection from "@/components/BenefitsSection";
import BrandGrid from "@/components/BrandGrid";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const filtered = { ...props };
      delete filtered.initial;
      delete filtered.animate;
      delete filtered.exit;
      delete filtered.transition;
      delete filtered.whileInView;
      delete filtered.viewport;
      return <div {...filtered}>{children}</div>;
    },
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

describe("Products", () => {
  describe("BenefitsSection", () => {
    it("renders all 5 aluminum advantages", () => {
      render(<BenefitsSection />);
      expect(screen.getByText("Cost Effective")).toBeInTheDocument();
      expect(screen.getByText("Lightweight")).toBeInTheDocument();
      expect(screen.getByText("Superior Durability")).toBeInTheDocument();
      expect(screen.getByText("Stunning Appearance")).toBeInTheDocument();
      expect(screen.getByText("Zero Maintenance")).toBeInTheDocument();
    });

    it("renders benefit descriptions", () => {
      render(<BenefitsSection />);
      expect(
        screen.getByText(/Extends gate opener life by 50%/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Not damaged by rust or corrosion/i)
      ).toBeInTheDocument();
    });
  });

  describe("BrandGrid", () => {
    const brands = [
      "BFT",
      "PowerMaster",
      "Eagle",
      "Elite",
      "Ramset",
      "Doorking",
      "Viking",
      "OSCO",
      "LiftMaster",
      "Allstar",
      "SEA",
      "FAAC",
      "Apollo",
      "Hysecurity",
      "Platinum",
    ];

    it("renders all 15 gate opener brands", () => {
      render(
        <BrandGrid
          title="Brands We Carry"
          subtitle="Trusted Partners"
          brands={brands}
        />
      );

      brands.forEach((brand) => {
        expect(screen.getByText(brand)).toBeInTheDocument();
      });
    });

    it("renders the section title", () => {
      render(
        <BrandGrid
          title="Brands We Carry"
          subtitle="Trusted Partners"
          brands={brands}
        />
      );
      expect(screen.getByText("Brands We Carry")).toBeInTheDocument();
    });
  });
});
