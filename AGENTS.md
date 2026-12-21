# AGENTS.md

## Project Context

This project is a lightweight, static website built primarily with:

- HTML
- CSS
- Vanilla JavaScript

Its primary purpose is to present a product or application and allow visitors to download its Windows executable (`.exe`).

The website will be hosted using GitHub (such as GitHub Pages).

### Core Constraints

- This is a frontend-only project.
- No backend, database, authentication system, API server, or server-side rendering.
- No unnecessary frameworks or build systems.
- No unnecessary dependencies.
- No complex architecture for simple functionality.
- Prefer native browser capabilities and standard web technologies.
- Keep deployment compatible with static hosting.
- The downloadable executable must be accessible through a reliable, direct download link.

The objective is to build a polished, professional, production-quality single-page experience.

---

# 1. Engineering Principles

Follow these priorities:

**Correctness → Simplicity → Accessibility → Visual Quality → Performance → Maintainability**

Before implementing anything, ask:

1. Does this functionality actually need to exist?
2. Can existing HTML, CSS, or JavaScript solve it?
3. Can native browser functionality solve it?
4. Can existing code be extended instead of introducing new code?
5. Is the proposed implementation unnecessarily complicated?

Prefer the smallest implementation that correctly solves the problem.

Avoid:

- Unnecessary frameworks.
- Unnecessary libraries.
- Premature abstractions.
- Excessive JavaScript.
- Overengineered component systems.
- Unnecessary configuration.
- Duplicated functionality.
- Unnecessary files and folders.
- Features that do not improve the actual user experience.

Do not introduce a dependency without a clear and defensible reason.

---

# 2. Design Philosophy

## Primary Objective

The website must look like it was designed by an experienced human product designer, not generated from a generic AI website template.

Treat visual design as a core engineering requirement, not an afterthought.

Every design decision should have a purpose.

Prioritize:

- Distinctive visual identity.
- Strong visual hierarchy.
- Excellent typography.
- Intentional spacing and proportions.
- Balanced composition.
- Consistent design language.
- Refined visual details.
- Clear communication.
- Excellent usability.

Do not settle for a merely functional or technically correct interface.

The result should feel like a professionally designed software product landing page.

## Avoid Generic AI-Generated Design

Do not automatically default to:

- Purple or blue gradient backgrounds.
- Excessive glassmorphism.
- Random gradient blobs.
- Oversized rounded cards.
- Repetitive bento-grid layouts.
- Identical three-column feature sections.
- Generic centered hero sections.
- Excessive pill-shaped elements.
- Decorative elements without purpose.
- Random floating icons.
- Excessive shadows.
- Unnecessary borders around everything.
- Generic stock illustrations.
- Emoji used as interface icons.
- Arbitrary animations.
- Repetitive sections that add no information.

These patterns are not universally forbidden, but they must have a genuine design justification.

Do not combine fashionable design trends simply because they are popular.

---

# 3. Design Direction and Planning

Before implementing or redesigning the interface:

1. Inspect all existing HTML, CSS, JavaScript, assets, and project files.
2. Understand the product, its purpose, and its target audience.
3. Identify the most important user action: downloading the executable.
4. Establish a coherent visual direction.
5. Define typography, colors, spacing, sizing, and interaction conventions.
6. Determine the page composition and content hierarchy.
7. Identify opportunities to communicate the product visually.

Do not immediately start writing CSS.

Make deliberate design decisions before implementation.

### Design System

Maintain consistency through a small, coherent design system.

Define appropriate:

- Primary and secondary colors.
- Background and surface colors.
- Text and muted text colors.
- Typography scale.
- Font weights.
- Spacing scale.
- Border radii.
- Border styles.
- Shadows.
- Content widths.
- Button styles.
- Interaction states.

Use CSS custom properties for reusable design tokens.

Do not introduce a complicated design-token architecture for a single page.

---

# 4. UI/UX Requirements

## Visual Hierarchy

The page must communicate immediately:

1. What the software is.
2. What problem it solves.
3. Why someone should use it.
4. What the software looks like, where applicable.
5. How to download it.

The download action must be visually prominent and easy to locate.

Avoid overwhelming visitors with unnecessary information.

## Typography

Typography is one of the most important parts of the design.

- Use a deliberate font combination or a single well-chosen typeface.
- Establish a clear hierarchy between headings, descriptions, labels, and supporting text.
- Use appropriate line lengths.
- Avoid excessively large headings without purpose.
- Maintain readable font sizes on mobile.
- Pay attention to line height, letter spacing, and font weight.

Do not use typography as decoration at the expense of readability.

## Layout and Spacing

- Use consistent spacing.
- Maintain balanced proportions.
- Avoid unnecessarily constrained content widths.
- Use whitespace intentionally.
- Align related elements.
- Avoid overcrowding.
- Avoid excessive empty space.
- Make the composition feel deliberate rather than mechanically centered.

Do not force every section into a card.

Use different layout structures when they improve communication.

## Color

- Use a restrained, intentional palette.
- Maintain sufficient contrast.
- Use accent colors strategically.
- Ensure buttons and interactive elements are recognizable.
- Avoid unnecessary gradients and decorative color effects.

## Components

Buttons, links, navigation, badges, and other interface elements must follow consistent styling.

Interactive elements must have:

- Default states.
- Hover states.
- Focus states.
- Active states where appropriate.
- Disabled states where applicable.

Use semantic HTML elements.

Do not use clickable `div` elements when a native button or link is appropriate.

---

# 5. Download Experience

The download is the primary conversion action.

Make the experience straightforward and reliable.

Requirements:

- Use a real download link pointing to the actual executable.
- Clearly identify the application and file type.
- Display the file size when known.
- Display the application version when known.
- Display relevant platform compatibility information.
- Do not invent download statistics, ratings, testimonials, or technical specifications.
- Avoid fake progress indicators.
- Do not simulate a download that has not started.
- Do not introduce unnecessary confirmation dialogs.
- Ensure the download works on the deployed GitHub Pages website.

Use a native anchor element with the appropriate `href` and `download` attributes when applicable.

If the executable is hosted externally, verify whether the hosting provider supports direct downloads and whether cross-origin restrictions affect the download attribute.

Never claim that the download works without verifying the actual URL.

---

# 6. HTML Standards and Accessibility

Use semantic HTML5.

Prefer:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `footer`
- `button`
- `a`

Use appropriate elements based on their actual purpose.

Accessibility is mandatory, not optional.

Requirements:

- Meaningful heading hierarchy.
- Descriptive link text.
- Proper button labels.
- Keyboard-accessible interactions.
- Visible keyboard focus.
- Appropriate image alternative text.
- Sufficient color contrast.
- Correct document language.
- Appropriate metadata.
- Responsive text sizing.
- Reduced-motion support.

Do not sacrifice accessibility for visual appearance.

---

# 7. CSS Engineering

Prefer clean, maintainable CSS.

- Use CSS custom properties for design tokens.
- Use Flexbox and Grid appropriately.
- Prefer responsive fluid sizing where useful.
- Use `clamp()` when it improves responsive typography or spacing.
- Avoid unnecessary absolute positioning.
- Avoid excessive specificity.
- Avoid `!important` unless genuinely necessary.
- Avoid duplicated declarations.
- Avoid conflicting media queries.
- Keep styles organized by logical responsibility.

Do not create a CSS framework for a single-page website.

Use modern CSS features when they are supported by target browsers.

---

# 8. JavaScript Engineering

Use vanilla JavaScript unless a genuine requirement justifies something else.

Prefer:

- Native DOM APIs.
- Native browser events.
- Small, explicit functions.
- Minimal state.
- Predictable behavior.
- Clear error handling.

Avoid:

- Unnecessary state-management libraries.
- Artificial component frameworks.
- Unnecessary event abstractions.
- Excessive DOM manipulation.
- Inline JavaScript.
- Global variables without a reason.
- Unnecessary animation libraries.

Do not use JavaScript for functionality that HTML and CSS already provide natively.

Keep JavaScript separate from HTML unless there is a compelling reason otherwise.

---

# 9. Responsive Design

The website must work properly across:

- Small mobile phones.
- Large mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.
- Wide desktop screens.

Do not treat mobile responsiveness as a final patch.

Design the layout to adapt naturally.

Verify:

- No horizontal overflow.
- No clipped text.
- No overlapping elements.
- No inaccessible buttons.
- No broken navigation.
- Appropriate image scaling.
- Readable typography.
- Proper spacing at different viewport widths.

Do not simply shrink the desktop layout to fit mobile.

Consider how the composition should change at smaller sizes.

---

# 10. Motion and Interaction

Animations should improve the experience rather than distract from it.

Prefer:

- Subtle transitions.
- Purposeful hover feedback.
- Small interaction details.
- Natural movement.
- Smooth state changes.

Avoid:

- Excessive entrance animations.
- Unnecessary parallax.
- Constantly moving backgrounds.
- Distracting floating elements.
- Long animation sequences.
- Animations that delay access to important content.

Respect `prefers-reduced-motion`.

The website must remain fully usable when animations are disabled.

---

# 11. Performance

Keep the website lightweight.

- Minimize JavaScript.
- Optimize images.
- Avoid unnecessary external resources.
- Avoid loading unnecessary fonts.
- Use appropriate image formats.
- Prevent layout shifts.
- Avoid unnecessary network requests.
- Keep CSS and HTML efficient.

Do not sacrifice performance for decorative effects.

The page should load quickly on ordinary mobile internet connections.

---

# 12. SEO and Metadata

Provide appropriate:

- Page title.
- Meta description.
- Favicon.
- Open Graph metadata.
- Theme color.
- Canonical URL when a stable public URL is available.

Use meaningful headings and descriptive content.

Do not add SEO content that makes the page unnatural or repetitive.

---

# 13. File Organization

Keep the project structure minimal and predictable.

For a simple website, a structure such as this is sufficient:

```text
project/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

This is a suggested structure, not a mandatory one.

Do not create additional files unless they have a meaningful purpose.

Do not introduce folders for hypothetical future functionality.

Follow existing project conventions where reasonable.

---

# 14. GitHub Hosting and Deployment

The website must remain compatible with static hosting.

Assume GitHub Pages unless the project specifies otherwise.

Requirements:

- Use relative asset paths where appropriate.
- Avoid server-side functionality.
- Avoid server-dependent routing.
- Ensure all resources load from the deployed repository path.
- Verify download URLs.
- Do not expose private information or secrets.
- Keep the repository clean.
- Provide clear setup and deployment instructions in the README.

Do not introduce a build pipeline unless there is a concrete requirement.

---

# 15. Verification

Before considering the website complete:

1. Verify that all links work.
2. Verify that the executable download URL is correct.
3. Check the browser console for errors.
4. Check responsive layouts.
5. Check keyboard navigation.
6. Check hover and focus states.
7. Verify that images and assets load.
8. Check for horizontal overflow.
9. Check that metadata is correct.
10. Verify that the website works as a static deployment.

Do not claim that something has been tested unless it has actually been tested.

---

# 16. Design Review Before Completion

After implementation, review the website as both:

- A professional product designer.
- A frontend engineer.

Ask:

### Design Review

- Does this look like a professionally designed product?
- Is the visual identity distinctive?
- Is the typography well chosen?
- Is the hierarchy immediately understandable?
- Is the layout balanced?
- Are the proportions intentional?
- Does the website avoid generic AI-generated aesthetics?
- Are there unnecessary visual elements?
- Does the design communicate trust and product quality?

### UX Review

- Can a first-time visitor understand the product immediately?
- Is downloading the executable obvious?
- Is the information sufficient without being overwhelming?
- Does the website behave consistently?
- Is the experience equally usable on mobile?

### Engineering Review

- Is the implementation unnecessarily complicated?
- Can unnecessary JavaScript be removed?
- Are there duplicated styles?
- Are there unused files or dependencies?
- Does everything work on static hosting?

Fix identified problems before declaring the work complete.

---

# Final Principle

This is a simple static website. Keep its implementation simple, but do not make its design simplistic.

**Minimal engineering complexity. Maximum design quality.**

Do not confuse a website with lots of effects, animations, gradients, cards, and components with a well-designed website.

Every element must justify its existence.

The final result should feel intentional, refined, fast, trustworthy, accessible, and professionally designed.
