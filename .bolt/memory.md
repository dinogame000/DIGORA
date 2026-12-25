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
- Sections: hero (3D-style visual, particles, parallax), services (4 categories), editorial about, filterable portfolio, differentiators, project request form, contact block, footer.
- Interactions: scroll reveals, smooth scrolling, magnetic/tilt effects, mouse-following visuals, loading screen with logo; intentional and restrained, never distracting.
- Scroll-aware nav (transparent → solid dark), active section indicators, mobile menu, DIGORA logo on the left.
- Responsive across desktop/tablet/mobile; respect `prefers-reduced-motion`; lightweight fallbacks where 3D rendering is unavailable.
- 3D-style visuals done with CSS, not heavy runtime deps (no Three.js/GSAP).
- Portfolio previews carry the DIGORA geometric-D logo watermark at ~18% opacity, subtle diagonal/repeated placement, original proportions/colors; no generic letter-D placeholder.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- No backend: project request form validates client-side, then opens a pre-filled WhatsApp chat.
- Service selection uses stable service keys (not display text or array index) driving both the dropdown and phone routing; exact five-option order is fixed everywhere: Graphic Design & Visual Identity (التصميم والهوية), Video Editing & Multimedia (المونتاج والوسائط), Software & Development (البرمجيات والتطوير), Technical Support (الدعم التقني), I'm Not Sure Yet (لست متأكد بعد).
- WhatsApp routing by service key: Software & Development and Technical Support → 201202477813; Graphic Design, Video Editing, and "I'm Not Sure Yet" → 201220933183. WhatsApp message includes the selected service label (EN/AR) plus all customer info.
- Bilingual EN/AR with language switcher; Arabic uses RTL layout with appropriate Arabic font; all content translated. Key Arabic copy (e.g., "لديك فكرة بدأت تتشكل؟" contact intro) must be preserved verbatim.
- Contact info block next to the request form shows both WhatsApp numbers (+20 120 247 7813 and +20 122 093 3183) as distinct, clickable wa.me links with WhatsApp icons; form routing unchanged.
- Social links replaced Instagram/LinkedIn with WhatsApp Channel (`https://whatsapp.com/channel/0029Vb9UhPpA89Midjq7bV2l`) and Facebook Page (`https://www.facebook.com/share/1c59Bo4Pay/`), opening in new tabs with icons and hover effects.
- Contact email remains a `[YOUR EMAIL]` placeholder awaiting the real address.
- Portfolio samples clearly marked as demo concepts, not client work.
- Targeted edits only — no rebuilds; existing layout, colors, typography, animations, responsive behavior, and RTL alignment must be preserved through changes.
- Build verified: lint, type check, production build, and link/routing/watermark checks pass.

## Open questions & assumptions

- Real contact email not yet provided.
- Both WhatsApp numbers assumed correct as the intake/contact channels; WhatsApp Channel and Facebook Page URLs taken as user-provided official links.
- Portfolio will eventually need real case studies to replace demo concepts.
- Exact Arabic font choice may warrant user confirmation.
- Possible future enhancement: true WebGL 3D hero if performance budget allows.