// Fogos de artifício + confetes em canvas, sem bibliotecas externas.
// Expõe window.FX = { festa(duracaoMs), explodirEm(x, y) }
(function () {
  'use strict';

  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PALETAS = [
    ['#ffd166', '#fff3c4'],
    ['#ff6b9d', '#ffd1e0'],
    ['#5ad1ff', '#d6f3ff'],
    ['#9b8cff', '#e4defc'],
    ['#7ef0c0', '#d9fbef'],
    ['#ffb703', '#ff8a3d'],
    ['#ff3d6e', '#ffd166']
  ];
  const CORES_CONFETE = ['#ffd166', '#ffb703', '#ff6b9d', '#5ad1ff', '#7ef0c0', '#ffffff', '#ff8a3d', '#b6a8ff'];

  const TETO_FAISCAS = 1600;
  const TETO_CONFETES = 420;

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let foguetes = [];
  let faiscas = [];
  let confetes = [];
  let rodando = false;
  let ultimoT = 0;

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  redimensionar();
  window.addEventListener('resize', redimensionar);

  function entre(a, b) { return a + Math.random() * (b - a); }
  function escolher(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  function acordar() {
    if (rodando) return;
    rodando = true;
    ultimoT = performance.now();
    window.requestAnimationFrame(quadro);
  }

  // ---------- foguete que sobe ----------
  function lancarFoguete(xAlvo, yAlvo) {
    const x = xAlvo !== undefined ? xAlvo : entre(largura * 0.12, largura * 0.88);
    const alvo = yAlvo !== undefined ? yAlvo : entre(altura * 0.12, altura * 0.42);
    const paleta = escolher(PALETAS);
    const escala = Math.min(1.35, Math.max(0.8, altura / 720));
    foguetes.push({
      x: x,
      y: altura + 8,
      vx: entre(-0.5, 0.5),
      vy: -entre(7.5, 10) * escala,
      alvoY: alvo,
      cor: paleta[0],
      cor2: paleta[1],
      rastro: []
    });
    acordar();
  }

  // ---------- explosão de faíscas ----------
  function explodir(x, y, cor, cor2) {
    const qtd = Math.floor(entre(46, 74));
    const forca = entre(2.6, 5.2);
    for (let i = 0; i < qtd; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const velocidade = Math.pow(Math.random(), 0.55) * forca + 0.6;
      const corFinal = Math.random() < 0.22 ? '#ffffff' : (Math.random() < 0.5 ? cor : (cor2 || cor));
      faiscas.push({
        x: x,
        y: y,
        vx: Math.cos(angulo) * velocidade,
        vy: Math.sin(angulo) * velocidade,
        vida: 1,
        decai: entre(0.011, 0.022),
        tam: entre(1.2, 2.6),
        cor: corFinal,
        rastro: []
      });
    }
    if (faiscas.length > TETO_FAISCAS) faiscas.splice(0, faiscas.length - TETO_FAISCAS);
  }

  // ---------- chuva de confetes ----------
  function soltarConfete(qtd) {
    for (let i = 0; i < qtd; i++) {
      confetes.push({
        x: entre(0, largura),
        y: entre(-altura * 0.25, -10),
        vx: entre(-1.3, 1.3),
        vy: entre(1.8, 4.2),
        rot: entre(0, Math.PI * 2),
        vr: entre(-0.16, 0.16),
        w: entre(7, 12),
        h: entre(4, 7),
        balanco: entre(0, Math.PI * 2),
        cor: escolher(CORES_CONFETE),
        vida: 1,
        decai: entre(0.0028, 0.005)
      });
    }
    if (confetes.length > TETO_CONFETES) confetes.splice(0, confetes.length - TETO_CONFETES);
    acordar();
  }

  // ---------- loop ----------
  function quadro(t) {
    const dt = Math.min(2.5, Math.max(0.2, (t - ultimoT) / 16.667));
    ultimoT = t;
    ctx.clearRect(0, 0, largura, altura);
    ctx.lineCap = 'round';

    // foguetes subindo
    for (let i = foguetes.length - 1; i >= 0; i--) {
      const f = foguetes[i];
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.rastro.push([f.x, f.y]);
      if (f.rastro.length > 7) f.rastro.shift();

      ctx.strokeStyle = f.cor;
      for (let j = 1; j < f.rastro.length; j++) {
        const a = j / f.rastro.length;
        ctx.globalAlpha = a * 0.8;
        ctx.lineWidth = 1.2 + a * 1.6;
        ctx.beginPath();
        ctx.moveTo(f.rastro[j - 1][0], f.rastro[j - 1][1]);
        ctx.lineTo(f.rastro[j][0], f.rastro[j][1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = f.cor2;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (f.y <= f.alvoY || f.vy >= 0) {
        explodir(f.x, f.y, f.cor, f.cor2);
        foguetes.splice(i, 1);
      }
    }

    // faíscas das explosões
    for (let i = faiscas.length - 1; i >= 0; i--) {
      const p = faiscas[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.pow(0.975, dt);
      p.vy = p.vy * Math.pow(0.975, dt) + 0.045 * dt;
      p.vida -= p.decai * dt;
      p.rastro.push([p.x, p.y]);
      if (p.rastro.length > 6) p.rastro.shift();
      if (p.vida <= 0) { faiscas.splice(i, 1); continue; }

      const alfa = Math.max(0, p.vida) * (0.78 + 0.22 * Math.sin(t * 0.02 + i));
      for (let j = 1; j < p.rastro.length; j++) {
        const a = (j / p.rastro.length) * alfa * 0.55;
        ctx.globalAlpha = a;
        ctx.strokeStyle = p.cor;
        ctx.lineWidth = p.tam * 0.8;
        ctx.beginPath();
        ctx.moveTo(p.rastro[j - 1][0], p.rastro[j - 1][1]);
        ctx.lineTo(p.rastro[j][0], p.rastro[j][1]);
        ctx.stroke();
      }
      ctx.globalAlpha = alfa;
      ctx.fillStyle = p.cor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.tam * (0.6 + p.vida * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }

    // confetes
    for (let i = confetes.length - 1; i >= 0; i--) {
      const c = confetes[i];
      c.balanco += 0.08 * dt;
      c.x += (c.vx + Math.sin(c.balanco) * 0.9) * dt;
      c.y += c.vy * dt;
      c.vy = Math.min(c.vy + 0.03 * dt, 4.6);
      c.rot += c.vr * dt;
      c.vida -= c.decai * dt;
      if (c.y > altura + 30 || c.vida <= 0) { confetes.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, c.vida * 2.4));
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.cor;
      // efeito de papel virando no ar
      ctx.scale(1, Math.abs(Math.cos(c.rot * 0.9)) * 0.85 + 0.15);
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    if (foguetes.length || faiscas.length || confetes.length) {
      window.requestAnimationFrame(quadro);
    } else {
      rodando = false;
      ctx.clearRect(0, 0, largura, altura);
    }
  }

  // ---------- API pública ----------
  function festa(duracaoMs) {
    if (reduzido) return;
    const fim = performance.now() + (duracaoMs || 1800);
    const tic = function () {
      if (performance.now() > fim) return;
      lancarFoguete();
      if (Math.random() < 0.3) soltarConfete(Math.floor(entre(8, 18)));
      window.setTimeout(tic, entre(130, 340));
    };
    tic();
    soltarConfete(Math.min(60, Math.floor(largura / 16)));
  }

  function explodirEm(x, y) {
    if (reduzido) return;
    explodir(x, y, '#ffd166', '#ff8a3d');
    acordar();
  }

  window.FX = {
    festa: festa,
    explodirEm: explodirEm
  };
})();
