const API = {
  base: '/api',
  getToken() { return localStorage.getItem('ets_token'); },
  headers() {
    const h = { 'Content-Type': 'application/json' };
    const t = this.getToken();
    if (t) h.Authorization = `Bearer ${t}`;
    return h;
  },
  async request(path, options = {}) {
    const res = await fetch(`${this.base}${path}`, {
      ...options,
      headers: { ...this.headers(), ...options.headers },
    });
    let data = {};
    try { data = await res.json(); } catch { data = { message: 'Invalid response' }; }
    if (!res.ok) {
      const err = new Error(data.message || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  },
  get(p) { return this.request(p); },
  post(p, body) { return this.request(p, { method: 'POST', body: JSON.stringify(body) }); },
  patch(p, body) { return this.request(p, { method: 'PATCH', body: JSON.stringify(body) }); },
  delete(p) { return this.request(p, { method: 'DELETE' }); },
};
window.API = API;
