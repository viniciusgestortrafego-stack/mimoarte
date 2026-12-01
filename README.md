# Mimos & Art: landing page

Site estático (HTML, CSS e JS, sem build) da **Mimos & Art®**, especializada em brindes e papelaria personalizada.

## Ver localmente
Abra o `index.html` no navegador, ou rode:

```bash
python3 -m http.server 8080
```

## Onde editar

| O quê | Arquivo |
|---|---|
| 3 portfólios (nome, link do PDF, foto destaque, produto, "a partir de R$") | `assets/js/portfolios.js` |
| Produtos em destaque e as 4 fotos da faixa do topo | `assets/js/produtos.js` |
| Fotos | `assets/img/produtos/` |
| PDFs dos portfólios | `portfolios/` |
| Textos das seções | `index.html` |
| Cores e fontes | variáveis no início de `assets/css/styles.css` |

Preço: use um número (`aPartirDe: 24.9`), que aparece como "R$ 24,90". Com `null`, aparece "R$ —".

## Identidade
Cores do guia da marca: dourado `#C89236`, terracota `#B96F5E`, marrom `#76563E`, creme `#F7EFE5` e marfim `#FFF9F0`. **Sem vermelho.**
Fontes: Allura (destaques cursivos), Lora (texto) e Nunito Sans (interface).
A logo é usada como imagem, e o lettering não é recriado com texto digitado. Quando o SVG vetorial ficar pronto, substitua os arquivos em `assets/img/`.

## Publicar
Qualquer hospedagem estática serve, como a Vercel: importe o repositório, sem framework e sem comando de build.
