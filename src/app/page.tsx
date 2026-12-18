"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/theme";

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

const Texto = styled.p`
  margin: 0;
  max-width: 600px;
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
`;

const BotaoLink = styled(Link)`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 24px;
  background: ${theme.colors.primary};
  color: ${theme.colors.onPrimary};
  font-weight: 700;
  font-size: 1.125rem;
  text-decoration: none;
  border-radius: 8px;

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

export default function Home() {
  return (
    <Secao aria-labelledby="titulo-home">
      <Titulo id="titulo-home">Saúde com acolhimento e segurança</Titulo>
      <Texto>
        A Lacrei Saúde conecta a comunidade LGBTQIAPN+ a profissionais de saúde
        que respeitam sua identidade, com privacidade e cuidado.
      </Texto>
      <BotaoLink href="/profissionais">Buscar profissionais</BotaoLink>
    </Secao>
  );
}