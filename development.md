# Development Notes

## Frontend structure

The landing page is composed in layers:

- `frontend/src/App.tsx` mounts the selected page and stays intentionally small.
- `frontend/src/pages/LandingPage.tsx` arranges the existing `Header`, the page's
  sections, and the existing `Footer`.
- `frontend/src/components/hero-section.tsx` owns only the landing-page hero.
- `frontend/src/components/sub-hero-section.tsx` owns the featured jacket row
  directly below the hero.
- `frontend/src/components/category-section.tsx` owns the category cards below
  the sub-hero.
- `frontend/src/components/hero-section.css` contains the initial hero styling;
  new frontend styling should use Tailwind utilities instead.
- `frontend/src/components/Header.tsx` and `Footer.tsx` remain the owners of their
  respective shared site sections.

## Current hero implementation

The hero follows the supplied desktop reference: a text and review card beside a
rounded fashion image, with the headline, supporting copy, shop action, and review
count. It uses `frontend/src/assets/hero-section-image.webp` as its image.

The section uses semantic HTML (`main`, `section`, headings, and a labelled image)
for a clear document structure. CSS Grid creates the two-column desktop layout;
the mobile breakpoint stacks the content and image. `minmax(0, 1fr)` allows both
columns to shrink without overflowing. The image is imported from `src/assets`
so Vite includes and fingerprints it in the frontend build.

The supplied WebP is a square portrait of a seated model, while the reference
shows a standing model in a plaid overshirt. The implementation uses the supplied
file rather than substituting a different image; the surrounding layout and crop
are responsive.

The sub-hero row uses the two supplied 1200x750 WebP jacket images in equal
16:10 cards, followed by a matching text-and-action card. Tailwind responsive grid
utilities arrange the cards in one, two, or three columns depending on viewport.

The category section uses the three supplied category WebP assets in portrait
cards with centered labels and item counts. Tailwind utilities handle the card
grid, image crop, overlays, and responsive layout.

## File ownership and change rules

1. Read the current file and its callers before editing. Treat uncommitted changes
   and user-reverted edits as authoritative; do not reapply changes that were
   undone.
2. Keep page composition in `pages/LandingPage.tsx`. Keep a hero implementation
   in its own `components/hero-section.tsx` component.
3. Do not rewrite or restyle `Header.tsx`, `Footer.tsx`, global CSS, or unrelated
   components while implementing a page section. Change those only when the user
   explicitly requests it or when a required integration cannot be done otherwise.
4. Keep `App.tsx` as the application entry/composition point; do not put a full
   landing page or section implementation directly in it.
5. Use Tailwind utility classes for all new or changed frontend styling,
   including layout, spacing, colors, typography, and responsive states. Do not
   add component stylesheets or global CSS for a visual task unless Tailwind
   cannot express the requirement; explain the reason and keep any necessary CSS
   scoped to the component.
6. Use assets already provided for the requested design. If an asset's subject
   differs from the reference, state the mismatch and do not silently replace it.
7. Preserve existing naming, formatting, dependencies, and visual conventions.
   Avoid adding abstractions or packages unless the task needs them.
8. Validate the relevant frontend changes with `npm run build` and `npm run lint`
   from `frontend/`. For visual work, also check the target desktop size and a
   narrow mobile viewport.
