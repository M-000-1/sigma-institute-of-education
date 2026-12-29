document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-header nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      menuButton.textContent = '☰';
    }));
  }

  document.querySelectorAll('nav a, .btn, .text-link, .under-link, .header-cta').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });

  const cards = document.querySelectorAll('.course-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    cards.forEach(card => observer.observe(card));
  } else cards.forEach(card => card.classList.add('visible'));

  const form = document.querySelector('#enquiryForm');
  const status = document.querySelector('#formStatus');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [
      ['Student name', data.get('student')],
      ['Father name', data.get('father')],
      ['Mobile', data.get('mobile')],
      ['Email', data.get('email')],
      ['Qualification', data.get('qualification')],
      ['Course', data.get('course')],
      ['Address', data.get('address')],
      ['Question', data.get('message') || 'Not provided']
    ];
    const subject = encodeURIComponent('Admission enquiry - Sigma Institute of Education - 2027-28');
    const body = encodeURIComponent('Admission enquiry for session 2027-28\n\n' +
      fields.map(([label,value]) => label + ': ' + (value || 'Not provided')).join('\n') +
      '\n\nPlease contact me with admission information.');
    if (status) status.textContent = 'Your email app is opening. Review the details and press Send there.';
    window.location.href = 'mailto:Sigmainstituteofeducation@gmail.com?subject=' + subject + '&body=' + body;
  });
});

/* Reliable mobile campus illustration: independent 2D canvas, no WebGL/CDN dependency. */
(() => {
  const canvas = document.getElementById('campusFallback');
  if (!canvas) return;
  const draw = () => {
    const w = Math.max(300, canvas.clientWidth || 600);
    const h = Math.max(220, canvas.clientHeight || 400);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const sky = ctx.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#1c5685'); sky.addColorStop(.58,'#0c315e'); sky.addColorStop(1,'#071a3a');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    const cx=w*.51, ground=h*.79, bw=w*.48, bh=h*.34, bx=cx-bw/2, by=ground-bh;
    const path=(pts,fill,stroke)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke();}};
    // distant hills and landscaped grounds
    ctx.fillStyle='#193c5b';ctx.beginPath();ctx.moveTo(0,h*.58);for(let x=0;x<=w;x+=w/8)ctx.lineTo(x,h*(.49+Math.sin(x/w*5)*.035));ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
    path([[0,ground],[cx,ground-h*.13],[w,ground],[cx,h]],'#304d58');
    path([[cx-w*.09,ground],[cx+w*.09,ground],[cx+w*.025,h],[cx-w*.025,h]],'#b5b6ae');
    // side academic wings
    for(const side of [-1,1]){
      const x=cx+side*bw*.59, ww=bw*.39, y=ground-h*.22;
      path([[x-ww/2,y],[x-ww*.34,y-h*.07],[x+ww/2,y-h*.07],[x+ww/2,y]],'#6b91a8','#d4af37');
      path([[x-ww/2,y],[x+ww/2,y],[x+ww/2,ground-h*.02],[x-ww/2,ground-h*.02]],'#173b63','#d4af37');
      for(let r=0;r<2;r++)for(let k=0;k<4;k++){ctx.fillStyle='#9fd4e7';ctx.fillRect(x-ww*.39+k*ww*.22,y+10+r*22,ww*.12,13);}
    }
    // main building, roof and right side perspective
    path([[bx,by],[bx+bw*.13,by-bh*.13],[bx+bw,by-bh*.13],[bx+bw,by]],'#82a5b7','#e1bd67');
    path([[bx+bw,by],[bx+bw+bw*.14,by-bh*.13],[bx+bw+bw*.14,ground-bh*.13],[bx+bw,ground]],'#102b4b','#d4af37');
    path([[bx,by],[bx+bw,by],[bx+bw,ground],[bx,ground]],'#17436e','#d4af37');
    for(let r=0;r<3;r++)for(let k=0;k<7;k++){const x=bx+12+k*(bw-28)/7,y=by+13+r*(bh-20)/3;ctx.fillStyle=(r+k)%3===0?'#c0e7f0':'#5da0c0';ctx.fillRect(x,y,(bw-48)/9,Math.max(9,bh*.105));ctx.strokeStyle='#d4af37';ctx.strokeRect(x,y,(bw-48)/9,Math.max(9,bh*.105));}
    // glass entrance and front steps
    ctx.fillStyle='#a7dfec';ctx.fillRect(cx-bw*.09,by+bh*.42,bw*.18,ground-(by+bh*.42));ctx.strokeStyle='#e3c16f';ctx.strokeRect(cx-bw*.09,by+bh*.42,bw*.18,ground-(by+bh*.42));
    for(let n=0;n<4;n++){ctx.fillStyle='#d6dce0';ctx.fillRect(cx-bw*.16-n*4,ground+n*5,bw*.32+n*8,4);}
    // monumental entrance gate in foreground
    const gy=ground+h*.045, gh=h*.17;
    ctx.fillStyle='#d4dce1';ctx.fillRect(w*.11,gy-gh,w*.035,gh);ctx.fillRect(w*.855,gy-gh,w*.035,gh);
    ctx.fillStyle='#071a3a';ctx.fillRect(w*.11,gy-gh,w*.78,h*.055);ctx.strokeStyle='#d4af37';ctx.lineWidth=2;ctx.strokeRect(w*.11,gy-gh,w*.78,h*.055);
    ctx.fillStyle='#f6dda0';ctx.textAlign='center';ctx.font='bold '+Math.max(9,w*.019)+'px Arial';ctx.fillText('SIGMA INSTITUTE OF EDUCATION',cx,gy-gh+h*.037);
    // trees, path lights and warm highlights
    for(const x of [w*.07,w*.22,w*.78,w*.93]){ctx.fillStyle='#765039';ctx.fillRect(x-3,ground-h*.17,6,h*.17);ctx.fillStyle='#2c8062';ctx.beginPath();ctx.arc(x,ground-h*.18,h*.055,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle='#f1d58a';ctx.textAlign='left';ctx.font='600 10px Arial';ctx.fillText('SIGMA CAMPUS  ·  MADHOGARH',15,20);
  };
  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(canvas);
  else window.addEventListener('resize',draw);
})();
