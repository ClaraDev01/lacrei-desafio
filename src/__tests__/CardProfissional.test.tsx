import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import CardProfissional from "@/components/CardProfissional";

const exemplo = {
  id: 1,
  nome: "Dra. Teste",
  especialidade: "Psicologia",
  modalidade: "Online",
  cidade: "São Paulo, SP",
  sobre: "Texto de detalhes.",
};

describe("CardProfissional", () => {
  it("abre e fecha os detalhes ao clicar no botão", async () => {
    const user = userEvent.setup();
    render(<CardProfissional profissional={exemplo} />);

    const botao = screen.getByRole("button", { name: "Ver detalhes" });
    expect(botao).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Texto de detalhes.")).not.toBeVisible();

    await user.click(botao);

    expect(
      screen.getByRole("button", { name: "Ocultar detalhes" })
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Texto de detalhes.")).toBeVisible();
  });
});