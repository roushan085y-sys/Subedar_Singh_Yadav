(() => {
  const sec = document.getElementById('services');
  if (!sec) return;
  /* ✏️ Cloudinary photo link: naam (chhote akshar) ke aage paste karo */
  const LINKS = {
    dada: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381489/Elderly_Man_Portrait_Cutout_niexiy.png',
    jitendra: '',
    bhola: 'https://res.cloudinary.com/doczpattu/image/upload/v1798382060/papa_u5islk.jpg',
    gorakh: '',
    manorma: '',
    rinku: '',
    amit: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381943/111111_eayegy.jpg',
    anuj: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381942/12_kwmuz0.jpg',
    akash: 'https://res.cloudinary.com/doczpattu/image/upload/v1798382555/akash_qya5jr.jpg',
    roushan: 'https://res.cloudinary.com/doczpattu/image/upload/v1798382314/WhatsApp_Image_2026-01-29_at_12.00.24_AM_caow85.png',
    sapna: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381738/WhatsApp_Image_2026-12-27_at_5.45.56_PM_jdtfu2.jpg',
    juhee: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381942/122_zqrwe1.jpg',
    payal: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381623/WhatsApp_Image_2026-12-26_at_7.18.36_PM_hnic30.jpg',
    shivam: 'https://res.cloudinary.com/doczpattu/image/upload/v1798381940/123_fwgfsm.jpg',
    shivani: 'https://res.cloudinary.com/doczpattu/image/upload/v1798611037/Snapchat-1300579297_smrqso.jpg',
  };

  const kids = [
    { name: 'Jitendra Singh Yadav', role: 'Bade Bete', kids: ['Amit', 'Anuj', 'Payal'] },
    { name: 'Bhola Singh Yadav', role: 'Beta', kids: ['Akash', 'Roushan', 'Sapna'] },
    { name: 'Gorakh Singh Yadav', role: 'Beta', kids: ['Juhee', 'Shivam', 'Shivani'] },
    { name: 'Manorma', role: 'Badi Beti', kids: [] },
    { name: 'Rinku', role: 'Beti', kids: [] }
  ];

  /* photo: image/family/naam.jpg (chhote akshar). Photo na ho to naam ka pehla akshar dikhega */
  const node = (name, role, cls = '', file = name.split(' ')[0].toLowerCase()) => `<div class="node ${cls}">
    <span class="face">${name[0]}<img src="${LINKS[file] || `image/family/${file}.jpg`}" alt="${name}" onerror="this.remove()"></span>
    <span><b>${name}</b>${role ? `<small>${role}</small>` : ''}</span></div>`;

  document.head.insertAdjacentHTML('beforeend', `<style>
  .vansh{--w:color-mix(in srgb,var(--glow) 65%,transparent);margin-top:clamp(40px,6vw,70px)}
  .vansh ul{list-style:none}
  .node{display:flex;align-items:center;gap:12px;background:#0c0c0c;border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:10px 12px;transition:transform .4s,border-color .3s,box-shadow .4s}
  .node:hover{transform:translateY(-5px);border-color:var(--glow);box-shadow:0 18px 40px -20px var(--glow)}
  .node b{display:block;font-weight:500}.node small{display:block;color:var(--muted);font-size:12px}
  .face{position:relative;flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;overflow:hidden;border:2px solid var(--glow);background:linear-gradient(135deg,#4a3d14,#141414)}
  .face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .node.big,.node.mid{flex-direction:column;text-align:center}
  .node.big{width:max-content;margin:0 auto;padding:18px 34px;border-color:var(--glow)}
  .big .face{width:130px;height:130px;font-size:40px}.mid .face{width:84px;height:84px;font-size:26px}
  .trunk{height:36px;width:0;margin:0 auto;border-left:2px dashed var(--w)}
  .kids{display:grid;grid-template-columns:repeat(5,1fr)}
  .kids>li{position:relative;padding:32px 8px 0}
  .kids>li::before{content:"";position:absolute;top:0;left:0;right:0;border-top:2px dashed var(--w)}
  .kids>li:first-child::before{left:50%}.kids>li:last-child::before{right:50%}
  .kids>li::after{content:"";position:absolute;top:0;left:50%;height:32px;border-left:2px dashed var(--w)}
  .grand{margin:0 0 0 8px;padding-top:4px}
  .grand li{position:relative;padding:12px 0 0 20px}
  .grand li::before{content:"";position:absolute;left:0;top:-4px;bottom:0;border-left:2px dashed var(--w)}
  .grand li:last-child::before{bottom:auto;height:50px}
  .grand li::after{content:"";position:absolute;left:0;top:46px;width:20px;border-top:2px dashed var(--w)}
  @media (max-width:900px){
    .kids{display:block}.trunk{margin-left:8px}
    .node.big{margin:0;width:100%}
    .kids>li{padding:14px 0 0 24px}
    .kids>li::before,.kids>li:first-child::before,.kids>li:last-child::before{left:8px;right:auto;top:0;bottom:0;border-top:0;border-left:2px dashed var(--w)}
    .kids>li:last-child::before{bottom:auto;height:74px}
    .kids>li::after{left:8px;top:72px;width:16px;height:0;border-left:0;border-top:2px dashed var(--w)}
    .node.mid{flex-direction:row;text-align:left}
  }
  /* ---------- animation: dada ji, phir bete-betiyan, phir pote-potiyan ---------- */
  .vansh .node,.vansh .trunk,.vansh .kids>li,.vansh .grand li{--t:0s}
  .vansh .node{opacity:0}
  .vansh.in .node{animation:aao .8s cubic-bezier(.2,.8,.3,1.3) var(--t) backwards;opacity:1}
  .vansh .trunk,.vansh .kids>li::before,.vansh .kids>li::after,.vansh .grand li::before,.vansh .grand li::after{clip-path:inset(0 0 100% 0);transition:clip-path .7s ease var(--t)}
  .vansh.in .trunk,.vansh.in .kids>li::before,.vansh.in .kids>li::after,.vansh.in .grand li::before,.vansh.in .grand li::after{clip-path:inset(-4px)}
  .vansh.in .face{animation:chamak 2.8s ease-in-out infinite}
  .vansh.in .big .face{animation-duration:2s}
  @keyframes aao{from{opacity:0;transform:translateY(30px) scale(.6)}}
  @keyframes chamak{50%{box-shadow:0 0 0 5px color-mix(in srgb,var(--glow) 18%,transparent),0 0 24px var(--glow)}}
  @media (prefers-reduced-motion:reduce){.vansh *,.vansh *::before,.vansh *::after{animation:none!important;transition:none!important}}
  </style>`);

  sec.innerHTML = `<h2>Dada ji ka parivaar</h2>
  <div class="vansh">
    ${node('Subedar Singh', 'Dada Ji', 'big', 'dada')}
    <div class="trunk"></div>
    <ul class="kids">${kids.map(k => `<li>${node(k.name, k.role, 'mid')}
      ${k.kids.length ? `<ul class="grand">${k.kids.map(g => `<li>${node(g, '')}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>
  </div>`;

  /* har peedhi thodi der se aaye */
  const tree = sec.querySelector('.vansh');
  const delay = (q, start, gap) => tree.querySelectorAll(q).forEach((e, i) => e.style.setProperty('--t', (start + i * gap).toFixed(2) + 's'));
  delay('.trunk', .5, 0);
  delay('.kids>li', .9, .18);
  delay('.kids>li>.node', 1.3, .18);
  delay('.grand li', 2.2, .15);
  delay('.grand .node', 2.5, .15);
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { tree.classList.add('in'); o.disconnect(); }
  }), { threshold: .12 }).observe(tree);

  const link = document.querySelector('#links a[href="#services"]');
  if (link) link.textContent = 'Parivaar';
})();
