# Animações dos READMEs

As animações das skills são cenas em [three.js](https://threejs.org) gravadas quadro a quadro e salvas como WebP animado em `docs/assets/skills/`. O GitHub não roda JavaScript em README, então a cena vira imagem.

## Gravar de novo

```bash
cd docs/animacoes
npm install
python3 -m http.server 8765 &
node shot.js vibe-doc full /tmp/quadros/vibe-doc 15 6 1.5
ffmpeg -framerate 15 -i /tmp/quadros/vibe-doc/%04d.png -c:v libwebp_anim -q:v 80 -loop 0 ../assets/skills/vibe-doc.webp
```

Os argumentos do `shot.js` são: cena, `full` ou `amostra` (4 quadros pra conferir), pasta de saída, quadros por segundo, duração em segundos e escala. Pra ver uma cena ao vivo no navegador, abra `http://localhost:8765/index.html?scene=vibe-doc`.

Cada cena fica em `scenes.js`, dentro de `CENAS`, e recebe o tempo do ciclo de 0 a 1. Uma cena nova é uma função nova ali.
