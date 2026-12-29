Redesign this entire website (Top Heights Electricals, a solar company in Kenya) in a simple, old-school style like Google's help pages. This is a visual redesign only.

Before editing, list every route and shared component, then tell me your plan.

Keep:
- All routes, URLs, content, forms, shop and cart behaviour, API calls and SEO meta tags
- The existing tech stack, with no new UI libraries

Style:
- White background, dark grey text (#202124), secondary text #5f6368
- One link and action colour: #1558d6. Links underline on hover
- Arial, Helvetica, sans-serif. Body 16px, headings in normal weight
- Thin #dadce0 borders, 4px radius at most
- No gradients, shadows, animations, parallax, carousels or video backgrounds
- Images only where they inform, such as products and real installations

Layout:
- Simple header: company name on the left, text links on the right (Services, Shop, Blog, About)
- Home: a light grey (#f1f3f4) intro band with the headline and phone number (+254 711 343 412), then services as a plain list
- Text pages: one centred column, about 720px wide
- Service and blog pages: clear headings, short paragraphs, breadcrumbs, related links at the bottom
- Shop: a plain grid or list with thin borders, showing image, name, price and button
- Footer: a few text links

Quality:
- Mobile first, with no horizontal scrolling
- Visible keyboard focus, labelled form fields, good contrast
- Put colours, fonts and spacing in shared CSS variables
- Remove unused styles and animation packages after checking nothing else uses them

Work in this order: shared styles, header and footer, home, services, shop, blog, then other pages. Run the build after each step and fix errors before continuing