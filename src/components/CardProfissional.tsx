"use client";

import { useState } from "react";
import styled from "styled-components";
import { theme } from "@/theme";
import type { Profissional } from "@/data/profissionais";

const Cartao = styled.li`
  list-style: none;
  padding: 16px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  background: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Nome = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  line-height: 1.5;
  color: ${theme.colors.text};
`;

const Info = styled.p`
  margin: 0;
  color: ${theme.colors.textMuted};
`;

const Botao = styled.button`
  align-self: flex-start;
  min-height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: 8px;
  background: ${theme.colors.primary};
  color: ${theme.colors.onPrimary};
  font: inherit;
  font-size: 1.125rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${theme.colors.primaryHover};
  }

  &:active {
    background: ${theme.colors.primaryPressed};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

export default function CardProfissional({ profissional }: { profissional: Profissional }) {
  const [aberto, setAberto] = useState(false);
  const idDetalhes = `detalhes-${profissional.id}`;

  return (
    <Cartao>
      <Nome>{profissional.nome}</Nome>
      <Info>{profissional.especialidade}</Info>
      <Info>
        {profissional.modalidade} · {profissional.cidade}
      </Info>

      <Info id={idDetalhes} hidden={!aberto}>
        {profissional.sobre}
      </Info>

      <Botao
        type="button"
        aria-expanded={aberto}
        aria-controls={idDetalhes}
        onClick={() => setAberto(!aberto)}
      >
        {aberto ? "Ocultar detalhes" : "Ver detalhes"}
      </Botao>
    </Cartao>
  );
}