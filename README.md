# Seminovos Rio Negro

Página de venda dos ônibus seminovos da Rio Negro Transportes. É HTML, CSS e JavaScript puro, sem etapa de build.

## Onde mexer

| O quê | Arquivo |
|---|---|
| WhatsApp, planilha de leads, Google Tag Manager, recesso e feriados | `assets/js/config.js` |
| Ônibus, preços, unidades e fotos | `assets/js/veiculos.js` |
| Textos da página | `index.html` |

Para tirar um ônibus do ar, mude `unidades` para `0` em `veiculos.js`.

As fotos de cada modelo ficam em `assets/img/fotos/<id>-<n>.webp`, com a miniatura em `<id>-<n>-mini.webp`. O recorte da vitrine fica em `assets/img/recorte/<id>.webp`.

## Ver no computador

Abra o `index.html` no navegador, ou rode um servidor local na pasta, por exemplo `npx serve`.

## Publicação

O projeto na Vercel está ligado a este repositório: cada push na `main` publica a página.
