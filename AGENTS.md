<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep scroll-dependent header appearance in SiteChrome with semantic CSS tokens; a passive listener with separate enter/exit thresholds prevents shrink-induced flicker.
- Use the shared Portrait component for visible owner photos so home and about always render the same uploaded portrait in every theme.
- Home uses Portrait as an absolute, unframed hero background with theme-token edge overlays; never filter or regenerate the source photo, to preserve the owner's face.
- The hero portrait enters with a slow opacity-only fade (`hero-photo-fade`, `--dur-fade`). Never animate its position (`translate`/`transform`) on load: the old slide-in from the right made it visibly shake on every refresh. Portrait keeps `width`/`height` (500x500) so its box is in its final place before the file loads.
- The portrait is one transparent cut-out (black suit) for both themes (`src/assets/koder-imran-portrait.png`). The blend is one round radial mask per theme, `--hero-portrait-mask` in styles.css, used at every breakpoint (light: the fade starts at 76% of the radius, dark: 68%); there is no breakpoint-specific override. This is the blend the owner chose by pointing at the `feature/cinematic-intro` preview, so do not re-tune it (thinner rim, side-only fade, taller ellipse) unless asked: a straight vertical side fade reads as cut shoulders and a tall ellipse with a solid bottom reads as straight. Keep the face region fully opaque.
- Home hero, 768-903px: the portrait box is frozen at its 904px size (30rem tall, head about 32px below the hero top) and the hero stays 30rem, so the head never moves; the copy gives way (narrower column that stays clear of the head, title scales 36px to 44px, buttons on one row, tighter spacing). Do not let the portrait shrink with the width below 904px (the head sinks and an empty strip opens above it), and keep the copy short enough that the hero does not grow past 30rem. The dark-theme glow uses the same frozen box.
- The two home hero buttons: stacked (one above the other, full width) only on phones, 767px and below, where the photo sits on its own line above the copy; one row from 768px up. The one-row rules live in `@media (min-width: 768px)` ("Home hero buttons" in styles.css): the row (`.hero-copy > div`) is a size container, and the buttons keep the desktop size (15px text, 24px side padding) when the row is 363px or wider and shrink smoothly with the row below that (12px text, 8px padding, arrows hidden under 17rem). Their gaps are capped in px so a larger root font size cannot inflate them. Do not make the buttons stack at 768px or wider, and do not put one-row rules outside that media query; if the buttons or their labels change, re-check the fit at 768px (the narrowest row).
- Keep site-wide theme state in ThemeProvider and colors in semantic CSS tokens; apply and persist preferences after hydration so every route shares the theme without SSR mismatches. Render theme-dependent assets (logos) as a single element whose source is chosen in code from the active theme — two elements toggled with CSS display get overridden by more specific descendant selectors.
