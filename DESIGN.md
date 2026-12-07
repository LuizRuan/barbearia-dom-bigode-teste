# DESIGN — Barbearia Dom Bigode

## Conceito: "o bar do bairro que corta cabelo"
Um site com cara de balcão de bar na Savassi depois do expediente: fundo preto quente, couro marrom, madeira e uma luz amarelo-mostarda que aponta sempre para a ação (agendar pelo WhatsApp). Nada de vintage caricato (sem caveira, bigode desenhado ou poste listrado). A confiança vem da tipografia condensada e grande, como letreiro de fachada; o acolhimento vem do papel creme das seções claras e das fotos com luz quente.

- **Público:** homens de 20 a 45 anos que trabalham na região e têm pouco tempo.
- **Personalidade:** moderna, confiante, acolhedora, informal (fala "pra", "chega no horário").
- **Ação principal:** "Agendar pelo WhatsApp" — botão mostarda, sempre visível (topo, cabeçalho, barra fixa no celular, cada serviço e o mapa).

## O que deixa o site único
1. **Serviços como cardápio de bar:** lista numerada com linhas pontilhadas, nome em letra de letreiro e um link "Agendar este" que já abre o WhatsApp com o serviço escrito. Nada de cartões iguais com ícone.
2. **Faixa "enquanto espera":** tira mostarda com a cerveja gelada e o café, como placa de balcão.
3. **Status "aberto agora"** no topo, calculado pelo horário real do briefing.
4. **Galeria do espaço em grade assimétrica** (foto alta + fotos largas), com legendas curtas tipo etiqueta.
5. **Barra fixa no celular** com o botão do WhatsApp ao alcance do polegar.

## Paleta (papel de cada cor)
| Variável | Cor | Papel |
|---|---|---|
| `--c-ink` | #14110F | Preto quente: fundo principal, texto sobre claro |
| `--c-ink-2` | #1E1915 | Superfície escura elevada (cabeçalho, caixas sobre o preto) |
| `--c-ink-3` | #2A231D | Bordas e divisórias no escuro |
| `--c-leather` | #6B3F24 | Couro: números, detalhes e títulos sobre o creme (7:1 no creme) |
| `--c-wood` | #A9764A | Madeira: linhas, filetes e detalhes grandes (só decorativo/texto grande) |
| `--c-mustard` | #E0A526 | Mostarda: SÓ ação e destaque (botões, links, status). 8,6:1 sobre o preto |
| `--c-mustard-dark` | #C48B14 | Hover do botão mostarda |
| `--c-cream` | #F3EADC | Texto principal no escuro |
| `--c-muted` | #BFB2A0 | Texto secundário no escuro (≈9:1) |
| `--c-paper` | #EFE6D8 | Fundo das seções claras (Como agendar, Sobre) |
| `--c-paper-2` | #E4D8C5 | Caixas e bordas sobre o creme |

Contraste: todos os pares de texto passam AA (texto normal ≥ 4,5:1). A madeira não é usada em texto pequeno.

## Tipografia
- **Títulos:** Big Shoulders Display (700/800), maiúsculas. Condensada, com cara de letreiro de fachada: forte e moderna, sem cair no vintage. Livre (OFL), com todos os acentos do português.
- **Texto:** Libre Franklin (400/500/600). Sóbria e aberta, legível em telas pequenas e com ar de bar de bairro, não de app. Livre (OFL), com acentos completos.
- Duas famílias, 2 pesos nos títulos e 3 no texto. Google Fonts com `display=swap` e preconnect.
- **Escala fluida (`clamp()`):** H1 `--fs-h1` 52→120px · H2 `--fs-h2` 40→72px · H3 `--fs-h3` 30→36px · H4 `--fs-h4` 28→32px · numeral dos passos 72→96px · lead `--fs-lead` 18→20px · texto `--fs-body` 16→17px · pequeno `--fs-small` 16px.
- **Entrelinha:** títulos 0,9–1; texto 1,6.
- **Largura de linha:** 48–62ch (45 a 75 caracteres) em leads, descrições e parágrafos.
- **Quebra:** `text-wrap: balance` em h1–h3 e `pretty` em parágrafos e listas.
- Rótulos em maiúsculas com `letter-spacing` 0,04–0,08em. Nenhum texto abaixo de 16px, inclusive no celular.

## Espaçamento (escala única)
`--s-1: 4px` · `--s-2: 8px` · `--s-3: 12px` · `--s-4: 16px` · `--s-5: 24px` · `--s-6: 32px` · `--s-7: 48px` · `--s-8: 64px` · `--s-9: 96px`
- Seções: `--s-8` vertical no celular, `--s-9` no computador.
- Laterais do container: `--s-4` no celular, `--s-6` no computador; largura máxima 1200px.
- Caixas/botões: padding mínimo `--s-4` no celular, `--s-5` no computador.
- Itens iguais sempre com `gap` da escala.

## Cantos
- `--r-sm: 4px` (botões, selos), `--r-md: 8px` (fotos e caixas). Cantos discretos: o clima é de balcão, não de app.

## Componentes
- **Botão primário:** fundo mostarda, texto preto, 600, altura mínima 48px, ícone do WhatsApp em SVG.
- **Botão secundário:** borda creme 1px, texto creme; no claro, borda e texto preto.
- **Linha de serviço:** número em couro/madeira + nome em letreiro + descrição + link "Agendar este →".
- **Passo (Como agendar):** numeral gigante em couro, título e texto curto, separados por filete.
- **Selo de status:** ponto mostarda + "Aberto agora · até 20h" / "Fechado agora · abre ...".
- **Galeria:** grade 2 colunas no celular, 12 colunas no computador, legendas em etiqueta escura com padding.
- **Mapa:** iframe do Google Maps com borda de madeira fina e caixa de informações ao lado.
- **Rodapé:** Instagram, endereço, horário, créditos das fotos e faixa "Site de demonstração".

## Fotos
Mesma série de luz quente de uma barbearia em São Paulo (Pexels, Th2city Santana), complementada por Unsplash (Redd Francisco, Joey Zhou) com tons de couro e luz âmbar. Um filtro leve e igual (`--photo-filter`) uniformiza o clima.

## Responsividade
Pensado em 375px primeiro; quebra em 768px (tablet) e 1024px (computador, testado em 1280px). Áreas de toque ≥ 44px.

## Movimento
GSAP 3.12 + ScrollTrigger por CDN (jsdelivr), em `script.js`; microinterações em CSS. Só `transform` e `opacity`. Easing `power3.out`, durações de 0,3 a 0,9s (exceto a foto do topo, 2,2s). Cada revelação roda uma vez (`once`).

**Segurança:** se o GSAP não carregar, nada é escondido (os estados iniciais são definidos pelo próprio JS). Com `prefers-reduced-motion: reduce`, nenhuma animação de GSAP roda (`gsap.matchMedia`) e as de CSS são desligadas. Ao terminar, `clearProps` devolve o controle do hover ao CSS.

| Seção | Animação |
|---|---|
| **Topo (impacto da página)** | Título sobe linha a linha por trás de uma máscara (0,9s, intervalo 0,14s). Foto entra com zoom de 1,2 para 1,1 e desce 4% ao rolar. Selo, chamada, botões e endereço sobem em sequência. Marca e botão do cabeçalho descem. A barra fixa do celular sobe por último. |
| **Serviços** | Rótulo, título e texto sobem juntos; as linhas do cardápio entram uma a uma (0,1s entre elas). Foto lateral sobe no computador. |
| **Faixa do bar (detalhe marcante)** | Uma cobertura preta recua da esquerda para a direita e "descobre" a placa mostarda; depois título e itens deslizam da esquerda. |
| **Como agendar** | Os 3 passos sobem em sequência e o numeral cresce com leve "mola" (`back.out`). Botão e horário entram por último. |
| **O espaço** | Cada foto sobe e a imagem assenta de escala 1,15 para 1 (1,2s). |
| **Sobre** | Foto entra pela esquerda com a imagem assentando; textos sobem; os 3 pontos deslizam em sequência. |
| **Onde fica** | Caixas de endereço e horário sobem em sequência; o mapa sobe por último. |
| **Rodapé** | Colunas sobem com atraso curto. |

**Microinterações (CSS, 0,3s):**
- Botões sobem 2px no hover e afundam no clique.
- Setas dos links andam 4px para a direita.
- Número do serviço dá um passo ao passar o mouse.
- Fotos da galeria e do "sobre" ganham zoom de 1,04.
- Ícone do Instagram gira de leve.
- Menu do computador: sublinhado mostarda que cresce da esquerda.
- Menu do celular: itens descem em sequência ao abrir.
- Ponto "aberto agora" pulsa em anel mostarda.
