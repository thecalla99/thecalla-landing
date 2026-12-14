(() => {
  const opener = document.getElementById('certificate-link');
  const certificate = document.getElementById('certificate');
  if (!certificate || !opener || typeof certificate.showModal !== 'function') return;
  opener.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    certificate.showModal();
  });
  certificate.addEventListener('click', event => {
    if (event.target !== certificate) return;
    const r = certificate.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) certificate.close();
  });
  certificate.addEventListener('close', () => opener.focus({preventScroll: true}));
})();
