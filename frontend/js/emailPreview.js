function showEmailPreview(id, data) {
  const el = document.getElementById(id);
  if (!el || !data) return;
  const parts = [];
  if (data.demoOtp) parts.push(`<p><strong>Demo code:</strong> <span style="letter-spacing:0.2em">${data.demoOtp}</span></p>`);
  if (data.emailPreviewUrl) {
    parts.push(`<p class="mt-2">SMTP not set for inbox — open test email:</p>
      <a class="btn btn-ink" style="margin-top:0.5rem" href="${data.emailPreviewUrl}" target="_blank" rel="noopener">Open email preview</a>`);
  }
  if (data.emailPreviewUrls?.length) {
    data.emailPreviewUrls.forEach((url, i) => {
      parts.push(`<a class="btn btn-line" style="margin-top:0.5rem;display:inline-flex" href="${url}" target="_blank">Ticket email ${i + 1}</a>`);
    });
  }
  if (!parts.length) return;
  el.innerHTML = `<div class="msg info">${parts.join('')}</div>`;
  el.classList.remove('hidden');
  el.hidden = false;
}
window.showEmailPreview = showEmailPreview;
