
# Deliver About — Clone Scaffold

This is a starter to replicate https://delivertemplate.webflow.io/about using **HTML + Bootstrap 5 + SCSS** for styles and **GSAP** for animations.

## Quick start (VS Code)

1. Open the folder in VS Code.
2. Install dependencies (for SCSS only):
   ```bash
   npm install
   ```
3. In one terminal, run:
   ```bash
   npm run sass:watch
   ```
   This compiles `assets/scss/main.scss` to `assets/css/main.css` on save.
4. Open `about.html` with the VS Code **Live Server** extension (or any static server).
5. Iterate styles in `assets/scss/*` to match the target page pixel-perfect.

## Structure

```
assets/
  css/           # compiled CSS (do not edit)
  img/           # local images, exported SVGs
  js/            # GSAP + custom scripts
  scss/          # your source styles
    _variables.scss
    _mixins.scss
    _layout.scss
    _components.scss
    _animations.scss
    main.scss    # imports all partials
about.html       # page markup
```

## Notes

- Keep spacing and typography tokens in `_variables.scss` so you can adjust quickly.
- Use `.container-custom` to cap width similar to the reference.
- The scaffold includes GSAP ScrollTrigger animations. Add `data-animate` or `data-stagger` attributes to elements you want to reveal.
- For **pixel perfection**, use your browser's devtools to measure exact paddings, letter-spacing, and clamp sizes.
