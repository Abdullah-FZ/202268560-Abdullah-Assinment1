# Technical Documentation – Assignment 1

## Overview

This is a static portfolio site built with:
- `index.html` for structure and content
- `css/styles.css` for styling and responsiveness
- `js/script.js` for interactivity

## Key Features

### 1) Responsive Layout
- Uses CSS Grid for the main hero layout and card grids.
- Uses media queries to switch layouts at:
  - 980px (tablet sizing changes)
  - 740px (mobile navigation + single-column cards)

### 2) Theme Toggle (Light/Dark)
- Uses CSS variables to define colors for the theme.
- Uses the `data-theme` attribute on the `<html>` element.
- Saves the user preference in `localStorage`.
- Falls back to system theme using `prefers-color-scheme`.

### 3) Greeting Message
- Changes the hero greeting based on the current time:
  - Morning / Afternoon / Evening

### 4) Contact Form Interaction
- No backend required.
- Validates required fields:
  - Name (required)
  - Email (required + basic format check)
  - Message (required + minimum length)
- Displays a friendly confirmation message on success.

### 5) Mobile Menu
- A hamburger menu button appears on smaller screens.
- Clicking a navigation link closes the menu.
- Pressing Escape closes the menu.

## Accessibility Notes
- Includes a “Skip to content” link.
- All form fields use proper `<label>` elements.
- Uses `aria-live` for form status updates.

## How to Customize

### Projects
Edit the `#projects` section in `index.html`:
- Update project titles, descriptions, and tags
- Add GitHub links or live demo links

### Skills
Edit the `.skills-grid` list in `index.html`.

### Colors
Edit CSS variables in `css/styles.css` under `:root` and `html[data-theme="dark"]`.
