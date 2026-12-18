"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/theme";

const Rodape = styled.footer`
  background: ${theme.colors.background};
  border-top: 1px solid #d0d5dd;
  color: ${theme.colors.text};
  padding: 24px 0;
  margin-top: 64px;
`;

const Conteudo = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 1024px) {    
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const Textos = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.875rem;

  p {
    margin: 0;
  }
`;

const Menu = styled.nav`
  display: flex;
  flex-wrap: wrap;
`;

const LinkRodape = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 12px;
  color: ${theme.colors.primaryHover};
  font-weight: 700;
  border-radius: 8px;

  &:hover {
    color: ${theme.colors.primaryPressed};
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

export default function Footer() {
  return (
    <Rodape>
      <Conteudo>
        <Textos>
          <p>
            Este é um projeto de demonstração e não oferece atendimento de
            emergência. Em caso de emergência, procure o hospital mais próximo.
          </p>
          <p>Se precisar de apoio emocional, ligue para o CVV: 188.</p>
          <p>© 2026 Lacrei Saúde. Desafio técnico de front-end.</p>
        </Textos>
        <Menu aria-label="Navegação do rodapé">
          <LinkRodape href="/">Início</LinkRodape>
          <LinkRodape href="/profissionais">Profissionais</LinkRodape>
        </Menu>
      </Conteudo>
    </Rodape>
  );
}