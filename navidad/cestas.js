/**
 * Cestas Navideñas de La Florería Lechería.
 *
 * Esto es lo único que hay que tocar para actualizar el catálogo de Navidad.
 * Cada cesta es un bloque entre llaves { } separado por una coma.
 *
 *   numero   El número de la cesta, como se ve en el sello: '01', '02'...
 *   nombre   Título de la cesta.
 *   precio   Texto libre: '$75', 'Desde $50'... (en la tarjeta se lee "REF.")
 *   incluye  Lista de lo que trae. Cada renglón entre comillas y con coma.
 *   foto     Nombre del archivo dentro de la carpeta navidad/img/.
 *   nota     Línea opcional debajo de la lista (aclaratorias, variaciones).
 *
 * Para quitar una cesta del catálogo basta con borrar su bloque.
 */
export const cestas = [
  {
    numero: '01',
    nombre: 'Dulce Noel',
    precio: '$75',
    incluye: [
      'Botella mini de vino',
      'Pirulin Bites de chocolate y avellana',
      'KitKat',
      'Noel de chocolate',
      'Bastón de caramelo',
      'Chocolates surtidos',
      'Follaje navideño natural y piña de pino',
      'Caja decorada de la casa',
    ],
    foto: 'cesta-01.jpg',
    nota: '',
  },
  {
    numero: '02',
    nombre: 'Detalle de Noel',
    precio: '$80',
    incluye: [
      'Botella de ponche crema',
      'Ferrero Rocher',
      'Galletas de mantequilla en caja de árbol',
      'Lata de galletas',
      'Pasitas',
      'Bastones de caramelo',
      'Follaje navideño natural, piñas de pino y bayas rojas',
      'Cajón blanco con lazo vino',
    ],
    foto: 'cesta-10.jpg',
    nota: '',
  },
  {
    numero: '03',
    nombre: 'Cajón Navideño',
    precio: '$110',
    incluye: [
      'Globo Feliz Navidad',
      'Santa de peluche',
      'Chocolates Noel',
      'Galletas navideñas en casita',
      'Caja de dulces en forma de árbol',
      'Bastones de caramelo',
      'Follaje navideño natural',
      'Cajón de madera con lazo',
    ],
    foto: 'cesta-03.jpg',
    nota: '',
  },
  {
    numero: '04',
    nombre: 'Bandeja Dulce',
    precio: '$110',
    incluye: [
      'Botella mini de vino',
      'Galletas navideñas Noel',
      'Nutella',
      'Gayetas surtidas',
      'Muñeco de nieve',
      'Pasitas',
      'Bastones de caramelo',
      'Follaje navideño natural y piñas de pino',
      'Bandeja con lazo verde',
    ],
    foto: 'cesta-04.jpg',
    nota: '',
  },
  {
    numero: '05',
    nombre: 'Nochebuena',
    precio: '$120',
    incluye: [
      'Botella de ponche crema',
      'Panettone de frutas',
      'Turrón duro de maní',
      'Caja de galletas navideñas',
      'Chocolate navideño',
      'Pasitas',
      'Bastón de caramelo',
      'Follaje navideño natural, piñas de pino y lazos',
      'Cesta de mimbre',
    ],
    foto: 'cesta-02.jpg',
    nota: '',
  },
  {
    numero: '06',
    nombre: 'Santa Teresa',
    precio: '$120',
    incluye: [
      'Botella de ron Santa Teresa Linaje',
      'Panettone de frutas',
      'Galletas de mantequilla en caja de árbol',
      'Lata de galletas surtidas',
      'Chocolates',
      'Pasitas',
      'Bastones de caramelo',
      'Muñeco de nieve',
      'Follaje navideño natural y piñas de pino',
      'Cesta de mimbre',
    ],
    foto: 'cesta-09.jpg',
    nota: '',
  },
  {
    numero: '07',
    nombre: 'Gran Reserva',
    precio: '$160',
    incluye: [
      'Botella de whisky Buchanan\'s DeLuxe',
      'Panettone de frutas',
      'Turrón edición especial',
      'Galletas navideñas: árbol, casita y lata surtida',
      'Nutella & Go con palitos',
      'Pirulín de chocolate y avellana',
      'KitKat',
      'Aceitunas',
      'Tarjeta Merry Christmas',
      'Follaje navideño natural, piñas de pino y bayas rojas',
      'Cajón de madera Feliz Navidad con lazo verde',
    ],
    foto: 'cesta-05.jpg',
    nota: '',
  },
  {
    numero: '08',
    nombre: 'Despensa Navideña',
    precio: '$180',
    incluye: [
      'Jamón ahumado',
      'Harina de maíz precocida',
      'Arroz',
      'Pasta',
      'Aceite vegetal',
      'Café molido',
      'Mayonesa y salsa de tomate',
      'Atún en lata',
      'Refresco',
      'Pringles',
      'Lata de galletas Oreo',
      'Galletas navideñas y gayetas',
      'Turrón edición especial',
      'Chocolate navideño',
      'Pasitas',
      'Muñeco de nieve y bastones de caramelo',
      'Cajón de madera con lazo Merry Christmas',
    ],
    foto: 'cesta-07.jpg',
    nota: '',
  },
  {
    numero: '09',
    nombre: 'Gran Banquete',
    precio: '$180',
    incluye: [
      'Jamón ahumado',
      'Nutella',
      'Ferrero Rocher',
      'Refresco',
      'Pringles',
      'Aceite vegetal',
      'Café',
      'Mayonesa',
      'Galletas de mantequilla en caja de árbol',
      'Galletas navideñas en caja de pesebre',
      'Paquete de galletas navideñas',
      'Lata de galletas surtidas',
      'Chocolate navideño',
      'Bolsa de dulces Navidad Mágica',
      'Pasitas',
      'Bastones de caramelo',
      'Cajón de madera con lazo Merry Christmas',
    ],
    foto: 'cesta-08.jpg',
    nota: '',
  },
  {
    numero: '10',
    nombre: 'Brindis de Navidad',
    precio: '$180',
    incluye: [
      'Botella de vino tinto',
      'Whisky Old Parr',
      'Ferrero Rocher',
      'Nutella',
      'Pirulín de chocolate y avellana',
      'Aceitunas verdes rellenas',
      'Café molido',
      'Turrón',
      'Galletas navideñas en lata y en caja de casita',
      'Panettone',
      'Bastones de caramelo',
      'Tarjeta Merry Christmas',
      'Follaje navideño natural y piñas de pino',
      'Cesta de mimbre',
    ],
    foto: 'cesta-11.jpg',
    nota: '',
  },
];

/** Datos de contacto y textos de la tienda. */
export const tienda = {
  telefonoWhatsapp: '584148025286',
  ciudad: 'Lechería',
  instagram: 'lafloreria_lecheria',
};

/** Preguntas frecuentes de la temporada. */
export const preguntas = [
  {
    pregunta: '¿Qué medios de pago aceptan?',
    respuesta: 'Transferencia, pago móvil, efectivo, Zelle, Binance y punto de venta.',
  },
  {
    pregunta: '¿Puedo cambiar un producto?',
    respuesta:
      'Sí. Armamos la cesta según lo que necesites; al personalizarla hay que consultar el precio.',
  },
  {
    pregunta: '¿Realizan cestas en grandes cantidades?',
    respuesta: 'Sí, tenemos planes corporativos para pedidos mayores a 12 cestas.',
  },
];
