function getCurrentUser() {
  return JSON.parse(localStorage.getItem('tripvo_user'));
}

function getCart() {
  return JSON.parse(localStorage.getItem('tripvo_cart')) || [];
}

function renderNavbar() {
  const header = document.getElementById('main-header');
  if (!header) return;
  const user = getCurrentUser();
  const cartCount = getCart().reduce((acc, item) => acc + item.cantidad, 0);
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const active = (page) => currentPage === page ? 'active' : '';

  let userLinks = `
    <a href="login.html" class="${active('login.html')}">Iniciar sesión</a>
    <a href="registro.html" class="btn btn-yellow btn-sm">Crear cuenta</a>
  `;

  if (user) {
    userLinks = `
      <a href="mis-reservas.html" class="${active('mis-reservas.html')}">Mis Reservas</a>
      <a href="mis-compras.html" class="${active('mis-compras.html')}">Mis Compras</a>
      <a href="mi-cuenta.html" class="${active('mi-cuenta.html')}">Cuenta (${user.nombre.split(' ')[0]})</a>
      ${user.rol === 'admin' ? `<a href="admin.html" class="btn btn-yellow btn-sm">Admin</a>` : ''}
      <button onclick="logout()" class="btn btn-light-outline btn-sm">Salir</button>
    `;
  }

  header.innerHTML = `
    <div class="nav-container">
      <a href="index.html" class="logo">Trip<span>vo</span></a>
      <nav class="nav-links">
        <a href="index.html" class="${active('index.html')}">Inicio</a>
        <a href="excursiones.html" class="${active('excursiones.html')}">Excursiones</a>
        <a href="guias.html" class="${active('guias.html')}">Guías y Contacto</a>
        <a href="tienda.html" class="${active('tienda.html')}">Tienda</a>
        <a href="estadisticas.html" class="${active('estadisticas.html')}">Estadísticas</a>
        <a href="carrito.html" class="${active('carrito.html')}">Carrito <span class="badge">${cartCount}</span></a>
        ${userLinks}
      </nav>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById('main-footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-grid">
      <div>
        <h4>Trip<span>vo</span></h4>
        <p>Excursiones con guías asignados, salidas grupales con fecha fija o tours personales y tienda de aventura.</p>
      </div>
      <div>
        <h4>Secciones</h4>
        <a href="excursiones.html">Excursiones (10 Destinos)</a>
        <a href="guias.html">Guías y Asistencia / Contacto</a>
        <a href="tienda.html">Tienda (30 Artículos)</a>
        <a href="estadisticas.html">Estadísticas de Giras</a>
      </div>
      <div>
        <h4>Mi Cuenta y Pagos</h4>
        <a href="mi-cuenta.html">Perfil del Cliente</a>
        <a href="mis-reservas.html">Mis Reservas</a>
        <a href="carrito.html">Carrito y Pago en Línea</a>
        <a href="mis-compras.html">Historial de Compras</a>
      </div>
    </div>
  `;
}

function logout() {
  localStorage.removeItem('tripvo_user');
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  getDB();
  renderNavbar();
  renderFooter();
});
