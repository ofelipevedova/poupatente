# Poupatente

Site estático gerado com [Eleventy](https://www.11ty.dev/). Os templates ficam em `src/` e o HTML pronto para publicação é gerado na raiz do projeto.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run validate
```

- `npm run dev`: inicia o servidor local com recarregamento automático.
- `npm run build`: gera as páginas HTML prontas na raiz.
- `npm run validate`: gera o site e verifica referências locais e IDs duplicados.

## Estrutura

```text
src/              páginas-fonte e componentes Nunjucks compartilhados
assets/           imagens e arquivos estáticos
css/              estilos da interface
js/               comportamento e animações
scripts/          automações de build e validação
*.html            páginas HTML geradas e publicáveis
```

O `<head>`, o cabeçalho e o rodapé são centralizados em `src/_includes/`. Cada página-fonte informa somente os seus metadados e dependências específicas no front matter.

## Automação

Quando o repositório estiver no GitHub, o workflow `.github/workflows/quality.yml` executará `npm ci` e `npm run validate` em cada push e pull request.
