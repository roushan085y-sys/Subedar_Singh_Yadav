/* index page: upload icon + right click band */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
  .upb{position:fixed;right:20px;bottom:88px;z-index:60;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--glow);color:#000;box-shadow:0 10px 30px rgba(201,180,88,.4);transition:transform .3s}
  .upb:hover{transform:scale(1.1)}
  .upb svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  </style>`);
  document.body.insertAdjacentHTML('beforeend', `<a class="upb" href="upload.html" title="Photo / Video upload karein" aria-label="Photo / Video upload karein">
    <svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg></a>`);
  addEventListener('contextmenu', e => e.preventDefault());
})();
