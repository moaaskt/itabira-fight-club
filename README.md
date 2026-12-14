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



- **WhatsApp:** preencha `siteConfig.whatsappNumber` apenas com números (`55` + DDD + número). Enquanto estiver vazio, todos os botões de contato direcionam automaticamente para o Instagram oficial da escola.
- **Endereço e Mapa:** configurados em `siteConfig.address`, `siteConfig.mapsUrl` e `siteConfig.mapsEmbedUrl`.
