# Homepage, Comparison, Detail, and Contact Design

## Scope

This batch improves the Paradise Adventure homepage and its supporting travel pages:

- Increase spacing between the hero heading and search.
- Make Activities a manual, one-card-per-click carousel.
- Replace the moving Popular Luxury Trek Options carousel with three fixed comparison-style cards.
- Add two-item comparison to trek and journey listings.
- Put the at-a-glance facts before long-form overview copy on trek and journey detail pages.
- Add an admin-editable note to each database-backed itinerary day.
- Remove the promotional CTA band from Nepal, Bhutan, and Tibet hub pages.
- Redesign Contact around a map hero followed by a content-and-form section.

## Homepage

The hero retains its video, overlay, centered heading, search, and bottom statistics. The search moves farther below the heading without changing the vertical position of the hero group.

Activities keeps the existing image cards and side controls. It stops moving automatically. The viewport uses CSS scroll snapping, and each previous/next press advances exactly one card including the track gap.

Popular Luxury Trek Options becomes a responsive three-column section inspired by the supplied reference. Each card contains an image, tier badge, duration, title, price, a divider, six concise feature bullets, and a detail link. Card content is rendered from the shared luxury-option data rather than written directly in the component. There is no carousel or automatic movement.

## Comparison

Comparison is page-scoped and supports exactly two items. It does not require authentication and is intentionally not persisted between pages or browser visits.

A reusable client-side comparison provider owns the selected items. Each listing card receives an unobtrusive “Compare” control that does not interfere with the card link. Selecting one item opens a fixed bottom tray; selecting a second enables “Compare now.” Additional unselected controls are disabled until an item is removed.

The comparison modal presents:

- Image and title
- Country or region
- Duration
- Price
- Difficulty or travel style
- Maximum altitude
- Best season
- Summary
- Included experiences or activity highlights
- Direct detail-page link

The modal supports Escape, a visible close button, backdrop dismissal, and scroll locking. Comparison will be available in the trek explorer, journey collection grids, and Nepal/Bhutan/Tibet country-hub category cards.

## Detail Pages

The Overview tab on database-backed trek and peak pages displays the at-a-glance facts first, followed by “About this trek/climb,” followed by highlights. Journey detail pages follow the same order: at a glance, about the journey, then highlights.

The country-hub promotional CTA band is removed. Booking sidebars and enquiry controls on actual trip detail pages remain because they are part of the booking flow, not a generic promotional CTA.

## Itinerary Notes

`ItineraryDay` gains a nullable `note` column. The migration is additive and leaves all existing rows valid.

The note flows through:

- Prisma schema and migration
- Database selectors and UI mapping
- Admin create/edit form
- Admin form parser and persistence
- Public expandable itinerary rows

Notes appear as a visually distinct, compact advisory block below the day description. Empty notes render nothing.

## Contact

The contact page hero becomes a real embedded map centered on Paradise Adventure’s Kathmandu location, with an overlaid title and location label. The enquiry section below uses a light editorial background: direct contact information and response expectations on the left, and the existing server-action form in a contrasting dark panel on the right.

The contact submission data model and server action remain unchanged.

## Testing and Verification

- Pure selection and itinerary parsing logic receives Node tests run through `tsx --test`.
- Prisma schema is formatted, validated, generated, and migration status checked.
- The additive migration is deployed using the configured environment only after validation.
- ESLint, TypeScript, and the Next.js production build must pass.
- Browser QA covers homepage spacing and interactions, two-item comparison, trek/journey detail order, itinerary notes, country hubs without CTA bands, and the contact layout.

