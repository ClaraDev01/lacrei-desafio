import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Profissionais from "@/app/profissionais/page";

describe("Página de profissionais", () => {
  it("filtra pela busca e volta ao normal com Limpar busca", async () => {
    const user = userEvent.setup();
    render(<Profissionais />);

    expect(screen.getAllByRole("listitem")).toHaveLength(4);

    await user.type(
      screen.getByLabelText("Buscar por nome ou especialidade"),
      "psico"
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: "Limpar busca" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });
});