# Aetheria Resource Guide

A reference for the artwork, images, icons, typography, colors, and hero-light effects used throughout the Aetheria website.

## 1. Images

### Main hero artwork

**Artwork:** The Solar Tide

**Source:**

```text
public/images/aetheria-solar-tide.png
```

**Usage:**

```typescript
const solar = '/images/aetheria-solar-tide.png';
```

The Solar Tide is a generated surrealist image showing a luminous sun above a dark sea.

### Unsplash images

The site builds optimized Unsplash URLs with:

```typescript
const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;
```

| Artwork title | Unsplash URL |
| --- | --- |
| Architecture of Silence | `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85` |
| A Study in Becoming | `https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85` |
| Beyond the Known | `https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85` |
| The Quiet Monument | `https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85` |
| Fragments of Light | `https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85` |
| Architectural Geometry Wing | `https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85` |

### Making images local

To remove the dependency on external Unsplash URLs, download each image into:

```text
public/images/
```

Then replace external image values with local paths:

```typescript
image: '/images/architecture-of-silence.jpg'
```

Retain attribution when downloading Unsplash images and follow the Unsplash license and API terms.

---

## 2. SVG resources

The website does not use separate SVG files. All icons are inline SVG elements inside the `Icon` component in:

```text
src/App.tsx
```

### Arrow

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
  <path d="M4 12h15m-6-6 6 6-6 6" />
</svg>
```

### Heart

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
</svg>
```

### Sun / light

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
  <circle cx="12" cy="12" r="4" />
  <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
</svg>
```

### Close

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
  <path d="m6 6 12 12M6 18 18 6" />
</svg>
```

### Museum

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
  <path d="M4 20h16M6 20V9m4 11V9m4 11V9m4 11V9M3 7l9-5 9 5H3Z" />
</svg>
```

### Image fallback

If an external image cannot load, `ArtImage` displays this generated SVG:

```html
<svg viewBox="0 0 600 400">
  <circle cx="300" cy="160" r="70" fill="#b79b65" />
  <path
    d="M0 310 180 200 320 320 450 240 600 340V400H0Z"
    fill="#14171a"
  />
</svg>
```

---

## 3. Fonts

Fonts are imported in:

```text
src/index.css
```

### Google Fonts import

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
```

### Font roles

| Typeface | Use |
| --- | --- |
| Playfair Display | Headings, artwork names, quotations |
| DM Sans | Navigation, buttons, descriptions, museum plaques |

### Tailwind configuration

```css
@theme {
  --font-sans: 'DM Sans', sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
}
```

---

## 4. Complete color palette

### Primary backgrounds

| Purpose | Color |
| --- | --- |
| Main obsidian background | `#101113` |
| Hero background | `#111315` |
| Dark modal background | `#18181B` |
| Dark quotation section | `#191A1B` |
| Alternative requested charcoal | `#0E0E12` |
| Light gallery background | `#F0EDE6` |
| Gallery-light background | `#E7E2D8` |
| Cream header/light surface | `#F4F1EA` |

### Text colors

| Purpose | Color |
| --- | --- |
| Main light text | `#F4F1EA` |
| Alabaster white | `#F8F9FA` |
| Main dark text | `#252421` |
| Muted dark text | Tailwind `stone-600` |
| Muted light text | Tailwind `stone-300` |
| Placeholder text | Tailwind `stone-500` |

### Approximate Tailwind stone colors

```css
--stone-300: #d6d3d1;
--stone-500: #78716c;
--stone-600: #57534e;
--stone-700: #44403c;
```

### Gold colors

| Purpose | Color |
| --- | --- |
| Main champagne gold | `#D4AF37` |
| Button gold | `#C6AA72` |
| Light gold text | `#D1B67C` |
| Detail gold | `#D2B77E` |
| Border gold | `#B49A64` |
| Secondary gold | `#B69A61` |
| Muted gold | `#B09661` |
| Frame gold | `#B79D67` |
| Dark gold text | `#926326` |
| Deep gold | `#8A6A31` |
| Darker gold text | `#705527` |
| Warm brown gold | `#786039` |
| Bright hover gold | `#DDC592` |

### Frame colors

| Frame element | Color |
| --- | --- |
| Outer dark wood | `#3F3527` |
| Inner cream matting | `#F7F4EC` |
| Frame backing | `#DED9CE` |
| Hero frame | `#222019` |
| Hero matting | `#B6AB95` |
| Inner frame detail | `#AC9469` |
| Image fallback background | `#252421` |

### Transparency and glass colors

```css
rgba(255, 255, 255, 0.025)
rgba(255, 255, 255, 0.05)
rgba(255, 255, 255, 0.06)
rgba(255, 255, 255, 0.10)
rgba(255, 255, 255, 0.15)
rgba(0, 0, 0, 0.50)
rgba(0, 0, 0, 0.85)
```

---

## 5. Hero light effect

The first-page effect is created from three layers.

### Layer 1: Hero background

```jsx
<section className="relative isolate overflow-hidden bg-[#111315]">
```

Important properties:

```css
position: relative;
isolation: isolate;
overflow: hidden;
background: #111315;
```

`isolation: isolate` creates a separate stacking context. This makes it easier to place the light behind the content without sending it behind the whole page.

### Layer 2: Large radial spotlight

The primary atmospheric light is:

```jsx
<div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,#77603b30,transparent_60%)]" />
```

Equivalent CSS:

```css
.hero-light {
  position: absolute;
  inset: 0;
  z-index: -10;

  background: radial-gradient(
    ellipse at 70% 40%,
    rgba(119, 96, 59, 0.19),
    transparent 60%
  );
}
```

Breakdown:

- `ellipse at 70% 40%` places the light behind the artwork.
- `#77603b30` is warm brown-gold at roughly 19% opacity.
- `transparent 60%` makes the light fade gradually into the dark background.

To make it brighter:

```css
background: radial-gradient(
  ellipse at 70% 40%,
  rgba(212, 175, 55, 0.3),
  transparent 60%
);
```

To make it larger, increase `60%`:

```css
transparent 75%
```

To move it:

```css
/* More centered */
ellipse at 65% 50%

/* Further right and higher */
ellipse at 80% 30%
```

### Layer 3: Blurred glow behind the frame

```jsx
<div className="absolute -inset-12 -z-10 rounded-full bg-[#c2a569]/[.07] blur-3xl" />
```

Equivalent CSS:

```css
.artwork-glow {
  position: absolute;
  inset: -3rem;
  z-index: -10;
  border-radius: 9999px;
  background: rgba(194, 165, 105, 0.07);
  filter: blur(64px);
}
```

This produces the soft champagne halo around the framed painting.

A stronger glow:

```css
.artwork-glow {
  position: absolute;
  inset: -4rem;
  z-index: -1;
  border-radius: 50%;
  background: rgba(212, 175, 55, 0.14);
  filter: blur(80px);
  pointer-events: none;
}
```

### Layer 4: Frame shadow

The physical depth under the painting comes from:

```css
box-shadow: 0 20px 60px #000;
```

Tailwind equivalent:

```jsx
shadow-[0_20px_60px_#000]
```

A more detailed museum shadow:

```css
.hero-frame {
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.75),
    0 0 80px rgba(212, 175, 55, 0.08);
}
```

---

## 6. Reusable hero-light example

### HTML structure

```html
<section class="hero">
  <div class="hero-spotlight"></div>

  <div class="artwork-area">
    <div class="artwork-glow"></div>

    <div class="artwork-frame">
      <img
        src="/images/aetheria-solar-tide.png"
        alt="A golden sun floating above a dark sea"
      />
    </div>
  </div>
</section>
```

### CSS

```css
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 700px;
  background: #111315;
}

.hero-spotlight {
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;

  background:
    radial-gradient(
      ellipse at 72% 42%,
      rgba(212, 175, 55, 0.2) 0%,
      rgba(119, 96, 59, 0.12) 25%,
      transparent 65%
    );
}

.artwork-area {
  position: relative;
}

.artwork-glow {
  position: absolute;
  inset: -4rem;
  z-index: -1;
  border-radius: 50%;
  pointer-events: none;

  background: rgba(194, 165, 105, 0.1);
  filter: blur(70px);
}

.artwork-frame {
  padding: 10px;
  border: 1px solid #89764c;
  background: #222019;

  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.8),
    0 0 70px rgba(212, 175, 55, 0.07);
}

.artwork-frame img {
  display: block;
  width: 100%;
  aspect-ratio: 1.35;
  object-fit: cover;
}
```

The glowing sun inside the artwork reinforces the CSS spotlight, making the finished hero appear more luminous than either effect would alone.
