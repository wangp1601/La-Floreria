/**
 * Arma el catálogo de Navidad a partir de cestas.js: el carrusel 3D, la
 * rejilla con todas las cestas y las preguntas frecuentes. Para cambiar
 * cestas, precios o fotos basta con editar cestas.js.
 */
import { cestas, tienda, preguntas } from './cestas.js';

const RUTA_FOTOS = 'img/';
const MARGARITA = '../img/isotipo-rosa.png';

const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Enlace de WhatsApp con el mensaje ya escrito. */
function enlaceWhatsapp(mensaje) {
  const url = new URL('https://api.whatsapp.com/send/');
  url.searchParams.set('phone', tienda.telefonoWhatsapp);
  url.searchParams.set('text', mensaje);
  url.searchParams.set('type', 'phone_number');
  url.searchParams.set('app_absent', '0');
  return url.toString();
}

const pedidoDeCesta = (cesta) =>
  enlaceWhatsapp(
    `¡Hola, La Florería! Quiero encargar la cesta: ${cesta.nombre} (${cesta.precio}).`,
  );

/** Foto de la cesta o, si todavía no está cargada, un marco de la marca. */
function crearMedia(cesta, clase) {
  const marco = document.createElement('div');
  marco.className = 'sinfoto';
  const flor = document.createElement('img');
  flor.src = MARGARITA;
  flor.alt = '';
  const texto = document.createElement('span');
  texto.textContent = 'Próximamente';
  marco.append(flor, texto);

  if (!cesta.foto) return marco;

  const img = document.createElement('img');
  img.className = clase;
  img.src = RUTA_FOTOS + cesta.foto;
  img.alt = cesta.nombre;
  img.loading = 'lazy';
  img.addEventListener('error', () => img.replaceWith(marco));
  return img;
}

function crearSello(cesta) {
  const sello = document.createElement('span');
  sello.className = 'sello';
  sello.textContent = `Cesta ${cesta.numero}`;
  return sello;
}

/** Lista de lo que trae la cesta. */
function crearIncluye(cesta) {
  const caja = document.createElement('div');
  if (!cesta.incluye || cesta.incluye.length === 0) return caja;

  const titulo = document.createElement('p');
  titulo.className = 'incluye__titulo';
  titulo.textContent = 'Incluye';
  caja.append(titulo);

  const lista = document.createElement('ul');
  lista.className = 'incluye__lista';
  for (const cosa of cesta.incluye) {
    const renglon = document.createElement('li');
    renglon.textContent = cosa;
    lista.append(renglon);
  }
  caja.append(lista);

  if (cesta.nota) {
    const nota = document.createElement('p');
    nota.className = 'incluye__nota';
    nota.textContent = cesta.nota;
    caja.append(nota);
  }
  return caja;
}

function crearPrecio(cesta, clase) {
  const precio = document.createElement('p');
  precio.className = clase;
  const monto = document.createElement('span');
  monto.className = 'precio__monto';
  monto.textContent = cesta.precio;
  const nota = document.createElement('span');
  nota.className = 'precio__nota';
  nota.textContent = 'Ref.';
  precio.append(monto, nota);
  return precio;
}

function crearBoton(cesta, texto) {
  const boton = document.createElement('a');
  boton.className = 'boton';
  boton.href = pedidoDeCesta(cesta);
  boton.target = '_blank';
  boton.rel = 'noopener noreferrer';
  boton.textContent = texto;
  return boton;
}

/* ------------------------------------------------------------------ */
/* Carrusel 3D                                                         */
/* ------------------------------------------------------------------ */

const coverflow = document.getElementById('coverflow');
const pista = document.getElementById('pista');
const puntos = document.getElementById('puntos');
const total = cestas.length;
let activo = 0;

const diapos = cestas.map((cesta, i) => {
  const diapo = document.createElement('div');
  diapo.className = 'diapo';
  diapo.append(crearMedia(cesta, 'diapo__foto'), crearSello(cesta));

  const pie = document.createElement('div');
  pie.className = 'diapo__pie';
  pie.textContent = cesta.nombre;
  const precio = document.createElement('b');
  precio.textContent = cesta.precio;
  pie.append(precio);
  diapo.append(pie);

  diapo.addEventListener('click', () => {
    if (Date.now() - finArrastre < 250) return;
    if (i !== activo) ir(i);
  });
  return diapo;
});
pista.append(...diapos);

const bolitas = cestas.map((cesta, i) => {
  const punto = document.createElement('button');
  punto.type = 'button';
  punto.className = 'punto';
  punto.setAttribute('aria-label', cesta.nombre);
  punto.addEventListener('click', () => ir(i));
  return punto;
});
puntos.append(...bolitas);
// Con una sola cesta los puntos y las flechas no dicen nada.
if (total < 2) {
  puntos.hidden = true;
  document.getElementById('anterior').hidden = true;
  document.getElementById('siguiente').hidden = true;
}

/** Distancia circular de una diapositiva a la que está activa. */
function separacion(i) {
  let o = i - activo;
  if (o > total / 2) o -= total;
  if (o < -total / 2) o += total;
  return o;
}

function pintar(arrastre = 0) {
  const ancho = diapos[0].offsetWidth || 260;
  const paso = ancho * 0.56;
  diapos.forEach((diapo, i) => {
    const o = separacion(i) + arrastre;
    const abs = Math.abs(o);
    diapo.style.transform =
      `translate(-50%, -50%) translateX(${o * paso}px) translateZ(${-abs * 150}px) ` +
      `rotateY(${-o * 34}deg) scale(${Math.max(0.55, 1 - abs * 0.07)})`;
    diapo.style.opacity = abs <= 1 ? '1' : String(Math.max(0, 1 - (abs - 1) * 0.42));
    diapo.style.zIndex = String(100 - Math.round(abs * 10));
    diapo.style.pointerEvents = abs > 2.6 ? 'none' : 'auto';
    diapo.classList.toggle('diapo--activa', i === activo);
  });
}

const ficha = {
  contador: document.getElementById('contador'),
  nombre: document.getElementById('fichaNombre'),
  incluye: document.getElementById('fichaIncluye'),
  precio: document.getElementById('fichaPrecio'),
  boton: document.getElementById('fichaBoton'),
};

function pintarFicha() {
  const cesta = cestas[activo];
  ficha.contador.textContent =
    total > 1
      ? `Cesta ${cesta.numero} · ${String(activo + 1).padStart(2, '0')} / ${total}`
      : `Cesta ${cesta.numero}`;
  ficha.nombre.textContent = cesta.nombre;
  ficha.incluye.replaceChildren(crearIncluye(cesta));
  ficha.precio.textContent = cesta.precio;
  ficha.boton.href = pedidoDeCesta(cesta);
  bolitas.forEach((punto, i) => punto.classList.toggle('punto--activo', i === activo));
}

function ir(i) {
  activo = ((i % total) + total) % total;
  pintar();
  pintarFicha();
}

document.getElementById('anterior').addEventListener('click', () => ir(activo - 1));
document.getElementById('siguiente').addEventListener('click', () => ir(activo + 1));

coverflow.tabIndex = 0;
coverflow.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowLeft') ir(activo - 1);
  if (evento.key === 'ArrowRight') ir(activo + 1);
});

/* Arrastre con el dedo o el ratón. */
let inicioX = null;
let punteroId = null;
let arrastrando = false;
let arrastre = 0;
let finArrastre = 0;

const pasoEnPx = () => (diapos[0].offsetWidth || 260) * 0.56;

coverflow.addEventListener('pointerdown', (evento) => {
  if (evento.button !== undefined && evento.button !== 0) return;
  if (evento.target.closest('.flecha')) return;
  detenerSolo();
  inicioX = evento.clientX;
  punteroId = evento.pointerId;
  arrastre = 0;
  arrastrando = false;
});

coverflow.addEventListener('pointermove', (evento) => {
  if (inicioX === null) return;
  const recorrido = inicioX - evento.clientX;
  if (!arrastrando) {
    if (Math.abs(recorrido) < 6) return;
    arrastrando = true;
    coverflow.setPointerCapture(punteroId);
    diapos.forEach((d) => d.classList.add('diapo--arrastrando'));
  }
  arrastre = Math.max(-2, Math.min(2, recorrido / pasoEnPx()));
  pintar(arrastre);
});

function soltar() {
  if (inicioX === null) return;
  inicioX = null;
  if (!arrastrando) return;
  arrastrando = false;
  finArrastre = Date.now();
  diapos.forEach((d) => d.classList.remove('diapo--arrastrando'));
  if (Math.abs(arrastre) > 0.3) {
    const salto = Math.round(arrastre) || Math.sign(arrastre);
    ir(activo + salto);
  } else {
    pintar();
  }
  arrastre = 0;
}

coverflow.addEventListener('pointerup', soltar);
coverflow.addEventListener('pointercancel', soltar);

/* El carrusel avanza solo hasta que alguien lo toca. */
let solo = null;
let aLaVista = true;
function detenerSolo() {
  if (solo) {
    clearInterval(solo);
    solo = null;
  }
}
if (!menosMovimiento && total > 1) {
  solo = setInterval(() => {
    if (!document.hidden && aLaVista) ir(activo + 1);
  }, 5000);
  coverflow.addEventListener('mouseenter', detenerSolo);
  coverflow.addEventListener('click', detenerSolo);
  puntos.addEventListener('click', detenerSolo);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; }, { threshold: 0.25 })
      .observe(coverflow);
  }
}

window.addEventListener('resize', () => pintar());

/* ------------------------------------------------------------------ */
/* Rejilla con todas las cestas                                        */
/* ------------------------------------------------------------------ */

function crearTarjeta(cesta, i) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';

  const foto = document.createElement('button');
  foto.type = 'button';
  foto.className = 'tarjeta__foto';
  foto.setAttribute('aria-label', `Ver ${cesta.nombre} en grande`);
  foto.append(crearMedia(cesta, ''), crearSello(cesta));
  foto.addEventListener('click', () => {
    detenerSolo();
    ir(i);
    coverflow.scrollIntoView({ behavior: menosMovimiento ? 'auto' : 'smooth', block: 'center' });
  });
  tarjeta.append(foto);

  const cuerpo = document.createElement('div');
  cuerpo.className = 'tarjeta__cuerpo';

  const titulo = document.createElement('h3');
  titulo.className = 'tarjeta__titulo';
  titulo.textContent = cesta.nombre;
  cuerpo.append(titulo, crearIncluye(cesta), crearPrecio(cesta, 'tarjeta__precio'));
  cuerpo.append(crearBoton(cesta, 'Encargar cesta'));

  tarjeta.append(cuerpo);
  return tarjeta;
}

document.getElementById('grid').replaceChildren(...cestas.map(crearTarjeta));

/* ------------------------------------------------------------------ */
/* Preguntas frecuentes y enlaces sueltos                              */
/* ------------------------------------------------------------------ */

document.getElementById('faq').replaceChildren(
  ...preguntas.map(({ pregunta, respuesta }) => {
    const caja = document.createElement('div');
    caja.className = 'faq__caja';
    const p = document.createElement('p');
    p.className = 'faq__pregunta';
    p.textContent = pregunta;
    const r = document.createElement('p');
    r.className = 'faq__respuesta';
    r.textContent = respuesta;
    caja.append(p, r);
    return caja;
  }),
);

document.getElementById('whatsappGeneral').href = enlaceWhatsapp(
  '¡Hola, La Florería! Quiero encargar una cesta navideña.',
);
document.getElementById('whatsappCorporativo').href = enlaceWhatsapp(
  '¡Hola, La Florería! Quiero cotizar cestas navideñas corporativas.',
);

ir(0);
