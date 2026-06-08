# Microbiome × AI — Timeline Scrollytelling Website

A single-page scrollytelling website built from the CUFE-STEP 2026 microbiome
research poster. Each full-viewport section reveals as you scroll.

---

## Files

```
microbiome-timeline/
├── index.html   — all content & structure
├── style.css    — design system & layout
├── script.js    — scroll reveals, dot nav, keyboard support
├── images/      — create this folder and drop your images here
└── README.md    — this file
```

---

## How to Run

Just open `index.html` in any modern browser. No build step, no server needed.

---

## Sections (one per scroll)

| # | Section | Panel ID |
|---|---------|----------|
| 0 | Hero — intro headline | `#hero` |
| 1 | What Is the Microbiome? | `#what-is` |
| 2 | Why We Care (3 cards) | `#why-care` |
| 3 | Data Challenges | `#challenges` |
| 4 | Contrastive Learning Method | `#method` |
| 5 | Transfer Learning | `#transfer` |
| 6 | Results & Metrics | `#results` |
| 7 | Atlas Platform | `#atlas` |

---

## Image Placeholders — What to Replace

Each placeholder is a `<div class="img-placeholder">` with a label inside.
Replace the entire div with an `<img>` tag pointing to your file in `images/`.

### Example replacement

**Before (placeholder):**
```html
<div class="img-placeholder hero-img">
  <span class="ph-label">Hero Image ...</span>
</div>
```

**After (your image):**
```html
<img src="images/hero-bacteria.jpg"
     alt="Colorful microscope image of gut bacteria"
     class="section-img hero-img" />
```

Add this CSS once in `style.css` to make images fill their slot:
```css
.section-img {
  width: 100%;
  border-radius: 12px;
  display: block;
  object-fit: cover;
}
.section-img.hero-img   { min-height: 420px; }
.section-img.tall-img   { min-height: 380px; }
.section-img.method-img { min-height: 340px; }
.section-img.results-img{ height: 180px; }
.section-img.card-img   { height: 140px; margin-top: 1rem; }
```

---

## Placeholder Inventory

| Location | Placeholder Label | Recommended Image |
|----------|------------------|-------------------|
| Hero (right col) | `Hero Image` | Colorful microscope image of gut bacteria or abstract microbiome network |
| Section 1 | `Microbiome Types Diagram` | Infographic of bacteria / viruses / archaea / fungi / parasites |
| Section 2, Card 1 | `Disease detection illustration` | Chart or icon showing IBD/cancer detection |
| Section 2, Card 2 | `Personalized medicine visual` | Patient + treatment flow diagram |
| Section 2, Card 3 | `Gut-brain axis diagram` | Diagram of gut-brain nerve connection |
| Section 3 | `Data Challenges Visualization` | Sparse matrix, scatter plot, or data grid |
| Section 4 | `Contrastive Learning Diagram` | Positive/negative pairs in embedding space |
| Section 5 | `Transfer Learning Architecture` | Neural network with variable→fixed dims |
| Section 6 | `Results Comparison Chart` | Bar chart: Baseline vs Transfer Learning |
| Section 7 | `Atlas Platform Screenshot` | UI mockup or actual dashboard screenshot |

---

## Customization

**Colors** — edit the CSS variables at the top of `style.css`:
```css
:root {
  --accent: #00e5a0;    /* bioluminescent green */
  --bg:     #0a0f1e;    /* midnight navy */
  --navy:   #111d3c;    /* dark panel bg */
}
```

**Adding a section** — copy any `<section class="panel">` block in `index.html`,
give it a new `id`, and add a matching entry to the `PANELS` array in `script.js`.

**Keyboard nav** — arrow keys scroll between sections.
**Dot nav** — dots on the left side; click to jump to any section.
