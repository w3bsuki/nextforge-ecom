# Next Forge - UI Style Guide

## Mobile Responsiveness Standards

Mobile-first approach is essential for our ecommerce platform. Follow these guidelines for optimal responsive design:

1. **Responsive Padding & Margins**
   - Use smaller padding on mobile: `p-3 md:p-4` or `p-6 sm:p-8 md:p-10`
   - Reduce section padding on mobile: `py-12 md:py-20`
   - Always add horizontal padding to containers: `px-4`
   - Scale margins: `mb-8 md:mb-12`, `mt-8 md:mt-10`

2. **Typography Scaling**
   - Headings: `text-3xl md:text-4xl`
   - Body text: `text-base md:text-lg`
   - Card titles: `text-xs sm:text-sm md:text-base`
   - Product details: `text-xs md:text-sm`

3. **Responsive Grid**
   - Use sensible columns for different breakpoints:

     ```
     grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6
     ```

   - Adjust gaps for readability: `gap-3 sm:gap-4 md:gap-6 lg:gap-8`

4. **Responsive UI Elements**
   - Scale button padding: `px-6 md:px-8 py-2`
   - Adjust button text size: `text-sm md:text-base`
   - Scale icons: `h-3.5 md:h-4 w-3.5 md:w-4`

5. **Images & Media**
   - Always add the `sizes` attribute to optimize loading:

     ```
     sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
     ```

   - Consider using `priority` for above-the-fold images

## Section Layout Standards

Each major section of the website should follow these layout patterns for consistency:

1. **Centered Header Layout**
   - Use `flex-col items-center text-center` for section headers
   - Include a large title (`text-3xl md:text-4xl font-bold tracking-tight`)
   - Include a subtitle/description (`max-w-3xl text-muted-foreground text-base md:text-lg leading-relaxed`)
   - Standard vertical spacing with proper margin hierarchy (`mb-3` for title, `mb-6` for description, `mb-8 md:mb-12` for the entire header)
   - Background variations: `bg-background` or `bg-muted/10`
   - Standard vertical padding: `py-12 md:py-20`

2. **Product/Collection Grid**
   - Responsive columns based on content type
   - Standard gap: `gap-3 sm:gap-4 md:gap-6 lg:gap-8`
   - Cards should have consistent hover effects and spacing

3. **One CTA Per Section**
   - Each section should have exactly ONE call-to-action
   - Always use a primary button at the bottom of the section
   - Avoid redundant navigation (no "View all" link in header + button at bottom)
   - Center the CTA with `flex justify-center`

## Button Standards

This document outlines the standardized button styles used throughout the Next Forge ecommerce platform. Consistent button styling is crucial for a professional user experience.

### Primary Action Buttons (CTAs)

Used for main calls-to-action like "View All", "Explore All", etc.

```tsx
<Button className="rounded-full px-6 md:px-8 py-2 text-sm md:text-base" asChild>
  <Link href="/path">
    Button Text <ArrowRight className="ml-1 md:ml-2 h-3.5 md:h-4 w-3.5 md:w-4" />
  </Link>
</Button>
```

**Specifications:**

- Default Shadcn button (solid background)
- `rounded-full` for pill shape
- Responsive horizontal padding: `px-6 md:px-8`
- Explicit vertical padding: `py-2`
- Responsive text size: `text-sm md:text-base`
- Responsive icon spacing: `ml-1 md:ml-2`
- Responsive icon sizing: `h-3.5 md:h-4 w-3.5 md:w-4`
- Centered in container with `flex justify-center`
- Text is regular weight (not bold)
- No text transform (regular case, not uppercase)
- Always includes `asChild` when wrapping a Link

### Secondary Action Buttons

Used for secondary actions like "View" on cards, or less prominent actions.

```tsx
<Button variant="outline" size="sm" className="h-7 rounded-full px-2 sm:px-3 text-xs" asChild>
  <Link href="/path">View</Link>
</Button>
```

**Specifications:**

- `variant="outline"` for bordered style
- `size="sm"` for smaller size
- `rounded-full` for pill shape
- `h-7` height adjustment for smaller buttons when needed
- Responsive horizontal padding: `px-2 sm:px-3`
- Text size: `text-xs`

## Implementation Notes

1. Always use the Shadcn Button component from `@repo/design-system/components/ui/button`
2. Always import ArrowRight from `lucide-react` for consistent icons
3. Maintain consistent spacing across button types
4. Use the `asChild` prop when wrapping a Link component
5. For accessibility, ensure adequate contrast between button text and background
6. **IMPORTANT**: Each section should have exactly ONE CTA button - avoid redundant navigation options
7. Always use responsive classes with mobile-first approach

## Next.js Mobile Considerations

While Next.js is primarily a web framework, we can optimize it for mobile users:

1. **Performance**
   - Use `next/image` with proper `sizes` attributes
   - Apply `priority` prop to critical above-the-fold images
   - Implement proper code-splitting and lazy loading

2. **Touch Interactions**
   - Ensure all interactive elements have adequately sized touch targets (min 44×44px)
   - Add proper hover/active states that work for touch
   - Implement swipe gestures where appropriate

3. **Mobile Features Integration**
   - Consider integrating with Progressive Web App (PWA) features
   - Implement responsive behavior based on device capabilities

## Examples

### Section with Primary Action Button

```tsx
<section className="w-full bg-muted/10 py-12 md:py-20">
  <div className="container mx-auto px-4">
    <div className="mb-8 md:mb-12 flex flex-col items-center text-center">
      <h2 className="mb-3 font-bold text-3xl md:text-4xl tracking-tight">
        Section Title
      </h2>
      <p className="mb-6 max-w-3xl text-muted-foreground text-base md:text-lg leading-relaxed">
        Section description text goes here with consistent styling
      </p>
    </div>
    
    {/* Grid of products or content */}
    <div className="grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 sm:grid-cols-2 md:grid-cols-3">
      {/* Content items */}
    </div>

    <div className="mt-8 md:mt-10 flex justify-center">
      <Button className="rounded-full px-6 md:px-8 py-2 text-sm md:text-base" asChild>
        <Link href="/path">
          View All Items <ArrowRight className="ml-1 md:ml-2 h-3.5 md:h-4 w-3.5 md:w-4" />
        </Link>
      </Button>
    </div>
  </div>
</section>
```

### Secondary Action Button

```tsx
<Button variant="outline" size="sm" className="h-7 rounded-full px-2 sm:px-3 text-xs" asChild>
  <Link href={`/seller/${sellerId}`}>View</Link>
</Button>
```
