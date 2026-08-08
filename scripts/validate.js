const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const outputDirectory = path.join(projectRoot, 'dist');

function findGeneratedPages(directory = outputDirectory, relativePath = '') {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return findGeneratedPages(path.join(directory, entry.name), path.join(relativePath, entry.name));
    }
    return entry.name.endsWith('.html') ? [path.join(relativePath, entry.name)] : [];
  });
}

let hasError = false;

function report(page, message) {
  hasError = true;
  console.error(`${page}: ${message}`);
}

if (!fs.existsSync(outputDirectory)) {
  report('dist', 'diretório de build inexistente; execute npm run build antes da validação');
}

const pages = fs.existsSync(outputDirectory) ? findGeneratedPages() : [];

function isLocalAsset(reference) {
  return reference
    && !reference.startsWith('#')
    && !reference.startsWith('//')
    && !/^[a-z][a-z\d+.-]*:/i.test(reference);
}

function hasAttribute(attributes, name) {
  return new RegExp(`\\b${name}(?:\\s*=|\\s|$)`, 'i').test(attributes);
}

function getAttribute(attributes, name) {
  return attributes.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1];
}

function textContent(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
}

function validateAccessibility(page, html) {
  [...html.matchAll(/<img\b([^>]*)>/gi)].forEach((match) => {
    if (!hasAttribute(match[1], 'alt')) report(page, 'imagem sem atributo alt');
  });

  [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)].forEach((match) => {
    const attributes = match[1];
    if (!hasAttribute(attributes, 'aria-label')
      && !hasAttribute(attributes, 'aria-labelledby')
      && !textContent(match[2])) {
      report(page, 'botão sem nome acessível');
    }
  });

  [...html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)].forEach((match) => {
    const attributes = match[2];
    const type = getAttribute(attributes, 'type');
    const id = getAttribute(attributes, 'id');
    const hasAccessibleName = hasAttribute(attributes, 'aria-label')
      || hasAttribute(attributes, 'aria-labelledby')
      || (id && new RegExp(`<label\\b[^>]*\\bfor=["']${id}["']`, 'i').test(html));

    if (type !== 'hidden' && !hasAccessibleName) {
      report(page, `campo sem label acessível${id ? `: #${id}` : ''}`);
    }
  });

  const headingLevels = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((match) => Number(match[1]));
  const h1Count = headingLevels.filter((level) => level === 1).length;
  if (!page.startsWith('admin') && h1Count !== 1) report(page, `expected exactly one h1; found: ${h1Count}`);

  headingLevels.forEach((level, index) => {
    if (index > 0 && level > headingLevels[index - 1] + 1) {
      report(page, `salto na hierarquia de títulos: h${headingLevels[index - 1]} para h${level}`);
    }
  });
  [...html.matchAll(/<a\b([^>]*)>/gi)].forEach((match) => {
    const attributes = match[1];
    if (getAttribute(attributes, 'target') === '_blank' && !/\brel=["'][^"']*\bnoopener\b/i.test(attributes)) {
      report(page, 'link com target="_blank" sem rel="noopener"');
    }
  });
}

function validatePosts() {
  const postsDirectory = path.join(projectRoot, 'src', 'posts');
  if (!fs.existsSync(postsDirectory)) {
    report('posts', 'diretório src/posts inexistente');
    return;
  }

  const requiredFields = ['title', 'description', 'slug', 'date', 'author', 'category', 'image', 'imageAlt'];
  const slugs = new Set();
  const indexHtml = fs.existsSync(path.join(projectRoot, 'insights.html'))
    ? fs.readFileSync(path.join(projectRoot, 'insights.html'), 'utf8')
    : '';

  fs.readdirSync(postsDirectory).filter((file) => file.endsWith('.md')).forEach((file) => {
    const post = fs.readFileSync(path.join(postsDirectory, file), 'utf8');
    const frontMatter = post.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
    if (!frontMatter) {
      report(`posts/${file}`, 'front matter ausente');
      return;
    }

    const data = Object.fromEntries([...frontMatter[1].matchAll(/^([\w]+):\s*["']?([^\r\n"']*)/gm)]
      .map((match) => [match[1], match[2].trim()]));
    requiredFields.forEach((field) => {
      if (!data[field]) report(`posts/${file}`, `campo obrigatório ausente: ${field}`);
    });

    if (data.slug) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
        report(`posts/${file}`, `slug inválido: ${data.slug}`);
      }
      if (slugs.has(data.slug)) report(`posts/${file}`, `slug duplicado: ${data.slug}`);
      slugs.add(data.slug);

      const outputPath = path.join(projectRoot, 'insights', data.slug, 'index.html');
      if (!fs.existsSync(outputPath)) report(`posts/${file}`, 'página do post não foi gerada');
      if (!indexHtml.includes(`/insights/${data.slug}/`)) {
        report(`posts/${file}`, 'post não aparece na listagem de Insights');
      }
    }

    if (data.date && Number.isNaN(Date.parse(data.date))) {
      report(`posts/${file}`, `data inválida: ${data.date}`);
    }
    if (data.image) {
      const imagePath = path.resolve(projectRoot, data.image.replace(/^[/\\]+/, ''));
      if (!fs.existsSync(imagePath)) report(`posts/${file}`, `imagem inexistente: ${data.image}`);
    }
  });
}

pages.forEach((page) => {
  const html = fs.readFileSync(path.join(outputDirectory, page), 'utf8');
  const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

  [...new Set(duplicateIds)].forEach((id) => report(page, `id duplicado: #${id}`));

  const references = [...html.matchAll(/\s(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1].split('#')[0].split('?')[0])
    .filter(isLocalAsset);

  references.forEach((reference) => {
    const localReference = reference.replace(/^[\\/]+/, '');
    const filePath = path.resolve(outputDirectory, localReference);
    const isValid = filePath.startsWith(outputDirectory) && (
      fs.existsSync(filePath) ||
      fs.existsSync(path.join(filePath, 'index.html')) ||
      fs.existsSync(`${filePath}.html`)
    );
    if (!isValid) {
      report(page, `referência local inexistente: ${reference}`);
    }
  });

  validateAccessibility(page, html);
});

if (fs.existsSync(path.join(projectRoot, 'src', 'posts'))) validatePosts();

if (hasError) process.exit(1);

console.log(`Validação concluída: ${pages.length} páginas sem ids duplicados ou referências locais quebradas.`);
