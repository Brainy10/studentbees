# Student Bees — Implementation Plan (E2E)

## Phase 1: Foundation — Color System & Typography
1. **Rewrite `index.css`** — Replace both light and dark mode CSS variables with the warm palette from the design system spec. Fix dark mode to stay in the amber/brown family.
2. **Update `client/index.html`** — Adjust font loading if needed (current Inter + Lora is correct).
3. **Add base font-size** — Set `html { font-size: 17px }` for senior accessibility via index.css `@layer base`.

**Files:** `client/src/index.css`, `client/index.html`

## Phase 2: Navbar Polish
1. Smooth mobile menu with CSS transition instead of conditional render (visibility toggle).
2. Refine nav link styling — add subtle active state for current page links.
3. Improve "Request Help" CTA button prominence.

**Files:** `client/src/components/Navbar.tsx`

## Phase 3: Hero Section Redesign
1. Replace generic gradient + ghost hexagons with a richer visual treatment — layered warm gradient with a subtle decorative pattern or honeycomb texture via CSS.
2. Apply new headline/subheadline copy from copy guide.
3. Add a warm "social proof" bar beneath the CTA buttons (e.g., "200+ tasks completed" / "50+ happy families").
4. Make the hero breathe more on mobile (larger padding, larger type scale).

**Files:** `client/src/components/HeroSection.tsx`

## Phase 4: How It Works — Elevated
1. Add uppercase tracking-wide section label above the heading ("HOW IT WORKS").
2. Replace floating number badges with integrated step indicators using a connecting visual line/flow.
3. Refine card spacing and add subtle visual hierarchy between steps.
4. Apply new copy.

**Files:** `client/src/components/HowItWorksSection.tsx`

## Phase 5: Services — Personality
1. Add section label treatment.
2. Give each service card a subtle unique accent (icon background color variation across the amber/earth spectrum).
3. Refine the disclaimer copy and styling to feel reassuring, not legalistic.
4. Apply new copy.

**Files:** `client/src/components/ServicesSection.tsx`

## Phase 6: Trust Section — Visual Weight
1. Add section label.
2. Give trust items more visual presence — slightly larger icons, subtle background card treatment.
3. Apply new copy.

**Files:** `client/src/components/TrustSection.tsx`

## Phase 7: Testimonials — Emotional Design
1. Add section label.
2. Use italic Lora for the quote text — give it the feeling of a handwritten note.
3. Make avatars warmer and larger.
4. Replace generic star ratings with a more subtle trust indicator or keep but make less prominent.
5. Apply new copy.

**Files:** `client/src/components/TestimonialsSection.tsx`

## Phase 8: Service Area — Cleaner
1. Tighten layout, improve badge styling with warmer palette.
2. Subtle refinement.

**Files:** `client/src/components/ServiceAreaSection.tsx`

## Phase 9: FAQ — Refined
1. Add section label.
2. Improve accordion visual treatment — warmer borders, better open/close distinction.
3. Apply new copy.

**Files:** `client/src/components/FAQSection.tsx`

## Phase 10: Contact Section & Forms
1. Apply new section copy and tab labels.
2. Polish form cards — consistent spacing, warmer labels.
3. Improve success states with more personality.

**Files:** `client/src/components/ContactSection.tsx`, `client/src/components/RequestHelpForm.tsx`, `client/src/components/BecomeABeeForm.tsx`, `client/src/components/PaymentSection.tsx`

## Phase 11: Footer — Warmth
1. Remove dead social links (or style them as "coming soon").
2. Apply new tagline copy.
3. Warm up the background to match dark secondary from the new palette.

**Files:** `client/src/components/Footer.tsx`

## Phase 12: For Seniors & For Families Pages
1. Apply updated hero copy for each audience.
2. Ensure consistency across all three routes.

**Files:** `client/src/pages/ForSeniors.tsx`, `client/src/pages/ForFamilies.tsx`, `client/src/pages/Home.tsx`

## Phase 13: Final Polish & QA
1. Review all sections for spacing coherence.
2. Check dark/light mode toggle.
3. Verify mobile responsiveness.
4. Run end-to-end test.

## Deliverables
- Every section visually distinct yet cohesive
- Warm amber-honey brand consistent across light AND dark mode
- Senior-accessible typography (17px base, high contrast, readable muted text)
- Copy that speaks to trust, warmth, and local community
- Mobile-first polish with smooth transitions
