# WONDERLAB STUDIO — Creative Technology & Digital Production

A responsive, static GitHub Pages website for WONDERLAB STUDIO. WonderLab AR is the augmented-reality division, while WonderLab Play is a separate gaming platform. The project uses plain HTML, CSS and vanilla JavaScript; there is no build step or package installation.

## Site structure

- `index.html` — main studio homepage, service overview, selected work, WonderLab Play promotion and contact CTA.
- `services/interactive-ar/index.html` — Interactive AR Experiences.
- `services/motion-gaming/index.html` — Motion Gaming & Interactive.
- `services/ai-3d-production/index.html` — AI & 3D Commercial Production.
- `services/vfx-production/index.html` — VFX & Creative Production.
- `work/index.html` — filterable portfolio and demonstrations.
- `about/index.html` — studio capabilities and approach.
- `contact/index.html` — project inquiry form and verified contact details.
- `site.js`, `style.css` — shared navigation, portfolio filters, contact-mailto behavior, responsive design system and restrained interaction animations.
- Typography uses Space Grotesk for display text and DM Sans for body copy, with system fallbacks. Brand accents follow the original logo’s cyan/blue-to-purple/pink/orange spectrum against a dark background. The desktop cursor has a subtle moving ambient glow, and scroll reveals, image hovers and button transitions respect reduced-motion preferences.

Each route is a folder containing `index.html`, so direct links work on GitHub Pages without client-side routing. Local asset and navigation URLs are relative to support deployment under the repository path.

## Existing WebAR experience retained

The original AR landing page is preserved as `webar-experience.html`, using its original styles in `webar-style.css` and the existing `script.js`. The standalone `ar-camera.html`, its marker assets, QR generator and original contact page remain available. The new AR service page links to the sample gallery. The original WonderLab Studio logo file remains unmodified.

## Assets and project references

- Existing assets in `assets/` and selected Studio assets in `assets/studio/` are reused. The imported Studio images are optimized WebP copies; original source repositories are not modified.
- `assets/studio/motion-interactive-concept.webp` is a conceptual visual, not a completed project image.
- `assets/concepts/` contains optimized visuals derived from the user-supplied website mockups, used as illustrative VR, AR and WonderLab Play artwork. `wonderlab-play-snowboard.webp` is the supplied motion-gaming artwork used in the homepage Play promotion. These images are concept art, not completed client work or evidence of launched project features.
- Portfolio entries retain the general labels and YouTube links present in the WonderLab Studio source. No client names, awards or testimonials are invented. The portfolio page identifies existing demos, source visuals and the separate Play platform clearly.
- WonderLab Play remains a separate site and is linked at `https://susanthavfx-art.github.io/WonderLab-Play/`; its code is not included here.

## Contact form behavior

GitHub Pages serves static files and this project does not currently connect the inquiry form to a submission backend. The form validates the required fields and opens an email draft addressed to `wonderlabstudio.lk@gmail.com`. It does not send or store submissions. Verified contact details are:

- Email: `wonderlabstudio.lk@gmail.com`
- WhatsApp / phone: `+94 76 980 1157`

A real online submission endpoint (for example Supabase or a third-party form service) would need to be configured separately before replacing this transparent email-draft behavior.

## Local preview

From the repository root, run a static server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## GitHub Pages

The existing workflow in `.github/workflows/static.yml` deploys the repository root to GitHub Pages on pushes to `main` or via manual workflow dispatch. The folder routes above are ordinary static HTML and require no framework build.
