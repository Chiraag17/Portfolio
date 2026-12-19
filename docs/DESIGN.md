# FORM & FUNCTION — Design System

## Direction

An editorial portfolio for a computer science undergraduate focused on AI and machine learning. Balance a calm, considered foundation with a small amount of sculptural experimentation. Favor generous whitespace, asymmetric composition, clear navigation, and direct project context. Avoid SaaS cards, decorative skill scores, neon gradients, glass effects, floating tech logos, and animation that competes with the content.

## Foundations

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F2F0E8` | Main canvas |
| Ink | `#242820` | Text and dark contact panel |
| Sage | `#A6B09C` | Quiet supporting color |
| Metal | `#B8BDBF` | Sculptural material |
| Rust | `#C46A48` | Small emphasis and active details |
| Rule | ink at 19% opacity | Editorial dividers |

Typography uses Space Grotesk for display, Manrope for body copy, and IBM Plex Mono for labels. The global CSS variables are registered by `next/font` in `app/layout.tsx`. The page uses fluid display sizes, restrained body sizing, and monospaced uppercase metadata.

## Layout and spacing

- Use responsive page gutters (`--gutter`) and a restrained reading width at wide screens.
- Section labels pair a rust section number with an uppercase descriptor and a fine rule.
- Project features use a two-column editorial row with a quiet, abstract visual panel and a text column. Stack the columns on narrow screens.
- Keep border radii minimal. Use natural tonal gradients and soft shadows only for the static metallic study.
- Use the warm paper canvas consistently; the contact section is the single dark contrast panel.

## Interaction and accessibility

- Navigation uses in-page anchors and remains keyboard accessible with visible focus.
- Links use subtle color changes and underlines; motion should remain short and optional.
- `prefers-reduced-motion` disables smooth scrolling and minimizes transitions.
- The hero artwork is CSS only in Phase 1, so content and layout do not depend on WebGL.
- Maintain semantic headings, landmark regions, descriptive labels for icon-only links, and readable contrast.

## Responsive behavior

- Desktop: split hero, horizontal navigation, asymmetric project features, four-column expertise list.
- Tablet: compact navigation and narrower split hero; feature rows retain a two-column structure where space allows.
- Mobile: button-controlled section navigation with visible keyboard focus, stacked hero and project layouts, two-column expertise list, and compact footer.

## Phase 1 decisions

The hero sculpture is a static CSS material study rather than a 3D scene. Project visual panels are original abstract SVG illustrations, not claims about deployed product screenshots. Use the exact color and font system above; no external image assets are required.

## Phase 3 sculpture
The hero knot shares one transparent Three.js canvas with small studies in Work, Expertise and Path. The form scales between modules, a lattice and a rising spiral. A procedural studio environment supplies reflections. Mobile and reduced-motion visitors see the CSS hero study.

## Phase 5 motion & interaction system
- Shared CSS motion tokens (`--ease-out-editorial`, `--ease-in-out-editorial`, `--motion-fast/base/slow/reveal`, `--motion-stagger`, `--reveal-distance`) live in `app/globals.css`.
- Reusable progressive-enhancement primitives (`Reveal`, `MaskHeading`, `MaskLine`, `TimelineRule`, `RouteMarker`) in `components/motion-primitives.tsx` share a single `IntersectionObserver`. Above-the-fold content and non-JS/reduced-motion visitors always remain visible with zero layout shift.
- Masked line-level heading reveals use descender-safe overflow clips (`padding-bottom: .14em; margin-bottom: -.14em`) rather than character-by-character splits.
- Existing SVG project artworks respond subtly only on `(hover: hover) and (pointer: fine)` devices: connected panel shift/path draw for BlogFlow AI, elevation parallax/pin settling for RENTFLIX, and sonar arc/ping expansion for AUV Network Security.
- Native React 19.3 `<ViewTransition>` provides subtle `18px` directional route glides (`nav-forward` / `nav-back`) between the homepage and case studies while keeping the header and footer anchored in `app/layout.tsx`.
- Active-section navigation tracking uses `IntersectionObserver` on the homepage (`Work` highlighted on `/projects/*`) with `aria-current="true"` and rust-ink underline indicators.
- The 3D sculpture refines asymmetric outgoing/incoming damping (`11` vs `5.2`), state-specific optical scales and tilt (upright ascending spiral for Growth), slightly crisper metal roughness (`0.25`), and synchronous resize when reparenting the single shared canvas. Native scrolling is preserved (no Lenis scroll hijacking or GSAP loops).
