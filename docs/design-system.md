# Design System Guidelines

> Central design reference for the AI agents and developers working on this project.
> Follow these guidelines whenever creating, modifying, or extending UI components and pages.

---

## 1. Project Design Philosophy

### Core Direction

Build a modern, premium, conversion-focused e-commerce storefront.

The interface should feel:
- Clean and professional.
- Visually attractive without unnecessary decoration.
- Premium but approachable.
- Product-focused rather than UI-focused.
- Fast, lightweight, and responsive.
- Consistent across all pages and devices.

### Design Priorities

1. Product visibility.
2. Clear visual hierarchy.
3. Easy navigation.
4. Strong conversion-focused interactions.
5. Mobile-first usability.
6. Accessibility.
7. Consistency and maintainability.

### Avoid

- Excessive gradients.
- Unnecessary glassmorphism.
- Excessive rounded cards.
- Too many competing accent colors.
- Oversized typography without purpose.
- Unnecessary animations.
- Generic AI-generated landing page aesthetics.
- Excessive shadows and borders.
- Inconsistent spacing.
- Decorative elements that distract from products.

---

## 2. Technology Stack

The design system is built around the following technologies:

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| React | UI rendering |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI primitives |
| Lucide React | Icons |
| Swiper.js | Carousels and sliders |
| Yet Another React Lightbox | Image previews and galleries |
| nextjs-toploader | Navigation loading indicator |

### Implementation Rules

- Use Tailwind CSS for styling.
- Use shadcn/ui for accessible UI primitives.
- Use Lucide React for icons.
- Use Swiper for interactive sliders.
- Use Yet Another React Lightbox for full-screen image viewing.
- Use Next.js Image for optimized product images.
- Prefer Server Components by default.
- Use Client Components only when interactivity requires them.
- Avoid adding dependencies without a clear reason.

---

## 3. Color System

### General Color Philosophy

Use a neutral-first palette with one primary brand color and a limited set of semantic colors.

The exact brand palette can be customized when brand identity is established.

### Default Neutral Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#FFFFFF` | Main page background |
| Foreground | `#171717` | Primary text |
| Card | `#FFFFFF` | Card backgrounds |
| Muted | `#F5F5F5` | Secondary backgrounds |
| Muted Foreground | `#737373` | Secondary text |
| Border | `#E5E5E5` | Borders and separators |
| Input | `#E5E5E5` | Input borders |
| Ring | `#171717` | Focus indicators |

### Brand Colors

Use CSS variables rather than hardcoding colors throughout components.

| Token | Default | Usage |
|---|---|---|
| Primary | `#171717` | Primary buttons and important actions |
| Primary Foreground | `#FFFFFF` | Text on primary |
| Secondary | `#F5F5F5` | Secondary actions |
| Secondary Foreground | `#171717` | Secondary text |
| Accent | `#F5F5F5` | Hover and highlight backgrounds |
| Accent Foreground | `#171717` | Accent text |

### Semantic Colors

| Purpose | Color |
|---|---|
| Success | `#16A34A` |
| Warning | `#D97706` |
| Error | `#DC2626` |
| Information | `#2563EB` |

### E-commerce Status Colors

- In stock: Green.
- Low stock: Amber.
- Out of stock: Gray or muted red.
- Discount: Red.
- New arrival: Neutral dark.
- Best seller: Brand primary.

### Color Rules

- Maintain sufficient contrast.
- Avoid using semantic colors decoratively.
- Never use multiple primary colors.
- Use muted backgrounds to establish hierarchy.
- Always support dark mode if the application enables it.
- Keep semantic colors consistent across the application.

---

## 4. Typography

### Font Philosophy

Use a modern, highly readable sans-serif font.

Recommended default:

- Inter for general UI and Latin text.
- A suitable Bengali font, such as Hind Siliguri, for Bangla content.

Use `next/font` for font loading and optimization.

### Typography Scale

| Element | Desktop | Mobile | Weight |
|---|---|---|---|
| Display | 48px | 36px | 700 |
| H1 | 40px | 32px | 700 |
| H2 | 32px | 26px | 600 |
| H3 | 24px | 22px | 600 |
| H4 | 20px | 18px | 600 |
| Body Large | 18px | 17px | 400 |
| Body | 16px | 15px | 400 |
| Body Small | 14px | 13px | 400 |
| Caption | 12px | 12px | 400 |

### Typography Rules

- Use clear heading hierarchy.
- Keep body text comfortable to read.
- Avoid using too many font weights.
- Use medium or semibold weights for important labels.
- Use tabular numbers for prices where appropriate.
- Maintain consistent line heights.
- Avoid excessively small text.
- Support Bengali text without clipping or awkward line wrapping.

---

## 5. Spacing System

Use a consistent spacing scale based on 4px.

| Token | Value |
|---|---|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 16 | 64px |
| 20 | 80px |
| 24 | 96px |

### Spacing Guidelines

- Small elements: 4–12px.
- Form controls: 12–16px.
- Card internal spacing: 16–24px.
- Section spacing: 40–80px.
- Major page sections: 64–96px.

Avoid arbitrary spacing values unless there is a clear design requirement.

---

## 6. Layout and Containers

### Main Container

Use a consistent centered container.

Recommended maximum widths:

| Breakpoint | Container |
|---|---|
| Mobile | Full width with 16px padding |
| Tablet | Full width with 24px padding |
| Desktop | 1200px |
| Large Desktop | 1320px |

### Grid System

Recommended product grid:

| Screen | Columns |
|---|---|
| Small Mobile | 2 |
| Large Mobile | 2 |
| Tablet | 3 |
| Desktop | 4 |
| Large Desktop | 4–5 |

### Layout Rules

- Maintain consistent horizontal alignment.
- Avoid overly wide text sections.
- Use CSS Grid for product collections.
- Use Flexbox for smaller alignment tasks.
- Ensure mobile layouts never overflow horizontally.
- Use responsive spacing rather than fixed desktop-only layouts.

---

## 7. Border Radius and Shadows

### Border Radius

Use a controlled radius system.

| Element | Radius |
|---|---|
| Small badges | 4px |
| Buttons | 8px |
| Inputs | 8px |
| Cards | 10px |
| Dialogs | 12px |
| Large containers | 16px |
| Pills | 9999px |

Do not make every component excessively rounded.

### Shadows

Prefer subtle shadows.

- Small: `0 1px 2px rgba(0,0,0,0.05)`
- Medium: `0 4px 12px rgba(0,0,0,0.06)`
- Large: `0 12px 32px rgba(0,0,0,0.10)`

Use borders instead of shadows whenever possible.

---

## 8. Buttons

Use shadcn/ui Button as the foundation.

### Button Variants

| Variant | Usage |
|---|---|
| Default | Primary conversion actions |
| Secondary | Secondary actions |
| Outline | Alternative actions |
| Ghost | Minimal interface actions |
| Destructive | Delete or destructive actions |
| Link | Navigation-style actions |

### Button Sizes

- Small: 32px height.
- Default: 40px height.
- Large: 48px height.
- Icon: 40px square.

### Button Guidelines

- Use action-oriented labels.
- Keep button text short.
- Use full-width buttons on mobile when appropriate.
- Make primary purchase actions visually prominent.
- Include disabled, loading, and focus states.
- Avoid multiple competing primary buttons in one section.

Examples:

- Add to Cart
- Buy Now
- Checkout
- View Details
- Continue Shopping

---

## 9. Form Elements

Use shadcn/ui form-related components.

### Supported Components

- Input
- Textarea
- Select
- Checkbox
- Radio Group
- Switch
- Label
- Form
- Calendar

### Input Guidelines

- Default height: 40px.
- Large inputs: 48px.
- Use clear labels.
- Provide helpful placeholder text.
- Show validation errors close to the relevant field.
- Never rely on placeholder text as the only label.
- Maintain consistent border and focus styles.

### Form States

Every interactive form should account for:

- Default.
- Focused.
- Disabled.
- Invalid.
- Loading.
- Success.

---

## 10. E-commerce Product Components

Product-related components are among the most important components in this project.

They should prioritize product imagery, pricing, and purchase decisions.

### Product Card

Recommended structure:

1. Product image.
2. Product status badge.
3. Wishlist action (if available).
4. Product name.
5. Rating (if available).
6. Current price.
7. Original price (if discounted).
8. Quick action or Add to Cart.

### Product Image Guidelines

- Use consistent image aspect ratios.
- Default product image ratio: 1:1.
- Use `object-cover` or `object-contain` according to the product photography.
- Avoid image distortion.
- Provide a consistent background for product imagery.
- Use Next.js Image optimization.
- Avoid layout shifts while images load.

### Product Card Design

- Keep cards visually clean.
- Avoid excessive borders and shadows.
- Use subtle hover effects on desktop.
- Keep product titles readable.
- Make prices visually prominent.
- Clearly distinguish discounted prices.
- Ensure mobile touch targets are comfortable.

### Product Information Hierarchy

1. Product name.
2. Selling price.
3. Discount / original price.
4. Rating and reviews.
5. Availability.

### Price Display

For Bangladesh-focused storefronts:

- Use BDT (৳).
- Format prices consistently.
- Example: `৳1,250`.
- Clearly distinguish original and discounted prices.
- Never hide the actual selling price behind an interaction.

---

## 11. Product Detail Page

### Desktop Layout

Recommended two-column layout:

- Left: Product image gallery.
- Right: Product information and purchase controls.

### Mobile Layout

- Product gallery first.
- Product name and price.
- Product options.
- Quantity selector.
- Add to Cart and Buy Now.
- Product description.
- Additional information and reviews.

### Product Gallery

Use Swiper.js for:

- Main product image slider.
- Thumbnail navigation.
- Multiple product angles.
- Product video slides when available.

Use Yet Another React Lightbox for:

- Full-screen product image previews.
- Image zoom workflows.
- Gallery navigation.
- Keyboard navigation.

### Gallery Rules

- Synchronize thumbnail and main image selection.
- Support swipe gestures on mobile.
- Preserve image aspect ratios.
- Avoid unnecessary autoplay.
- Make navigation controls accessible.
- Lazy-load non-critical images.

---

## 12. Navigation and Header

### Desktop Header

Recommended structure:

1. Announcement bar (optional).
2. Logo and primary navigation.
3. Search.
4. Account.
5. Wishlist (optional).
6. Shopping cart.

### Mobile Header

Recommended structure:

- Menu trigger.
- Logo.
- Search or search trigger.
- Cart.

Use shadcn/ui Sheet for mobile navigation drawers.

### Navigation Rules

- Keep primary navigation concise.
- Make active navigation states obvious.
- Use clear category labels.
- Avoid deeply nested navigation.
- Make cart access easy.
- Maintain a consistent header across pages.

---

## 13. E-commerce Page Patterns

### Homepage

Recommended sections:

1. Announcement bar.
2. Header and navigation.
3. Hero banner.
4. Featured categories.
5. Best sellers.
6. Promotional section.
7. New arrivals.
8. Featured products.
9. Customer reviews.
10. Trust and service information.
11. Footer.

Only include sections that serve a meaningful business purpose.

### Collection Page

Recommended structure:

- Breadcrumbs.
- Collection title.
- Collection description (optional).
- Product count.
- Sorting controls.
- Filters.
- Product grid.
- Pagination or load more.

Use Sheet for mobile filters.

### Cart Page

- Product thumbnail.
- Product name.
- Variant information.
- Quantity controls.
- Item price.
- Remove action.
- Subtotal.
- Shipping information.
- Order total.
- Checkout action.

### Checkout Page

Keep checkout focused and simple.

- Customer information.
- Delivery address.
- Delivery method.
- Order summary.
- Payment method.
- Final confirmation.

Avoid unnecessary distractions.

---

## 14. Bangladesh E-commerce UX

The storefront should support common Bangladesh shopping behaviors.

### Currency

- Default currency: BDT.
- Currency symbol: ৳.
- Use consistent price formatting.

### Language

- Support English and Bangla content.
- Ensure Bengali font rendering is correct.
- Avoid fixed-height text containers that clip Bengali characters.
- Allow text containers to grow naturally.

### Delivery Information

Support:

- Customer name.
- Mobile number.
- District.
- Area / Thana.
- Detailed delivery address.
- Delivery instructions (optional).

### Trust Elements

When applicable, communicate:

- Cash on Delivery.
- Delivery coverage.
- Delivery charges.
- Return policy.
- Exchange policy.
- Authenticity guarantees.
- Customer reviews.

Never display unverified business claims.

---

## 15. Badges and Labels

Use badges sparingly.

Common labels:

- New
- Best Seller
- Sale
- Limited Stock
- Out of Stock
- Popular

Guidelines:

- Keep labels short.
- Use consistent badge sizes.
- Avoid excessive badge stacking.
- Do not use decorative badges without meaningful information.
- Maintain sufficient contrast.

---

## 16. Icons

Use Lucide React.

### Icon Guidelines

- Default icon size: 18–20px.
- Small icon size: 16px.
- Large icon size: 24px.
- Use consistent stroke widths.
- Prefer familiar icon metaphors.
- Always provide accessible labels for icon-only controls.
- Avoid mixing multiple icon libraries.

Recommended icons:

- ShoppingCart
- Search
- Menu
- User
- Heart
- ChevronDown
- ChevronRight
- Plus
- Minus
- X
- SlidersHorizontal
- Package
- Truck
- Check
- Star

---

## 17. Animation and Interaction

Use animation only when it improves usability.

### Recommended Interactions

- Subtle button hover.
- Product image hover transitions.
- Drawer and dialog transitions.
- Accordion expansion.
- Dropdown transitions.
- Loading indicators.
- Carousel transitions.

### Timing

| Interaction | Duration |
|---|---|
| Hover | 150ms |
| Button | 150ms |
| Dropdown | 150–200ms |
| Dialog | 200ms |
| Drawer | 200–300ms |

### Rules

- Prefer CSS transitions.
- Avoid unnecessary animation libraries.
- Respect `prefers-reduced-motion`.
- Avoid animations that delay user actions.
- Never sacrifice performance for decorative effects.

---

## 18. Loading, Empty and Error States

Every major data-driven component should have appropriate states.

### Loading

Use shadcn/ui Skeleton for:

- Product cards.
- Product grids.
- Product details.
- Collection pages.
- Search results.

### Empty States

Examples:

- No products found.
- Empty shopping cart.
- No wishlist items.
- No search results.

Empty states should explain the situation and provide a useful next action.

### Error States

- Use understandable error messages.
- Avoid exposing internal technical errors.
- Provide retry actions when appropriate.
- Preserve user input whenever possible.

---

## 19. Responsive Design

Use Tailwind's standard responsive breakpoints.

| Breakpoint | Width |
|---|---|
| Default | Below 640px |
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

### Mobile-First Rules

- Start with mobile layouts.
- Progressively enhance for larger screens.
- Avoid horizontal overflow.
- Keep interactive elements touch-friendly.
- Maintain readable text sizes.
- Use appropriate product grid columns.
- Use mobile drawers for complex navigation and filters.

Test at:

- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.

---

## 20. Accessibility

Accessibility is mandatory.

### Requirements

- Use semantic HTML.
- Provide meaningful alt text.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Use proper heading hierarchy.
- Label all form controls.
- Ensure sufficient color contrast.
- Provide accessible dialog and drawer behavior.
- Avoid relying on color alone to communicate information.
- Ensure buttons have meaningful accessible names.

Prefer accessible shadcn/ui primitives instead of recreating complex interactive controls.

---

## 21. Performance

The storefront should remain lightweight and fast.

### Next.js Rules

- Use Server Components by default.
- Use Client Components only when required.
- Use `next/image` for product images.
- Use `next/font` for fonts.
- Avoid unnecessary client-side JavaScript.
- Lazy-load below-the-fold content when appropriate.
- Avoid unnecessary state management.
- Avoid layout shifts.
- Keep dependencies minimal.

### Image Performance

- Use optimized image formats.
- Define image dimensions or aspect ratios.
- Prioritize the main hero image when appropriate.
- Lazy-load non-critical product imagery.
- Configure remote image domains when needed.
- Avoid loading unnecessarily large images.

### JavaScript Performance

- Keep interactive components isolated.
- Avoid importing large libraries into unrelated components.
- Import Swiper and Lightbox only where required.
- Avoid unnecessary re-renders.

---

## 22. Component Architecture

Follow this directory organization:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── navigation.tsx
│   │   └── mobile-navigation.tsx
│   │
│   ├── storefront/
│   │   ├── product-card.tsx
│   │   ├── product-grid.tsx
│   │   ├── product-gallery.tsx
│   │   ├── product-carousel.tsx
│   │   ├── product-price.tsx
│   │   ├── product-badge.tsx
│   │   └── category-card.tsx
│   │
│   └── shared/
│       ├── section-heading.tsx
│       ├── breadcrumbs.tsx
│       ├── empty-state.tsx
│       └── loading-state.tsx
│
├── config/
├── hooks/
├── lib/
└── types/