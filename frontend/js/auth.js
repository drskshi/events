const Auth = {
  getUser() {
    try { return JSON.parse(localStorage.getItem('ets_user') || 'null'); } catch { return null; }
  },
  setSession(token, user) {
    localStorage.setItem('ets_token', token);
    localStorage.setItem('ets_user', JSON.stringify(user));
  },
  clear() {
    localStorage.removeItem('ets_token');
    localStorage.removeItem('ets_user');
  },
  isLoggedIn() { return !!localStorage.getItem('ets_token'); },
  isAdmin() { const u = this.getUser(); return u && u.role === 'admin'; },
  isGuest() { const u = this.getUser(); return u && u.isGuest; },
  requireAuth(to = '/pages/auth.html') {
    if (!this.isLoggedIn()) {
      location.href = `${to}?next=${encodeURIComponent(location.pathname)}`;
      return false;
    }
    return true;
  },
};
window.Auth = Auth;
