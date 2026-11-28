function obtenerOperacionPendiente() {
  return JSON.parse(localStorage.getItem('tripvo_pago_pendiente'));
}

function cargarResumenPago() {
  const user = getCurrentUser();
  if (!user) {
    alert('Debes iniciar sesión para realizar el pago en línea.');
    window.location.href = 'login.html';
    return;
  }

  const op = obtenerOperacionPendiente();
  const box = document.getElementById('resumen-pago');
  if (!box) return;

  if (!op) {
    box.innerHTML = `
      <div class="alert alert-error">No hay ninguna reserva o carrito pendiente de pago.</div>
      <div style="display:flex;gap:0.5rem;">
        <a href="excursiones.html" class="btn btn-primary btn-sm">Ver Excursiones</a>
        <a href="tienda.html" class="btn btn-outline btn-sm">Ir a la Tienda</a>
      </div>
    `;
    document.getElementById('form-pago-online').style.display = 'none';
    return;
  }

  const itemsHtml = op.items
    .map(i => `<li style="margin-bottom:0.4rem;">${i.nombre} ${i.cantidad ? `(x${i.cantidad})` : ''} — <strong>$${i.subtotal} USD</strong></li>`)
    .join('');

  box.innerHTML = `
    <span class="card-tag">${op.tipo === 'reserva' ? 'Pago de Reserva de Excursión' : 'Pago de Carrito de Compras'}</span>
    <h2 class="card-title" style="margin-top:0.3rem;">Resumen de Operación</h2>
    <ul style="margin:0.8rem 0 1rem 1.2rem;">${itemsHtml}</ul>
    ${op.detalleExtra ? `<p style="font-size:0.92rem;color:var(--muted);background:var(--primary-soft);padding:0.75rem;border-radius:8px;margin-bottom:1rem;">${op.detalleExtra}</p>` : ''}
    <p class="price">Total a pagar: $${op.total} USD</p>
  `;

  alternarCamposMetodoPago();
}

function alternarCamposMetodoPago() {
  const metodo = document.getElementById('pago-metodo').value;
  document.getElementById('campos-tarjeta').style.display = metodo === 'Tarjeta' ? 'block' : 'none';
  document.getElementById('campos-transferencia').style.display = metodo === 'Transferencia' ? 'block' : 'none';
}

function procesarPagoEnLinea(e) {
  e.preventDefault();
  const user = getCurrentUser();
  const op = obtenerOperacionPendiente();
  if (!user || !op) return;

  const metodo = document.getElementById('pago-metodo').value;
  const referencia = 'TRV-' + Date.now().toString().slice(-6);
  const db = getDB();

  if (op.tipo === 'reserva') {
    const dr = op.datosReserva;
    const excObj = db.excursiones.find(x => x.id === dr.excursionId);
    if (excObj && dr.modalidad === 'Grupal' && dr.indiceFechaFija >= 0 && excObj.fechasFijas[dr.indiceFechaFija]) {
      excObj.fechasFijas[dr.indiceFechaFija].cuposDisponibles = Math.max(
        0,
        excObj.fechasFijas[dr.indiceFechaFija].cuposDisponibles - dr.personas
      );
    }

    db.reservas.push({
      id: Date.now(),
      usuarioId: user.id,
      clienteNombre: user.nombre,
      excursionId: dr.excursionId,
      excursionTitulo: dr.excursionTitulo,
      guiaId: dr.guiaId,
      guiaNombre: dr.guiaNombre,
      modalidad: dr.modalidad || 'Grupal',
      fecha: dr.fecha,
      personas: dr.personas,
      total: op.total,
      metodoPago: metodo,
      referenciaPago: referencia,
      estado: 'Pagada y Confirmada'
    });
    saveDB(db);
    localStorage.removeItem('tripvo_pago_pendiente');
    alert(`¡Pago aprobado! Referencia: ${referencia}`);
    window.location.href = 'mis-reservas.html';
    return;
  }

  if (op.tipo === 'carrito') {
    const cart = getCart();
    cart.forEach(item => {
      const prod = db.productos.find(p => p.id === item.id);
      if (prod) prod.stock = Math.max(0, prod.stock - item.cantidad);
    });

    db.pedidos.push({
      id: Date.now(),
      usuarioId: user.id,
      clienteNombre: user.nombre,
      direccion: op.datosPedido.direccion,
      metodoPago: metodo,
      referenciaPago: referencia,
      items: cart,
      total: op.total,
      fecha: new Date().toLocaleDateString(),
      estado: 'Pagado'
    });

    saveDB(db);
    localStorage.removeItem('tripvo_cart');
    localStorage.removeItem('tripvo_pago_pendiente');
    alert(`¡Compra pagada con éxito! Referencia: ${referencia}`);
    window.location.href = 'mis-compras.html';
  }
}
