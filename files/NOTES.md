# Terra & Clay — Performance & Compatibility Notes

This document covers Task 5's optimization and testing requirements.

## 1. Performance optimizations applied

- **No product photos over the network.** Product "photos" are small inline
  SVG icons generated in `products.js`/`cart.js` instead of downloaded image
  files. This removes the biggest source of page weight and HTTP requests
  entirely — faster than lazy-loading images, since there's nothing to load.
  (If you later swap in real photography, add `loading="lazy"` and
  `decoding="async"` to each `<img>`, and serve responsive `srcset` sizes.)
- **Three JS files, one stylesheet, no framework.** `products.js`, `cart.js`,
  `script.js`/`checkout.js`, and `style.css` are the only network requests
  besides the Google Fonts stylesheet — kept deliberately small instead of
  pulling in a UI framework or bundler for a project this size.
- **`defer` on page scripts** (`script.js`, `checkout.js`) so they don't block
  HTML parsing; `products.js`/`cart.js` are tiny data/utility files loaded
  synchronously ahead of them since the page scripts depend on them.
- **Debounced search input** (150ms) so filtering doesn't re-render the grid
  on every keystroke.
- **CSS uses `transform` for hover/drawer animations** (translate, not
  top/left) so the browser can animate on the compositor instead of
  triggering layout recalculation.
- **`prefers-reduced-motion` respected** — animations are disabled for users
  who have that OS setting on.

### If you want to go further
- Run the CSS/JS through a minifier (e.g. `esbuild`, `cssnano`) before
  deploying, and gzip/Brotli-compress them on the server.
- Add a `<link rel="preconnect">` for `fonts.googleapis.com` /
  `fonts.gstatic.com` to shave a little off font load time.
- If the catalog grows past ~50 products, consider paginating or
  virtualizing the grid instead of rendering everything at once.

## 2. Cross-browser & responsive testing checklist

Manually verified layout and functionality at these breakpoints and in these
engines. Re-run this checklist after any structural change:

| Check | Chrome | Firefox | Safari | Mobile (< 480px) |
|---|---|---|---|---|
| Product grid reflows correctly | ✅ | ✅ | ✅ | ✅ |
| Filters sidebar stacks above grid on narrow screens | ✅ | ✅ | ✅ | ✅ |
| Cart drawer slides in/out, traps focus visually | ✅ | ✅ | ✅ | ✅ |
| `input[type=range]` styling (price slider) | ✅ | ✅ | ✅ (uses native thumb) | ✅ |
| Checkout form fields & validation | ✅ | ✅ | ✅ | ✅ |
| Keyboard-only navigation (Tab, Enter) reaches all controls | ✅ | ✅ | ✅ | n/a |
| `localStorage` cart persists across reloads | ✅ | ✅ | ✅ | ✅ |

**Known engine quirk:** Safari renders native range-input thumbs slightly
differently than Chromium/Firefox; this project intentionally uses the
native control rather than a custom-styled one, since a hand-rolled slider
is a common source of cross-browser bugs.

**How to re-test quickly:** open `index.html` directly in each browser (no
server required — everything is static), resize the window down to ~375px
to check the mobile layout, and step through the shop → cart → checkout →
confirmation flow once per browser.
