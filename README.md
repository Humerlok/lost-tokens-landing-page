# ★ LOST TOKENS ★

> Você encontrou o que não deveria existir.

Landing page oficial do **Lost Tokens** — canal de vídeos caóticos criados por IA:
humor, terror, surrealismo e glitch, sem frase de efeito e sem explicação.
Só imagem, som e o desconforto de ter visto algo que não era para existir.

A página é uma homenagem à internet antiga dos anos 2000: letreiro rolante,
contador de visitas, livro de visitas, bordas em relevo, céu estrelado e
"em construção eterna" — tudo vestindo a identidade vaporwave/glitch do canal.

## Redes

| Rede      | Link                                             |
| --------- | ------------------------------------------------ |
| Instagram | https://www.instagram.com/lost_tokens            |
| YouTube   | https://www.youtube.com/@lost_tokens             |
| TikTok    | https://www.tiktok.com/@lost_tokens              |

> ⚠️ **TODO:** confirmar se os handles do YouTube e do TikTok são mesmo
> `@lost_tokens`. Se forem diferentes, corrigir em `index.html` e nesta tabela.

## Diretrizes do projeto

- **Apenas HTML5 e CSS.** Nada além disso.
- **Sem frameworks.** Nem CSS, nem JS, nem "só um CDNzinho".
- **Sem JavaScript por enquanto.** Se um dia entrar, entra com motivo —
  e o caos continua funcionando sem ele.
- **Visual caótico anos 2000:** marquee, blink, contador, guestbook,
  bordas `ridge`/`outset`, estrelas, scanlines.
- **Identidade visual do Lost Tokens:** roxo e magenta dominantes,
  verde ácido como acento, preto e creme; tipografia em caixa alta,
  inclinada e tecnológica.
- **Links de toda a rede** sempre atualizados na página: Instagram,
  YouTube e TikTok (e o que mais nascer do caos).

## Estrutura

```
.
├── index.html      # a página (HTML5 semântico, sem JS)
├── styles.css      # todo o visual: paleta, glitch, anos 2000
├── assets/         # imagens do projeto (logo, fundos, GIFs, ícones)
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

## Identidade visual

| Cor          | Hex       | Uso                              |
| ------------ | --------- | -------------------------------- |
| Roxo         | `#6a00ff` | dominante, sombras, gradientes   |
| Magenta      | `#ff00c8` | dominante, título, destaques     |
| Verde ácido  | `#b6ff00` | acento, avisos, contador         |
| Ciano        | `#01cdfe` | apoio glitch/vaporwave           |
| Preto        | `#050008` | fundo                            |
| Creme        | `#fff6e5` | texto                            |

## Roadmap (o caos, em ordem)

- [ ] Confirmar handles do YouTube e do TikTok
- [ ] Logo e imagens oficiais em `assets/`
- [ ] GIFs e selos "best viewed in 800x600" de verdade
- [ ] Página de vídeos em destaque / séries
- [ ] Publicar (GitHub Pages ou onde os tokens pousarem)

---

*© Lost Tokens — nenhum direito reservado, todos os tokens perdidos.*
*Questione a realidade.*
