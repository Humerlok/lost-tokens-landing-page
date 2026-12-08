# ★ LOST TOKENS ★

> Você encontrou o que não deveria existir.

## LOST TOKENS `[ DIGITAL CHAOS ]`

**O LADO ABSURDO DA REALIDADE** — o conceito completo da marca (personalidade,
paleta com distribuição, elementos recorrentes, logo, perfil, banner com área
segura, marca d'água, thumbnails, vinheta, programas arquivados e princípios)
está no [Documento Mestre](CONCEITO.md).

Landing page oficial do **Lost Tokens** — um canal de vídeos absurdos,
surrealistas e imprevisíveis, que explora o lado mais estranho da
criatividade digital. Sem frase de efeito e sem explicação: só imagem, som
e o desconforto de ter visto algo que não era para existir.

A página é uma homenagem à internet antiga dos anos 2000: letreiro rolante,
contador de visitas, livro de visitas, bordas em relevo, céu estrelado e
"em construção eterna" — tudo vestindo a identidade vaporwave/glitch do canal.

## Redes

| Rede      | Link                                             |
| --------- | ------------------------------------------------ |
| Instagram | https://www.instagram.com/lost_tokens            |
| YouTube   | https://www.youtube.com/@Lost_Tokens             |
| TikTok    | https://www.tiktok.com/@lost.tokens              |


## Diretrizes do projeto

- **Sem frameworks.** Nem CSS, nem JS, nem "só um CDNzinho".
- **JavaScript liberado a partir de 2026-12-07** (decisão do Renan),
  ainda sem frameworks: um `script.js` enxuto, como melhoria progressiva —
  a página continua inteira sem ele, só menos assombrada.

### O que o JavaScript faz hoje

- **Boot da transmissão:** overlay de TV antiga ("procurando sinal..."),
  uma vez por sessão, some sozinho ou ao clicar/teclar; nunca aparece
  para quem prefere menos movimento
- **Caça aos tokens:** 5 tokens ★ escondidos pela página, placar no hero,
  beep sintetizado via WebAudio e progresso salvo no navegador
- **Controle de intensidade do caos:** slider que ajusta saturação, hue,
  velocidade das animações e força do glitch em tempo real
  (de "sinal limpo (suspeito)" a "COLAPSO TOTAL"), valor persistido
- **Livro de visitas funcional:** formulário com validação, recados
  salvos no navegador e texto do usuário sempre escapado
- **Transmissões clicáveis:** modal acessível (Esc, clique fora, foco)
  com a thumb grande, a descrição do formato e link para o Instagram
- **Revelação ao rolar, menu destacando a seção atual e rastro de
  faíscas no cursor** (só desktop com ponteiro fino)
- Contador de visitas, relógio da transmissão, glitch ocasional na
  tagline e status instável do sinal, da primeira leva
- **Medidas sempre dinâmicas no CSS:** `rem`, `em`, `%`, `vw`/`dvh` e
  `clamp()` — nada de `px` fixo, para o layout respirar com a tela e com
  o tamanho de fonte do usuário.
- **Compatibilidade com mobile:** layout fluido, grade que quebra sozinha,
  imagens e vídeo com largura máxima de 100%, alvos de toque grandes e
  nada de rolagem lateral.
- **Visual caótico anos 2000:** marquee, blink, contador, guestbook,
  bordas `ridge`/`outset`, estrelas, scanlines.
- **Identidade visual oficial do Lost Tokens** (prancha em
  `assets/identidade-visual-lost-tokens.png`): paleta, tipografia e
  elementos da marca conforme a seção abaixo.
- **Links de toda a rede** sempre atualizados na página: Instagram,
  YouTube e TikTok (e o que mais nascer do caos).

## Estrutura

```
.
├── index.html      # a página (HTML5 semântico)
├── CONCEITO.md     # Documento Mestre de identidade e conceito
├── script.js       # JS enxuto, sem frameworks (melhoria progressiva)
├── styles.css      # todo o visual: paleta, glitch, anos 2000
├── assets/         # imagens do projeto (logo, fundos, GIFs, ícones)
│   ├── identidade-visual-lost-tokens.png   # prancha oficial (original)
│   ├── identidade-visual-lost-tokens.webp  # versão leve usada na página
│   ├── banner-lost-tokens.png/.webp        # banner largo do topo da página
│   ├── arte-chave-lost-tokens.png/.webp    # arte principal 16:9
│   ├── emblema-lost-tokens.png/.webp       # emblema circular (favicon)
│   ├── logo-galinha-lost-tokens.png/.webp  # logo horizontal com a galinha
│   ├── vinheta-lost-tokens.mp4             # vinheta oficial de 7s
│   ├── fundo-cosmico.webp                  # fundo gerado da página
│   ├── divisor-neon.webp                   # divisor gerado (OVNI + vaca)
│   ├── selo-em-construcao.webp              # selo gerado da galinha
│   ├── icone-{instagram,youtube,tiktok}.webp  # botões personalizados
│   ├── thumb-{saxofonista,corredor-infinito,galinha-abduzida}.webp
│   ├── cursor-lost-tokens.png              # cursor personalizado 32x32
│   └── referencias/                        # referências visuais coletadas
│   └── README.md   # convenções dos arquivos de imagem
└── README.md       # este arquivo
```

## Como rodar

É HTML puro, então o jeito mais simples é abrir o `index.html` no navegador.

Para servir localmente (recomendado quando as imagens de `assets/` entrarem):

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## Identidade visual oficial

![Prancha de identidade visual do Lost Tokens](assets/identidade-visual-lost-tokens.webp)

### Paleta de cores (oficial)

| Cor             | Hex       | Uso       |
| --------------- | --------- | --------- |
| Roxo Elétrico   | `#8A00FF` | principal |
| Magenta Neon    | `#FF00C8` | destaque  |
| Verde Ácido     | `#39FF14` | acento    |
| Creme           | `#E8DBBF` | contraste |
| Preto Profundo  | `#0B0812` | fundo     |

### Tipografia (uso recomendado)

- **Títulos e destaques:** Anton / Bebas Neue — impacto e legibilidade
- **Textos e apoio:** FiraCode Nerd Font / Meslo Nerd Font — técnico e digital

Na página, as fontes entram como pilha com fallbacks locais
(`"Anton", "Bebas Neue", "Arial Black", ...`), sem carregar fonte externa,
para manter a diretriz de só HTML5 + CSS. Se um dia decidirmos embutir as
fontes em `assets/` com `@font-face`, continua sendo só CSS.

### Elementos da marca

Smiley `X X`, vaca abduzida, OVNI, pirâmides e linhas de velocidade —
com a estátua grega de óculos pixelados e a galinha de óculos como
personagens centrais. Assinatura: **LOST TOKENS `[ DIGITAL CHAOS ]`**.

## Roadmap (o caos, em ordem)

- [x] Handles das redes confirmados (Instagram, YouTube e TikTok)
- [x] Prancha de identidade visual oficial em `assets/`
- [x] Banner, arte-chave, emblema circular e logo da galinha em `assets/`
- [ ] Foto de perfil e marca d'água `LT` recortadas da prancha
- [x] Selos 88x31 em CSS puro ("melhor em 800x600" e amigos)
- [x] Seção de transmissões/formatos com thumbnails geradas
- [x] Menu interno, cursor personalizado e paleta em HTML legível no mobile
- [x] Evolução com JavaScript: boot, caça aos tokens, slider de caos,
  livro de visitas funcional, modal das transmissões, faíscas
- [ ] GIFs animados de verdade
- [ ] Publicar (GitHub Pages ou onde os tokens pousarem)

---

*© Lost Tokens — nenhum direito reservado, todos os tokens perdidos.*
*Questione a realidade.*
