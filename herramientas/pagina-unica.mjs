/**
 * Arma una página del sitio dentro de un solo archivo HTML: estilos, código,
 * logos, fuente y fotos quedan incrustados, sin depender de ningún servidor.
 *
 * Sirve para abrir el catálogo con doble clic, mandarlo por correo o subirlo a
 * cualquier lado tal cual. Se ejecuta desde la carpeta del proyecto:
 *
 *     node herramientas/pagina-unica.mjs            → pagina-unica.html (flores)
 *     node herramientas/pagina-unica.mjs navidad    → pagina-unica-navidad.html
 */
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const CARPETA = process.argv[2] || '.';
const PAGINA = join(RAIZ, CARPETA);
const TIPOS = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

/** Convierte un archivo del sitio en un data: URI, o null si no existe. */
function incrustar(rel) {
  const archivo = resolve(PAGINA, rel);
  if (!archivo.startsWith(resolve(RAIZ)) || !existsSync(archivo)) return null;
  return `data:${TIPOS[extname(archivo)]};base64,${readFileSync(archivo).toString('base64')}`;
}

const css = readFileSync(join(PAGINA, 'estilos.css'), 'utf8').replace(
  /url\("([^"]+)"\)/g,
  (entero, ruta) => (incrustar(ruta) ? `url("${incrustar(ruta)}")` : entero),
);

const html = readFileSync(join(PAGINA, 'index.html'), 'utf8');
const cabeza = html.slice(html.indexOf('<title>'), html.indexOf('</title>') + 8);
const cuerpo = html
  .slice(html.indexOf('<body>') + 6, html.indexOf('</body>'))
  .replace(/\s*<script[\s\S]*?<\/script>/g, '')
  .replace(/src="([^"]+)"/g, (entero, ruta) =>
    incrustar(ruta) ? `src="${incrustar(ruta)}"` : entero,
  );

let js = readFileSync(join(PAGINA, 'catalogo.js'), 'utf8');

// Los datos (productos.js o cestas.js) entran como constantes, con cada foto
// convertida en data: URI; las que falten quedan vacías para que la tarjeta
// muestre el marco "Próximamente" en vez de pedirle nada al servidor.
const datos = [];
for (const linea of js.matchAll(/^import \{([^}]+)\} from '(\.\/[^']+)';$/gm)) {
  const modulo = await import(pathToFileURL(join(PAGINA, linea[2])).href);
  for (const nombre of linea[1].split(',').map((n) => n.trim())) {
    const valor = modulo[nombre];
    const listo = Array.isArray(valor)
      ? valor.map((it) => (it && it.foto ? { ...it, foto: incrustar('img/' + it.foto) || '' } : it))
      : valor;
    datos.push(`const ${nombre} = ${JSON.stringify(listo, null, 1)};`);
  }
  js = js.replace(linea[0] + '\n', '');
}

js = js
  .replace(/const RUTA_FOTOS = '[^']*';/, 'const RUTA_FOTOS = "";')
  .replace(
    /const MARGARITA = '([^']*)';/,
    (entero, ruta) => `const MARGARITA = ${JSON.stringify(incrustar(ruta))};`,
  );

const salida = `${cabeza}
<style>
${css}
</style>
${cuerpo}
<script type="module">
${datos.join('\n')}
${js}
</script>
`;

const destino = join(RAIZ, CARPETA === '.' ? 'pagina-unica.html' : `pagina-unica-${CARPETA}.html`);
writeFileSync(destino, salida);
console.log(`Listo: ${destino} (${(salida.length / 1024).toFixed(0)} KB)`);
