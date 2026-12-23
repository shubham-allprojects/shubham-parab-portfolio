import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeImage } from "./theme-image";

vi.mock("next/image", () => ({
  default: function MockImage({ src, alt }: { src: string; alt: string }) {
    return <span data-testid="theme-image" data-src={src} aria-label={alt} role="img" />;
  },
}));

vi.mock("@/hooks/use-resolved-theme", () => ({
  useResolvedTheme: () => "dark",
}));

afterEach(() => {
  cleanup();
});

describe("ThemeImage", () => {
  it("renders only the resolved theme variant", () => {
    render(
      <ThemeImage
        asset={{
          dark: "/assets/images/dark/hero-composition.webp",
          light: "/assets/images/light/hero-composition.webp",
        }}
        alt="Hero illustration"
        width={1024}
        height={1024}
      />,
    );

    const images = screen.getAllByRole("img", { name: "Hero illustration" });
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute(
      "data-src",
      "/assets/images/dark/hero-composition.webp",
    );
  });
});
