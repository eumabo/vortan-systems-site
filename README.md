# Vortan Systems — Hero

Hero premium em React + Vite + Tailwind CSS + Framer Motion, sem Three.js/WebGL. Toda a animação usa apenas `transform`, `opacity` e `blur`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  components/
    Header.jsx          -> header transparente com logo, menu e CTA dourado
    Hero.jsx             -> coluna esquerda (título, copy, CTAs, badges) + slot do visual
    HeroVisual.jsx        -> orquestra notebook + cards + partículas
    Notebook.jsx          -> laptop realista com tilt de mouse (spring, GPU-only)
    DashboardScreen.jsx   -> UI do Dashboard Vortan Oficina exibida na tela
    EscapingCards.jsx     -> posicionamento dos 3 cards flutuantes (profundidade/rotação)
    FloatingCard.jsx      -> shell reutilizável de "vidro" para qualquer card flutuante
    GoldParticles.jsx     -> partículas douradas ambiente, CSS puro
  data/
    heroContent.js        -> todo o copy e os dados mockados do dashboard/cards
```

## Personalização rápida

- Cores/tokens: `tailwind.config.js` (paleta `gold`, `smoke`, `void`, `panel`).
- Textos: `src/data/heroContent.js`.
- Intensidade do tilt do notebook: constantes em `Notebook.jsx` (`px * 10`, `py * 8`).
- Velocidade de flutuação dos cards: keyframes `drift` / `driftSlow` em `tailwind.config.js`.
