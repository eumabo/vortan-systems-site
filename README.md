# Vortan Systems — Landing Page

Landing page completa em React + Vite + Tailwind CSS + Framer Motion, sem Three.js/WebGL/Canvas/Lottie. Toda a animação usa apenas `transform`, `opacity` e `blur`.

O Hero (aprovado previamente) foi mantido 100% intacto — layout, cores, tipografia e animações — e serve de Design System para todas as novas seções.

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
    Header.jsx             -> header fixo com a logo oficial, menu e CTA dourado
    Hero.jsx                -> [INTOCADO] coluna esquerda + slot do visual
    HeroVisual.jsx           -> [INTOCADO] orquestra notebook + cards + partículas
    Notebook.jsx             -> [INTOCADO] laptop com tilt de mouse (spring, GPU-only)
    DashboardScreen.jsx      -> [INTOCADO] UI do Dashboard Vortan Oficina
    EscapingCards.jsx        -> [INTOCADO] cards flutuantes do Hero
    FloatingCard.jsx         -> [INTOCADO] shell de vidro reutilizável
    GoldParticles.jsx        -> [INTOCADO] partículas douradas ambiente
    sections/
      About.jsx              -> Sobre a Vortan Systems
      Solutions.jsx          -> Soluções + showcase da Vortan Oficina (reusa Notebook)
      SystemShowcase.jsx     -> Ordens, Clientes, Veículos, Financeiro, WhatsApp, Relatórios
      Benefits.jsx           -> Benefícios em bento grid assimétrico
      HowItWorks.jsx         -> Como funciona (timeline numerada)
      FinalCTA.jsx           -> CTA final premium
      Footer.jsx             -> Rodapé com logo, navegação e contato
    ui/
      Reveal.jsx             -> wrapper de entrada por scroll (mesma curva de easing do Hero)
      Eyebrow.jsx            -> label superior com ponto dourado pulsante
      Buttons.jsx            -> GoldButton / GhostButton (mesmos estilos do Hero/Header)
      Icons.jsx              -> conjunto de ícones de linha compartilhado
  data/
    heroContent.js           -> [INTOCADO] copy e dados do Hero
    siteContent.js           -> copy e dados de todas as demais seções
public/
  vortan-oficina-logo.png    -> logo oficial enviada (recortada, fundo transparente)
```

## Personalização rápida

- Cores/tokens: `tailwind.config.js` (paleta `gold`, `smoke`, `void`, `panel`).
- Copy de todas as seções (exceto Hero): `src/data/siteContent.js`.
- Links de contato (WhatsApp/Instagram/Email/Site) no rodapé: `footer.contacts` em `siteContent.js`.


## Ajustes aplicados

- Logo oficial configurada como `public/vortan-systems-logo.png`.
- CTAs principais com navegação/WhatsApp configurados.
- WhatsApp atualizado para `(27) 99612-6147`.
