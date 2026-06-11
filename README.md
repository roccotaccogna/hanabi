# HANABI — cocktail bar dopo mezzanotte

Sito per un cocktail bar notturno. Stack: **Vite + React 18 + Tailwind CSS v4**.

Animazioni: titolo al neon rosa che sfarfalla, pioggia su canvas, skyline in parallax allo scroll,
scanline + vignettatura, pin mappa pulsante, reveal allo scroll. Tutto vanilla + canvas.

## Avvio in locale

```bash
npm install
npm run dev
```

Apri l'indirizzo che stampa Vite (di solito http://localhost:5173).

## Deploy su Vercel — il modo più veloce (CLI)

Dalla cartella del progetto, dopo `npm install`:

```bash
npx vercel          # primo deploy: ti chiede login e qualche conferma (premi Invio a tutto)
npx vercel --prod   # pubblica in produzione sul tuo profilo
```

Vercel riconosce Vite da solo: build command `npm run build`, output `dist`. Non devi configurare niente.

## Deploy su Vercel — alternativa via GitHub

1. Crea un repo e fai push di questa cartella.
2. Vai su https://vercel.com/new, importa il repo, premi **Deploy**.

## Struttura

```
src/
  main.jsx              entrypoint
  App.jsx               nav + composizione sezioni + reveal allo scroll
  index.css            Tailwind v4 + stile bespoke (neon rosa, pioggia, skyline)
  components/
    Hero.jsx            skyline generato, parallax, scanline
    Rain.jsx            pioggia su canvas
    Sections.jsx        About, Menu, Hours, Location, CTA, Footer
```

I dati (cocktail, orari) sono array in cima a `Sections.jsx`: cambiali lì.

## Note

- Tailwind v4 è già cablato via plugin `@tailwindcss/vite`, nessun `tailwind.config` necessario.
  Lo stile principale è CSS bespoke in `index.css`; usa pure le utility Tailwind dove ti servono.
- Rispetta `prefers-reduced-motion`. Responsive fino a mobile.
