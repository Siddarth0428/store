# OneMart — Modern General Store Website

A clean, modern general store website with:
- Responsive navigation bar + mobile menu
- Product categories + product grid
- Search bar
- Shopping cart drawer (add/remove/quantity + totals)
- Login + contact sections

This is a static front-end demo (cart/login/contact are simulated in the browser). A backend can be added later.

## Run
No build required.

1. Open `index.html` in a browser.
   - Recommended: right-click `index.html` → **Open with Live Server** (VS Code).
2. Or run a simple local server (optional):
   - If you have Python installed:
     ```bash
     python -m http.server 8000
     ```
   - Then open: http://localhost:8000

## Notes
- Cart state persists using `localStorage` under the key `onemart_cart`.
- Login and contact forms show demo success messages.

