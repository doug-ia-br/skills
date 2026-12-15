import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const q = new URLSearchParams(location.search);
const NOME = q.get('scene') || 'vibe-doc';
const S = parseFloat(q.get('s') || '1.5');
const W = 880, H = NOME === 'jornada' ? 240 : 320;
const OR = 0xE38B3D, AM = 0xF2B57A, GR = 0x7BC88F, RD = 0xE5675A, TX = 0xEDE7E1, SURF = 0x1a1716;
const SANS = "600 {s}px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "{w} {s}px ui-monospace,SFMono-Regular,Menlo,Consolas,'DejaVu Sans Mono',monospace";
const f = (tpl, s, w = 400) => tpl.replace('{s}', s).replace('{w}', w);

// ── utilidades de tempo ─────────────────────────────────────────────────────
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eout = (x) => 1 - Math.pow(1 - x, 3);
const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const back = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const fadeLoop = (t) => 1 - seg(t, .93, 1); // tudo some no fim do ciclo

// ── renderer e cena base ───────────────────────────────────────────────────
const gl = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true, alpha: false });
renderer.setPixelRatio(1); renderer.setSize(W * S, H * S, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0B0B0B);
scene.fog = new THREE.Fog(0x0B0B0B, 14, 30);
const cam = new THREE.PerspectiveCamera(30, (W * 1.5) / H, .1, 100);
if (NOME === 'jornada') cam.aspect = W / H;
scene.add(new THREE.HemisphereLight(0xffeedd, 0x0b0b0b, .55));
const key = new THREE.DirectionalLight(0xfff1e0, 2.2); key.position.set(4, 9, 6); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); key.shadow.radius = 6; key.shadow.bias = -0.0008;
scene.add(key);
const fill = new THREE.DirectionalLight(0xffe8d6, .9); fill.position.set(-2, 3, 12); scene.add(fill);
const rim = new THREE.PointLight(OR, 40, 30, 1.6); rim.position.set(-3, 3, -4); scene.add(rim);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x100e0d, roughness: .95 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(80, 80, 0x2a2622, 0x1c1917); grid.position.y = .002; grid.material.transparent = true; grid.material.opacity = .55; scene.add(grid);

// ── peças ──────────────────────────────────────────────────────────────────
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .45, metalness: .1, ...o });
const box = (w, h, d, m, r = .06) => { const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); b.castShadow = b.receiveShadow = true; return b; };
function texto(linhas, { w = 512, h = 256, bg = null, cor = '#EDE7E1', pad = 36, fonte = f(MONO, 44, 600), lh = 56, borda = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 28); x.fill(); }
  if (borda) { x.strokeStyle = borda; x.lineWidth = 6; x.beginPath(); x.roundRect(3, 3, w - 6, h - 6, 26); x.stroke(); }
  (Array.isArray(linhas) ? linhas : [linhas]).forEach((l, i) => {
    const o = typeof l === 'string' ? { t: l } : l;
    x.font = o.fonte || fonte; x.fillStyle = o.cor || cor; x.textBaseline = 'top'; x.fillText(o.t, pad, pad + i * lh + (o.dy || 0));
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const placa = (tex, w, h, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, ...o }));
function setOp(obj, op) { obj.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = op * (o.userData.op ?? 1); o.visible = op > .002; } }); }
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glow = (color, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(s, s, 1); return sp; };

// ── cenas ──────────────────────────────────────────────────────────────────
const CENAS = {};
const meta = {};

CENAS['vibe-doc'] = () => {
  meta.x = { fase: 'COMEÇAR · 1', nome: 'vibe-doc', linhas: ['Entrevista você e escreve o', 'briefing que a IA lê antes', 'de construir.'], peca: 'Cria o Vibe Doc desse projeto' };
  cam.position.set(7.5, 6.2, 9.5); const alvo = new THREE.Vector3(2.9, 1.0, 0);
  const nomes = ['docs/decisoes.md', 'docs/fluxos.md', 'docs/personas.md', 'docs/contexto.md', 'DESIGN.md', 'AGENTS.md'];
  const cards = nomes.map((n, i) => {
    const g = new THREE.Group();
    const destaque = i >= 4;
    const b = box(3.2, .14, 2.1, mat(destaque ? 0x2a1d12 : SURF, { emissive: destaque ? OR : 0x000000, emissiveIntensity: destaque ? .12 : 0 }), .05); g.add(b);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, .14, 2.1)), new THREE.LineBasicMaterial({ color: destaque ? OR : 0x3a332e, transparent: true })); g.add(edge);
    const tex = texto([{ t: n, fonte: f(MONO, n.length > 12 ? 64 : 84, 700), cor: destaque ? '#F2B57A' : '#EDE7E1' }, { t: '━━━━━━━━━━━━━', cor: '#4a423c', dy: 40 }, { t: '━━━━━━━━━', cor: '#38312c', dy: 30 }], { w: 1024, h: 680, pad: 70, lh: 100 });
    const p = placa(tex, 3.0, 2.0); p.rotation.x = -Math.PI / 2; p.position.y = .075; g.add(p);
    g.position.set(2.4, 0, 0); scene.add(g); return g;
  });
  // bolha do pedido
  const bolha = placa(texto([{ t: 'Cria o Vibe Doc desse projeto', fonte: f(SANS, 40), cor: '#1a0f05' }], { w: 760, h: 110, bg: '#E38B3D', pad: 34 }), 3.4, .49);
  scene.add(bolha);
  const luz = glow(OR, 6); luz.position.set(2.4, .4, 0); scene.add(luz);
  return (t) => {
    const ang = -0.2 + Math.sin(t * Math.PI * 2) * .06;
    cam.position.set(2.4 + Math.sin(ang + .5) * 7.2, 6.2, Math.cos(ang + .5) * 7.2); cam.lookAt(alvo);
    bolha.position.set(1.2, 2.9 + Math.sin(t * 12) * .03, 1.6); bolha.quaternion.copy(cam.quaternion); setOp(bolha, seg(t, .02, .08) * fadeLoop(t));
    cards.forEach((g, i) => {
      const t0 = .12 + i * .09, x = seg(t, t0, t0 + .12);
      const y = .07 + i * .18;
      g.position.y = lerp(y + 4.5, y, bounce(x));
      g.rotation.y = lerp(.9, 0, eout(x)) + i * .025 - .06;
      setOp(g, clamp(x * 4) * fadeLoop(t));
    });
    luz.material.opacity = .25 + .35 * seg(t, .6, .75) * fadeLoop(t);
    luz.position.y = .3 + cards.length * .18 * .5;
  };
};

CENAS['sabatina'] = () => {
  meta.x = { fase: 'COMEÇAR · 2', nome: 'sabatina', linhas: ['Te interroga sobre o plano', 'até fechar as decisões que o', 'agente ia tomar sozinho.'], peca: 'Me sabatina sobre essa ideia' };
  cam.position.set(2.2, 3.0, 9.2); const alvo = new THREE.Vector3(3.1, 1.5, 0); cam.lookAt(alvo);
  const qs = [['Quem cria a conta?', 'o personal, por convite'], ['O que fica de fora?', 'pagamento, na v1'], ['Quando a gente desiste?', 'menos de 10 alunos em 60 dias']];
  const cartoes = qs.map(([p, r], i) => {
    const g = new THREE.Group();
    const b = box(3.8, 2.3, .12, mat(SURF, { emissive: OR, emissiveIntensity: .1 }), .08); g.add(b);
    const tex = texto([{ t: `PERGUNTA ${i + 1}`, fonte: f(MONO, 34, 700), cor: '#E38B3D' }, { t: p, fonte: f(SANS, 54), dy: 14 }, { t: 'Minha recomendação:', fonte: f(SANS, 34), cor: '#F2B57A', dy: 44 }, { t: r, fonte: f(SANS, 40), cor: '#EDE7E1', dy: 48 }], { w: 900, h: 545, pad: 56, lh: 66 });
    const pl = placa(tex, 3.7, 2.24); pl.position.z = .065; g.add(pl);
    scene.add(g); return g;
  });
  const fichas = qs.map(([p], i) => {
    const g = new THREE.Group();
    const b = box(2.6, .42, .5, mat(0x18221b, { emissive: GR, emissiveIntensity: .08 }), .06); g.add(b);
    const pl = placa(texto([{ t: '✓  ' + p, fonte: f(SANS, 40), cor: '#CFEFD7' }], { w: 760, h: 110, pad: 30 }), 2.5, .36); pl.position.z = .26; g.add(pl);
    g.position.set(4.7, .21 + i * .46, .4); scene.add(g); return g;
  });
  const titulo = placa(texto([{ t: 'DECISÕES FECHADAS', fonte: f(MONO, 36, 700), cor: '#8A817A' }], { w: 600, h: 90, pad: 20 }), 2.3, .345); titulo.position.set(4.7, 1.75, .4); scene.add(titulo);
  return (t) => {
    cam.position.x = 2.3 + Math.sin(t * Math.PI * 2) * .3; cam.lookAt(alvo);
    cartoes.forEach((g, i) => {
      const a = i * .3 + .03, x1 = seg(t, a, a + .07), x2 = seg(t, a + .21, a + .28);
      g.position.set(lerp(1.4, 4.7, eio(x2)), lerp(-1, 1.6, back(x1)) + lerp(0, -1.2 + i * .46, eio(x2)), lerp(.8, .4, x2));
      g.rotation.y = lerp(-.6, 0, eout(x1)) + lerp(0, Math.PI * .5, eio(x2));
      g.scale.setScalar(lerp(1, .3, eio(x2)));
      setOp(g, clamp(x1 * 3) * (1 - seg(t, a + .25, a + .28)));
    });
    fichas.forEach((g, i) => { const a = i * .3 + .27; const x = seg(t, a, a + .05); g.scale.setScalar(lerp(.6, 1, back(x))); setOp(g, x * fadeLoop(t)); });
    setOp(titulo, fadeLoop(t) * seg(t, 0, .05));
  };
};

CENAS['degrau-mais-baixo'] = () => {
  meta.x = { fase: 'COMEÇAR · 3', nome: 'degrau-mais-baixo', linhas: ['Testa se resolve sem IA antes', 'de usar IA, e para no primeiro', 'degrau que resolve.'], peca: 'Precisa mesmo de IA aqui?' };
  const nomes = ['não fazer', 'processo', 'planilha', 'formulário', 'automação', 'IA pontual', 'agente'];
  const sw = .95, sh = .42, x0 = -1.2;
  const degraus = nomes.map((n, i) => {
    const alvo5 = i === 4, alto = i > 4;
    const m = mat(alvo5 ? 0x2b1c10 : SURF, { emissive: alvo5 ? OR : 0, emissiveIntensity: 0, transparent: alto, opacity: alto ? .25 : 1 });
    const b = box(sw * .96, sh * (i + 1), 1.6, m, .04); b.position.set(x0 + i * sw, sh * (i + 1) / 2, 0); scene.add(b);
    if (alto) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(sw * .96, sh * (i + 1), 1.6)), new THREE.LineBasicMaterial({ color: 0x5a4f47, transparent: true, opacity: .6 })); e.position.copy(b.position); scene.add(e); }
    const lbl = placa(texto([{ t: n, fonte: f(SANS, 46), cor: alvo5 ? '#E38B3D' : alto ? '#5b524b' : '#a39a92' }], { w: 420, h: 90, pad: 10 }), 1.4, .3);
    lbl.position.set(x0 + i * sw + .25, .02, 1.25); lbl.rotation.x = -Math.PI / 2; scene.add(lbl);
    return b;
  });
  const bola = new THREE.Mesh(new THREE.SphereGeometry(.2, 32, 16), mat(OR, { emissive: OR, emissiveIntensity: .9 })); bola.castShadow = true; scene.add(bola);
  const bl = glow(OR, 1.6); scene.add(bl);
  const pl = new THREE.PointLight(OR, 0, 6, 1.5); scene.add(pl);
  const selo = placa(texto([{ t: 'resolve aqui', fonte: f(SANS, 50), cor: '#7BC88F' }], { w: 420, h: 110, bg: 'rgba(123,200,143,.15)', borda: '#7BC88F', pad: 30 }), 1.5, .39); scene.add(selo);
  const topo = (i) => new THREE.Vector3(x0 + i * sw, sh * (i + 1) + .2, .2);
  cam.position.set(6.5, 4.6, 8.5); const alvo = new THREE.Vector3(1.6, 1.3, 0);
  return (t) => {
    cam.position.x = 5.2 + Math.sin(t * Math.PI * 2) * .8; cam.lookAt(alvo);
    let p = topo(0);
    for (let i = 1; i <= 4; i++) {
      const a = .06 + (i - 1) * .1, x = seg(t, a, a + .09);
      if (t >= a) { const A = topo(i - 1), B = topo(i); p = A.clone().lerp(B, eio(x)); p.y += Math.sin(Math.PI * x) * .7; }
    }
    bola.position.copy(p); bl.position.copy(p); pl.position.copy(p).add(new THREE.Vector3(0, .5, .6));
    const chegou = seg(t, .46, .52);
    degraus[4].material.emissiveIntensity = .15 + .5 * chegou * fadeLoop(t);
    pl.intensity = 6 + 18 * chegou;
    setOp(bola, seg(t, 0, .04) * fadeLoop(t)); bl.material.opacity = .8 * fadeLoop(t);
    selo.position.copy(topo(4)).add(new THREE.Vector3(0, 1.0 + Math.sin(t * 20) * .02, 0)); selo.quaternion.copy(cam.quaternion);
    setOp(selo, chegou * fadeLoop(t)); selo.scale.setScalar(lerp(.6, 1, back(chegou)));
  };
};

CENAS['do-mvp-ao-deploy'] = () => {
  meta.x = { fase: 'CONSTRUIR', nome: 'do-mvp-ao-deploy', linhas: ['Quebra o MVP em fatias que vão', 'ao ar uma de cada vez, com o', 'prompt pronto de cada uma.'], peca: 'Por onde eu começo a construir?' };
  const cores = [OR, AM, 0x9C6B45], nomes = ['tela', 'lógica', 'dado'];
  const fatias = [];
  for (let k = 0; k < 4; k++) {
    const g = new THREE.Group();
    cores.forEach((c, j) => { const b = box(.62, .5, 1.3, mat(c, { roughness: .35 }), .05); b.position.y = .28 + (2 - j) * .54; g.add(b); });
    g.userData.ini = new THREE.Vector3(-1.4 + k * .66, 0, 0);
    g.userData.fim = new THREE.Vector3(2.0 + k * .74, .12, 0);
    scene.add(g); fatias.push(g);
  }
  // plataforma "no ar"
  const base = box(3.4, .12, 2.0, mat(0x151312, { emissive: GR, emissiveIntensity: .05 }), .05); base.position.set(3.11, .06, 0); scene.add(base);
  const url = placa(texto([{ t: '● seuapp.com', fonte: f(MONO, 44, 600), cor: '#7BC88F' }], { w: 560, h: 100, pad: 24 }), 1.9, .34); url.position.set(3.11, .125, 1.12); url.rotation.x = -Math.PI / 2; scene.add(url);
  const lbl = placa(texto([{ t: 'MVP inteiro', fonte: f(MONO, 40, 600), cor: '#8A817A' }], { w: 420, h: 90, pad: 14 }), 1.4, .3); lbl.position.set(-.4, .02, 1.05); lbl.rotation.x = -Math.PI / 2; scene.add(lbl);
  const camadas = nomes.map((n, j) => { const p = placa(texto([{ t: n, fonte: f(MONO, 56, 600), cor: '#a39a92' }], { w: 300, h: 80, pad: 10 }), 1.1, .3); p.position.set(-2.55, .28 + (2 - j) * .54, .66); scene.add(p); return p; });
  const checks = fatias.map((g) => { const s = glow(GR, 1.2); scene.add(s); return s; });
  cam.position.set(1.0, 3.8, 8.2); const alvo = new THREE.Vector3(1.0, .9, 0);
  return (t) => {
    cam.position.x = 1.0 + Math.sin(t * Math.PI * 2) * .5; cam.lookAt(alvo);
    const corte = eio(seg(t, .04, .12));
    fatias.forEach((g, k) => {
      const a = .16 + k * .16, x = seg(t, a, a + .12);
      const ini = g.userData.ini.clone(); ini.x += (k - 1.5) * .18 * corte;
      g.position.copy(ini.clone().lerp(g.userData.fim, eio(x))); g.position.y += Math.sin(Math.PI * x) * 1.1;
      g.rotation.y = Math.sin(Math.PI * x) * .5;
      setOp(g, fadeLoop(t));
      const c = checks[k]; c.position.copy(g.userData.fim).add(new THREE.Vector3(0, 1.95, 0)); c.material.opacity = seg(t, a + .12, a + .15) * fadeLoop(t) * .9;
    });
    camadas.forEach((p) => setOp(p, (1 - seg(t, .14, .2)) * fadeLoop(t)));
    base.material.emissiveIntensity = .05 + .25 * seg(t, .76, .82) * fadeLoop(t);
  };
};

CENAS['checklist-de-lancamento'] = () => {
  meta.x = { fase: 'LANÇAR', nome: 'checklist-de-lancamento', linhas: ['Acha o que pode dar errado no', 'primeiro dia, do mais grave', 'pro menos grave.'], peca: 'Revisa antes de eu lançar' };
  const itens = [['Segredos', true], ['Dados e permissões', false], ['Custo de IA com teto', true], ['Quando der errado', false], ['Saber se funcionou', false], ['O básico de quem chega', false]];
  const foguete = new THREE.Group();
  const corpo = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, 2.0, 48), mat(TX, { roughness: .3, metalness: .2 })); corpo.position.y = 1.4; corpo.castShadow = true; foguete.add(corpo);
  const nariz = new THREE.Mesh(new THREE.ConeGeometry(.42, .9, 48), mat(OR, { roughness: .3 })); nariz.position.y = 2.85; nariz.castShadow = true; foguete.add(nariz);
  const jan = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 16, 32), mat(OR)); jan.position.set(0, 1.85, .45); foguete.add(jan);
  const vid = new THREE.Mesh(new THREE.CircleGeometry(.15, 32), mat(0x0b0b0b, { emissive: 0x332211 })); vid.position.set(0, 1.85, .46); foguete.add(vid);
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; const fin = box(.08, .7, .55, mat(OR), .02); fin.position.set(Math.sin(a) * .5, .65, Math.cos(a) * .5); fin.rotation.y = a; foguete.add(fin); }
  const chama = new THREE.Mesh(new THREE.ConeGeometry(.32, 1.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: OR, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); chama.rotation.x = Math.PI; chama.position.y = -.2; foguete.add(chama);
  const chamaG = glow(OR, 3); chamaG.position.y = -.2; foguete.add(chamaG);
  foguete.position.set(-.6, .3, 0); scene.add(foguete);
  const pad = box(2.2, .3, 2.2, mat(0x2a2522), .06); pad.position.set(-.6, .15, 0); scene.add(pad);
  const fumaca = Array.from({ length: 26 }, (_, i) => { const s = glow(0xbfb3a8, 1); s.userData.seed = i; scene.add(s); return s; });
  const linhas = itens.map(([n, ruim], i) => {
    const g = new THREE.Group();
    const b = box(3.4, .36, .3, mat(SURF), .05); g.add(b);
    const ok = placa(texto([{ t: '✓  ' + n, fonte: f(SANS, 44), cor: '#CFEFD7' }], { w: 900, h: 96, pad: 24 }), 3.3, .35); ok.position.z = .16; g.add(ok);
    const bad = placa(texto([{ t: '✕  ' + n + '   bloqueia', fonte: f(SANS, 44), cor: '#F3A79E' }], { w: 900, h: 96, pad: 24 }), 3.3, .35); bad.position.z = .161; g.add(bad);
    const neutro = placa(texto([{ t: '○  ' + n, fonte: f(SANS, 44), cor: '#8A817A' }], { w: 900, h: 96, pad: 24 }), 3.3, .35); neutro.position.z = .162; g.add(neutro);
    g.position.set(2.75, 2.9 - i * .48, 0); scene.add(g);
    g.userData = { ok, bad, neutro, ruim, b }; return g;
  });
  cam.position.set(1.4, 2.4, 9.0); const alvo = new THREE.Vector3(1.75, 1.75, 0);
  return (t) => {
    cam.position.x = 1.3 + Math.sin(t * Math.PI * 2) * .35; cam.lookAt(alvo);
    linhas.forEach((g, i) => {
      const a = .04 + i * .065, x = seg(t, a, a + .04);
      const { ok, bad, neutro, ruim, b } = g.userData;
      const fixo = seg(t, .5, .55);
      b.material.emissive = new THREE.Color(ruim && x > 0 && fixo < 1 ? RD : GR); b.material.emissiveIntensity = x > 0 ? (ruim ? .25 * (1 - fixo) + .12 * fixo : .12) : 0;
      setOp(neutro, (1 - x) * fadeLoop(t));
      setOp(bad, ruim ? x * (1 - fixo) * fadeLoop(t) : 0);
      setOp(ok, (ruim ? fixo : x) * fadeLoop(t));
      g.position.x = 2.75 + Math.sin(Math.PI * x) * .15;
    });
    const L = seg(t, .62, .9), tremor = seg(t, .58, .62);
    foguete.position.set(-.6 + Math.sin(t * 400) * .02 * tremor * (1 - L), .3 + Math.pow(L, 2.2) * 9, 0);
    const fl = seg(t, .58, .6) * (1 - seg(t, .9, .92));
    chama.scale.set(1, .8 + Math.sin(t * 300) * .2 + L, 1); setOp(chama, fl * .9); chamaG.material.opacity = fl;
    fumaca.forEach((s, i) => {
      const r = Math.sin(i * 91.7) * .5 + .5, a = .6 + r * .2, x = seg(t, a, a + .3);
      const ang = i * 2.4; s.position.set(-.6 + Math.cos(ang) * (.4 + x * 2.2), .3 + x * .6, Math.sin(ang) * (.4 + x * 1.2));
      s.scale.setScalar(.6 + x * 2.2); s.material.opacity = Math.sin(Math.PI * x) * .22 * fadeLoop(t);
    });
    setOp(foguete.children[0], 1);
  };
};

CENAS['auditoria-de-tokens'] = () => {
  meta.x = { fase: 'OPERAR', nome: 'auditoria-de-tokens', linhas: ['Mostra onde o agente queima', 'tokens à toa e o que cortar', 'sem perder qualidade.'], peca: 'Por que estou gastando tanto?' };
  const blocos = [['tarefa atual', .38, false], ['código que importa', .55, false], ['CLAUDE.md com 400 linhas', .5, true], ['12 MCPs ligados à toa', .42, true], ['package-lock.json inteiro', .6, true], ['sessão de ontem', .46, true]];
  const vidro = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 1.9), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: .9, roughness: .15, thickness: .2, transparent: true, opacity: .12, depthWrite: false }));
  vidro.position.set(1.2, 1.8, 0); scene.add(vidro);
  const aresta = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 3.6, 1.9)), new THREE.LineBasicMaterial({ color: OR, transparent: true, opacity: .55 })); aresta.position.copy(vidro.position); scene.add(aresta);
  let y = 0;
  const bs = blocos.map(([n, h, lixo], i) => {
    const g = new THREE.Group();
    const b = box(2.9, h - .04, 1.6, mat(lixo ? 0x3a1a16 : 0x1a2a1e, { emissive: lixo ? RD : GR, emissiveIntensity: .12 }), .05); g.add(b);
    const p = placa(texto([{ t: n, fonte: f(SANS, 42), cor: lixo ? '#F3C2BB' : '#CFEFD7' }], { w: 860, h: 100, pad: 26 }), 2.8, .325); p.position.z = .81; g.add(p);
    g.userData = { y0: y + h / 2, lixo, h, b }; y += h; scene.add(g); return g;
  });
  // posição depois do corte
  let y2 = 0; bs.forEach((g) => { if (!g.userData.lixo) { g.userData.y1 = y2 + g.userData.h / 2; y2 += g.userData.h; } });
  const scan = new THREE.Mesh(new THREE.BoxGeometry(3.4, .03, 2.1), new THREE.MeshBasicMaterial({ color: OR, transparent: true, blending: THREE.AdditiveBlending })); scene.add(scan);
  const scanG = glow(OR, 3.5); scanG.scale.set(5, .8, 1); scene.add(scanG);
  const cont1 = placa(texto([{ t: '184k', fonte: f(MONO, 120, 800), cor: '#E5675A' }, { t: 'tokens por pedido', fonte: f(SANS, 38), cor: '#8A817A', dy: 70 }], { w: 600, h: 300, pad: 20 }), 2.6, 1.3);
  const cont2 = placa(texto([{ t: '41k', fonte: f(MONO, 120, 800), cor: '#7BC88F' }, { t: 'e o agente para de esquecer', fonte: f(SANS, 38), cor: '#8A817A', dy: 70 }], { w: 600, h: 300, pad: 20 }), 2.6, 1.3);
  [cont1, cont2].forEach((c) => { c.position.set(4.5, 2.9, 0); scene.add(c); });
  cam.position.set(2.2, 3.2, 9.0); const alvo = new THREE.Vector3(2.4, 1.7, 0);
  return (t) => {
    cam.position.x = 2.2 + Math.sin(t * Math.PI * 2) * .45; cam.lookAt(alvo);
    const sx = seg(t, .06, .28); scan.position.set(1.2, lerp(.02, 3.6, sx), 0); scan.material.opacity = Math.sin(Math.PI * sx); scanG.position.copy(scan.position); scanG.material.opacity = Math.sin(Math.PI * sx) * .6;
    let li = 0;
    bs.forEach((g) => {
      const { y0, y1, lixo, b } = g.userData;
      if (lixo) {
        const a = .3 + li * .07; li++;
        const x = seg(t, a, a + .12);
        g.position.set(1.2 + eio(x) * 5.5, y0 + Math.sin(Math.PI * x) * 1.2 - x * 1.0, eio(x) * 1.5);
        g.rotation.set(x * .6, x * 1.2, -x * .8);
        b.material.emissiveIntensity = .12 + .35 * (seg(t, a - .03, a) * (1 - x));
        setOp(g, (1 - seg(t, a + .08, a + .12)) * seg(t, 0, .03));
      } else {
        const x = eio(seg(t, .62, .72));
        g.position.set(1.2, lerp(y0, y1, x), 0); g.rotation.set(0, 0, 0);
        setOp(g, seg(t, 0, .03) * fadeLoop(t));
      }
    });
    const tr = seg(t, .66, .72);
    setOp(cont1, (1 - tr) * seg(t, 0, .05)); setOp(cont2, tr * fadeLoop(t));
    cont1.quaternion.copy(cam.quaternion); cont2.quaternion.copy(cam.quaternion);
  };
};

CENAS['jornada'] = () => {
  meta.x = null;
  const nos = [['degrau-mais-baixo', 'vale construir?'], ['sabatina', 'decisões'], ['vibe-doc', 'briefing'], ['do-mvp-ao-deploy', 'fatias no ar'], ['checklist-de-lancamento', 'antes do link'], ['auditoria-de-tokens', 'conta sob controle']];
  const fases = [['COMEÇAR', 0, 2], ['CONSTRUIR', 3, 3], ['LANÇAR', 4, 4], ['OPERAR', 5, 5]];
  const pts = nos.map((_, i) => new THREE.Vector3(-6.2 + i * 2.48, 0, Math.sin(i * 1.1) * .7));
  const curva = new THREE.CatmullRomCurve3(pts);
  const tubo = new THREE.Mesh(new THREE.TubeGeometry(curva, 200, .04, 8), mat(0x2a2622)); tubo.position.y = .05; scene.add(tubo);
  const prog = new THREE.Mesh(new THREE.TubeGeometry(curva, 200, .055, 8), new THREE.MeshBasicMaterial({ color: OR })); prog.position.y = .05; scene.add(prog);
  const N = prog.geometry.index.count;
  const pilares = pts.map((p, i) => {
    const g = new THREE.Group(); g.position.copy(p);
    const base = box(.9, .3, .9, mat(SURF, { emissive: OR, emissiveIntensity: 0 }), .08); base.position.y = .15; g.add(base);
    const gl = glow(OR, 2.6); gl.position.y = .6; g.add(gl);
    const lbl = placa(texto([{ t: nos[i][0], fonte: f(MONO, nos[i][0].length > 18 ? 44 : 50, 700) }, { t: nos[i][1], fonte: f(SANS, 42), cor: '#a39a92', dy: 6 }], { w: 760, h: 170, pad: 20 }), 3.0, .67);
    lbl.position.set(0, i % 2 ? 1.45 : -.5, i % 2 ? 0 : 1.1); lbl.material.depthTest = false; lbl.renderOrder = 10; g.add(lbl);
    scene.add(g); g.userData = { base, gl, lbl }; return g;
  });
  const fl = fases.map(([n, a, b]) => { const p = placa(texto([{ t: n, fonte: f(MONO, 44, 700), cor: '#8A817A' }], { w: 460, h: 80, pad: 10 }), 2.0, .35); p.position.set((pts[a].x + pts[b].x) / 2, 2.55, -.6); scene.add(p); return p; });
  const orb = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 12), new THREE.MeshBasicMaterial({ color: 0xffd7ae })); scene.add(orb);
  const og = glow(OR, 1.6); scene.add(og);
  cam.position.set(0, 3.4, 10.2); const alvo = new THREE.Vector3(0, .55, 0);
  return (t) => {
    cam.position.x = Math.sin(t * Math.PI * 2) * .5; cam.lookAt(alvo);
    const u = eio(seg(t, .04, .84));
    prog.geometry.setDrawRange(0, Math.floor(N * u / 6) * 6);
    const p = curva.getPointAt(u); orb.position.copy(p).add(new THREE.Vector3(0, .38, 0)); og.position.copy(orb.position);
    pilares.forEach((g, i) => {
      const on = seg(u, i / 5 - .02, i / 5 + .02);
      g.userData.base.material.emissiveIntensity = on * .6 * fadeLoop(t);
      g.userData.gl.material.opacity = on * .8 * fadeLoop(t);
      g.userData.lbl.quaternion.copy(cam.quaternion);
    });
    fl.forEach((p) => p.quaternion.copy(cam.quaternion));
    setOp(prog, fadeLoop(t)); setOp(orb, fadeLoop(t) * seg(t, 0, .04)); og.material.opacity = fadeLoop(t) * seg(t, 0, .04);
  };
};

// ── composição final (3D + texto 2D) ────────────────────────────────────────
const out = document.createElement('canvas'); out.width = W * S; out.height = H * S; document.body.appendChild(out);
const cx = out.getContext('2d');
const atualizar = CENAS[NOME]();
if (meta.x) cam.setViewOffset(W * 1.5, H, 0, 0, W, H);
else cam.aspect = W / H;
cam.updateProjectionMatrix();
function quadro(t) {
  atualizar(t);
  renderer.render(scene, cam);
  cx.drawImage(gl, 0, 0);
  const m = meta.x;
  cx.save(); cx.scale(S, S);
  if (m) {
    const g = cx.createLinearGradient(0, 0, 420, 0); g.addColorStop(0, 'rgba(11,11,11,.96)'); g.addColorStop(.62, 'rgba(11,11,11,.82)'); g.addColorStop(1, 'rgba(11,11,11,0)');
    cx.fillStyle = g; cx.fillRect(0, 0, 420, H);
    cx.textBaseline = 'alphabetic';
    cx.fillStyle = '#E38B3D'; cx.font = f(MONO, 12, 600); cx.letterSpacing = '2px'; cx.fillText(m.fase, 40, 58); cx.letterSpacing = '0px';
    cx.fillStyle = '#EDE7E1'; cx.font = f(MONO, m.nome.length > 18 ? 26 : 30, 700); cx.fillText(m.nome, 40, 106);
    cx.fillStyle = '#a39a92'; cx.font = "400 15px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif"; m.linhas.forEach((l, i) => cx.fillText(l, 40, 148 + i * 22));
    cx.fillStyle = '#F2B57A'; cx.font = f(MONO, 13, 400); cx.fillText('“' + m.peca + '”', 40, H - 40);
  } else {
    cx.fillStyle = '#E38B3D'; cx.font = f(MONO, 12, 600); cx.textAlign = 'right'; cx.fillText('doug-ia-br/skills', W - 32, H - 22); cx.textAlign = 'left';
  }
  // moldura
  cx.strokeStyle = '#2A2622'; cx.lineWidth = 1; cx.beginPath(); cx.roundRect(.5, .5, W - 1, H - 1, 20); cx.stroke();
  cx.restore();
  // cantos arredondados (fundo da página do GitHub varia, então pinta de transparente)
  cx.save(); cx.globalCompositeOperation = 'destination-in'; cx.beginPath(); cx.roundRect(0, 0, W * S, H * S, 20 * S); cx.fill(); cx.restore();
  return out.toDataURL('image/png');
}
window.quadro = quadro;
window.pronto = true;
quadro(0.5);
