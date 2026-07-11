const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const pages = fs.readdirSync(projectRoot).filter((file) => file.endsWith('.html'));
let hasError = false;

function report(page, message) {
  hasError = true;
  console.error(`${page}: ${message}`);
}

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
  headingLevels.forEach((level, index) => {
    if (index > 0 && level > headingLevels[index - 1] + 1) {
      report(page, `salto na hierarquia de títulos: h${headingLevels[index - 1]} para h${level}`);
    }
  });
}

pages.forEach((page) => {
  const html = fs.readFileSync(path.join(projectRoot, page), 'utf8');
  const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

  [...new Set(duplicateIds)].forEach((id) => report(page, `id duplicado: #${id}`));

  const references = [...html.matchAll(/\s(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1].split('#')[0].split('?')[0])
    .filter(isLocalAsset);

  references.forEach((reference) => {
    const localReference = reference.replace(/^[\\/]+/, '');
    const filePath = path.resolve(projectRoot, localReference);
    if (!filePath.startsWith(projectRoot + path.sep) || !fs.existsSync(filePath)) {
      report(page, `referência local inexistente: ${reference}`);
    }
  });

  validateAccessibility(page, html);
});

if (hasError) process.exit(1);

console.log(`Validação concluída: ${pages.length} páginas sem ids duplicados ou referências locais quebradas.`);
