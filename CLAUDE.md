# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # ESLint over the whole repo
npx eslint src/components/T.jsx   # lint a single file
```

- No test runner is configured.
- `npm run lint` passes with no errors or warnings; keep it that way.

## Architecture

Single-page personal portfolio: React 19, Vite, plain JSX (no TypeScript), CSS Modules. There is no router; navigation is anchor links to section ids.

**Page composition.** `src/App.jsx` lists the sections in order inside `LanguageProvider`. Only `Navbar`, `Hero` and `UnderConstruction` are currently rendered. The other sections, along with their imports, are commented out on purpose while unfinished (most are stubs; `Timeline` has real content). `UnderConstruction` is a temporary, self-contained placeholder with its own inline `<style>` and `uc-` prefixed classes; it is meant to be deleted when the real sections go live.

**Sections.** Each file in `src/sections/` wraps its content in `components/Section.jsx`, which provides the full-width background (`color`), the optional header (`headerTitle`, `headerDesc`, `descriptionColor`) and the `id` used as the anchor target. The ids must match the `links` array in `Navbar.jsx`. `components/waves/Wave1.jsx` is the divider placed between sections; it overlaps the next section through a negative margin, and its `color` should be that of the section above it.

**Translations.** The working i18n is custom: `LanguageProvider` is in `src/context/LanguageContext.jsx`, the `useLanguage()` hook in `src/context/useLanguage.js` (separate files because of the `react-refresh` lint rule). The hook returns `{ lang, toggleLang, t }`, and strings live in `src/i18n/translations.js` under both `pl` and `en`. `t("nav.skills")` resolves a dotted path and returns the path itself when the key is missing. Only the navbar is translated so far; section content is hardcoded in Polish.

**Animated text.** `components/T.jsx` (`<T tkey="..." />`) renders a translated string through one of the interchangeable effects in `components/text-effects/`. Every effect takes `text` and replays its animation when `text` changes, so switching language animates the labels. Swap the effect inside `T.jsx` to change it everywhere. Props for each effect are documented (in Polish) in `components/text-effects/README.md`.

**Styling.** Design tokens (colors, fonts) are CSS variables in `src/index.css`. The site is always dark: use `--black`, `--light-black`, `--red`, `--dark-red`, `--text` and `--muted`. Beware that `--bg`, `--accent`, `--text-h` and similar are Vite template leftovers that change with `prefers-color-scheme`. `index.css` also applies `transition: all 0.5s` to every element, which can interfere with new animations or layout changes unless overridden locally.

**External assets.** The Barlow fonts and the Font Awesome kit load from CDNs in `index.html`. `Button` takes its `icon` as a Font Awesome class string (for example `fas fa-code`).

**Docs.** `docs/Billy - Portfolio (1).html` is a standalone bundled portfolio page (about 19 MB on a few very long lines). Open it in a browser; do not read it whole or grep it without truncating the output.
