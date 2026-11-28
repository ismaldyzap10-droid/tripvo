function renderTienda(categoria = 'Todas', btnEl = null) {
  const cont = document.getElementById('grid-tienda');
  if (!cont) return;

  if (btnEl) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }

  const db = getDB();
  const lista = categoria === 'Todas' ? db.productos : db.productos.filter(p => p.categoria === categoria);

  cont.innerHTML = lista.map(prod => `
    <article class="card">
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <div class="card-body">
        <span class="card-tag">${prod.categoria} • Stock: ${prod.stock}</span>
        <h3 class="card-title">${prod.nombre}</h3>
        <p class="card-text">${prod.descripcion}</p>
        <div class="card-footer">
          <span class="price">$${prod.precio}</span>
          <div style="display:flex;gap:0.35rem;">
            <a href="producto.html?id=${prod.id}" class="btn btn-outline btn-sm">Ver</a>
            <button onclick="agregarAlCarrito(${prod.id})" class="btn btn-yellow btn-sm">+ Carrito</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

function cargarProductoDetalle() {
  const id = Number(new URLSearchParams(window.location.search).get('id'));
  const db = getDB();
  const prod = db.productos.find(p => p.id === id) || db.productos[0];
  document.getElementById('producto-detalle').innerHTML = `
    <div class="card" style="max-width:780px;margin:auto;">
      <img src="${prod.imagen}" alt="${prod.nombre}" style="height:340px;">
      <div class="card-body">
        <span class="card-tag">${prod.categoria}</span>
        <h1 class="section-title">${prod.nombre}</h1>
        <p style="margin:1rem 0;">${prod.descripcion}</p>
        <p><strong>Disponibilidad en inventario:</strong> ${prod.stock} unidades</p>
        <div class="card-footer" style="margin-top:1.5rem;">
          <span class="price">$${prod.precio} USD</span>
          <div style="display:flex;gap:0.5rem;">
            <a href="tienda.html" class="btn btn-outline">Volver a Tienda</a>
            <button onclick="agregarAlCarrito(${prod.id})" class="btn btn-primary">Agregar al Carrito</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function agregarAlCarrito(prodId) {
  const db = getDB();
  const prod = db.productos.find(p => p.id === prodId);
  if (!prod || prod.stock <= 0) return alert('Producto sin stock disponible.');

  const cart = getCart();
  const existente = cart.find(i => i.id === prodId);
  if (existente) {
    existente.cantidad += 1;
  } else {
    cart.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, cantidad: 1 });
  }
  localStorage.setItem('tripvo_cart', JSON.stringify(cart));
  renderNavbar();
  alert(`"${prod.nombre}" agregado al carrito.`);
}

function renderCarrito() {
  const tbody = document.getElementById('tabla-carrito');
  if (!tbody) return;
  const cart = getCart();
  let total = 0;

  if (!cart.length) {
    tbody.innerHTML = `<tr><td colspan="5">Tu carrito está vacío. <a href="tienda.html" style="color:var(--primary);font-weight:700;">Ir a la tienda</a></td></tr>`;
    document.getElementById('carrito-total').textContent = '$0 USD';
    return;
  }

  tbody.innerHTML = cart.map((item, index) => {
    const sub = item.precio * item.cantidad;
    total += sub;
    return `
      <tr>
        <td><strong>${item.nombre}</strong></td>
        <td>$${item.precio} USD</td>
        <td><input type="number" min="1" value="${item.cantidad}" style="width:70px;padding:5px;border-radius:6px;border:1px solid var(--border);" onchange="cambiarCantidad(${index}, this.value)"></td>
        <td><strong>$${sub} USD</strong></td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${index})">Quitar</button></td>
      </tr>
    `;
  }).join('');
  document.getElementById('carrito-total').textContent = `$${total} USD`;
}

function cambiarCantidad(index, val) {
  const cart = getCart();
  cart[index].cantidad = Math.max(1, Number(val));
  localStorage.setItem('tripvo_cart', JSON.stringify(cart));
  renderCarrito();
  renderNavbar();
}

function eliminarDelCarrito(index) {
  const cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem('tripvo_cart', JSON.stringify(cart));
  renderCarrito();
  renderNavbar();
}

function finalizarPedido(e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    alert('Debes iniciar sesión para continuar al pago.');
    return (window.location.href = 'login.html');
  }
  const cart = getCart();
  if (!cart.length) return alert('No hay productos en el carrito.');

  const total = cart.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const direccion = document.getElementById('chk-direccion').value;

  localStorage.setItem('tripvo_pago_pendiente', JSON.stringify({
    tipo: 'carrito',
    total,
    items: cart.map(i => ({ nombre: i.nombre, cantidad: i.cantidad, subtotal: i.precio * i.cantidad })),
    detalleExtra: `Entrega / Punto de recogida: ${direccion}`,
    datosPedido: { direccion }
  }));

  window.location.href = 'pago.html';
}

function renderMisCompras() {
  const user = getCurrentUser();
  if (!user) return (window.location.href = 'login.html');
  const db = getDB();
  const compras = db.pedidos.filter(p => p.usuarioId === user.id);
  const tbody = document.getElementById('tabla-mis-compras');

  if (!compras.length) {
    tbody.innerHTML = `<tr><td colspan="6">No has realizado compras aún. <a href="tienda.html" style="color:var(--primary);font-weight:700;">Explorar tienda</a></td></tr>`;
    return;
  }

  tbody.innerHTML = compras.map(c => `
    <tr>
      <td><span class="ref-code">${c.referenciaPago || '#' + c.id.toString().slice(-5)}</span></td>
      <td>${c.fecha}</td>
      <td>${c.items.map(i => `${i.nombre} (x${i.cantidad})`).join(', ')}</td>
      <td>$${c.total} USD (${c.metodoPago})</td>
      <td><span class="status-pill">${c.estado}</span></td>
    </tr>
  `).join('');
}
