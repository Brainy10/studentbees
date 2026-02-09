# Student Bees — Design Audit

## Target Customer Profile
- **Primary:** Seniors 65–85+ in Santa Barbara, CA metro (Santa Barbara, Goleta, Montecito, Carpinteria, Isla Vista). Often living alone, moderate to low tech comfort, value trust and personal connection above all. They want to feel safe, not sold to.
- **Secondary:** Adult children 35–60, often living 1–4 hours away, arranging help for aging parents. Tech-comfortable, time-constrained, guilt-driven. They want proof of safety, easy remote booking, and emotional reassurance.
- **Tertiary:** College students at UCSB, 18–24, looking for flexible gig work. They want quick onboarding, fair pay, and social good signaling.

## Current State — What's Working
- Correct information architecture: Hero → How It Works → Services → Trust → Testimonials → Service Area → FAQ → Contact
- Three audience routes with tailored copy
- Functional lead-capture forms and Stripe integration
- Warm amber/gold palette in light mode is directionally correct for the bee brand

## Current State — What Needs Work

### 1. Color System
- **Dark mode is completely broken.** The `.dark` variables switch to a cold blue-teal palette (sidebar-primary: 202° blue, primary: 203° blue). This destroys the brand. A bee brand has no business turning into an ocean theme at night. Dark mode must stay warm.
- Light mode amber is slightly too flat — the primary (38° 85% 55%) reads as generic "warning yellow." It needs more depth, slightly more orange warmth to feel honeyed rather than caution-tape.
- `--muted-foreground` at 45% lightness is too dim for senior readability.

### 2. Typography
- Font loading is good (Inter + Lora) but the hierarchy is underutilized. Every section heading is the same weight/size pattern: `font-serif text-3xl sm:text-4xl font-bold`. No variation. No personality.
- Body text at base size (16px) is fine for general audiences but undersized for seniors. Should be 17–18px base.
- Section descriptions are all "mt-4 text-lg text-muted-foreground" — monotone rhythm.
- No use of italic Lora for warmth/personality in pull quotes or testimonials.

### 3. Spacing & Rhythm
- Sections alternate between white and `bg-muted/40` backgrounds, but the contrast is barely perceptible. The visual rhythm is flat.
- All sections use identical `py-20 md:py-28` padding. No breathing variation.
- The hero section lacks a strong visual anchor — it's text on a gradient with ghost hexagons. No image, no illustration, no human warmth.

### 4. Components
- Service cards use `hover-elevate` but are visually identical boxes. No differentiation.
- Testimonial cards lack emotional weight — the star ratings feel generic. The avatar fallbacks are tiny colored circles with initials; no warmth.
- The "How It Works" numbered badges (-top-4 absolute positioning) create an awkward floating effect.
- FAQ accordion items have no visual distinction between open/closed states.
- Contact section tabs are labeled "Request Help / Join Us / Pay" — "Pay" feels abrupt and transactional for a trust-oriented senior audience.

### 5. Copy
- Hero headline "Student Help for Senior Needs" is functional but clinical. It reads like an HR memo.
- "What People Are Saying" is a generic testimonial header used by every template since 2009.
- "Get Started" for the contact section is vague — for a senior, "get started" with what?
- The disclaimer "No medical care. No heavy construction." reads like a legal warning, not a reassuring boundary.

### 6. Mobile Experience
- Mobile nav menu uses `display:none` toggle (the `{mobileOpen && ...}` conditional render), which causes layout shift.
- No smooth transitions on mobile menu open/close.
- Forms at small widths have cramped spacing.

### 7. Footer
- The social media icons link to `#` (nowhere). Either link to real profiles or remove them — dead links erode trust with this audience.
- Footer copy could reinforce the brand story.
