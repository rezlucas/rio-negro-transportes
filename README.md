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

## Planilha de leads

O formulário grava cada pedido na planilha "Acompanhamento de leads" e abre o WhatsApp com as respostas escritas. Quem recebe é o Apps Script da própria planilha (função `doPost`). No `config.js` vão a URL do Web App (`leadEndpoint`), a chave do formulário (`leadChave`, no menu Rio Negro > Mostrar chave do formulário) e a tradução das respostas para as opções da aba Listas (`planilha`). Sem a URL, o formulário só abre o WhatsApp.

## Ver no computador

Abra o `index.html` no navegador, ou rode um servidor local na pasta, por exemplo `npx serve`.

## Publicação

O projeto na Vercel está ligado a este repositório: cada push na `main` publica a página.
