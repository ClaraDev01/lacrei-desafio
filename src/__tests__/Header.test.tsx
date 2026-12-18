import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "@/components/Header";

describe("Header", () => {
  it("mostra o logo e os links de navegação", () => {
    render(<Header />);

    expect(
      screen.getByRole("navigation", { name: "Navegação principal" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lacrei Saúde, página inicial" })
    ).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(
      screen.getByRole("link", { name: "Profissionais" })
    ).toHaveAttribute("href", "/profissionais");
  });
});