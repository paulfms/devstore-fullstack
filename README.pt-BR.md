# DevStore

[English](./README.md) · **Português** · [Abrir a demonstração](https://paulfms.github.io/projeto-devstore-fullstack/)

## Sobre

A DevStore é uma vitrine de roupas feita com Next.js e TypeScript. A página inicial exibe três destaques de um catálogo com cinco produtos. Busque por `java` para encontrar um moletom que não aparece na vitrine, abra a página do produto, selecione um tamanho e clique em **Adicionar ao carrinho**. Abra **Cart** para consultar as quantidades e remover um tamanho. Adicionar o mesmo tamanho duas vezes aumenta a quantidade. Outros tamanhos aparecem em linhas separadas, e o cabeçalho conta os produtos distintos.

O projeto mostra como executar a mesma loja com uma API em Node.js ou como site estático no GitHub Pages. As duas versões usam o mesmo catálogo. O React mantém o carrinho em memória durante a navegação. Ao recarregar a página, o carrinho começa vazio.

## Capturas da aplicação em diferentes dispositivos

**Desktop · Vitrine de produtos em destaque**

![Vitrine no desktop com um moletom em destaque e dois produtos em cartões menores](./docs/screenshots/desktop-storefront.jpg)

| Tablet · Resultados da busca por “moletom” | Celular · Detalhes do produto após adicionar um moletom |
| --- | --- |
| ![Busca no tablet com quatro moletons organizados em duas colunas](./docs/screenshots/tablet-search.jpg) | ![Página do Moletom Java 2023 no celular com preço, botão de adicionar e contador do carrinho em um](./docs/screenshots/mobile-product.jpg) |

## Tecnologias e estrutura

O App Router do Next.js gera uma página para cada produto a partir do seu identificador na URL, o *slug*. O React cuida da busca e das interações com o carrinho, o TypeScript define os tipos de produto e de item do carrinho, e o Tailwind CSS adapta a interface ao tamanho da tela.

| Local | Responsabilidade |
| --- | --- |
| [Rotas da loja](./src/app/%28store%29) | Vitrine, detalhes do produto e resultados da busca. O termo pesquisado fica na URL, o que permite compartilhar a página de resultados. |
| [Catálogo](./public/api/products/catalog.json) e [acesso aos dados](./src/data) | IDs, slugs, preços, descrições e caminhos das imagens. As duas versões leem os mesmos cinco registros. |
| [API de produtos](./src/app/api/products) | Em Node.js, as rotas em `/api/products` oferecem listagem, destaques, busca e consulta por slug. No Pages, o navegador lê o catálogo estático e filtra os produtos pelo título. |
| [Componentes](./src/components) e [contexto do carrinho](./src/contexts/cart-context.tsx) | Cabeçalho, formulário de busca e botão de adicionar ao carrinho compõem a interface. O contexto mantém os itens durante a navegação entre as páginas da loja. |
| [Testes Cypress](./cypress/e2e) e [GitHub Actions](./.github/workflows) | Os testes de ponta a ponta cobrem a busca, a seleção de tamanho e o carrinho. A integração contínua verifica o código com ESLint, compila a aplicação e executa o Cypress. Outro workflow publica a versão estática a cada alteração na `main`. |

## Como testar localmente

Use Git e Node.js 24 com Corepack. O Corepack seleciona a versão do pnpm definida no projeto. Como o catálogo já está no repositório, você pode iniciar a aplicação sem configurar banco de dados ou credenciais de API.

```sh
git clone https://github.com/paulfms/projeto-devstore-fullstack.git
cd projeto-devstore-fullstack
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Abra a loja e busque por `java`. Para conferir a resposta do servidor à mesma consulta, abra o endereço da API de busca. [Loja local](http://localhost:3000/) · [API de busca local](http://localhost:3000/api/products/search?q=java)

**Executar as mesmas verificações da integração contínua.** Encerre o servidor de desenvolvimento com Ctrl+C e rode os comandos abaixo na pasta do projeto.

```sh
corepack pnpm lint
corepack pnpm build
corepack pnpm start
```

Mantenha o servidor de produção em execução na porta 3000. Em outro terminal, na mesma pasta, execute os testes de navegador.

```sh
corepack pnpm exec cypress run
```

Para gerar localmente a versão do GitHub Pages no macOS ou Linux, encerre o servidor e execute `corepack pnpm build:pages`. Os arquivos ficam em `out/`, e os caminhos do site usam o prefixo `/projeto-devstore-fullstack/`.
