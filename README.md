# Dokmos Cosméticos — Vitrine demonstrativa

Vitrine estática responsiva, feita com HTML, CSS e JavaScript, sem bibliotecas externas. Inclui tema claro/escuro, catálogo, favoritos, sacola e solicitação de pedidos via WhatsApp. As imagens foram obtidas no catálogo público https://dokmoscosmeticos.com.br/ e o perfil indicado é https://www.instagram.com/dokmoscosmeticosoficial/.

## Publicar no Vercel

1. Extraia o ZIP (caso tenha recebido uma cópia).
2. Crie um repositório no GitHub e faça upload dos arquivos, incluindo a pasta `dist` e `vercel.json`.
3. Abra https://vercel.com/new, importe o repositório e selecione o preset **Other**.
4. A configuração declara a pasta de saída `dist`; não é necessário instalar dependências nem executar uma compilação.
5. Clique em Deploy.

Também é possível publicar via CLI do Vercel: `npx vercel --prod` (é necessário autenticar a conta Vercel).

## Desenvolvimento

Abra `dist/index.html` ou, da raiz do projeto, rode `python -m http.server 8000 --directory dist`.

Catálogo, preços e referências: `dist/catalog.js`. Validação dos dados: `dist/catalog-schema.js`. Slides e lógica da vitrine: `dist/app.js`. Layout: `dist/styles.css`. Conteúdo: `dist/index.html`.

## Antes de comercializar

A vitrine usa dados de demonstração de preço e não está ligada a pagamento, estoque ou logística. O usuário monta sua sacola, revisa o pedido e abre o WhatsApp para enviar a mensagem ao atendimento definido pelo responsável pela vitrine (número configurável em dist/app.js, no HTML e no rodapé). A mensagem não é enviada automaticamente; estoque, preço, entrega e pagamento são combinados pelo atendimento. Os cabeçalhos de segurança estão em vercel.json e a política de conteúdo básica também em index.html. Confirme os preços, os dados de atendimento e a permissão de uso público das imagens e marca antes de comercializar. Não cole chaves de API ou credenciais no código cliente.

## Editor local de produtos (sem login, sem servidor)

Abra `ferramentas/editor.html` no seu computador, a partir da pasta extraída do projeto. O editor carrega `dist/catalog.js` e permite acrescentar produtos, editar preços ilustrativos, organizar coleções, alterar descrições e ocultar itens do catálogo (banners e imagens editoriais são gerenciados separadamente). Para novas fotos, copie o arquivo para `dist/assets` e informe seu nome no editor. Salve cada item e clique em **Baixar catalog.js atualizado**. Substitua `dist/catalog.js` e faça um novo commit e push para atualizar o Vercel. O editor não publica dados nem oferece acesso administrativo remoto; fica fora da pasta pública `dist`. Não há controle de estoque ou autenticação.

A navegação por linhas e o gerenciamento local do catálogo foram implementados originalmente, com inspiração funcional no projeto público https://github.com/aubonee/Cosmetics_Brand_Shop. Não foram copiados código, login ou dados daquele projeto.

## Catálogo ampliado e experiência interativa

O catálogo contém 52 produtos, incluindo 37 adicionados com fotos das páginas de produto do fabricante. Consulte `fontes-catalogo.md` para as referências. Não houve consulta de valores reais: os preços permanecem ilustrativos. O perfil oficial do Instagram e seu Linktree orientaram a escolha de canais; a lista e as fotos dos novos produtos foram conferidas no site oficial.

A vitrine inclui carrossel automático com pausa, navegação por toque, animações leves que respeitam a preferência por movimento reduzido, busca instantânea com sugestões, prateleira de coleções, recomendações por preferência e faixa de preço e histórico local de produtos vistos. Nenhum dado é enviado para uma plataforma de análise. O cliente precisa enviar sua mensagem de consulta no WhatsApp, onde o atendimento confirma preço, estoque e entrega.
