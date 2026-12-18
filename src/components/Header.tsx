"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/theme";

const Topo = styled.header`
  background: ${theme.colors.background};
  border-bottom: 1px solid #d0d5dd;
  padding: 12px 0;
`;

const Conteudo = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const LinkLogo = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  border-radius: 8px;

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

const Menu = styled.nav`
  display: flex;
`;

const LinkMenu = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 12px;
  color: ${theme.colors.primary};
  font-weight: 700;
  text-decoration: none;
  border-radius: 8px;

  &:hover {
    background: ${theme.colors.primarySoft};
    color: ${theme.colors.primaryPressed};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 2px;
  }
`;

export default function Header() {
  return (
    <Topo>
      <Conteudo>
        <LinkLogo href="/">
          <Image
            src="/logo.svg"
            alt="Lacrei Saúde, página inicial"
            width={203}
            height={24}
            style={{ height: "24px", width: "auto" }}
            preload
          />
        </LinkLogo>
        <Menu aria-label="Navegação principal">
          <LinkMenu href="/">Início</LinkMenu>
          <LinkMenu href="/profissionais">Profissionais</LinkMenu>
        </Menu>
      </Conteudo>
    </Topo>
  );
}