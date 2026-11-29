# 🧩 Vanilla UI Components
### A W3Schools-style gallery of 49 UI component pages, built with plain HTML, CSS and JavaScript

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?logo=netlify&logoColor=white)](https://vanilla-ui-components.netlify.app/)
![Version](https://img.shields.io/badge/Version-2.0.0-777BB4)
![Status](https://img.shields.io/badge/Status-Portfolio%20Project-F4B400)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-2D6A4F)
![Components](https://img.shields.io/badge/Component%20Pages-49-blue)

> ⚠️ **Disclaimer:** This is a **personal learning and portfolio project**. Every component is a standalone, self-contained HTML file written with vanilla HTML, CSS and JavaScript. There is no backend, database or tracking – all data handling is client-side and for demonstration only.

---

## 🔗 Links

- **Live demo:** [vanilla-ui-components.netlify.app](https://vanilla-ui-components.netlify.app/)
- **Source code:** [github.com/Ashish22Gupta/Vanilla-UI-Components](https://github.com/Ashish22Gupta/Vanilla-UI-Components)

---

## 🆕 What's new in 2.0

Finding a component used to mean opening files one by one. Now the project is a documentation-style website:

- **Left sidebar** with 13 categories and all 49 component pages. Click one and it opens on the right.
- **Search** across component names, descriptions and demo section names (press `/` to focus).
- **Preview / Code tabs** – see the component live, or read its source split into **HTML**, **CSS**, **JavaScript** and **Full file** with syntax colours and line numbers.
- **Copy code** button for the tab you are viewing, and an **Open** button to launch the component full screen.
- **Device-width preview** – switch between desktop, tablet (768px) and mobile (375px).
- **Fully responsive** shell – the sidebar becomes a slide-in drawer on phones.
- **Dark mode** (remembers your choice, follows your system by default).
- **Previous / Next** links and shareable URLs such as `#/gamified`.
- **Google Material Symbols** replace all emojis. Each page loads **only the icons it uses** (via the `icon_names` parameter), so icon downloads stay tiny.
- Works from a plain folder (`file://`) as well as on any static host.

---

## 🚀 Getting Started

No build tools required.

```bash
git clone https://github.com/Ashish22Gupta/Vanilla-UI-Components.git
cd Vanilla-UI-Components
```

Then either:

- open `index.html` in your browser, **or**
- serve the folder for the best experience:

```bash
npx serve .
# or
python3 -m http.server 8000
```

To deploy, upload the folder to Netlify, GitHub Pages or any static host. No build command is needed and the publish directory is the project root.

> The Preview tab loads each component in an `<iframe>`, so a component's own CSS and JS never clash with the site. An internet connection is needed for Google Fonts / Material Symbols.

---

## ✨ What's Included

### ⌨️ Buttons & Inputs
- **`Buttons-Actions.html`** – Variants, sizes, icon and loading buttons, button groups, segmented control, split button, links and action bar.
- **`Dropdown.html`** – A golden pill-style custom dropdown.
- **`input-box.html`** – Styled text inputs, including name and mobile-number fields.
- **`Form-input-extensions.html`** – Textarea, select, radio buttons, checkboxes, toggle switches and a profile image upload.
- **`OTP-Boxes.html`** – Auto-advancing OTP boxes with backspace and paste handling.

### 📝 Forms
- **`Form.html`** – A Bootstrap-based admission form.
- **`Advanced-Forms.html`** – Multi-select, phone with country code, currency input, autocomplete, password strength, grouped numbers, ratings and dual-range slider.
- **`Form-Validation.html`** – Error / success / warning states, validation summary and a live validated form.
- **`Multi-Step-Wizard.html`** – Multi-step form with progress, per-step validation, file upload and summary.
- **`Rich-Text-Editor.html`** – Formatting toolbar, undo/redo, links, images and word count.
- **`Advanced-Pickers.html`** – Searchable country picker, colour picker, icon picker and time-zone picker.

### 👤 Pages & Accounts
- **`Login.html`** – Responsive Bootstrap login page.
- **`Registeration.html`** – Responsive registration page with password strength meter.
- **`Account-Profile.html`** – Profile header, settings rows, notification dropdown and danger confirmation.
- **`Settings-Preferences.html`** – Settings groups, theme and language pickers, notification and privacy settings, active sessions and danger zone.

### 🧭 Navigation
- **`navbar.html`** – Responsive top navigation bar.
- **`Navigation-layout.html`** – Bottom tab bar, side drawer, breadcrumb, tabs, pagination, stepper, accordion and page header.
- **`Advanced-Navigation.html`** – Mega menu, command palette, vertical tabs, context menu and speed dial.

### 📊 Data Display
- **`Data-Display.html`** – Cards, stat cards, list items, tables, avatars, chips, ratings and timeline.
- **`Advanced-Data-Table.html`** – Sortable table with row actions and a loading state.
- **`Comparison-Pricing-Tables.html`** – Feature comparison table and pricing cards.
- **`Filters-Sort.html`** – Filter chips, sort menu, results and empty state.
- **`Calendar-Events.html`** – Month calendar with events.

### 📈 Charts & Progress
- **`Charts-Analytics.html`** – Combo chart, grouped bars, area chart, radial progress, bar list and funnel.
- **`Data-Visualization.html`** – Bar, donut and line charts, sparklines, heatmap and stacked bar.
- **`Progress-Bars.html`** – Circular progress ring.
- **`Progress-Misc.html`** – Sticky collapsing header, pull to refresh and rating histogram.

### 🔔 Feedback & Status
- **`Feedback-status.html`** – Alerts, toasts, modal, loaders, empty state, skeleton, tooltip and badges.
- **`System-States.html`** – 404 / 500 pages, offline bar, banners, update card, maintenance screen, permission request and service status.
- **`Cookie-Consent.html`** – Cookie banner with preferences and consent log.
- **`Legal-Splash-Finishing-Touches.html`** – Terms acceptance, splash screen, illustrated empty states and 3D flip payment card.

### 🖼️ Content & Media
- **`Content-Text.html`** – Quote blocks, callouts, drop caps, lists, code blocks and more typography.
- **`Media-Content.html`** – Carousel, video player, gallery, hero banner, countdown and QR card.
- **`Voice-Video.html`** – Voice recorder, voice message bubble, video call screen, thumbnail and audio player.
- **`Maps-Location.html`** – Map with markers, location card, address search, store selector, route list and nearby places.
- **`Print-Export.html`** – Receipt, export dropdown and progress, CSV preview and print layout.

### 💬 Communication & Social
- **`Communication.html`** – Chat interface, inbox, notifications, email template, SMS and compact inbox row.
- **`Chatbot-AI-Assistant.html`** – Floating chatbot widget with typing indicator and canned answers.
- **`Social-Community.html`** – Post card, follow cards, mentions, reaction pills and achievement unlock.

### 🎮 Onboarding & Games
- **`Onboarding-Education.html`** – Onboarding carousel, coach marks, checklist and what's-new banner.
- **`Coach-Mark-Tour.html`** – Step-by-step spotlight tour.
- **`Gamified.html`** – Spin wheel, quiz, leaderboard, winner banner, voucher ticket, ribbon card and confetti.
- **`scratch-card.html`** – Canvas scratch-off card.

### 🛒 E-commerce
- **`E-commerce-Payments.html`** – Pricing, cart item, order summary, payment methods, checkout bar, order success and product rating.

### 🛠️ Utilities & Interaction
- **`Utility-Components.html`** – Collapsible, popover, dividers, kbd, help text, copy to clipboard and more.
- **`Accessibility-Utilities.html`** – Skip link, focus ring, ARIA toggle, live region, reduced motion and keyboard shortcuts.
- **`Advanced-Interactions.html`** – Kanban drag & drop, sortable list, lightbox, swipe card, PIN input, hold to confirm and scrub stepper.
- **`Scanner-Signature.html`** – QR scanner UI and signature pad.

### 🧱 Index
- **`Component-Gallery.html`** – The original index page of all components.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure, `<canvas>`, `<iframe>` previews |
| **CSS3** | Flexbox / Grid, CSS variables, 3D transforms, keyframe animations, dark mode |
| **Vanilla JavaScript** | DOM manipulation, hash routing, Canvas API, Drag & Drop API |
| **Google Material Symbols** | Icon font, loaded as a per-page subset |
| **Bootstrap 5 / Font Awesome 6** | Only in `Login.html`, `Registeration.html`, `Form.html` and `navbar.html` |

No React, Tailwind or jQuery.

---

## 📁 Project Structure

```text
Vanilla-UI-Components/
├── index.html                  # Documentation site shell
├── assets/
│   ├── css/
│   │   └── site.css            # Layout, theme, responsive rules, scrollbars
│   └── js/
│       ├── app.js              # Sidebar, search, routing, preview & code viewer
│       ├── components-data.js  # Registry: categories, titles, descriptions, demo sections
│       └── sources.js          # Generated – embedded source for the Code tab
├── components/                 # The 49 standalone component pages
│   ├── Accessibility-Utilities.html
│   ├── Account-Profile.html
│   ├── ...
│   └── scratch-card.html
├── build-sources.py            # Regenerates assets/js/sources.js
└── README.md
```

---

## ➕ Adding or Editing a Component

1. Put your file in `components/` (it should be self-contained).
2. Add an entry to `assets/js/components-data.js`:

   ```js
   { id: "my-component", file: "My-Component.html", title: "My Component",
     icon: "widgets", desc: "One line description.", sections: ["Demo one", "Demo two"] }
   ```

   `icon` is any [Material Symbols](https://fonts.google.com/icons) name. If it is new, add it to the `icon_names=` list in `index.html` (keep the list alphabetical).
3. Run `python3 build-sources.py` so the Code tab shows the latest source.

### Using icons in a component
Add the font link with only the icons you need, then use the ligature name:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=check,search&display=block">
<span class="material-symbols-outlined">search</span>
```

---

## 📱 Responsive Behaviour

| Screen | Layout |
|--------|--------|
| Desktop (> 860px) | Fixed sidebar on the left, content on the right |
| Tablet (≤ 860px) | Sidebar becomes a slide-in drawer opened from the menu button |
| Mobile (≤ 600px) | Compact top bar, single-column cards, device-width toggles hidden |

---

## 🌐 Browser Support

Latest Chrome, Edge, Firefox and Safari.

---

## 📄 License

Personal learning and portfolio project. Feel free to learn from it; please credit the repository if you reuse a substantial part.
