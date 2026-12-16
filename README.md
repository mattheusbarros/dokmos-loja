# Dokmos Cosméticos — Vitrine demonstrativa

Loja estática responsiva, feita com HTML, CSS e JavaScript, sem bibliotecas externas. As imagens foram obtidas no catálogo público https://dokmoscosmeticos.com.br/ e o perfil indicado é https://www.instagram.com/dokmoscosmeticosoficial/.

## Publicar no Vercel

1. Extraia o ZIP (caso tenha recebido uma cópia).
2. Crie um repositório no GitHub e faça upload dos arquivos, incluindo a pasta `dist` e `vercel.json`.
3. Abra https://vercel.com/new, importe o repositório e selecione o preset **Other**.
4. A configuração declara a pasta de saída `dist`; não é necessário instalar dependências nem executar uma compilação.
5. Clique em Deploy.

Também é possível publicar via CLI do Vercel: `npx vercel --prod` (é necessário autenticar a conta Vercel).

## Desenvolvimento

Abra `dist/index.html` ou, da raiz do projeto, rode `python -m http.server 8000 --directory dist`.

Catálogo, preços, referências e slides: `dist/app.js`. Layout: `dist/styles.css`. Conteúdo: `dist/index.html`.

## Antes de comercializar

A vitrine usa dados de demonstração de preço e não está ligada a pagamento, estoque ou logística. O usuário monta sua sacola, copia o pedido e consulta os canais oficiais. Substitua os preços e dados de atendimento por informações comerciais autorizadas. Confirme também a permissão de uso público das imagens e marca.
