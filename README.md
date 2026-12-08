# Escola de Lutas Meu Treino Diário

Landing page oficial da **Escola de Lutas Meu Treino Diário** (Itabira - MG), desenvolvida com foco em estética editorial esportiva, performance, acessibilidade e experiência nativa em dispositivos móveis.

---

## Visão Geral

O site apresenta a identidade, as modalidades e a estrutura da academia conduzida pelo professor **Jefferson Liu**, incluindo:

- **Hero Editorial:** abertura cinematográfica com parallax suave e chamadas diretas de contato.
- **Faixa de Valores (`ValuesMarquee`):** esteira horizontal contínua em CSS (*Disciplina · Respeito · Superação*), com pausa automática fora da viewport via `IntersectionObserver`.
- **Modalidades:** **Muay Thai**, **Jiu-Jitsu** e **Boxe**.
- **Formação Infantil:** seção dedicada às aulas para crianças, valores e acompanhamento responsável.
- **Nossa História:** linha do tempo institucional da escola.
- **Professor:** trajetória, experiência de ensino e conquistas do professor **Jefferson Liu**.
- **Galeria + Lightbox:** mosaico responsivo com ampliação modal acessível por teclado (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Localização e Contato:** endereço da nova sede no Bairro Hamilton (Itabira - MG), mapa incorporado e integração centralizada de contato (Instagram / WhatsApp).

---

## Stack Tecnológica

- **Frontend:** React 19 + TypeScript
- **Roteamento e SSR / Prerender:** TanStack Start + TanStack Router
- **Bundler e Servidor:** Vite 8 + Nitro
- **Estilização e UI:** Tailwind CSS v4 + Radix UI (`@radix-ui/react-dialog`) + Lucide Icons
- **Animações:** GSAP (`ScrollTrigger`) + Framer Motion (`MotionConfig reducedMotion="user"`) + CSS Animations
- **Testes:** Vitest + Testing Library

---

## Estrutura Principal

```text
├── .github/workflows/
│   └── deploy.yml          # Pipeline de build estático e deploy no GitHub Pages
├── public/
│   ├── favicon.svg         # Ícone da aplicação
│   └── robots.txt          # Diretrizes de indexação
├── src/
│   ├── assets/
│   │   └── photos/         # Fotografias WebP organizadas por seção (hero, professor, modalities, kids, gallery)
│   ├── components/
│   │   ├── landing/        # Seções da landing page (Hero, ValuesMarquee, Modalities, KidsSection, etc.)
│   │   ├── ui/             # Componentes base de interface
│   │   ├── Header.tsx      # Navegação desktop e menu mobile com Focus Trap
│   │   ├── Footer.tsx      # Rodapé institucional
│   │   └── Reveal.tsx      # Animações de entrada no scroll (GSAP ScrollTrigger)
│   ├── content/
│   │   └── site.ts         # Fonte centralizada de textos, imagens, rotas de contato e SEO
│   ├── lib/
│   │   ├── gsap.ts         # Registro único e seguro de ScrollTrigger (SSR-safe)
│   │   └── contact.ts      # Lógica de destino de contato (WhatsApp / Instagram)
│   ├── routes/
│   │   ├── __root.tsx      # Shell HTML, meta tags, theme-color, viewport-fit=cover e MotionConfig
│   │   └── index.tsx       # Rota principal com dados estruturados (JSON-LD)
│   └── styles.css          # Tokens de design, tema escuro e regras base mobile/acessibilidade
└── vite.config.ts          # Configuração de build (SSR/Nitro padrão e modo estático GitHub Pages)
```

---

## Como Executar Localmente

### Pré-requisitos

- **Node.js** `22+`
- **npm**

### Instalação e desenvolvimento

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:8080/` (ou na porta indicada pelo Vite).

### Verificações e testes

```bash
# Verificação de tipos TypeScript
npx tsc --noEmit

# Execução da suíte de testes
npm test

# Linter
npm run lint
```

---

## Build e Deploy

### Build padrão (SSR / Nitro)

```bash
npm run build
```

### Build estático para GitHub Pages (`/itabira-fight-club/`)

```bash
GITHUB_PAGES=true npm run build
```

No Windows PowerShell:

```powershell
$env:GITHUB_PAGES="true"; npm.cmd run build
```

Esse comando gera os arquivos estáticos prerenderizados em `.output/public/`, incluindo `index.html`, CSS, JavaScript e imagens com os caminhos ajustados para `/itabira-fight-club/`.

O deploy automático está configurado em [.github/workflows/deploy.yml](.github/workflows/deploy.yml) para disparos em `push` na branch `main` ou manualmente via `workflow_dispatch`.

---

## Personalização de Conteúdo e Contato

Todos os dados institucionais, textos, fotografias e links ficam centralizados em [src/content/site.ts](src/content/site.ts):

- **WhatsApp:** preencha `siteConfig.whatsappNumber` apenas com números (`55` + DDD + número). Enquanto estiver vazio, todos os botões de contato direcionam automaticamente para o Instagram oficial da escola.
- **Endereço e Mapa:** configurados em `siteConfig.address`, `siteConfig.mapsUrl` e `siteConfig.mapsEmbedUrl`.
