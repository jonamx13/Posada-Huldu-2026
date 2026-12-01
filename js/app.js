/* Cálculos, estrellas, destellos navideños, nieve y pantalla */
const dinero = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: CONFIG.moneda }).format(n);
const subtotal = a => a.precio == null ? null : a.precio * (a.veces || 1);
const totalSeccion = s => s.articulos.reduce((t, a) => t + (subtotal(a) || 0), 0);
const totalGeneral = () => SECCIONES.reduce((t, s) => t + totalSeccion(s), 0);

const $ = s => document.querySelector(s);
function el(tag, clase, texto) {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

function pintarCooperacion() {
  const cont = $('#cooperacion');
  if (!cont || typeof PARTICIPANTES === 'undefined') return;
  cont.replaceChildren();

  const total = totalGeneral();
  const cuotaExacta = total / CONFIG.personas;
  const cuotaRedondeada = Math.ceil(cuotaExacta);

  const pagados = PARTICIPANTES.filter(p => p.pagado).length;
  const totalPersonas = PARTICIPANTES.length;
  const recaudado = pagados * cuotaExacta;
  const porcentaje = totalPersonas ? Math.round((pagados / totalPersonas) * 100) : 0;

  const details = el('details', 'pagos-acordeon');

  const summary = el('summary', 'pagos-header');
  const tituloWrap = el('div', 'pagos-titulo');
  tituloWrap.append(
    el('h2', null, 'Cooperación por persona'),
    el('p', 'pagos-meta', `${pagados} de ${totalPersonas} pagados · Llevamos ${dinero(recaudado)} de ${dinero(total)}`)
  );

  const ladoDer = el('div', 'pagos-controles');
  const badge = el('span', 'pagos-badge', `${porcentaje}%`);
  const flecha = el('span', 'pagos-chevron');
  flecha.setAttribute('aria-hidden', 'true');
  ladoDer.append(badge, flecha);

  summary.append(tituloWrap, ladoDer);

  const barra = el('div', 'barra-progreso');
  const relleno = el('div', 'barra-relleno');
  relleno.style.width = porcentaje + '%';
  barra.append(relleno);

  const cuerpo = el('div', 'pagos-contenido');
  const grid = el('ul', 'lista-participantes');

  PARTICIPANTES.forEach(p => {
    const li = el('li', 'persona-item' + (p.pagado ? ' pagado' : ''));
    const info = el('div', 'persona-info');
    info.append(
      el('span', 'persona-indicador'),
      el('span', 'persona-nombre', p.nombre)
    );

    const estado = el(
      'span',
      'persona-estado',
      p.pagado ? `Pagado (${dinero(cuotaRedondeada)})` : 'Pendiente'
    );

    li.append(info, estado);
    grid.append(li);
  });

  cuerpo.append(grid);
  details.append(summary, barra, cuerpo);
  cont.append(details);
}

function pintarLista() {
  const cont = $('#lista');
  cont.replaceChildren();
  let pendientes = 0;

  SECCIONES.forEach((sec, idx) => {
    if (!sec.articulos.length) return;
    const bloque = el('section', 'seccion tarjeta-glass tema-' + (idx % 4));
    const h2 = el('h2', null, sec.nombre);
    const t = totalSeccion(sec);
    h2.append(el('span', null, t > 0 ? dinero(t) : 'Por definir'));
    bloque.append(h2);

    const ul = el('ul', 'lista-bullets');

    sec.articulos.forEach(a => {
      const li = el('li', 'fila');
      const s = subtotal(a);
      if (s == null) pendientes++;

      const monto = el(
        'div',
        'monto' + (s == null ? ' pendiente' : ''),
        s == null ? 'Por definir' : dinero(s)
      );

      const detalle = el('div', 'detalle');
      const partes = [];
      if (a.precio != null) {
        partes.push(dinero(a.precio) + ((a.veces || 1) > 1 ? ' × ' + a.veces : ''));
      }
      if (a.nota) partes.push(a.nota);
      detalle.append(partes.join(' · '));

      if (a.enlace) {
        const l = el('a', null, 'Ver producto');
        l.href = a.enlace;
        l.target = '_blank';
        l.rel = 'noopener noreferrer';
        if (partes.length) detalle.append(' · ');
        detalle.append(l);
      }

      li.append(el('span', 'nombre', a.nombre), monto);
      if (detalle.textContent) li.append(detalle);
      ul.append(li);
    });

    bloque.append(ul);
    cont.append(bloque);
  });

  $('#pendientes').textContent = pendientes
    ? pendientes + (pendientes === 1 ? ' artículo sin precio' : ' artículos sin precio') + ' (no incluidos en el total)'
    : '';
}

function pintarResumen() {
  const total = totalGeneral();
  const porPersona = total / CONFIG.personas;
  $('#total').textContent = dinero(total);
  $('#personas').textContent = CONFIG.personas;
  $('#porPersona').textContent = dinero(porPersona);
  $('#redondeo').textContent = 'Redondeado: ' + dinero(Math.ceil(porPersona));
  $('#subtitulo').textContent = 'Cooperamos ' + CONFIG.personas + ' personas';
  $('#actualizado').textContent = CONFIG.actualizado;
  document.title = CONFIG.titulo;
}

/* Cielo con estrellas y destellos navideños */
(function estrellas() {
  const capa = $('.cielo-estrellas');
  if (!capa || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const total = innerWidth < 600 ? 34 : 70;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i++) {
    const esDestello = i % 9 === 0;
    const s = document.createElement('span');
    s.className = esDestello ? 'estrella destello' : 'estrella';
    const tam = esDestello ? (Math.random() * 6 + 8).toFixed(1) : (Math.random() * 3.2 + 1.5).toFixed(1);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    s.style.left = (Math.random() * 100).toFixed(2) + '%';
    s.style.top = (Math.random() * 72).toFixed(2) + '%';
    s.style.animationDuration = (Math.random() * 3.2 + 2.2).toFixed(2) + 's';
    s.style.animationDelay = (Math.random() * 3.8).toFixed(2) + 's';
    frag.append(s);
  }
  capa.append(frag);
})();

/* Nieve cayendo */
(function nieve() {
  const c = $('#nieve'), x = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { c.hidden = true; return; }
  let w, h, copos = [];
  const nuevo = aleatorio => ({
    x: Math.random() * w, y: aleatorio ? Math.random() * h : -10,
    r: Math.random() * 3.2 + 1.1, v: Math.random() * .75 + .35,
    d: Math.random() * 6.28, a: Math.random() * .6 + .35
  });
  function iniciar() {
    w = c.width = innerWidth; h = c.height = innerHeight;
    copos = Array.from({ length: w < 600 ? 50 : 95 }, () => nuevo(true));
  }
  function cuadro() {
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#ffffff';
    for (const s of copos) {
      s.y += s.v; s.d += .01; s.x += Math.sin(s.d) * .55;
      if (s.y > h + 10) Object.assign(s, nuevo(false));
      x.globalAlpha = s.a;
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
    }
    requestAnimationFrame(cuadro);
  }
  addEventListener('resize', iniciar);
  iniciar(); cuadro();
})();

pintarCooperacion()
pintarLista();
pintarResumen();