# WDD 331R Portfolio

**Student:** Brynlee Bingham  
**Semester:** Fall 2026  
**Live Site:** [View Site](https://brynbing03.github.io/wdd331/)

## About

This repository is my portfolio for WDD 331R: Advanced CSS. Each week I add new pages and styles as I work through the course assignments. The site deploys automatically to GitHub Pages when I push changes to main.

## Pages

- [Portfolio Home](https://brynbing03.github.io/wdd331/)
- [Unit 1 - Custom Properties](https://brynbing03.github.io/wdd331/unit-1/custom-properties/index.html)
- [Unit 2 - Layered Components](https://brynbing03.github.io/wdd331/unit-2/layered-components/index.html)
- [Unit 3 - Visual Effects](https://brynbing03.github.io/wdd331/unit-3/visual-effects/index.html)
- [Unit 4 - Editorial Layout](https://brynbing03.github.io/wdd331/unit-4/grid-layouts/editorial.html)
- [Unit 4 - Responsive Card Grid](https://brynbing03.github.io/wdd331/unit-4/grid-layouts/cards.html)
- [Unit 4 - Container Queries](https://brynbing03.github.io/wdd331/unit-4/advanced/container-demo.html)
- [Unit 4 - Sticky Layout](https://brynbing03.github.io/wdd331/unit-4/advanced/sticky-demo.html)
- [Unit 5 - Typography Playground](https://brynbing03.github.io/wdd331/unit-5/index.html)
- [Unit 6 - Meaningful Motion](https://brynbing03.github.io/wdd331/unit-6/motion/index.html)
- [Unit 6 - Accessible SVG Icon System](https://brynbing03.github.io/wdd331/unit-6/motion/index.html)
- [My Resume](https://brynbing03.github.io/wdd331/resume.html)
- [Contact Me](https://brynbing03.github.io/wdd331/contact.html)

## CSS Architecture

The shared CSS is organized into layers to make the styles easier to manage as the portfolio grows.

```text
css/
├── tokens/
│   ├── colors.css
│   └── variables.css
├── base/
│   ├── reset.css
│   └── elements.css
├── layout/
│   └── layout.css
├── components/
│   ├── cards.css
│   ├── theme-toggle.css
│   ├── effects.css
│   └── icons.css
├── utilities/
│   └── utilities.css
├── resume.css
├── contact.css
└── main.css
```

The layer order in `main.css` is:

```text
tokens → base → layout → components → utilities
```

## Typography System - Unit 5

For Unit 5, I updated my portfolio to use typography tokens instead of setting font sizes individually on each page.

All my typography tokens are in `css/tokens/variables.css`.

I used a major third modular scale with a ratio of 1.25 and a base size of 1rem. Smaller text stays fixed, while larger headings use `clamp()` to resize smoothly between 375px and 1200px.

I also created semantic tokens for body text, captions, headings, and display text. This makes it easier to update font sizes across the whole portfolio without changing every CSS rule.

### Web Font

I chose **Nunito Sans** from Google Fonts for my headings because it looks clean, friendly, and easy to read.

The font uses `display=swap` when loaded from Google Fonts, so a fallback font appears while Nunito Sans is loading. My body text uses a system font stack.

### Unit 5 Demo

My Unit 5 page includes:

- Examples of the different font sizes
- A comparison of my heading and body fonts
- An interactive slider to change text size
- My orange portfolio color theme
- Light and dark mode support
- A responsive layout for smaller screens

## Resume with Print CSS

I created a resume page that focuses on my software engineering education, technical skills, projects, and work experience.

The resume has its own styling for the screen version and a print stylesheet using `@media print`.

For printing, I:

- Hid navigation links and the print button
- Changed the layout to fit on a printed page
- Adjusted font sizes and spacing
- Made important links show their URLs
- Used `break-inside: avoid` to help keep sections together
- Added print styling to keep the resume clean and readable

I tested the print preview in both Chrome and Safari to make sure it fits on one page.

## Contact Form

I also added a contact page with a simple form.

The form includes:

- Name field
- Email field
- Message textarea
- Checkbox for project updates
- Send Message button

Each field has a visible label connected to its input to make the form easier to use and more accessible.

I used `accent-color` to style the checkbox and `field-sizing: content` to allow the message box to grow in browsers that support it.

The form is currently a demo, so it does not actually send messages.

## CSS Token Audit

I reviewed my CSS tokens to look for unused variables, duplicate values, and inconsistent naming.

I cleaned up some of my older spacing and font tokens and updated the CSS files to use the newer names.

I also kept tokens that were still being used or had different values that affected the layout.

This helped make my token files more organized and easier to understand without changing the overall design of my portfolio.

## Meaningful Motion - Unit 6

For Unit 6, I created an Activity Dashboard to practice CSS transitions and animations.

I wanted the animations to make the page feel more interactive without being too distracting.

My dashboard includes:

- Hover transitions on navigation links
- Button hover effects
- Cards that lift slightly when hovered over
- A pulsing live status badge
- Scroll-driven card animations
- Keyboard focus styles
- Reduced-motion support
- Light and dark mode support

I used `prefers-reduced-motion` to turn off unnecessary animations for users who prefer less movement.

## Accessible SVG Icon System - Unit 6

For this assignment, I added reusable SVG icons to my existing Activity Dashboard instead of creating a whole new page.

I used Lucide icons and created a hidden SVG sprite at the beginning of the body. Each icon has its own symbol that can be reused with the `use` element.

### Icons Used

- House - Home navigation link
- Mail - Contact navigation link
- Plus - New Project button
- Archive - View Archive button
- Download - Export Data button
- Arrow Right - View work links on the cards

I created a shared `icons.css` file in my components folder and imported it into `main.css`.

The icons use `currentColor` so they automatically match the color of their parent element. This also allows them to work with my existing light and dark mode colors.

### Accessibility

I used two different accessibility patterns for my icons.

For icons that already have text next to them, I used `aria-hidden="true"` and `focusable="false"`. This keeps screen readers from reading unnecessary information.

For the icon-only Export Data button, I added `aria-label="Export Data"` so screen readers can still tell what the button is for.

I checked the dashboard in both light and dark mode using Chrome DevTools. The icons were visible in both modes, and I did not notice any contrast problems.

I also checked the Export Data button in the Accessibility panel and confirmed that it had the correct accessible name, button role, and keyboard focus support.

The dashboard action buttons are still demos and do not perform actual data operations.

## Build Tool

For this project I chose **Lightning CSS** as my build tool. It bundles the CSS files from `css/main.css` and creates a minified file at:

```text
dist/styles.css
```

The portfolio uses the shared CSS architecture, and the bundled file is updated when I run the build command.

## Running the Build

First install the project dependencies:

```bash
npm install
```

Then build the CSS:

```bash
npm run build
```

This will create or update:

```text
dist/styles.css
```