const $ = id => document.getElementById(id);
function initPage(act, title){
  document.documentElement.style.setProperty('--glow', CONFIG.glowColor);
  document.title = `${title} – ${CONFIG.name}`;
  $('brand').innerHTML = (CONFIG.logoImage ? `<img src="${CONFIG.logoImage}" alt="">`
    : `<svg viewBox="0 0 28 28"><rect width="28" height="28" rx="4" fill="#f4f2ee"/><path d="M5 5h8v10H5zM15 5h8v6h-8zM15 13h8v10h-8zM5 17h8v6H5z" fill="#d6a93a"/><path d="M13 13h2v2h-2z" fill="#070707"/></svg>`) + `<span>${CONFIG.name}</span>`;
  $('links').innerHTML = CONFIG.nav.map(n => {
    const h = n.href.startsWith('#') ? 'index.html' + n.href : n.href;
    return `<a href="${h}"${h === act ? ' class="act"' : ''}>${n.label}</a>`;
  }).join('');
  $('resume').textContent = CONFIG.resume.label; $('resume').href = CONFIG.resume.href;
  const f = $('pfoot');
  if (f) f.innerHTML = `<a class="big" href="index.html#contact">Have a project? Let's talk ↗</a>
    <div class="pbar"><span>© ${new Date().getFullYear()} ${CONFIG.name}</span><a href="index.html">← Back to home</a></div>`;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in');
    e.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%');
    io.unobserve(e.target);
  }), { threshold: .2 });
  document.querySelectorAll('.rv').forEach(n => io.observe(n));
}
const letters = t => [...t].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
