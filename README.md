# Itabira Fight Club

Crie um protótipo completo de landing page premium para a ESCOLA DE LUTAS MEU TREINO DIÁRIO, academia em Itabira, Minas Gerais. A marca da academia é a protagonista; Jefferson Liu é um pilar importante da história e credibilidade, mas não o centro exclusivo do site. Objetivo principal: converter visitantes em contatos e novos alunos, sobretudo pelo WhatsApp.

DIREÇÃO VISUAL
Identidade inspirada no logo enviado pelo usuário: duas luvas de boxe vermelhas, cordões brancos, lettering branco/vermelho e fundo preto. Manter preto profundo (#090909), vermelho vivo (#E3262E), branco quente (#F5F3EF), cinza aço. Estética esportiva editorial/cinematográfica, mistura campanha esportiva premium com revista de combate; composições assimétricas, tipografia condensada e impactante (Anton/Bebas Neue para títulos, Inter para corpo), granulação/textura discreta, linhas técnicas e grandes números. Evitar template genérico de academia, cards arredondados em excesso, gradientes neon e excesso de caixas. Fotos grandes, reais quando fornecidas, cortes dramáticos, sobreposições tipográficas com bom contraste. Pode usar placeholders profissionais temporários, mas nunca insinuar que pessoas genéricas são alunos, professores ou atletas reais. Identificar visualmente os espaços reservados para fotografias autênticas.

EXPERIÊNCIA / LAYOUT
Uma single-page com navegação ancorada e header elegante, responsivo. Hero acima da dobra com imagem de treino de artes marciais com iluminação dramática, overlay preto, texto: "MAIS QUE LUTAR. É EVOLUIR TODOS OS DIAS." Subtexto: "Disciplina, respeito e superação fazem parte de cada treino." CTAs primário "QUERO COMEÇAR A TREINAR" e secundário "CONHEÇA NOSSA ESCOLA". Exibir microtexto "ITABIRA · MINAS GERAIS". O hero deve parecer uma campanha real de marca, com composição editorial, não um bloco padrão.

Seções:
1) Marquee/divisor com palavras DISCIPLINA · RESPEITO · SUPERAÇÃO.
2) Modalidades: Muay Thai, Jiu-Jitsu e Boxe como modalidades divulgadas; MMA só pode aparecer como trajetória/experiência do professor até confirmação de que é aula regular. Blocos editoriais com foto/visual, descrição curta e CTA "Consultar aulas". Não inventar horários, preços, níveis, aulas para públicos não confirmados.
3) Destaque de formação infantil: "DISCIPLINA QUE VAI ALÉM DO TATAME." Enfatizar respeito, confiança, convivência e desenvolvimento com acompanhamento responsável. Usar foto de crianças treinando apenas como placeholder explicitamente temporário; não gerar nem sugerir imagens identificáveis sem autorização. CTA "Quero conhecer as aulas infantis".
4) História da escola: "UMA HISTÓRIA CONSTRUÍDA TREINO APÓS TREINO." Dar destaque à comunidade, eventos, seminários, graduações, campeonatos, inclusão e trabalho coletivo. Criar timeline com anos/datas como campos editáveis e ocultar datas que não tenham sido verificadas. Não inventar número de alunos, datas ou títulos.
5) Professor Jefferson Liu: seção de perfil editorial, foto grande placeholder, biografia editável e espaço para fatos verificados sobre trajetória nas artes marciais, experiência de ensino, competições e conquistas. Não inventar títulos, resultados, faixas ou anos. Usar texto provisório claramente genérico e não publicar fatos biográficos não confirmados.
6) Galeria de conquistas/comunidade: grade assimétrica / masonry para troféus, campeonatos, alunos, seminários, turmas, fotos de treino e eventos. Placeholders devidamente sinalizados. Modal lightbox funcional. Não inventar premiações.
7) Nova sede / localização: título "UMA NOVA CASA. A MESMA PAIXÃO PELA LUTA." Endereço: Travessa Avelar Machado, 46, Bairro Hamilton, Itabira - MG, CEP 35900-519. A academia está em mudança; comunicar "nova localização" / "em mudança", não afirmar que já inaugurou ou está aberta. CTA para abrir Google Maps com URL https://www.google.com/maps/place/Tv.+Avelar+Machado,+46+-+Hamilton,+Itabira+-+MG,+35900-519/@-19.6427579,-43.2379353,17z/. Não inventar horários nem usar mapa incorreto; se incorporar mapa, usar endereço/coord. como fornecidos.
8) Conversão / contato: seção final de alto impacto "SUA PRÓXIMA CONQUISTA COMEÇA NO TREINO." CTA WhatsApp com número configurável em um arquivo/constants; não inventar telefone. Até número fornecido, o botão deve ter estado de configuração/placeholder amigável ou apontar para Instagram como contato alternativo, sem link wa.me falso. Link Instagram oficial da academia https://www.instagram.com/meutreinodiario_/. Não confundir Instagram pessoal do professor https://www.instagram.com/jeffersonliu2022/.
9) Footer limpo com marca, localização, Instagram, navegação e aviso de endereço em mudança.

ANIMAÇÃO
Usar Framer Motion para interações de componentes/transições e GSAP + ScrollTrigger para reveals de títulos, imagens e timeline/parallax pontual. Smooth scrolling apenas se não prejudicar acessibilidade; não adicionar Lenis sem necessidade. Respeitar prefers-reduced-motion, touch/mobile e desempenho. Evitar animações em excesso e efeitos que bloqueiem navegação. Menus, CTAs, lightbox e links precisam funcionar.

IMPLEMENTAÇÃO
React + TypeScript + Vite + Tailwind (stack padrão do Lovable é aceitável, sem backend desnecessário). Componentes reutilizáveis e dados separados num arquivo de conteúdo para trocar imagens, textos, horários e telefone depois. Layout mobile-first e acessível, headings semânticos, foco visível, alt em imagens, contraste adequado. Otimizar imagens com lazy loading e dimensões reservadas. Incluir SEO base: title "Escola de Lutas Meu Treino Diário | Itabira - MG", meta description natural com modalidades e Itabira, Open Graph, canonical placeholder comentado, robots.txt e sitemap quando suportado. Schema.org LocalBusiness/SportsActivityLocation com campos verificáveis; não inventar telefone, horários, avaliação nem preço.

ANALYTICS PREPARADO
Criar camada de tracking desacoplada com funções para eventos: whatsapp_click, instagram_click, modality_cta_click, kids_section_cta_click, location_click. GA4 deve ser opcional via VITE_GA_MEASUREMENT_ID, sem IDs inventados; se ausente, não enviar eventos e não quebrar app. Preparar instruções concisas para conectar GA4 e Google Search Console depois. Não fingir que já está conectado.

RESULTADO
Entregar uma página única visualmente forte e navegável, totalmente responsiva, com todos os links e interações em funcionamento. Utilizar conteúdo editorial bem escrito em português brasileiro. Mostrar a escola, comunidade e modalidades primeiro; Jefferson em seção dedicada. Não publicar fatos não confirmados como verdade. Criar aparência de site oficial pronto para receber o acervo real, mas manter placeholders claramente substituíveis.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4a913002-782c-468a-aaa6-87b655714b05).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
