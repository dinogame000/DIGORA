# Project memory

## Product intent & audience

- DIGORA: creative digital & technology studio site (graphic design/branding, video editing, software/web development, tech support).
- Single-page marketing site, no backend; deployable statically (GitHub Pages friendly).
- Audience: individuals, startups, businesses in Egypt and worldwide online clients.
- Slogan: "DESIGN. CODE. CREATE."; headline: "We Turn Ideas Into Digital Experiences."

## Brand personality & voice

- Professional, futuristic, creative, elegant, technology-focused.
- Copy: confident, concise, premium studio tone; avoid generic agency phrasing.
- No invented clients, testimonials, or achievements; portfolio items labeled as demonstration concepts.

## Visual design & UX direction

- Dark cinematic, premium-futuristic aesthetic; gradient glows; glassmorphism sparingly.
- Palette: Midnight Navy #101827 background, Cyan #36B9D6 primary accent, Purple #7357E8 secondary, Soft White #F4F6FA text.
- Sections: hero (3D-style visual, particles, parallax), services (4 categories), editorial about, filterable portfolio, differentiators, project request form, contact, footer.
- Interactions: scroll reveals, smooth scrolling, magnetic/tilt effects, mouse-following visuals, loading screen with logo; intentional and restrained, never distracting.
- Scroll-aware nav (transparent → solid dark), active section indicators, mobile menu, DIGORA logo on the left.
- Responsive across desktop/tablet/mobile; respect `prefers-reduced-motion`; lightweight fallbacks where 3D rendering is unavailable.
- Implementation note: 3D-style visuals achieved with CSS rather than heavy runtime dependencies (Three.js/GSAP not installed per no-unnecessary-deps constraint).

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- No backend: project request form validates client-side, then opens pre-filled WhatsApp chat via `https://wa.me/201202477813`.
- Bilingual EN/AR with language switcher; Arabic uses RTL layout and an appropriate Arabic font; all content translated.
- Contact email is a `[YOUR EMAIL]` placeholder awaiting the real address; social links are placeholders.
- Portfolio samples clearly marked as demo concepts, not client work.
- Build verified: lint, type check, and production build pass; mobile RTL menu alignment addressed.

## Open questions & assumptions

- Real contact email and social media URLs not yet provided.
- WhatsApp number (+201202477813) assumed correct as the sole intake/contact channel.
- Portfolio will eventually need real case studies to replace demo concepts.
- Exact Arabic font choice may warrant user confirmation.
- Possible future enhancement: true WebGL 3D hero if performance budget allows.