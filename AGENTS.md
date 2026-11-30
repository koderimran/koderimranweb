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
- The portrait is one transparent cut-out (black suit) for both themes (`src/assets/koder-imran-portrait.png`). On the light theme at 768px and up the portrait keeps the same round ellipse as the phone and dark mask but with a thin rim (the fade starts at 85% of the radius instead of 76%), defined for that case in styles.css. Keep it round and thin: a straight vertical side fade looks like cut shoulders, a tall ellipse with a solid bottom reads as straight, and a shallow fade that never reaches zero turns the suit into grey haze. Phones and the dark theme use the full-depth radial `--hero-portrait-mask`, which starts below the shoulders. Never fade the suit through a long band of partial opacity on the light canvas (it reads as grey smoke), and keep the face region fully opaque.
- Keep site-wide theme state in ThemeProvider and colors in semantic CSS tokens; apply and persist preferences after hydration so every route shares the theme without SSR mismatches. Render theme-dependent assets (logos) as a single element whose source is chosen in code from the active theme — two elements toggled with CSS display get overridden by more specific descendant selectors.
