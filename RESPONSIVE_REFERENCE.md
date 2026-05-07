# Responsive Design Reference Guide

## 📱 **Responsive Breakpoints Cheat Sheet**

```
Mobile        Tablet        Desktop
< 640px       640-1024px    > 1024px
─────────────────────────────────────
Default       sm:           lg:
              md:           xl:
```

---

## 🎯 **Common Responsive Patterns**

### **1. Text Scaling**
```jsx
// Scale text size across devices
className="text-sm sm:text-base md:text-lg lg:text-xl"

// Practical example
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
  Title
</h1>
```

### **2. Grid Layouts**
```jsx
// Responsive grid that adapts columns
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"

// Results in:
// Mobile (< 640px):    1 column
// Tablet (640-1024px): 2 columns
// Desktop (> 1024px):  4 columns
```

### **3. Flex Direction**
```jsx
// Stack on mobile, row on desktop
className="flex flex-col sm:flex-row gap-4"

// Results in:
// Mobile:  Column layout (top to bottom)
// Desktop: Row layout (left to right)
```

### **4. Padding & Spacing**
```jsx
// Progressive padding increase
className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-6"

// Gap/spacing between items
className="gap-2 sm:gap-4 lg:gap-6"
```

### **5. Visibility Control**
```jsx
// Show only on tablet and above
className="hidden sm:block"

// Show only on mobile
className="block sm:hidden"

// Hide on desktop
className="lg:hidden"

// Show only on desktop
className="hidden lg:block"
```

### **6. Width Control**
```jsx
// Full width on mobile, constrained on desktop
className="w-full sm:w-3/4 lg:w-1/2"

// Or with max-width
className="w-full max-w-md"
```

---

## 💎 **Component-Specific Patterns**

### **Header Component**
```jsx
// Responsive header layout
<header className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
  {/* Logo/Title - Different text on mobile */}
  <h1 className="hidden sm:block">Full Title</h1>
  <h1 className="block sm:hidden">Short</h1>
  
  {/* Navigation - Hidden on mobile */}
  <nav className="hidden lg:block">Navigation</nav>
  
  {/* Mobile menu button */}
  <button className="lg:hidden">Menu</button>
</header>
```

### **Sidebar Navigation**
```jsx
// Responsive sidebar
<aside className={`
  fixed inset-y-0 left-0
  ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  lg:translate-x-0          // Always visible on desktop
  transition-transform duration-300
`}>
  <nav className="space-y-1 p-4">
    {/* Navigation items */}
  </nav>
</aside>
```

### **Grid Card Layout**
```jsx
// Stats cards
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
  <div className="bg-white p-4 sm:p-6 rounded-lg">
    {/* Card content */}
  </div>
</div>
```

### **Table (Desktop-Optimized)**
```jsx
<div className="overflow-x-auto">
  <table className="w-full">
    <thead>
      <tr>
        <th className="text-left">Name</th>
        <th className="hidden sm:table-cell">Details</th>  {/* Hidden on mobile */}
        <th className="text-left">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="py-3 px-4">Item</td>
        <td className="hidden sm:table-cell">Details</td>  {/* Hidden on mobile */}
        <td className="py-3 px-4">Active</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 🎨 **Spacing Scale Reference**

### Padding Classes
```
p-2  = 8px
p-3  = 12px
p-4  = 16px
p-6  = 24px
p-8  = 32px

px-4 = 16px left & right
py-4 = 16px top & bottom
```

### Gap Classes
```
gap-2 = 8px
gap-3 = 12px
gap-4 = 16px
gap-6 = 24px
gap-8 = 32px
```

### Margin Classes
```
m-4 = 16px all sides
mx-4 = 16px left & right
my-4 = 16px top & bottom
mt-4 = 16px top
ml-4 = 16px left
```

---

## 🌈 **Color System**

### Primary Colors
```
Blue:     #3b82f6 (bg-blue-600, text-blue-600)
Green:    #10b981 (bg-green-600, text-green-600)
Red:      #ef4444 (bg-red-600, text-red-600)
Amber:    #f59e0b (bg-amber-600, text-amber-600)
Purple:   #a855f7 (bg-purple-600, text-purple-600)
```

### Neutral Colors
```
Gray 50:  #f9fafb
Gray 100: #f3f4f6
Gray 200: #e5e7eb
Gray 500: #6b7280
Gray 900: #111827
```

---

## 📏 **Component Sizing Guide**

### Touch Targets (Minimum 44x44px for mobile)
```jsx
// Good: Adequate touch target
<button className="px-4 py-2 sm:px-3 sm:py-1">Button</button>
// Results in: 48px+ height on mobile

// Bad: Too small
<button className="px-2 py-1">Button</button>
```

### Icon Sizing
```jsx
// Responsive icons
<Icon size={24} />                    // Mobile (24px)
className="sm:w-4 sm:h-4"           // Desktop (16px)

// Or use Tailwind classes
className="w-6 h-6 sm:w-4 sm:h-4"
```

### Font Sizes
```
text-xs   = 12px
text-sm   = 14px
text-base = 16px
text-lg   = 18px
text-xl   = 20px
text-2xl  = 24px
text-3xl  = 30px
```

---

## 🚀 **Performance Tips**

### 1. Use Container Queries (if needed)
```jsx
// Instead of nested responsive classes, keep it simple
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
```

### 2. Optimize Images
```jsx
// Responsive images
<img 
  src="image.jpg" 
  alt="Description"
  className="w-full h-auto"
/>
```

### 3. Avoid Responsive Hell
```jsx
// ✅ Good: Clear progression
className="text-sm sm:text-base lg:text-lg"

// ❌ Bad: Too many breakpoints
className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl"
```

### 4. Use CSS Variables
```css
:root {
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
}
```

---

## 🎯 **Mobile-First Approach**

### Strategy
1. **Start with mobile (default)**
2. **Enhance with `sm:` breakpoint**
3. **Further enhance with `lg:` breakpoint**

### Example
```jsx
// Bad: Desktop first
className="w-1/2 mobile:w-full"

// Good: Mobile first
className="w-full sm:w-1/2 lg:w-1/3"
```

---

## 📊 **Layout Patterns**

### Sidebar + Content
```jsx
<div className="flex h-screen">
  <aside className="w-64 hidden lg:block">Sidebar</aside>
  <div className="flex-1 overflow-auto">Content</div>
</div>
```

### Top Navigation + Content
```jsx
<div className="flex flex-col h-screen">
  <header className="h-16">Navigation</header>
  <main className="flex-1 overflow-auto">Content</main>
</div>
```

### Responsive Section
```jsx
<section className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
  <div className="max-w-7xl mx-auto">
    {/* Content */}
  </div>
</section>
```

---

## ♿ **Accessibility Patterns**

### Focus Management
```jsx
className="focus:outline-none focus:ring-2 focus:ring-blue-500"
```

### Skip Links
```jsx
<a href="#main" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

### ARIA Labels
```jsx
<button aria-label="Open menu">☰</button>
<div role="navigation" aria-label="Main navigation">
```

### Semantic HTML
```jsx
<header>Navigation</header>
<main>Content</main>
<aside>Sidebar</aside>
<footer>Footer</footer>
<article>Blog post</article>
```

---

## 🔍 **Testing Breakpoints**

### Viewport Sizes to Test
```
Mobile Portrait:      360x640px (common)
Mobile Landscape:     640x360px
Tablet Portrait:      768x1024px (iPad)
Tablet Landscape:     1024x768px
Desktop:              1920x1080px
Large Desktop:        2560x1440px
Fold Device:          320-540px
```

### Chrome DevTools
1. Press `F12`
2. Click device toolbar (📱 icon)
3. Select device or custom dimensions
4. Test responsiveness

---

## 🎓 **Best Practices**

✅ **DO:**
- Start mobile-first
- Use Tailwind breakpoints
- Test on real devices
- Use semantic HTML
- Ensure touch targets are 44px+
- Keep spacing consistent
- Test keyboard navigation

❌ **DON'T:**
- Use fixed widths
- Nest too many breakpoints
- Hide content unnecessarily
- Use px units for fonts
- Ignore accessibility
- Skip viewport meta tag
- Use transform for layout

---

## 📚 **Quick Reference Table**

| Device | Width | Layout | Nav |
|--------|-------|--------|-----|
| Mobile | < 640px | 1 col, stacked | Menu button |
| Tablet | 640-1024px | 2 col, flexible | Visible nav |
| Desktop | > 1024px | 4+ col, grid | Full nav bar |

---

## 🔧 **Debug Responsive Issues**

### Inspect Element
```
1. Right-click element
2. Select "Inspect"
3. Check computed styles
4. Verify breakpoint is applied
```

### Console Check
```js
console.log(window.innerWidth);  // Current viewport width
```

### Remove Responsive Classes
```jsx
// Temporarily remove to test:
className="w-full sm:w-1/2"  →  className="w-full"
```

---

## 📖 **Resources**

- [Tailwind CSS Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [MDN Web Docs - Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [Web.dev - Responsive Web Design Basics](https://web.dev/responsive-web-design-basics/)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 💡 **Pro Tips**

1. **Use `max-w-` classes to constrain content**
   ```jsx
   className="max-w-7xl mx-auto"
   ```

2. **Use `aspect-video` for responsive video**
   ```jsx
   className="aspect-video w-full"
   ```

3. **Use `container` for container-based queries**
   ```jsx
   className="container mx-auto"
   ```

4. **Group related styles**
   ```jsx
   className="flex flex-col sm:flex-row gap-4 sm:gap-6"
   ```

5. **Comment complex responsive patterns**
   ```jsx
   {/* Shows 1 col on mobile, 2 on tablet, 4 on desktop */}
   className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
   ```

---

## ✨ **You're All Set!**

Use this guide as a quick reference when building responsive components. Remember:
- **Mobile First** 📱
- **Progressive Enhancement** 📈
- **Test Everywhere** 🧪
- **Keep it Simple** 💪

Happy coding! 🚀

---

*Last Updated: 2024*
*Tailwind CSS v4.1.10*
