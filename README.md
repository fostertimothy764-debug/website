# Hartman & Sons — sample website

A static, dependency-free marketing site for **Hartman & Sons**, a fictional
family-run blue-collar trades and contracting company (plumbing, electrical,
HVAC, roofing, carpentry, concrete/excavation, welding, painting, landscaping,
restoration, handyman and commercial service work).

Built as a demo — the business, phone numbers, addresses, license numbers,
prices and testimonials are all invented, and the estimate form does not submit
anywhere.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Hero, stats strip, six headline trades, process, testimonials, CTA |
| `services.html` | All twelve service lines with detail, plus a sample rate/response table |
| `about.html` | Company history, operating principles, crew leads, service area, careers |
| `contact.html` | Estimate request form, dispatch/office details, licensing, FAQ |

## Structure

```
assets/css/styles.css   single stylesheet (design tokens at the top)
assets/js/site.js       mobile nav toggle, footer year, demo form handler
```

No build step, no framework, no bundler. Open `index.html` directly, or serve
the folder:

```sh
python3 -m http.server 8000
```

## Notes

- Layout is responsive down to phone widths; the nav collapses to a toggle
  under 720px.
- Only external request is the Google Fonts stylesheet (Oswald + Inter); the
  site falls back to system fonts cleanly if it's blocked.
- Icons are inline SVG, the favicon is an inline data URI — no image assets.
- Colors, spacing and radii are CSS custom properties in `:root`, so the whole
  palette can be re-skinned from one block.
