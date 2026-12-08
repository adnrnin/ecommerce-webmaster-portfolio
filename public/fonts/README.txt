Niall.M Type Foundry — Expected Compiled Webfont Files (.WOFF2)
==============================================================

Copy the compiled .woff2 files from your local font build directory into this folder (`public/fonts/`):

1. VanguardSans-Bold.woff2       -> Vanguard Sans (Architectural Geometric Tech Display)
2. NaxosMono-Regular.woff2       -> Naxos Mono (Developer & UI Fixed-Width Monospace)
3. AtelierStencil-Display.woff2  -> Atelier Stencil (High-Contrast Luxury Editorial Stencil)
4. QuantumGrid-Display.woff2     -> Quantum Grid (Modular Cyber-Matrix Chamfered Display)
5. BedfordBrutal-Heavy.woff2     -> Bedford Brutal (Heavy Industrial Neo-Brutalist Condensed)

The `@font-face` rules in `app/globals.css` automatically load these files from `/fonts/<FileName>.woff2` with `font-display: swap` and clean CSS fallback stacks.
