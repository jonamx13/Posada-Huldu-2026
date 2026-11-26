/* Descarga de Excel con formato (usa ExcelJS) */
async function descargarExcel() {
  const btn = $('#btnExcel');
  btn.disabled = true;
  try {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Lista de compras', { views: [{ showGridLines: false }] });
    ws.columns = [{ width: 46 }, { width: 16 }, { width: 11 }, { width: 16 }, { width: 62 }];
    const MONEDA = '"$"#,##0.00';
    const relleno = c => ({ type: 'pattern', pattern: 'solid', fgColor: { argb: c } });
    const borde = { bottom: { style: 'thin', color: { argb: 'FFE0D6C2' } } };

    ws.mergeCells('A1:E1');
    const t = ws.getCell('A1');
    t.value = CONFIG.titulo;
    t.font = { name: 'Calibri', size: 20, bold: true, color: { argb: 'FFFFFFFF' } };
    t.fill = relleno('FF0F2A24');
    t.alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getRow(1).height = 40;

    let fila = 3;
    const celdasSub = [];
    SECCIONES.forEach(sec => {
      if (!sec.articulos.length) return;
      ws.mergeCells(`A${fila}:E${fila}`);
      const h = ws.getCell(`A${fila}`);
      h.value = sec.nombre;
      h.font = { size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
      h.fill = relleno('FFB3202E');
      ws.getRow(fila).height = 24;
      fila++;

      ['Artículo', 'Precio unitario', 'Cantidad', 'Subtotal', 'Enlace'].forEach((txt, i) => {
        const c = ws.getRow(fila).getCell(i + 1);
        c.value = txt;
        c.font = { bold: true, color: { argb: 'FF3B2A05' } };
        c.fill = relleno('FFF3D9A4');
      });
      fila++;

      const ini = fila;
      sec.articulos.forEach(a => {
        const r = ws.getRow(fila);
        r.getCell(1).value = a.nombre + (a.nota ? ' (' + a.nota + ')' : '');
        if (a.precio == null) {
          r.getCell(2).value = 'Por definir';
          r.getCell(2).alignment = { horizontal: 'right' };
        } else {
          const veces = a.veces || 1;
          r.getCell(2).value = a.precio;
          r.getCell(3).value = veces;
          r.getCell(4).value = { formula: `B${fila}*C${fila}`, result: a.precio * veces };
        }
        r.getCell(2).numFmt = MONEDA;
        r.getCell(4).numFmt = MONEDA;
        if (a.enlace) {
          r.getCell(5).value = { text: 'Ver producto', hyperlink: a.enlace };
          r.getCell(5).font = { color: { argb: 'FFB3202E' }, underline: true };
        }
        for (let i = 1; i <= 5; i++) r.getCell(i).border = borde;
        fila++;
      });

      const r = ws.getRow(fila);
      r.getCell(1).value = 'Subtotal ' + sec.nombre;
      r.getCell(4).value = { formula: `SUM(D${ini}:D${fila - 1})`, result: totalSeccion(sec) };
      r.getCell(4).numFmt = MONEDA;
      r.font = { bold: true, color: { argb: 'FF1F5A47' } };
      celdasSub.push('D' + fila);
      fila += 2;
    });

    const total = totalGeneral();
    const filaTotal = fila;
    [['Gasto total', { formula: celdasSub.join('+'), result: total }],
     ['Personas', CONFIG.personas],
     ['Cada persona aporta', { formula: `D${filaTotal}/D${filaTotal + 1}`, result: total / CONFIG.personas }]
    ].forEach(([txt, val], i) => {
      const r = ws.getRow(fila);
      r.getCell(1).value = txt;
      r.getCell(4).value = val;
      if (i !== 1) r.getCell(4).numFmt = MONEDA;
      r.font = { bold: true, size: 13 };
      for (let k = 1; k <= 4; k++) r.getCell(k).fill = relleno(i === 2 ? 'FFFFE3B0' : 'FFF4EEDD');
      fila++;
    });
    ws.getCell(`A${fila + 1}`).value = 'Los artículos "Por definir" no están incluidos en el total.';
    ws.getCell(`A${fila + 1}`).font = { italic: true, color: { argb: 'FF756A60' } };

    const buf = await wb.xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'Lista_de_Compras_Posada_Huldu_2026.xlsx';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (e) {
    alert('No se pudo generar el Excel. Revisa tu conexión e inténtalo de nuevo.');
  } finally {
    btn.disabled = false;
  }
}
$('#btnExcel').addEventListener('click', descargarExcel);
