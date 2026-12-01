/* ============================================================
   DATOS DE LA LISTA — aquí es donde se edita todo.

   Cada artículo tiene:
     nombre : texto que se muestra
     precio : precio por unidad en pesos (usa null si aún no se sabe)
     veces  : cuántas unidades/paquetes se compran (por defecto 1)
     enlace : liga del producto (opcional, "" si no hay)
     nota   : comentario opcional

   Para agregar un artículo, copia una línea { ... } y cámbiale los datos.
   El total y la cooperación por persona se calculan solos.
   ============================================================ */
const PARTICIPANTES = [
  { nombre: "Adam", pagado: false },
  { nombre: "David", pagado: false },
  { nombre: "Emmanuelle", pagado: false },
  { nombre: "Gabo", pagado: false },
  { nombre: "Kevin", pagado: false },
  { nombre: "Lety", pagado: false },
  { nombre: "LtCol. Jona", pagado: false },
  { nombre: "Mariel", pagado: false },
  { nombre: "Michelle", pagado: false },
  { nombre: "Victor", pagado: false }
];

const CONFIG = {
  titulo: "Lista de Compras Posada Húldu 2026",
  personas: 10,
  moneda: "MXN",
  actualizado: "26 de noviembre de 2026"
};

const SECCIONES = [
  {
    nombre: "Cena",
    articulos: [
      { nombre: "15 piezas de Rib Eye o T-bone", precio: 1200, veces: 1, enlace: "http://beefinternacional.com.mx" },
      { nombre: "Carbón (bolsas de 3 kg)", precio: 108.90, veces: 3, enlace: "https://alsuper.com/producto/%28t%29carbon-6760" },
      { nombre: "Papa (kg)", precio: 11.90, veces: 4, enlace: "https://alsuper.com/producto/papa-russet-6" },
      { nombre: "1 kg de queso (Laurel)", precio: 186.90, veces: 1, enlace: "https://alsuper.com/producto/queso-menonita-1-2-barra-43090" },
      { nombre: "5 cabezas de ajo", precio: 56.90, veces: 1, enlace: "https://alsuper.com/producto/ajo-en-malla-con-4-414297" },
      { nombre: "Mantequilla Menonita (kg)", precio: 92.90, veces: 2, enlace: "https://alsuper.com/producto/mantequilla-501525" },
      { nombre: "Aceite de oliva 500 ml", precio: 137.90, veces: 1, enlace: "https://alsuper.com/producto/aceite-oliva-extra-virgen-436613" },
      { nombre: "3 paquetes de spaghetti", precio: 24.90, veces: 1, enlace: "https://alsuper.com/producto/pasta-para-sopa-espagueti--no.7-grande-466260" },
      { nombre: "1/2 litro de crema", precio: 54.90, veces: 1, enlace: "https://alsuper.com/producto/crema-acida-light-438553" },
      { nombre: "Paveras (para el spaghetti y el puré)", precio: 24.90, veces: 2, enlace: "https://alsuper.com/producto/charola-foil-rectangular-501725" },
      { nombre: "Charolas desechables", precio: 39.90, veces: 1, enlace: "https://alsuper.com/producto/charola-termica-no.-66-363446" },
      { nombre: "Tenedores", precio: 21.90, veces: 2, enlace: "https://alsuper.com/producto/tenedor-desechable-grande-321318" },
      { nombre: "Cuchillos desechables", precio: 38.90, veces: 2, enlace: "https://alsuper.com/producto/cuchillo-desechable-biodegradable-jumbo-453126" },
      { nombre: "Vasos", precio: 21.90, veces: 2, enlace: "https://alsuper.com/producto/vaso-desechable-termico-no.-10-321285" },
      { nombre: "Servilletas", precio: 29.90, veces: 1, enlace: "https://alsuper.com/producto/servilletas-436325" },
      { nombre: "Papel aluminio", precio: 44.90, veces: 1, enlace: "https://alsuper.com/producto/papel-aluminio-10mx30cm-371448" }
    ]
  },
  {
    nombre: "After Cena",
    articulos: [
      { nombre: "2 costillares", precio: 794.5, veces: 1, enlace: "" }
    ]
  },
  {
    nombre: "Desayuno",
    articulos: [
      { nombre: "1 cartera de huevos", precio: 86.90, veces: 1, enlace: "https://alsuper.com/producto/huevo-blanco-con-30-323673" },
      { nombre: "Jamón", precio: 36.90, veces: 1, enlace: "https://alsuper.com/producto/jamon-cocido-rebanado-396213" },
      { nombre: "Galón de leche", precio: 86.90, veces: 1, enlace: "https://alsuper.com/producto/leche-fresca-103532" },
      { nombre: "Tortillas (harina) y pan de caja", precio: 27.90, veces: 3, enlace: "https://alsuper.com/producto/tortilla-de-harina-8-pzas-404670" }
    ]
  },
  {
    nombre: "Adicionales",
    articulos: [
      { nombre: "Leña", precio: 120, veces: 3, enlace: "" }
    ]
  }
];
