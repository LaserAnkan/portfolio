# Viktor – Portfolio

Personal portfolio built with **HTML5, CSS3 and vanilla JavaScript** (no frameworks).

## Features
- Responsive layout (mobile / tablet / desktop) with CSS Grid and Flexbox
- Dark / light theme, saved in `localStorage` and defaulting to the OS preference
- Hamburger navigation with keyboard support (Escape) and active-section highlighting
- Project filtering
- FAQ accordion
- Contact form with client-side validation
- Skill bars generated with JavaScript from `data-level` attributes
- Animated audio waveform drawn on `<canvas>`
- Scroll animations (respects `prefers-reduced-motion`)
- WCAG 2.2 AA: contrast checked in both themes, skip link, visible focus, ARIA states, labelled form fields

## Structure
```
index.html
css/  variables.css   design tokens + themes
      style.css       layout and components
      responsive.css  media queries (1024px, 768px)
js/   script.js       navigation + footer year
      theme.js        dark/light theme
      project-filter.js
      faq.js
      skills.js       skill bars (dynamic graphics)
      contact-form.js form validation
      waveform.js     canvas animation (dynamic graphics)
      scroll-reveal.js
assets/              project screenshots
```

## Run locally
Open `index.html` in a browser, or use the VS Code extension *Live Server*.
