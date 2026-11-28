function renderEstadisticas() {
  const db = getDB();

  // Calcular turistas totales por excursión (base histórica + reservas nuevas)
  const statsExcursiones = db.excursiones.map(exc => {
    const reservasExc = db.reservas.filter(r => r.excursionId === exc.id);
    const personasNuevas = reservasExc.reduce((acc, r) => acc + Number(r.personas || 0), 0);
    const totalTuristas = (exc.turistasBase || 0) + personasNuevas;
    const guia = db.guias.find(g => g.id === exc.guiaAsignadoId);
    return {
      ...exc,
      guiaNombre: guia ? guia.nombre : 'Por asignar',
      personasNuevas,
      totalTuristas
    };
  });

  const totalGeneralTuristas = statsExcursiones.reduce((acc, e) => acc + e.totalTuristas, 0);
  const totalReservasNuevas = db.reservas.length;
  const totalIngresosReservas = db.reservas.reduce((acc, r) => acc + Number(r.total || 0), 0);
  const totalIngresosTienda = db.pedidos.reduce((acc, p) => acc + Number(p.total || 0), 0);

  // KPIs
  document.getElementById('kpi-turistas').textContent = totalGeneralTuristas;
  document.getElementById('kpi-reservas').textContent = totalReservasNuevas;
  document.getElementById('kpi-ingresos-giras').textContent = `$${totalIngresosReservas} USD`;
  document.getElementById('kpi-ingresos-tienda').textContent = `$${totalIngresosTienda} USD`;

  // Gráfico de barras: Participación de turistas por gira
  const maxTuristas = Math.max(...statsExcursiones.map(e => e.totalTuristas), 1);
  document.getElementById('grafico-giras').innerHTML = statsExcursiones
    .sort((a, b) => b.totalTuristas - a.totalTuristas)
    .map(e => {
      const pct = totalGeneralTuristas > 0 ? ((e.totalTuristas / totalGeneralTuristas) * 100).toFixed(1) : '0.0';
      const widthPct = Math.round((e.totalTuristas / maxTuristas) * 100);
      return `
        <div class="bar-row">
          <div class="bar-header">
            <span>${e.titulo} (${e.destino}) — Guía: ${e.guiaNombre}</span>
            <span>${e.totalTuristas} turistas (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${widthPct}%;"></div>
          </div>
        </div>
      `;
    }).join('');

  // Modalidad Grupal vs Personal
  const grupales = db.reservas.filter(r => (r.modalidad || 'Grupal') === 'Grupal').length;
  const personales = db.reservas.filter(r => r.modalidad === 'Personal').length;
  const totalMod = grupales + personales;
  const pctGrupal = totalMod ? ((grupales / totalMod) * 100).toFixed(1) : '0.0';
  const pctPersonal = totalMod ? ((personales / totalMod) * 100).toFixed(1) : '0.0';

  document.getElementById('resumen-modalidades').innerHTML = `
    <p style="margin-bottom:0.75rem;"><strong>Salidas Grupales (Fecha Fija):</strong> ${grupales} reservas nuevas (${pctGrupal}%)</p>
    <p style="margin-bottom:0.75rem;"><strong>Excursiones Personales / Privadas:</strong> ${personales} reservas nuevas (${pctPersonal}%)</p>
    <p style="font-size:0.88rem;color:var(--muted);">Cada reserva confirmada en <em>detalle-excursion.html</em> actualiza automáticamente estas frecuencias y porcentajes.</p>
  `;

  // Tabla detallada de frecuencias
  document.getElementById('tabla-estadisticas').innerHTML = statsExcursiones.map(e => {
    const pct = totalGeneralTuristas > 0 ? ((e.totalTuristas / totalGeneralTuristas) * 100).toFixed(1) : '0.0';
    return `
      <tr>
        <td><strong>${e.titulo}</strong></td>
        <td>${e.categoria}</td>
        <td>${e.guiaNombre}</td>
        <td>${e.turistasBase}</td>
        <td>+${e.personasNuevas}</td>
        <td><strong>${e.totalTuristas}</strong></td>
        <td><span class="status-pill">${pct}%</span></td>
      </tr>
    `;
  }).join('');
}
