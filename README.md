# Tâmara Esfiharia e Café (site de demonstração)

Site só com front-end: HTML, CSS e JavaScript simples. Não precisa instalar nada.

## Como abrir
Dê dois cliques em `index.html`.

## Estrutura
```
restaurante-demo/
├── index.html        apresentação
├── cardapio.html     cardápio com pedido pelo WhatsApp
├── avaliacoes.html   avaliações (fictícias)
├── css/
│   └── style.css     cores, fontes e layout
├── js/
│   └── main.js       menu, cardápio, pedido e filtro
└── assets/
    └── img/          logo e imagens de exemplo (.svg)
```

## O que trocar para um cliente real
- Fotos: coloque as fotos em `assets/img/` e troque o nome no `src` das tags `<img>` de `index.html`.
  A foto da capa é trocada em `css/style.css`, na regra `.capa`.
- Itens e preços do cardápio: lista `itens` no começo de `js/main.js`.
- Número do WhatsApp: troque `5511900000000` em `js/main.js` (código do país + DDD + número).
- Cores: no começo de `css/style.css`.
