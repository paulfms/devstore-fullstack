# DevStore

[Abrir a loja no GitHub Pages](https://paulfms.github.io/projeto-devstore-fullstack/)

A demonstração permite buscar os cinco produtos, abrir suas páginas e adicioná-los ao carrinho. O contador mostra quantos produtos diferentes foram adicionados durante a navegação.

## Execução local

Com Node.js 24, execute `corepack pnpm install --frozen-lockfile` e `corepack pnpm dev`. A loja e os endpoints em `/api/products` usam o catálogo do repositório.

## Publicação

A cada alteração na `main`, o GitHub Actions executa `corepack pnpm build:pages` e publica a pasta `out/`. Essa versão gera uma página para cada produto e faz a busca no navegador usando o arquivo estático `api/products/catalog.json`, a mesma fonte da API local. Para executar a versão com servidor, use `corepack pnpm build` e `corepack pnpm start`.
