/* Founder site. Content below is the built-in version; the Journey and the Profile text can be edited from NUKEY Hub > Founder
   (saved in Supabase table founder_content) and replace the built-in ones here. */
(function () {
  'use strict';
  var CFG = window.FOUNDER_CONFIG || {}, CK = 'founder.content.v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var isImg = function (s) { return typeof s === 'string' && /^(data:image\/(png|jpe?g|webp|gif);base64,|https:\/\/|assets\/)/i.test(s); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DEFAULT = {
    profile: {
      name: 'Ishaq',
      roles: ['Creative Entrepreneur', 'Technology Enthusiast', 'Business Leader', 'Digital Creator'],
      tagline: 'Turning Creative Ideas into Innovative Solutions.',
      about: [
        'I am a self-driven creative entrepreneur, technology enthusiast and multi-disciplinary digital creator passionate about transforming ideas into meaningful products, brands and digital experiences.',
        'With practical experience in business management, organizational leadership, digital marketing, branding, photography, graphic design, video production and web development, I bring together creativity, technology and strategic thinking to develop innovative solutions.',
        'As the founder of NUKEY.LK, I focus on building digital products, creative brands and technology-driven business initiatives. My journey is driven by continuous learning, experimentation, innovation and the ambition to turn possibilities into reality.',
        'I believe that creativity combined with technology and strategic thinking can create meaningful opportunities and lasting impact.'
      ],
      philosophy: "Don't think it's impossible. Even impossible says I'm possible.",
      philosophySub: 'I believe in learning continuously, thinking differently and turning ambitious ideas into reality.',
      email: 'ishaqmohameth@gmail.com', phone: '0789929233', location: '', photo: ''
    },
    journey: [
      { year: '', title: 'Curiosity & creative roots', text: 'It began with drawing, design and a curiosity about how things are made — teaching myself graphics, photography and editing long before it became a career.', image: '' },
      { year: '', title: 'Formal learning', text: 'Building the foundations: G.C.E. O/L, Microsoft Office, NVQ Level 4 in Graphic Design at Batticaloa Technical College, and a Diploma in Information Technology.', image: '' },
      { year: '', title: 'Leading at Naas Campus', text: 'Stepped into real responsibility — first as Marketing Manager, then as Chief Executive Officer — leading operations, people and growth.', image: '' },
      { year: '', title: 'Mentorship that shaped me', text: 'About 1.5 years of professional mentorship from Dr. I.L.M. Rifaz in leadership, strategic thinking, decision-making and business growth.', image: '' },
      { year: '', title: 'NUKEY.LK is born', text: 'Founded NUKEY.LK and launched Zio.lk, Pictora, Editos and Eduguru — turning ideas into products and brands.', image: '' }
    ],
    ventures: [
      { name: 'Zio.lk', kind: 'Digital Marketplace', text: 'A digital marketplace platform designed to help local businesses establish their online presence, showcase products and connect with customers.', url: 'https://zio.lk/', logo: 'assets/brands/zio.webp' },
      { name: 'Pictora', kind: 'Photography & Visual Storytelling', text: 'A photography brand focused on capturing meaningful moments through creative photography, visual storytelling and professional photo editing.', url: 'https://pictora.nukey.lk/', logo: 'assets/brands/pictora.webp' },
      { name: 'Editos', kind: 'Creative Production', text: 'A creative initiative focused on graphic design, branding, video editing, web development and innovative digital content production.', url: 'https://editos.nukey.lk/', logo: 'assets/brands/editos.webp' },
      { name: 'Eduguru', kind: 'Education', text: 'An education-focused brand built to make learning more accessible and engaging.', url: 'https://eduguru.lk/', logo: 'assets/brands/eduguru.webp' }
    ],
    nukeyLead: 'NUKEY.LK is my entrepreneurial initiative focused on digital innovation, technology, creative services and developing meaningful digital products.',
    experience: [
      { role: 'Chief Executive Officer (CEO)', org: 'Naas Campus', time: '3 months', points: ['Led institutional operations and administrative activities.', 'Coordinated staff, academic operations and organizational management.', 'Contributed to strategic planning and institutional development.', 'Managed student-related operations and organizational progress.'] },
      { role: 'Marketing Manager', org: 'Naas Campus', time: '6 months', points: ['Developed marketing strategies and promotional campaigns.', 'Managed social media and digital marketing activities.', 'Created promotional content and marketing materials.', 'Supported student recruitment, lead generation and brand awareness.'] },
      { role: 'Representative', org: 'CRAKS — Centre for Research and Knowledge Sharing', time: '', points: ['Represented the organization in its activities and initiatives.', 'Supported communication, coordination and organizational development.'] },
      { role: 'Marketing Manager', org: 'Shakeel Super Market', time: '2 months', points: ['Supported marketing and promotional activities.', 'Developed creative marketing ideas.', 'Contributed to customer engagement and business visibility.'] }
    ],
    education: [
      { title: 'Diploma in Information Technology', place: 'Harwest International Business College', note: 'Student ID: HIBC-2026-04016' },
      { title: 'NVQ Level 4 — Graphic Design', place: 'Batticaloa Technical College, Sri Lanka', note: '' },
      { title: 'Certificate Course in Microsoft Office', place: 'Orion International Campus', note: '' },
      { title: 'G.C.E. Ordinary Level (O/L)', place: 'Academic results', note: '1A · 2C · 3B · 3S' }
    ],
    mentor: { name: 'Dr. I.L.M. Rifaz', role: 'Professional Mentor · approx. 1.5 years', lines: ['Deputy Regional Director of Health Services, Ampara District', 'Medical Superintendent, Ashraff Hospital, Kalmunai', 'Founder, Neosys Group of Companies'], text: 'Mentorship and guidance in leadership, entrepreneurship, business development, strategic thinking, decision-making and organizational growth.' },
    skills: [
      { group: 'Creative & Design', items: ['Graphic Design', 'Brand Identity & Branding', 'Creative Direction', 'Digital Illustration', 'Drawing & Artistic Design', 'Visual Communication'] },
      { group: 'Photography & Media', items: ['Photography', 'Photo Editing & Retouching', 'Video Editing', 'Videography', 'Creative Video Production', 'Visual Storytelling'] },
      { group: 'Technology & Development', items: ['Web Development', 'Website Design', 'UI/UX Concepts', 'AI Tools', 'AI-Assisted Creative Production', 'Digital Product Development'] },
      { group: 'Marketing & Business', items: ['Digital Marketing', 'Social Media Management', 'Marketing Strategy', 'Brand Development', 'Business Planning', 'Business Development', 'Creative Campaigns'] },
      { group: 'Innovation & Leadership', items: ['Creative Thinking', 'Idea Generation', 'Product Concept Development', 'Problem Solving', 'Strategic Planning', 'Leadership & Management', 'Project Coordination', 'Team Collaboration'] }
    ],
    strengths: ['Entrepreneurial Mindset', 'Self-Learning & Continuous Development', 'Creative & Innovative Thinking', 'Adaptability', 'Problem-Solving', 'Leadership', 'Strategic Decision-Making', 'Passion for Technology & Innovation'],
    interests: ['Artificial Intelligence & Emerging Technologies', 'Entrepreneurship & Business Innovation', 'Digital Transformation', 'Creative Industries', 'Photography & Visual Arts', 'Technology-Based Product Development', 'Branding & Creative Production'],
    languages: ['Tamil', 'English', 'Sinhala']
  };

  var D = DEFAULT;
  function merge(db) {
    var o = JSON.parse(JSON.stringify(DEFAULT));
    if (!db || typeof db !== 'object') return o;
    if (db.profile && typeof db.profile === 'object') Object.keys(db.profile).forEach(function (k) { var v = db.profile[k]; if (v !== '' && v != null && !(Array.isArray(v) && !v.length)) o.profile[k] = v; });
    if (Array.isArray(db.journey)) o.journey = db.journey.filter(function (j) { return j && (j.title || j.text); });
    return o;
  }

  /* ---------- render ---------- */
  function paint() {
    var P = D.profile, name = String(P.name || 'Ishaq');
    document.title = name + ' — Creative Entrepreneur, Founder of NUKEY.LK';
    var h = $('#heroName'); h.setAttribute('aria-label', name);
    h.innerHTML = name.split('').map(function (c, i) { return '<span style="--i:' + i + '" aria-hidden="true">' + esc(c) + '</span>'; }).join('');
    $('#heroWord').textContent = name.toUpperCase();
    $('#tagline').textContent = P.tagline;
    if (isImg(P.photo)) $('#heroImg').src = P.photo;
    var roles = (P.roles && P.roles.length ? P.roles : DEFAULT.profile.roles);
    $('#spinText').textContent = 'CREATIVE • FOUNDER • TECH • DESIGN • ';
    $('#ticker').innerHTML = [0, 1].map(function () { return roles.concat(['Founder of NUKEY.LK', 'Zio.lk', 'Pictora', 'Editos', 'Eduguru']).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(''); }).join('');
    startRoles(roles);

    $('#aboutTxt').innerHTML = (P.about || []).map(function (t, i) { return '<p' + (i === 0 ? ' class="big"' : '') + '>' + esc(t) + '</p>'; }).join('');
    var n = D.journey.length;
    $('#stats').innerHTML = [[n + '', 'Chapters so far'], ['4', 'Brands launched'], ['4', 'Leadership roles'], ['3', 'Languages']].map(function (s) { return '<div class="stat card3d reveal"><b data-count="' + esc(s[0]) + '">' + esc(s[0]) + '</b><span class="mono">' + esc(s[1]) + '</span></div>'; }).join('');

    $('#timeline').innerHTML = D.journey.length ? D.journey.map(function (j, i) {
      var yr = j.year ? esc(j.year) : String(i + 1).padStart(2, '0');
      return '<li class="tl-item reveal" data-side="' + (i % 2 ? 'r' : 'l') + '"><span class="tl-dot" aria-hidden="true"></span><span class="tl-year mono">' + yr + '</span>' +
        '<article class="tl-card card3d">' + (isImg(j.image) ? '<div class="tl-img"><img src="' + esc(j.image) + '" alt="' + esc(j.title) + '" loading="lazy" decoding="async"></div>' : '') +
        '<div class="tl-body">' + (j.tag ? '<span class="tl-tag mono">' + esc(j.tag) + '</span>' : '') + '<h3>' + esc(j.title) + '</h3><p>' + esc(j.text) + '</p></div></article></li>';
    }).join('') : '<li class="tl-empty">The journey is being written…</li>';

    $('#nukeyLead').textContent = D.nukeyLead;
    $('#vgrid').innerHTML = D.ventures.map(function (v, i) {
      var inner = '<div class="v-top"><span class="v-logo">' + (isImg(v.logo) ? '<img src="' + esc(v.logo) + '" alt="" loading="lazy" decoding="async">' : '<b>' + esc(v.name.charAt(0)) + '</b>') + '</span><div class="v-id"><span class="vnum mono">0' + (i + 1) + '</span><h3>' + esc(v.name) + '</h3></div></div><p class="vkind mono">' + esc(v.kind) + '</p><p class="vtext">' + esc(v.text) + '</p><span class="vgo mono">' + (v.url ? 'Visit ↗' : 'Coming soon') + '</span>';
      return v.url ? '<a class="vcard card3d reveal" href="' + esc(v.url) + '" target="_blank" rel="noopener" style="--d:' + (i * 80) + 'ms">' + inner + '</a>' : '<div class="vcard card3d reveal" style="--d:' + (i * 80) + 'ms">' + inner + '</div>';
    }).join('');

    $('#xp').innerHTML = D.experience.map(function (x, i) {
      return '<article class="xp-item card3d reveal" style="--d:' + (i * 60) + 'ms"><div class="xp-top"><h3>' + esc(x.role) + '</h3>' + (x.time ? '<span class="tag mono">' + esc(x.time) + '</span>' : '') + '</div><p class="xp-org">' + esc(x.org) + '</p><ul>' + x.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></article>';
    }).join('');
    $('#edu').innerHTML = D.education.map(function (e, i) { return '<div class="edu-item reveal" style="--d:' + (i * 60) + 'ms"><span class="edu-n mono">0' + (i + 1) + '</span><div><h3>' + esc(e.title) + '</h3><p>' + esc(e.place) + '</p>' + (e.note ? '<p class="note mono">' + esc(e.note) + '</p>' : '') + '</div></div>'; }).join('');
    var M = D.mentor;
    $('#mentor').innerHTML = '<p class="eyebrow mono"><i></i>Professional mentorship</p><h3>' + esc(M.name) + '</h3><p class="mrole mono">' + esc(M.role) + '</p><ul>' + M.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul><p>' + esc(M.text) + '</p>';

    $('#skills-grid').innerHTML = D.skills.map(function (s, i) { return '<div class="sk card3d reveal" style="--d:' + (i * 70) + 'ms"><h3 class="mono">' + esc(s.group) + '</h3><div class="chips">' + s.items.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>'; }).join('');
    var grp = function (t, a) { return '<div><h3 class="mono">' + t + '</h3><div class="chips">' + a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div></div>'; };
    $('#extras').innerHTML = grp('Personal strengths', D.strengths) + grp('Areas of interest', D.interests) + grp('Languages', D.languages);

    $('#qText').textContent = '“' + P.philosophy + '”'; $('#qSub').textContent = P.philosophySub;
    var wa = String(P.phone || '').replace(/\D/g, ''); if (wa.charAt(0) === '0') wa = '94' + wa.slice(1);
    var IC = {
      mail: '<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z M3.5 7l8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      phone: '<svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.8 4.5-2.2 1.4a11 11 0 0 0 5 5l1.4-2.2L19 14.5V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
      pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg>'
    };
    function btn(href, icon, label, val, ext) { return '<a class="cbtn" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><span class="cb-ic">' + icon + '</span><span class="cb-tx"><small class="mono">' + label + '</small><b>' + val + '</b></span><i class="cb-go" aria-hidden="true">↗</i></a>'; }
    function logoBtn(href, img, name, sub) { return '<a class="cbtn" href="' + href + '" target="_blank" rel="noopener"><span class="cb-ic logo"><img src="' + img + '" alt="" loading="lazy" decoding="async"></span><span class="cb-tx"><small class="mono">' + sub + '</small><b>' + name + '</b></span><i class="cb-go" aria-hidden="true">↗</i></a>'; }
    $('#contactGrid').innerHTML =
      (P.email ? btn('mailto:' + P.email, IC.mail, 'Email', esc(P.email)) : '') +
      (P.phone ? btn('tel:' + String(P.phone).replace(/s/g, ''), IC.phone, 'Call', esc(P.phone)) : '') +
      (wa ? btn('https://wa.me/' + wa, IC.wa, 'WhatsApp', 'Message me', true) : '') +
      (P.location ? '<div class="cbtn static"><span class="cb-ic">' + IC.pin + '</span><span class="cb-tx"><small class="mono">Location</small><b>' + esc(P.location) + '</b></span></div>' : '') +
      logoBtn('https://nukey.lk/', 'assets/brands/nukey.png', 'NUKEY.LK', 'Business · Website').replace('class="cbtn"', 'class="cbtn big"');
    $('#footTxt').textContent = '© ' + new Date().getFullYear() + ' ' + name + ' · Founder of NUKEY.LK';
    observe();
  }

  /* ---------- role rotator ---------- */
  var roleTimer;
  function startRoles(roles) {
    var el = $('#roleText'), i = 0; clearInterval(roleTimer);
    el.textContent = roles[0];
    if (reduce || roles.length < 2) return;
    roleTimer = setInterval(function () {
      el.classList.add('out');
      setTimeout(function () { i = (i + 1) % roles.length; el.textContent = roles[i]; el.classList.remove('out'); }, 380);
    }, 2600);
  }

  /* ---------- scroll reveal + progress + nav ---------- */
  var io;
  function observe() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.reveal:not(.in)').forEach(function (e) { io.observe(e); });
  }
  var tl;
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - innerHeight;
    $('#progress').style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
    $('#nav').classList.toggle('solid', h.scrollTop > 40);
    tl = tl || $('#timeline');
    if (tl) { var r = tl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / Math.max(1, r.height))); tl.style.setProperty('--fill', (p * 100).toFixed(1) + '%'); }
    var wy = Math.min(h.scrollTop, innerHeight);
    $('#hero').style.setProperty('--sy', wy.toFixed(0));
  }
  var ticking = false;
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- hero: drag / hover to turn the photo in 3D (mouse and finger) ---------- */
  var hero = $('#hero'), tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function loop() {
    cx += (tx - cx) * .12; cy += (ty - cy) * .12;
    hero.style.setProperty('--mx', cx.toFixed(3)); hero.style.setProperty('--my', cy.toFixed(3));
    if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) raf = requestAnimationFrame(loop); else raf = 0;
  }
  function aim(x, y) { tx = Math.max(-1, Math.min(1, x)); ty = Math.max(-1, Math.min(1, y)); if (!raf) raf = requestAnimationFrame(loop); }
  if (!reduce) {
    var dragging = false;
    hero.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') { dragging = true; hero.classList.add('touching'); } });
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && !dragging) return;
      var r = hero.getBoundingClientRect();
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    var rest = function () { dragging = false; hero.classList.remove('touching'); aim(0, 0); };
    hero.addEventListener('pointerup', rest); hero.addEventListener('pointercancel', rest); hero.addEventListener('pointerleave', rest);
    /* phones with a motion sensor: a slight tilt of the phone also turns the photo (Android; iPhone asks permission, so it is skipped) */
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function' && window.matchMedia && matchMedia('(pointer: coarse)').matches) {
      addEventListener('deviceorientation', function (e) { if (dragging || e.gamma == null) return; aim((e.gamma || 0) / 35, ((e.beta || 45) - 45) / 40); }, { passive: true });
    }
  }

  /* ---------- 3D tilt on cards ---------- */
  var tiltOn = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce, tiltEl = null;
  function untilt() { if (tiltEl) { tiltEl.style.setProperty('--rx', '0deg'); tiltEl.style.setProperty('--ry', '0deg'); tiltEl = null; } }
  if (tiltOn) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card3d');
      if (tiltEl && tiltEl !== c) untilt();
      if (!c) return; tiltEl = c;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, k = Math.min(1, 360 / Math.max(r.width, r.height)) * 9;
      c.style.setProperty('--ry', (x * k).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * k).toFixed(2) + 'deg');
    }, { passive: true });
    document.addEventListener('pointerleave', untilt);
  }


  /* ---------- live age (born 2008-01-03) ---------- */
  (function () {
    var ids = ["lfY", "lfM", "lfD", "lfH", "lfMi", "lfS"].map(function (i) { return document.getElementById(i); }); if (!ids[0]) return;
    var dot = document.getElementById("railDot"), B = new Date(2008, 0, 3, 5, 43, 0).getTime();
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    function tick() {
      var n = new Date(), y = n.getFullYear() - 2008, m = n.getMonth(), d = n.getDate() - 3, h = n.getHours() - 5, mi = n.getMinutes() - 43, s = n.getSeconds();
      if (s < 0) { s += 60; mi--; }
      if (mi < 0) { mi += 60; h--; }
      if (h < 0) { h += 24; d--; }
      if (d < 0) { m--; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
      if (m < 0) { y--; m += 12; }
      var v = [y, m, d, p(h), p(mi), p(s)];
      for (var i = 0; i < 6; i++) if (ids[i].textContent !== "" + v[i]) ids[i].textContent = v[i];
      if (dot) dot.style.left = Math.min(100, (n.getTime() - B) / (30 * 365.25 * 864e5) * 100).toFixed(2) + "%";
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ---------- mobile menu ---------- */
  var burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

  /* ---------- load: built-in first, then saved content ---------- */
  try { var c = JSON.parse(localStorage.getItem(CK) || 'null'); if (c) D = merge(c); } catch (e) { /* ignore */ }
  paint(); onScroll();
  requestAnimationFrame(function () { document.body.classList.add('ready'); });

  if (CFG.supabaseUrl && CFG.supabaseAnonKey) {
    fetch(String(CFG.supabaseUrl).replace(/\/+$/, '') + '/rest/v1/founder_content?id=eq.1&select=data', { headers: { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var d = rows && rows[0] && rows[0].data; if (!d) return;
        var s = JSON.stringify(d); try { if (localStorage.getItem(CK) === s) return; localStorage.setItem(CK, s); } catch (e) { /* storage full */ }
        D = merge(d); paint(); onScroll();
      }).catch(function () { /* keep what is shown */ });
  }
})();
