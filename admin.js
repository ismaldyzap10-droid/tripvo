function verificarAdmin() {
  const user = getCurrentUser();
  if (!user || user.rol !== 'admin') {
    alert('Acceso exclusivo para administradores.');
    window.location.href = 'login.html';
  }
}

function cambiarTabAdmin(tabId, btn) {
  document.querySelectorAll('.admin-panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).style.display = 'block';
  btn.classList.add('active');
}

function renderAdminTodo() {
  const db = getDB();

  // Poblar selector de guía en formulario de nueva excursión
  const selGuiaExc = document.getElementById('adm-exc-guia');
  if (selGuiaExc) {
    selGuiaExc.innerHTML = db.guias.map(g => `<option value="${g.id}">${g.nombre}</option>`).join('');
  }

  // 1. Excursiones con guía asignado
  document.getElementById('admin-exc-list').innerHTML = db.excursiones.map(e => {
    const guia = db.guias.find(g => g.id === e.guiaAsignadoId);
    return `
      <tr>
        <td><strong>${e.titulo}</strong></td>
        <td>${e.destino}</td>
        <td>${e.categoria}</td>
        <td>${guia ? guia.nombre : 'Sin guía'}</td>
        <td>$${e.precio} / $${e.precioPrivado || e.precio + 40}</td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarExcursion(${e.id})">Eliminar</button></td>
      </tr>
    `;
  }).join('');

  // 2. Guías
  document.getElementById('admin-guias-list').innerHTML = db.guias.map(g => `
    <tr>
      <td><strong>${g.nombre}</strong></td>
      <td>${g.especialidad}</td>
      <td>${g.telefono} / ${g.correo}</td>
      <td><span class="status-pill">${g.disponible ? 'Disponible' : 'Ocupado'}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="toggleGuia(${g.id})">Cambiar Estado</button></td>
    </tr>
  `).join('');

  // 3. Reservas
  document.getElementById('admin-reservas-list').innerHTML = db.reservas.length ? db.reservas.map(r => `
    <tr>
      <td><span class="ref-code">${r.referenciaPago || 'N/A'}</span></td>
      <td>${r.clienteNombre}</td>
      <td>${r.excursionTitulo} (${r.modalidad || 'Grupal'})</td>
      <td>${r.fecha} (${r.personas} pers.)</td>
      <td>
        <select onchange="reasignarGuia(${r.id}, this.value)" style="padding:4px;border-radius:6px;">
          ${db.guias.map(g => `<option value="${g.id}" ${g.id === r.guiaId ? 'selected' : ''}>${g.nombre}</option>`).join('')}
        </select>
      </td>
      <td>$${r.total} (${r.metodoPago || 'En línea'})</td>
    </tr>
  `).join('') : '<tr><td colspan="6">No hay reservas registradas aún.</td></tr>';

  // 4. Productos e inventario
  document.getElementById('admin-prod-list').innerHTML = db.productos.map(p => `
    <tr>
      <td><strong>${p.nombre}</strong></td><td>${p.categoria}</td><td>$${p.precio}</td>
      <td><input type="number" value="${p.stock}" style="width:65px;padding:4px;" onchange="actualizarStock(${p.id}, this.value)"></td>
      <td><button class="btn btn-danger btn-sm" onclick="eliminarProducto(${p.id})">Eliminar</button></td>
    </tr>
  `).join('');

  // 5. Pedidos, Clientes y Mensajes de Contacto
  document.getElementById('admin-pedidos-list').innerHTML = db.pedidos.length ? db.pedidos.map(p => `
    <tr>
      <td><span class="ref-code">${p.referenciaPago || '#' + p.id.toString().slice(-5)}</span></td>
      <td>${p.clienteNombre}</td><td>${p.fecha}</td><td>$${p.total} (${p.metodoPago})</td><td><span class="status-pill">${p.estado}</span></td>
    </tr>
  `).join('') : '<tr><td colspan="5">No hay pedidos registrados aún.</td></tr>';

  document.getElementById('admin-clientes-list').innerHTML = db.usuarios.map(u => `
    <tr><td>${u.nombre}</td><td>${u.email}</td><td>${u.telefono || '-'}</td><td>${u.rol}</td></tr>
  `).join('');

  const msgs = db.mensajesContacto || [];
  document.getElementById('admin-mensajes-list').innerHTML = msgs.length ? msgs.map(m => `
    <tr>
      <td>${m.fecha}</td><td><strong>${m.nombre}</strong> (${m.correo})</td><td>${m.guiaNombre}</td><td>${m.motivo}</td><td>${m.mensaje}</td>
    </tr>
  `).join('') : '<tr><td colspan="5">No hay mensajes de contacto o asistencia recibidos.</td></tr>';
}

function agregarExcursionAdmin(e) {
  e.preventDefault();
  const db = getDB();
  const precioBase = Number(document.getElementById('adm-exc-precio').value);
  db.excursiones.push({
    id: Date.now(),
    titulo: document.getElementById('adm-exc-titulo').value,
    destino: document.getElementById('adm-exc-destino').value,
    categoria: document.getElementById('adm-exc-cat').value,
    guiaAsignadoId: Number(document.getElementById('adm-exc-guia').value),
    precio: precioBase,
    precioPrivado: precioBase + 45,
    duracion: "6 horas",
    dificultad: "Media",
    turistasBase: 10,
    fechasFijas: [
      { fecha: "2026-12-15", etiqueta: "Mar 15 Dic 2026", cupoMaximo: 20, cuposDisponibles: 20 }
    ],
    imagen: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    descripcion: document.getElementById('adm-exc-desc').value,
    ruta: "Punto de encuentro -> Recorrido guiado -> Retorno."
  });
  saveDB(db);
  e.target.reset();
  renderAdminTodo();
}

function eliminarExcursion(id) {
  const db = getDB();
  db.excursiones = db.excursiones.filter(e => e.id !== id);
  saveDB(db);
  renderAdminTodo();
}

function toggleGuia(id) {
  const db = getDB();
  const g = db.guias.find(x => x.id === id);
  if (g) g.disponible = !g.disponible;
  saveDB(db);
  renderAdminTodo();
}

function reasignarGuia(reservaId, nuevoGuiaId) {
  const db = getDB();
  const r = db.reservas.find(x => x.id === reservaId);
  const g = db.guias.find(x => x.id === Number(nuevoGuiaId));
  if (r && g) {
    r.guiaId = g.id;
    r.guiaNombre = g.nombre;
    saveDB(db);
  }
}

function agregarProductoAdmin(e) {
  e.preventDefault();
  const db = getDB();
  db.productos.push({
    id: Date.now(),
    nombre: document.getElementById('adm-prod-nombre').value,
    categoria: document.getElementById('adm-prod-cat').value,
    precio: Number(document.getElementById('adm-prod-precio').value),
    stock: Number(document.getElementById('adm-prod-stock').value),
    vendidosBase: 0,
    imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    descripcion: "Artículo oficial disponible en tienda Tripvo."
  });
  saveDB(db);
  e.target.reset();
  renderAdminTodo();
}

function actualizarStock(prodId, nuevoStock) {
  const db = getDB();
  const p = db.productos.find(x => x.id === prodId);
  if (p) p.stock = Number(nuevoStock);
  saveDB(db);
}

function eliminarProducto(id) {
  const db = getDB();
  db.productos = db.productos.filter(p => p.id !== id);
  saveDB(db);
  renderAdminTodo();
}
