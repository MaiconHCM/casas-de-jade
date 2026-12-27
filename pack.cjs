// node pack.cjs - empacota a versão para abrir diretamente no navegador.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const output = path.join(__dirname, 'dist', 'Casas-de-Jade.html');
const images = new Map();

function dataUrl(name) {
  if (!images.has(name)) {
    const raw = fs.readFileSync(path.join(__dirname, name));
    images.set(name, 'data:image/webp;base64,' + raw.toString('base64'));
  }
  return images.get(name);
}

// Callbacks preservam textos como $&, $1 e $` dentro do código incorporado.
const html = read('index.html')
  .replace(/<link\s+rel=["']stylesheet["']\s+href=["'](?:\.\/)?([\w.-]+\.css)["']\s*\/?\s*>/gi,
    (_, file) => '<style>\n' + read(file) + '\n</style>')
  .replace(/<script\s+src=["'](?:\.\/)?([\w.-]+\.js)["']\s*>\s*<\/script>/gi,
    (_, file) => {
      // O analisador de HTML reconhece o fim da tag até em literais JS.
      const code = read(file).replace(/<\/script\b/gi, tag => '<\\' + tag.slice(1));
      return '<script>\n' + code + '\n</script>';
    })
  .replace(/assets\/(?:retratos|vale|cenas|yun)\.webp/g, dataUrl);

if (/<script\b[^>]*\bsrc\s*=|<link\b[^>]*\brel=["']stylesheet["']/i.test(html)) {
  throw new Error('Ainda existem scripts ou estilos externos. Verifique index.html.');
}
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, html);
console.log('Criado', output, '(' + Buffer.byteLength(html) + ' bytes)');
