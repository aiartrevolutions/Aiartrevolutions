Branding assets for AiArtRevolutions

Files created:
- logo.svg (vector app/logo)
- public/branding/logo.svg (web header logo)
- public/branding/favicon.svg (web favicon)

How to use

1) Web (index.html / index-website.html): Add these tags inside <head>:

<link rel="icon" href="/branding/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/branding/logo.svg">

2) Replace files: Open the SVG files in a vector editor (Figma, Illustrator) or edit directly. Recommended sizes:
- logo: provide SVG + 512x512 PNG export for app store icons
- favicon: 64x64 PNG + svg

3) App (Flutter / mobile): Copy the appropriate files from `assets/branding` into your Flutter project's assets and reference them in `pubspec.yaml`.

Notes
- These are placeholder vector assets using the project color palette (deep violet #4B0082 and neon accent #39FF14). Replace with your final artwork.
- If you want I can also add pre-generated PNG sizes (16/32/48/192/512) or update `index.html` to reference the new favicon automatically.
