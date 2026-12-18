"use client";

import { useRef, useState } from "react";
import styled from "styled-components";
import { theme } from "@/theme";
import { profissionais } from "@/data/profissionais";
import CardProfissional from "@/components/CardProfissional";

const Secao = styled.section`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 768px) {
    padding-top: 48px;
  }
`;

const Titulo = styled.h1`
  margin: 0;
  font-size: 2rem;
  line-height: 1.2;
  color: ${theme.colors.text};

  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const Rotulo = styled.label`
  font-weight: 700;
`;

const Busca = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 480px;
`;

const Campo = styled.input`
  min-height: 48px;
  padding: 0 16px;
  border: 1px solid ${theme.colors.textMuted};
  border-radius: 8px;
  font: inherit;

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 1px ${theme.colors.primary};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

const BotaoLimpar = styled.button`
  align-self: flex-start;
  min-height: 48px;
  padding: 0 24px;
  border: 2px solid ${theme.colors.primary};
  border-radius: 8px;
  background: ${theme.colors.background};
  color: ${theme.colors.primary};
  font: inherit;
  font-size: 1.125rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${theme.colors.primarySoft};
    border-color: ${theme.colors.primaryHover};
    color: ${theme.colors.primaryPressed};
  }

  &:active {
    border-color: ${theme.colors.primaryPressed};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

const Lista = styled.ul`
  margin: 0;
  padding: 0;
  display: grid;
  align-items: start;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export default function Profissionais() {
    const [busca, setBusca] = useState("");

    const campoRef = useRef<HTMLInputElement>(null);

    function limparBusca() {
        setBusca("");
        campoRef.current?.focus();
    }

    const texto = busca.toLowerCase();
    const encontrados = profissionais.filter(
        (p) =>
            p.nome.toLowerCase().includes(texto) ||
            p.especialidade.toLowerCase().includes(texto)
    );

    return (
        <Secao aria-labelledby="titulo-profissionais">
            <Titulo id="titulo-profissionais">Profissionais de saúde</Titulo>

            <Busca>
                <Rotulo htmlFor="busca">Buscar por nome ou especialidade</Rotulo>
                <Campo
                    id="busca"
                    ref={campoRef}
                    type="text"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
                <BotaoLimpar type="button" onClick={limparBusca}>
                    Limpar busca
                </BotaoLimpar>
            </Busca>

            <p aria-live="polite">{encontrados.length} profissional(is) encontrado(s)</p>

            <Lista>
                {encontrados.map((p) => (
                    <CardProfissional key={p.id} profissional={p} />
                ))}
            </Lista>
            {encontrados.length === 0 && (
                <p>Nenhum profissional encontrado. Tente outro nome ou especialidade.</p>
            )}
        </Secao>
    );
}