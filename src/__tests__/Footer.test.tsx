import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "@/components/Footer";

describe("Footer", () => {
  it("mostra o aviso de emergência e os links", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByText(/não oferece atendimento de emergência/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Navegação do rodapé" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Profissionais" })
    ).toHaveAttribute("href", "/profissionais");
  });
});