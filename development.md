# Development Notes

## Frontend structure

The landing page is composed in layers:

- `frontend/src/App.tsx` mounts the selected page and stays intentionally small.
- `frontend/src/pages/LandingPage.tsx` arranges the existing `Header`, the page's
  sections, and the existing `Footer`.
- `frontend/src/components/hero-section.tsx` owns only the landing-page hero.
- `frontend/src/components/category-section.tsx` owns the category cards below
  the hero.
- `frontend/src/components/product-section.tsx` displays up to six latest active
  products in a responsive card grid, using the public products API.
- `frontend/src/components/collection-banner.tsx` displays the plaid collection
  banner directly below the landing-page products, with separate desktop and
  mobile image assets and a centered promotional message and shop link.
- `frontend/src/components/featured-collections.tsx` owns the five-card featured
  collection mosaic after the plaid collection banner, including the tall center
  image.
- `frontend/src/pages/ProductPage.tsx` displays active product details at
  `/product/:slug`, including its image gallery, variant availability, pricing,
  and care information. The details column stays sticky beside the gallery on
  desktop, and `YouMayLikeSection.tsx` shows up to three other active products.
  Product links use the public products API.
- `frontend/src/components/hero-section.css` contains the initial hero styling;
  new frontend styling should use Tailwind utilities instead.
- `frontend/src/components/Header.tsx` and `Footer.tsx` remain the owners of their
  respective shared site sections. The header uses the same max-width and
  responsive horizontal gutters as the landing hero so the logo aligns with
  the hero's left edge. The footer follows the same content width and gutters
  for consistent alignment across the landing page.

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

The category section uses the three supplied category WebP assets in portrait
cards with centered labels and item counts. Tailwind utilities handle the card
grid, image crop, overlays, and responsive layout.

The featured-collections section follows the plaid collection banner and uses
five supplied WebP images in a responsive mosaic. On desktop, two stacked cards
flank a portrait center card; smaller screens stack the cards and preserve the
center image's portrait crop.

## Admin dashboard

- `frontend/src/pages/AdminLoginPage.tsx` handles the admin sign-in screen.
- `frontend/src/pages/AdminDashboardPage.tsx` owns the authenticated dashboard
  shell, greeting/avatar, responsive product-card grid, product edit navigation,
  and tab navigation.
- `frontend/src/components/admin/ProfileSetupModal.tsx` requests the admin name
  and profile image after the first login when either is missing.
- `frontend/src/components/admin/AdminProductForm.tsx` submits validated product
  details, size/color stock variants, and a product-image gallery as multipart
  form data for product creation and editing. Existing images are retained when
  an edit does not upload replacements. The form supports custom product types
  and sizes, sale metadata, status/featured flags, and optional size-chart and
  care details.
- `frontend/src/lib/admin-api.ts` centralizes the API base URL, cookie-enabled
  requests, and API error messages.
- Backend auth and product routes live in
  `backend/src/routes/admin-auth.routes.ts` and
  `backend/src/routes/admin-products.routes.ts`. Credentials are read from
  backend environment variables, and protected routes use the HTTP-only session
  cookie. Keep admin credentials and Cloudinary secrets out of frontend code.
- `backend/src/models/product.model.ts` stores audience sections separately
  from product type, unique SKU/brand, price and sale fields, images, and
  size/color variants. Variant stock is tracked per size-color combination;
  the legacy `category`, `stock`, and primary `imageUrl` fields remain available
  for existing admin product-list data.
- `backend/src/routes/public-products.routes.ts` returns a limited projection of
  the newest active products and public details by slug to the storefront
  without exposing admin-only cost data, including up to three recommendations
  excluding the current product. New and edited products use a name-and-SKU
  slug; legacy products without one use a `product-<id>` fallback.
- `backend/src/services/cloudinary-image.service.ts` uploads images server-side
  and requests Cloudinary's automatic delivery format and quality. MongoDB
  stores the admin profile and product metadata; the browser never receives
  Cloudinary API credentials.
- Configure `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 12 characters),
  `JWT_SECRET` (at least 32 characters), `MONGODB_URI`, all three Cloudinary
  values, and `FRONTEND_URL` in `backend/.env`; see `backend/.env.example`.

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
9. Keep admin UI styling in Tailwind utilities and admin API/authentication,
   MongoDB access, and Cloudinary uploads in their respective existing layers.
