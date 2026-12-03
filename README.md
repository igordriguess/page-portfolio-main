# Igor Rodrigues · Portfólio

Portfólio pessoal de **Igor Rodrigues**, Cloud Solutions Architect com mais de 8 anos de experiência em DevOps e infraestrutura, arquitetura multicloud (OCI, AWS, Azure e GCP), IaC e automação.

O site é dividido em páginas próprias — cada uma com o seu conteúdo — e está disponível em português e inglês.

## Páginas

| # | Página | Endereço | Conteúdo |
| --- | --- | --- | --- |
| 01 | **Início** | `#/` | Foto com selo, cargo atual, apresentação, números da carreira e atalhos para as outras páginas |
| 02 | **Sobre** | `#/sobre` | História, "em poucas palavras", frase pessoal e como eu penso um projeto |
| 03 | **Trajetória** | `#/trajetoria` | Gráfico em escada com o tempo em cada cargo, linha do tempo e formação |
| 04 | **Projetos** | `#/projetos` | Cada projeto com uma explicação breve, uma ilustração própria em SVG e as ferramentas usadas, com os logos oficiais |
| 05 | **Habilidades** | `#/habilidades` | Habilidades pessoais, stack técnica por área e certificações |

## Destaques

- **Páginas de verdade, sem rolagem infinita:** roteamento por hash (`#/sobre`), que funciona em qualquer hospedagem estática sem configurar o servidor. Links antigos da versão de página única (`#contato`, `#projetos`…) continuam levando à página certa.
- **Contato sempre à mão:** e-mail (clique para copiar), LinkedIn, GitHub, WhatsApp e download do CV ficam na barra lateral (desktop) e no menu (celular).
- **Atalhos de teclado:** as teclas `1`–`5` trocam de página e `Esc` fecha o menu.
- **Bilíngue (PT/EN):** idioma detectado pelo navegador, com alternância manual que fica salva. O currículo baixado acompanha o idioma.
- **Dados que se atualizam sozinhos:** anos de experiência e a duração de cada cargo são calculados a partir das datas; os números do Início (clouds, certificações e projetos) acompanham as listas em `src/data.ts` e `src/i18n.ts`.
- **Responsivo e acessível:** pensado para celular, tablet e desktop, com navegação por teclado, foco no título ao trocar de página e animações desligadas para quem prefere movimento reduzido.
- **Leve:** sem bibliotecas além do React; ilustrações e logos em SVG embutidos no código (sem requisições externas) e foto em WebP no tamanho certo para cada tela.

## Tecnologias

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Fontes: Geist, Instrument Serif e JetBrains Mono (Google Fonts)
- Logos das ferramentas: [Simple Icons](https://simpleicons.org/) (CC0); Oracle e Zabbix desenhados à parte

## Como rodar localmente

Requisitos: **Node.js 22** (as versões estão em `.mise.toml`).

```bash
# instalar dependências
npm install

# servidor de desenvolvimento em http://localhost:8443
npm run dev

# build de produção (gera a pasta dist/)
npm run build

# pré-visualizar o build
npm run preview
```

> O projeto também tem `pnpm-lock.yaml`. Se preferir pnpm, use `pnpm install` e `pnpm dev`.

## Estrutura

```
src/
├── main.tsx            # ponto de entrada do React
├── App.tsx             # estrutura do site: barra lateral, menu mobile, idioma, rotas e atalhos
├── router.ts           # roteamento por hash e redirecionamento dos links antigos
├── data.ts             # dados fixos: contatos, ordem das páginas, cargos e datas, certificações, stack
├── i18n.ts             # todos os textos em português e inglês
├── i18n-context.ts     # acesso aos textos via useI18n()
├── index.css           # estilos globais e tema (cores ground, paper e lime)
├── pages/              # uma página por arquivo: Home, About, Journey, Projects, Skills
├── components/         # peças compartilhadas: PageHeader, NextLink, ContactPanel, ProjectArt, ToolList, ToolLogo, Footer…
├── assets/             # foto otimizada (WebP + JPG)
└── imports/            # currículos em PDF (PT e EN)
```

## Editando o conteúdo

- **Textos:** ficam em `src/i18n.ts`, nas versões `pt` e `en`. O TypeScript avisa se uma das versões ficar sem algum texto.
- **Cargos, certificações, stack e contatos:** em `src/data.ts`. As datas dos cargos (`start`/`end`) alimentam o gráfico da Trajetória e os anos de experiência.
- **Ferramentas de cada projeto:** em `projectTools`, no `src/data.ts` (uma lista por projeto, na mesma ordem de `projects.items`). O logo de cada nome é mapeado em `src/components/ToolLogo.tsx`; um nome sem logo mapeado aparece com um ícone genérico.
- **Ilustrações dos projetos:** em `src/components/ProjectArt.tsx` (uma por projeto, na mesma ordem de `projects.items`). Os rótulos dentro delas ficam em `projects.art`, no `src/i18n.ts`.
- **Cores e fontes:** tokens no início de `src/index.css`.
- **Currículo:** substitua os PDFs em `src/imports/`, mantendo os mesmos nomes.

## Contato

- LinkedIn: [linkedin.com/in/igordriguess](https://www.linkedin.com/in/igordriguess)
- GitHub: [github.com/igordriguess](https://github.com/igordriguess)
- E-mail: [igorvprodrigues@gmail.com](mailto:igorvprodrigues@gmail.com)
