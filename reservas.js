function obtenerGuiaPorId(id) {
  const db = getDB();
  return db.guias.find(g => g.id === Number(id)) || db.guias[0];
}

function renderExcursiones(contenedorId, limite = null, filtroCat = 'Todas', btnEl = null) {
  const cont = document.getElementById(contenedorId);
  if (!cont) return;

  if (btnEl) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }

  const db = getDB();
  let lista = db.excursiones;
  if (filtroCat !== 'Todas') lista = lista.filter(e => e.categoria === filtroCat);
  if (limite) lista = lista.slice(0, limite);

  cont.innerHTML = lista.map(exc => {
    const guia = obtenerGuiaPorId(exc.guiaAsignadoId);
    const proximaFecha = exc.fechasFijas && exc.fechasFijas[0]
      ? `${exc.fechasFijas[0].etiqueta} (${exc.fechasFijas[0].cuposDisponibles} cupos)`
      : 'Fecha programada';

    return `
      <article class="card">
        <img src="${exc.imagen}" alt="${exc.titulo}">
        <div class="card-body">
          <span class="card-tag">${exc.destino} • ${exc.categoria}</span>
          <h3 class="card-title">${exc.titulo}</h3>
          <p class="card-text">${exc.descripcion}</p>
          <div class="guia-asignado-box">
            Guía asignado: <strong>${guia.nombre}</strong><br>
            Próxima salida grupal: <strong>${proximaFecha}</strong>
          </div>
          <div class="card-footer">
            <span class="price">$${exc.precio} USD</span>
            <a href="detalle-excursion.html?id=${exc.id}" class="btn btn-primary btn-sm">Ver y Reservar</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function cargarDetalleExcursion() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const guiaPre = params.get('guia');
  const db = getDB();
  const exc = db.excursiones.find(e => e.id === id) || db.excursiones[0];
  const guiaAsignado = obtenerGuiaPorId(exc.guiaAsignadoId);

  const fechasBadges = (exc.fechasFijas || []).map(f =>
    `<span class="status-pill" style="margin-right:0.4rem;margin-bottom:0.4rem;">${f.etiqueta}: ${f.cuposDisponibles}/${f.cupoMaximo} cupos</span>`
  ).join('');

  document.getElementById('exc-detalle').innerHTML = `
    <div class="card" style="margin-bottom:2rem;">
      <img src="${exc.imagen}" alt="${exc.titulo}" style="height:350px;">
      <div class="card-body">
        <span class="card-tag">${exc.destino} • Duración: ${exc.duracion} • Dificultad: ${exc.dificultad}</span>
        <h1 class="section-title">${exc.titulo}</h1>
        <p style="margin:0.8rem 0;">${exc.descripcion}</p>
        <p style="background:var(--primary-soft);padding:0.85rem;border-radius:8px;margin-bottom:0.8rem;">
          <strong>Guía Principal Asignado:</strong> ${guiaAsignado.nombre} (${guiaAsignado.especialidad}) — Tel: ${guiaAsignado.telefono}
        </p>
        <div class="ruta-recorrido-box">
          <span class="ruta-recorrido-title">Ruta del recorrido turístico:</span>
          <div class="ruta-steps">
            ${exc.ruta.replace(/\.$/, '').split('->').map(p => `<span class="ruta-step">${p.trim()}</span>`).join('<span class="ruta-arrow">➔</span>')}
          </div>
        </div>
        <div style="margin-top:0.5rem;">
          <strong style="display:block;margin-bottom:0.35rem;">Fechas fijas programadas (Grupos):</strong>
          ${fechasBadges}
        </div>
        <p class="price" style="margin-top:1.1rem;">
          Grupal (Fecha Fija): $${exc.precio} USD / persona • Personal / Privada: $${exc.precioPrivado || exc.precio + 40} USD
        </p>
      </div>
    </div>
  `;

  // Poblar fechas fijas
  const selectFechaFija = document.getElementById('res-fecha-fija');
  selectFechaFija.innerHTML = (exc.fechasFijas || []).map(f =>
    `<option value="${f.fecha}" data-cupos="${f.cuposDisponibles}">${f.etiqueta} — ${f.cuposDisponibles} cupos disponibles</option>`
  ).join('');

  // Fijar exclusivamente el guía especializado asignado a esta excursión (sin permitir cambio)
  document.getElementById('res-guia').value = guiaAsignado.id;
  document.getElementById('res-guia-info').innerHTML = `${guiaAsignado.nombre} — ${guiaAsignado.especialidad} <span style="display:block;font-size:0.82rem;font-weight:600;color:var(--muted);">Guía certificado asignado exclusivamente según la especialidad de este destino.</span>`;

  const form = document.getElementById('form-reserva');
  form.dataset.excId = exc.id;
  alternarModalidadReserva();
}

function alternarModalidadReserva() {
  const modalidad = document.getElementById('res-modalidad').value;
  const esPersonal = modalidad === 'Personal';
  document.getElementById('grupo-fecha-fija').style.display = esPersonal ? 'none' : 'block';
  document.getElementById('grupo-fecha-personal').style.display = esPersonal ? 'block' : 'none';

  const inputPersonas = document.getElementById('res-personas');
  if (esPersonal) {
    inputPersonas.value = 1;
    inputPersonas.max = 4;
  } else {
    inputPersonas.max = 20;
  }
  actualizarPrecioEstimadoReserva();
}

function actualizarPrecioEstimadoReserva() {
  const form = document.getElementById('form-reserva');
  if (!form || !form.dataset.excId) return;
  const db = getDB();
  const exc = db.excursiones.find(x => x.id === Number(form.dataset.excId));
  const modalidad = document.getElementById('res-modalidad').value;
  const personas = Math.max(1, Number(document.getElementById('res-personas').value || 1));

  const tarifa = modalidad === 'Personal' ? (exc.precioPrivado || exc.precio + 40) : exc.precio;
  document.getElementById('res-total-estimado').textContent = `$${tarifa * personas} USD`;
}

function crearReserva(e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    alert('Debes iniciar sesión para continuar con la reserva y el pago en línea.');
    return (window.location.href = 'login.html');
  }

  const db = getDB();
  const excId = Number(e.target.dataset.excId);
  const exc = db.excursiones.find(x => x.id === excId);
  const guiaId = Number(document.getElementById('res-guia').value);
  const guia = db.guias.find(g => g.id === guiaId);
  const modalidad = document.getElementById('res-modalidad').value;
  const personas = Math.max(1, Number(document.getElementById('res-personas').value));

  let fechaElegida = '';
  let indiceFechaFija = -1;

  if (modalidad === 'Grupal') {
    const selectFecha = document.getElementById('res-fecha-fija');
    indiceFechaFija = selectFecha.selectedIndex;
    const fechaObj = exc.fechasFijas[indiceFechaFija];
    if (!fechaObj || personas > fechaObj.cuposDisponibles) {
      return alert(`Solo quedan ${fechaObj ? fechaObj.cuposDisponibles : 0} cupos disponibles para esa fecha fija.`);
    }
    fechaElegida = fechaObj.fecha;
  } else {
    fechaElegida = document.getElementById('res-fecha-personal').value;
    if (!fechaElegida) {
      return alert('Selecciona una fecha para tu excursión personal.');
    }
  }

  const tarifa = modalidad === 'Personal' ? (exc.precioPrivado || exc.precio + 40) : exc.precio;
  const total = tarifa * personas;

  localStorage.setItem('tripvo_pago_pendiente', JSON.stringify({
    tipo: 'reserva',
    total,
    items: [{
      nombre: `${exc.titulo} — Modalidad ${modalidad} (${personas} persona/s)`,
      subtotal: total
    }],
    detalleExtra: `Guía: ${guia.nombre} • Fecha: ${fechaElegida} • Tipo: ${modalidad}`,
    datosReserva: {
      excursionId: exc.id,
      excursionTitulo: exc.titulo,
      guiaId: guia.id,
      guiaNombre: guia.nombre,
      modalidad,
      indiceFechaFija,
      fecha: fechaElegida,
      personas
    }
  }));

  window.location.href = 'pago.html';
}

function renderMisReservas() {
  const user = getCurrentUser();
  if (!user) return (window.location.href = 'login.html');
  const db = getDB();
  const mis = db.reservas.filter(r => r.usuarioId === user.id);
  const tbody = document.getElementById('tabla-mis-reservas');

  if (!mis.length) {
    tbody.innerHTML = `<tr><td colspan="7">Aún no tienes excursiones reservadas. <a href="excursiones.html" style="color:var(--primary);font-weight:700;">Explorar excursiones</a></td></tr>`;
    return;
  }

  tbody.innerHTML = mis.map(r => `
    <tr>
      <td><span class="ref-code">${r.referenciaPago || 'N/A'}</span></td>
      <td><strong>${r.excursionTitulo}</strong></td>
      <td>${r.modalidad || 'Grupal'}</td>
      <td>${r.guiaNombre}</td>
      <td>${r.fecha} (${r.personas} pers.)</td>
      <td>$${r.total} USD (${r.metodoPago || 'En línea'})</td>
      <td><span class="status-pill">${r.estado}</span></td>
    </tr>
  `).join('');
}
