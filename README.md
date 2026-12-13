# Saiket Task 2: Responsive E-commerce Landing Page

## Overview

Voltix Gadgets is a responsive e-commerce landing page built by Oni Ebenezer Tomiwa (EZITOM) for the Saiket Systems Full Stack Development Internship, Task 2. It showcases phones, audio gear, wearables, computing devices, and accessories with interactive product browsing, cart management, and checkout validation.

## Live Demo

https://ezitom.github.io/saiket-task2-ecommerce-landing/

## Features

- Sticky navigation bar with brand mark, theme toggle button, cart counter button, and collapsible mobile menu
- Light and dark theme switcher persisted in `localStorage` with `prefers-color-scheme` fallback
- Hero section with store highlights, featured product card, quick-view trigger, and direct add-to-cart action
- Live product search by name or category with a clear button and empty-state reset control
- Category filter buttons (`All`, `Phones`, `Audio`, `Wearables`, `Accessories`, `Computing`) and sorting (`Featured`, `Highest rated`, `Price: low to high`, `Price: high to low`)
- Product cards displaying category, SVG icon artwork, product badges, star ratings with review counts, Naira formatting, add-to-cart feedback, and a quick-view modal trigger
- Product quick-view modal (`#quickViewModal`) displaying full description, specifications, rating, and add-to-cart action
- Slide-over shopping cart drawer (`#cartPanel`) persisted in `localStorage` with quantity increment/decrement, item removal, clear cart, free delivery progress bar (50,000 Naira threshold), subtotal, delivery fee calculation, and total
- Inline checkout form inside the cart drawer with validation for full name, phone number, delivery address, and payment method (`Pay on delivery`, `Bank transfer`, `Card`)
- Store perks section (`Why Voltix`) and newsletter subscription form with client-side field validation
- Responsive layout rules across desktop, tablet, and mobile breakpoints (`991.98px`, `767.98px`, `575.98px`, `399.98px`) plus `prefers-reduced-motion` support

## Tech Used

- HTML5
- CSS3 (custom properties, Flexbox, CSS Grid, backdrop-filter glassmorphism, keyframe animations)
- Bootstrap 5.3.3 (CDN)
- Vanilla JavaScript (ES5/DOM APIs, `localStorage`, `IntersectionObserver`)
- Google Fonts (`Archivo` and `Public Sans`)

## Project Structure

```text
Task 2/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Ezitom/saiket-task2-ecommerce-landing.git
   ```
2. Open the project folder:
   ```bash
   cd saiket-task2-ecommerce-landing
   ```
3. Open `index.html` directly in your web browser.

## Author

- Name: Oni Ebenezer Tomiwa (EZITOM)
- GitHub: https://github.com/Ezitom
