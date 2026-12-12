// Cierra el menú móvil al seleccionar una sección.
document.querySelectorAll('.navbar-nav .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('#menu');
    if (menu && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Actualiza automáticamente el año del pie de página.
document.querySelector('#year').textContent = new Date().getFullYear();
