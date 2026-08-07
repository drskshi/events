function initNav(active = '') {
  const user = Auth.getUser();
  const adminLink = user?.role === 'admin'
    ? `<a href="/pages/admin.html" class="${active === 'admin' ? 'active' : ''}">Admin</a>`
    : '';
  const authBtn = user
    ? `<button type="button" id="logout-btn" class="btn btn-line" style="min-height:40px;padding:0.45rem 0.9rem">Log out</button>`
    : `<a href="/pages/auth.html" class="btn btn-ink" style="min-height:40px;padding:0.45rem 0.9rem">Sign in</a>`;

  const top = document.getElementById('topbar');
  if (top) {
    top.innerHTML = `
      <div class="shell topbar">
        <a href="/" class="brand">Events <span>Ticketing</span> System</a>
        <nav class="top-links">
          <a href="/" class="${active === 'home' ? 'active' : ''}">Home</a>
          <a href="/pages/tickets.html" class="${active === 'tickets' ? 'active' : ''}">Seats</a>
          <a href="/pages/cart.html" class="${active === 'cart' ? 'active' : ''}">Bag <span data-cart-count>0</span></a>
          <a href="/pages/dashboard.html" class="${active === 'dashboard' ? 'active' : ''}">Passes</a>
          ${adminLink}
          ${authBtn}
        </nav>
      </div>`;
  }

  const dock = document.getElementById('dock');
  if (dock) {
    dock.innerHTML = `
      <a href="/" class="${active === 'home' ? 'active' : ''}"><span class="dot"></span>Home</a>
      <a href="/pages/tickets.html" class="${active === 'tickets' ? 'active' : ''}"><span class="dot"></span>Seats</a>
      <a href="/pages/cart.html" class="${active === 'cart' ? 'active' : ''}"><span class="dot"></span>Bag <span data-cart-count>0</span></a>
      <a href="${user ? '/pages/dashboard.html' : '/pages/auth.html'}" class="${active === 'dashboard' || active === 'auth' ? 'active' : ''}"><span class="dot"></span>${user ? 'Passes' : 'Sign in'}</a>
    `;
  }

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    Auth.clear();
    location.href = '/';
  });
  Cart.updateBadge();
}
window.initNav = initNav;
