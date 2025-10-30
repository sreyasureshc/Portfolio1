# Design Guidelines: Data Science Portfolio for Sreya Suresh

## Design Approach
**Reference-Based Approach** drawing inspiration from premium portfolios in the tech and data science space (Linear's clarity, Stripe's professionalism, modern tech portfolios). This portfolio demands a sophisticated, credible presentation that showcases technical expertise while maintaining approachability.

## Core Design Principles
1. **Professional Credibility**: Clean, polished aesthetic that communicates technical competence
2. **Content Hierarchy**: Clear visual distinction between experience, projects, and technical skills
3. **Scannable Information**: Easy-to-digest sections with strategic use of whitespace
4. **Subtle Tech Aesthetics**: Modern without being overly futuristic or gimmicky

---

## Typography System

**Primary Font**: Inter or DM Sans (Google Fonts)
- Hero Name: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- Section Headings: text-3xl md:text-4xl, font-bold, mb-3
- Subsection Titles: text-xl md:text-2xl, font-semibold
- Job Titles/Project Names: text-lg md:text-xl, font-semibold
- Body Text: text-base md:text-lg, font-normal, leading-relaxed
- Metadata (dates, locations): text-sm, font-medium, tracking-wide, uppercase

**Secondary Font**: JetBrains Mono (for technical elements)
- Skill tags, code snippets, technical callouts: text-sm, font-mono

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Component padding: p-4 md:p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Card gaps: gap-6 md:gap-8
- Content margins: mb-4, mb-8, mb-12 for hierarchical spacing

**Container Strategy**:
- Full-width sections with inner containers: max-w-6xl mx-auto px-6 md:px-8
- Reading content: max-w-4xl
- Grid layouts: max-w-7xl

**Responsive Breakpoints**:
- Mobile-first approach
- Single column on mobile, multi-column at md: and lg: breakpoints

---

## Page Structure & Sections

### 1. Hero Section (viewport height: min-h-screen with flex centering)
**Layout**: Centered content with professional headshot
- Large heading with name (gradient text treatment)
- Subtitle: "Data Scientist | ML Engineer | AI Researcher"
- Location and availability status
- Primary CTA buttons: "View Projects" and "Contact Me" (blurred backgrounds over any background treatment)
- Social links row (LinkedIn, GitHub, Portfolio, Email) as icon buttons

**Background Treatment**: Subtle gradient mesh or geometric pattern (not a large photo)

### 2. About Section (py-20 md:py-32)
**Layout**: Two-column at lg: breakpoint
- Left: Professional summary paragraph (3-4 sentences highlighting expertise in LLMs, RAG, ML deployment)
- Right: Quick stats cards in 2x2 grid
  - Years of Experience
  - Projects Completed  
  - Publications
  - Certifications

### 3. Experience Timeline (py-20 md:py-32)
**Layout**: Vertical timeline with alternating card positions
- Timeline connector line on left (visible on desktop)
- Each role as a card with:
  - Company name and logo placeholder
  - Job title
  - Date range and location
  - Bullet points with achievements
  - Subtle card elevation on hover
- Use distinctive markers for current vs past roles

### 4. Featured Projects (py-20 md:py-32)
**Layout**: 2-column grid (md:grid-cols-2) with featured project cards
- Project cards with:
  - Project thumbnail/icon area
  - Project name as heading
  - Tech stack tags (flowing row with wrap)
  - Description paragraph
  - Dual CTAs: "GitHub" and "Live Demo" buttons
- Cards have subtle border, generous padding (p-6 md:p-8)
- MYHealth and Salary Prediction App as featured projects

### 5. Publications & Research (py-16 md:py-24)
**Layout**: Horizontal card(s) with academic styling
- Publication title as prominent heading
- Conference/journal name
- Date and DOI link
- Brief description or key findings
- "Read Paper" CTA button

### 6. Technical Skills (py-20 md:py-32)
**Layout**: Categorized skill groups in 3-column grid (lg:grid-cols-3)

Categories:
- **Languages & Core**: Python, SQL
- **ML & AI**: scikit-learn, TensorFlow, PyTorch, Hugging Face, LLMs, RAG
- **Tools & Platforms**: Docker, Kubernetes, FastAPI, MLflow, Streamlit, Tableau

Display as:
- Category heading
- Skill tags in flowing grid (flex-wrap)
- Each tag: pill-shaped, monospace font, subtle background

### 7. Education (py-16 md:py-24)
**Layout**: 2-column grid (md:grid-cols-2) for two degrees
- University name and location
- Degree title
- GPA prominently displayed
- Date range
- Cards with icon/seal placeholder

### 8. Certifications (py-16 md:py-24)
**Layout**: Flowing badge grid (3-4 columns on desktop)
- Each certification as a compact badge/card
- Provider logo placeholder
- Certification name
- Subtle hover lift effect

### 9. Contact/Footer (py-20)
**Layout**: Centered content
- Large "Let's Connect" heading
- Email and social links
- Contact form (optional enhancement):
  - Name, Email, Message fields
  - Submit button
- Footer bar with copyright and additional links

---

## Component Library

### Cards
- Border: border border-gray-200/50
- Border radius: rounded-xl md:rounded-2xl
- Padding: p-6 md:p-8
- Background: Solid with subtle backdrop blur
- Hover: Subtle transform and shadow enhancement
- Transition: transition-all duration-300

### Buttons
**Primary CTA**: 
- Padding: px-6 md:px-8, py-3 md:py-4
- Border radius: rounded-full
- Font: text-base md:text-lg, font-semibold
- With icon where appropriate

**Secondary/Ghost**:
- Border style with transparent background
- Same sizing as primary

**Blurred Buttons** (for hero over images):
- Add backdrop-blur-md bg-white/20 to button background
- Maintain same padding and typography

### Tags/Pills (Skills, Tech Stack)
- Padding: px-3 py-1.5
- Border radius: rounded-full
- Font: text-sm, font-mono
- Minimal background opacity

### Timeline Elements
- Connector line: w-0.5, left positioning
- Markers: Circular indicators (w-4 h-4, rounded-full)
- Cards connect to timeline with positioning

### Icons
**Library**: Heroicons (via CDN)
- Social icons: w-5 h-5 or w-6 h-6
- Section icons: w-8 h-8 to w-12 h-12
- Decorative elements: Vary by context

---

## Images

### Hero Section
**NO large hero background image**. Instead use:
- Subtle gradient mesh or geometric pattern as background
- Professional headshot (circular, w-32 h-32 md:w-40 h-40, positioned near name)
- Abstract tech-inspired decorative elements (optional)

### Project Cards
- Thumbnail placeholders (aspect-ratio-video or square)
- Use subtle project-specific illustrations or tech stack visualizations
- Images: 16:9 aspect ratio for projects, ~400x225px displayed size

### Other Sections
- University/company logo placeholders (small, grayscale acceptable)
- No additional large images needed

---

## Navigation

**Fixed Header** (desktop) or Hamburger Menu (mobile):
- Links: About, Experience, Projects, Publications, Skills, Education, Contact
- Smooth scroll behavior
- Active section indicator
- Compact height: h-16 md:h-20

---

## Animations & Interactions

**Minimal Animation Strategy**:
- Smooth scroll between sections (scroll-behavior: smooth)
- Fade-in on scroll for section reveals (subtle, once per element)
- Card hover effects (lift and shadow)
- Button hover states (scale or background shift)
- NO complex scroll-triggered animations
- NO distracting parallax effects

---

## Accessibility & Responsiveness

- Semantic HTML throughout (nav, main, section, article)
- ARIA labels for icon-only buttons
- Focus states visible on all interactive elements
- Sufficient contrast ratios for all text
- Mobile-first responsive design
- Touch-friendly button sizes (min 44x44px)
- Form validation with clear error messages

---

This portfolio creates a sophisticated, credible presence that showcases Sreya's data science expertise through clean information architecture, professional aesthetics, and strategic content organization. The design balances technical credibility with approachability, avoiding cliché portfolio patterns while maintaining professional standards expected in the tech industry.