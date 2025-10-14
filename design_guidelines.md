# Design Guidelines: Rahul Mhatre - MBBS Student Portfolio

## Design Approach
**Reference-Based: Notion-Inspired Minimalism**

Drawing from Notion's clean, functional aesthetic with a strict black and white palette. This approach emphasizes clarity, readability, and professional presentation - perfect for showcasing academic excellence and medical journey.

**Core Principles:**
- Radical simplicity with purposeful whitespace
- Information hierarchy through typography and spacing
- Functional design that respects content
- Clean, distraction-free reading experience

---

## Color Palette

**Light Mode (Primary):**
- Background: 0 0% 100% (Pure White)
- Text Primary: 0 0% 10% (Near Black)
- Text Secondary: 0 0% 40% (Medium Gray)
- Borders: 0 0% 88% (Light Gray)
- Hover States: 0 0% 96% (Subtle Gray)

**Dark Mode:**
- Background: 0 0% 10% (Near Black)
- Text Primary: 0 0% 95% (Off White)
- Text Secondary: 0 0% 65% (Light Gray)
- Borders: 0 0% 20% (Dark Gray)
- Hover States: 0 0% 15% (Subtle Dark)

---

## Typography

**Font Family:**
- Primary: Inter or 'SF Pro Display' (Google Fonts CDN)
- Monospace: 'JetBrains Mono' for code/technical content

**Hierarchy:**
- H1 Hero: 48px/60px, font-weight 700
- H2 Section: 32px/40px, font-weight 600
- H3 Subsection: 24px/32px, font-weight 600
- Body: 16px/28px, font-weight 400
- Caption: 14px/20px, font-weight 500

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-2 (8px)
- Component padding: p-4, p-8 (16px, 32px)
- Section spacing: py-16, py-20, py-24 (64px-96px)
- Container max-width: max-w-6xl

**Grid System:**
- Single column for text content (max-w-prose)
- 3-column grid for gallery (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- 2-column for timeline/achievements (grid-cols-1 lg:grid-cols-2)

---

## Page Structure & Components

### 1. Hero Section (Full Viewport Height)
- Clean navigation bar: Logo left, Links right (sticky)
- Centered content with professional photo (circular, 200px diameter)
- Name in large serif/sans-serif (48px, font-weight 700)
- Subtitle: "First Year MBBS Student | Seth G. S. Medical College"
- Brief tagline about medical passion
- Subtle scroll indicator at bottom

### 2. About Me Section
- Two-column layout: Text left (2/3), Key facts right (1/3)
- Background story card: Alibag origin, rural-urban journey
- Medicine philosophy: "Detective mystery" narrative
- Interests grid: Singing, Badminton, Fitness, Psychology
- Clean card design with subtle border, no shadows

### 3. Education & Achievements
- Timeline-style presentation (vertical line connector)
- Achievement cards: CBSE 96%, RSML admission, NEET 99.98%ile, JEE 98.2%ile, AIR-5
- Each card: Icon (optional), Title, Score, Brief description
- Interests highlight: Neurology & Psychology

### 4. Photo Gallery
- Masonry grid layout (3 columns on desktop)
- Hover: Subtle scale transform (1.02x), caption overlay
- Lightbox modal on click (full-screen view with navigation)
- Categories: College Life, Events, Personal (subtle filter tabs)

### 5. Blog Section
- Featured posts grid (2-3 cards)
- Each card: Title, excerpt, read time, date
- Categories: Study Tips, Medical Insights
- "View All Posts" CTA button
- Clean card design matching site aesthetic

### 6. Contact Footer
- Two-column: Left (social links), Right (quick links)
- Instagram and Email with icons (Heroicons)
- Minimal footer text: "Built with passion for medicine"
- Subtle top border separator

---

## Component Library

**Buttons:**
- Primary: Black background, white text, rounded-md
- Secondary: White background, black border, black text
- Hover: Subtle opacity change (0.9)

**Cards:**
- Border: 1px solid gray-200
- Padding: p-6
- Border radius: rounded-lg
- Hover: border-gray-300 transition

**Navigation:**
- Sticky header, backdrop-blur-md
- Logo/name left, menu right
- Smooth scroll to sections
- Mobile: Hamburger menu

**Forms (Blog):**
- Input fields: border-2, focus:border-black
- Textarea: Same styling, min-h-32
- Submit button: Primary button style

---

## Animations
- Page transitions: Fade in on scroll (subtle)
- Hover states: transform scale(1.02) for cards/images
- Navigation: Smooth scroll behavior
- NO heavy animations - keep Notion-like subtlety

---

## Images

**Hero Image:**
- Professional portrait of Rahul (circular crop, 200px)
- Centered in hero section
- Optional: Subtle gradient overlay if needed

**Gallery Images:**
- 3 placeholder images initially (college, events, personal)
- Aspect ratio: 4:3 or 1:1
- High quality, compressed for web
- Alt text for accessibility

**Blog thumbnails:**
- 16:9 aspect ratio
- Medical/study-themed stock images or illustrations
- Grayscale treatment to match B&W theme

---

## Accessibility & Responsiveness

- Dark mode toggle (top-right navigation)
- Form inputs maintain consistent styling in both modes
- Mobile: Stack all columns to single column
- Touch targets: Minimum 44px height
- ARIA labels for all interactive elements
- Keyboard navigation support