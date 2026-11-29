# Minimalist Portfolio & Resume Website

A clean, responsive single-page portfolio and resume website built with plain HTML, CSS, and JavaScript—no frameworks, build tools, or external libraries required.

## Features

- **5 Built-In Color Themes:** Switch between Cream (default), Sage, Slate Blue, Dusty Rose, and Espresso Dark. The selected theme is saved automatically using `localStorage`.
- **Interactive Typography:** Falling-letter hero title animation on page load that replays when clicked.
- **Scroll Effects:** Thin top reading progress bar and smooth fade-in reveal for each section as you scroll.
- **Easy-to-Edit Data Lists:** Experience, Education, and Projects are stored as plain arrays at the top of `script.js` so you can update content without touching HTML tags.
- **Responsive Project Carousel:** Horizontal scroll-snapping card slider with looping arrow controls and swipe support on touch devices.
- **Dynamic Image Fallback:** If a project card has no image URL (or if a link fails to load), the card automatically displays a styled title cover instead of a broken image icon—without duplicating the title.
- **Mobile-Friendly Layout:** Adapts cleanly across desktop, tablet, and phone screens.

## Project Structure

```text
├── index.html   # Page structure, profile, skills, and theme buttons
├── style.css    # Editorial typography, 5 theme palettes, and responsive layout
└── script.js    # Editable data lists, theme switcher, animations, and carousel logic
```

## Getting Started

1. Download or clone the repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<username>/<repository>.git
   ```
2. Open the project folder and double-click `index.html` to view it in your browser.

No server or installation steps are needed.

## Customization

- **Header, Profile & Skills:** Edit the text and links directly inside `index.html`.
- **Experience, Education & Projects:** Update `experienceList`, `educationList`, and `projectsList` at the top of `script.js`. Leave `image: ""` on any project card to use the automatic text cover, or add a local image path (e.g., `images/project.png`) or image URL.
- **Colors & Fonts:** Adjust the CSS variables in `:root` and the theme classes (`body.sage`, `body.slate`, `body.rose`, `body.dark`) at the top of `style.css`.

## Built With

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables)
- Vanilla JavaScript (ES6)

## Deployment

This site can be hosted for free on **GitHub Pages**:
1. Push the files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select the main branch and root folder (`/root`), then click **Save**.
