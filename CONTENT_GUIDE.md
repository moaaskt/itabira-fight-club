# Guia rápido de conteúdo e mensuração

## Trocar textos, fotos e contato

Edite `src/content/site.ts`. O arquivo centraliza modalidades, textos, imagens, endereço, Instagram e WhatsApp. As imagens ficam em `src/assets/` e todas as fotos provisórias estão identificadas na própria página.

Para ativar o WhatsApp, preencha `whatsappNumber` apenas com números, incluindo código do país e DDD. Enquanto o campo estiver vazio, os CTAs usam o Instagram oficial da escola.

Datas, títulos, graduações, resultados, horários, preços e biografia só devem ser publicados depois de confirmados pela escola. Itens da linha do tempo com `date: null` não exibem data.

## Conectar GA4 (opcional)

1. Crie uma propriedade e um fluxo web no Google Analytics 4.
2. Adicione a variável `VITE_GA_MEASUREMENT_ID` nas configurações de ambiente do projeto, usando o ID de métrica do fluxo (formato `G-XXXXXXXXXX`).
3. Publique o site novamente. Sem essa variável, nenhum script ou evento do GA4 é enviado.

Eventos preparados: `whatsapp_click`, `instagram_click`, `modality_cta_click`, `kids_section_cta_click` e `location_click`. No GA4, marque os eventos de conversão desejados somente depois de validar os disparos no DebugView.

## Conectar Google Search Console

1. Após publicar no domínio definitivo, adicione a propriedade de domínio ou prefixo de URL no Search Console.
2. Conclua a verificação por DNS ou pela opção de tag HTML oferecida pelo Google.
3. Quando o domínio público definitivo estiver configurado e o sitemap for gerado para esse domínio, envie `/sitemap.xml` e use a inspeção de URL para solicitar a indexação da página inicial.

Nenhum serviço externo de analytics ou Search Console é considerado conectado até essas etapas serem concluídas.
