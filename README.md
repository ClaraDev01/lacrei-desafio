# Desafio Front-end - Lacrei Saúde

Aplicação com duas páginas (início e busca de profissionais), desenvolvida para o desafio técnico do voluntariado de Front-end da Lacrei Saúde.

- **Site publicado:** https://lacrei-desafio-five.vercel.app/
- **Repositório:** https://github.com/ClaraDev01/lacrei-desafio

## Tecnologias

Next.js (App Router), TypeScript, Styled-Components (com `StyledComponentsRegistry` para SSR), Vitest e React Testing Library.

## Páginas e funcionalidades

- `/`: página inicial de acolhimento e apresentação da missão.
- `/profissionais`: busca de profissionais, com dados simulados e filtro por nome ou especialidade.

Três ações principais:

1. **Buscar profissionais:** navega da página inicial para `/profissionais`.
2. **Ver detalhes:** abre e fecha as informações dos profissionais, utilizando `aria-expanded`.
3. **Limpar busca:** apaga o filtro aplicado e devolve o foco ao campo de busca.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Build e deploy

Para gerar a versão otimizada de produção:

```bash
npm run build
npm start
```

O deploy é realizado pela Vercel, conectada ao repositório do GitHub. Cada `git push` na branch `main` gera uma nova publicação automaticamente.

## Testes e qualidade de código

Para executar os testes:

```bash
npm test
```

Os testes utilizam Vitest e React Testing Library. Existem quatro arquivos em `src/__tests__`:

| Arquivo | O que verifica |
|---|---|
| `Header.test.tsx` | Logo e links de navegação. |
| `Footer.test.tsx` | Aviso de emergência e links do rodapé. |
| `CardProfissional.test.tsx` | Abertura e fechamento dos detalhes do profissional. |
| `Profissionais.test.tsx` | Filtro da busca e funcionamento do botão "Limpar busca". |

**Resultado da última execução:** 4 arquivos de teste aprovados e 4 testes aprovados.

Para verificar a qualidade e possíveis problemas no código, também foi executado o ESLint:

```bash
npm run lint
```

**Resultado:** execução concluída sem erros ou avisos.

A compilação de produção também foi verificada com `npm run build`, concluída com sucesso.

## Acessibilidade e performance

As métricas foram obtidas pelo Lighthouse, em janela anônima, na versão de produção:

| Página | Dispositivo | Performance | Accessibility |
|---|---|---:|---:|
| `/` | Celular | 97 | 100 |
| `/profissionais` | Celular | 98 | 100 |
| `/` | Desktop | 97 | 100 |
| `/profissionais` | Desktop | 100 | 100 |

**Testes manuais:**

- **Teclado:** navegação pelos elementos interativos utilizando a tecla Tab, com foco visual claramente identificado por contorno azul de 3px.
- **Zoom em 200% e 400%:** aprovado. O conteúdo permanece acessível, sem rolagem horizontal. Em 400%, os links do cabeçalho passam para uma linha abaixo do logo para se adaptar ao espaço disponível.
- **Leitor de tela (Narrador do Windows):** os elementos foram anunciados com seus respectivos nomes e papéis, incluindo logo, links de navegação, título, campo de busca e botões. Os estados dos botões de detalhes também foram anunciados corretamente, alternando entre recolhido e expandido.

**Boas práticas aplicadas:**

- HTML semântico (`header`, `nav`, `main` e `footer`).
- Um título principal (`h1`) por página.
- `aria-label` nos menus.
- `aria-expanded` e `aria-controls` nos detalhes dos profissionais.
- `aria-live` na contagem de resultados.
- Rótulo associado ao campo de busca.
- Foco visual nos elementos interativos.
- Áreas de toque de 48px.

## Rollback

Caso uma publicação apresente problemas, é possível retornar a uma versão anterior:

1. **Pela Vercel:** na seção *Deployments*, selecione uma publicação anterior que funcionava e utilize **Promote to Production** ou **Instant Rollback**, conforme a opção disponível.
2. **Pelo Git:** execute `git revert <código-do-commit>` e depois `git push`. Esse procedimento cria um novo commit que desfaz as alterações selecionadas e permite uma nova publicação.

## Justificativas visuais e técnicas

- **Fonte Nunito** e **verde `#018762`:** seguem o guia Marsha. Os estados dos botões (hover `#007756` e pressionado `#014C37`) e o verde claro do hover do botão secundário (`#B2DFD0`) foram consultados no Figma. O azul `#28588A` é utilizado no anel de foco do guia.
- **Altura de 48px:** aplicada aos botões e ao campo de busca, conforme o guia, atendendo também à área mínima de toque.
- **Header branco com logo verde:** o logo oficial é verde e precisa de fundo claro para manter a identidade visual. O guia utiliza um fundo muito claro em degradê; a implementação adotou o branco.
- **Espaçamentos:** 24px em dispositivos móveis e 48px em computadores abaixo do header, além de 64px acima do rodapé, conforme a página "Espaços" do guia.
- **Mobile-first:** o CSS base atende às telas menores, enquanto as media queries utilizam `min-width`.
- **Largura máxima de 1440px:** conteúdo centralizado. Essa medida foi uma escolha de implementação, pois o guia não define um limite específico.
- **Aproximações assumidas:** arredondamento de 8px nos botões e no campo, além de títulos de 32px no celular e 48px no computador.
- **Logo:** obtido no site oficial da Lacrei Saúde.
- **Aviso de emergência e CVV no rodapé:** texto próprio, inspirado no rodapé do site oficial.
- **Dados simulados:** armazenados em `src/data/profissionais.ts`, com nomes fictícios e sem utilização de dados pessoais reais.
- **Sem menu hambúrguer:** a navegação possui apenas dois links, que cabem no espaço disponível em dispositivos móveis. A opção também evita introduzir um menu expansível que exigiria implementação adicional de acessibilidade.

## Uso de IA e refatoração

Utilizei o Claude como ferramenta de apoio durante o desenvolvimento, principalmente para esclarecer conceitos, organizar as etapas, auxiliar na configuração do ambiente, investigar erros e discutir possíveis implementações dos componentes, estilos e testes.

As sugestões da ferramenta foram analisadas, implementadas e verificadas ao longo do projeto. Conferi o funcionamento das funcionalidades no navegador e consultei o Figma para identificar cores, tipografia e outros elementos visuais do guia da Lacrei Saúde.

Durante o desenvolvimento, também identifiquei situações em que as sugestões iniciais precisaram ser ajustadas ou corrigidas:

- **Cores e fonte iniciais:** eram estimativas e foram substituídas pelos valores consultados no Figma.
- **Contraste dos links do rodapé:** o verde claro sobre cinza apresentava contraste insuficiente. A cor foi alterada para um verde mais escuro e o rodapé passou a utilizar fundo branco, seguindo o guia.
- **`aria-controls`:** inicialmente apontava para um elemento que só existia quando o card estava aberto. O conteúdo passou a existir sempre, utilizando o atributo `hidden` para controlar sua exibição.
- **Propriedade `priority` do `next/image`:** foi substituída por `preload`, conforme a versão do Next.js utilizada.
- **Dependências:** o projeto inicialmente utilizava ESLint 10, incompatível com alguns plugins. A versão foi ajustada para ESLint 9. O Vitest também exigiu a atualização de `@types/node`.
- **Cache Components do Next.js:** estava habilitado inicialmente e foi desativado, pois não era necessário para o projeto.
- **Ambiente local:** o PowerShell bloqueou a execução do npm, então foi utilizado o Command Prompt. Também houve uma situação em que um arquivo não salvo no VS Code fez o servidor executar uma versão antiga do código, resolvida com o salvamento do arquivo.

O uso da ferramenta fez parte do meu processo de aprendizado, buscando compreender as decisões técnicas e verificar o funcionamento das implementações, em vez de apenas reproduzir sugestões.

Nenhum token, credencial ou dado pessoal real foi enviado à ferramenta de IA.