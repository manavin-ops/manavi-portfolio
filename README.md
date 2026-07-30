# Manavi N — Portfolio Website

A premium, responsive portfolio website built with plain HTML5, CSS3, and JavaScript (no frameworks or libraries).

## Folder Structure

```
portfolio/
├── index.html          Main HTML file
├── css/
│   └── styles.css      All styling (theme, layout, responsive rules)
├── js/
│   └── script.js       Mobile nav, typing effect, scroll reveal, active-link tracking
├── assets/              (empty — reserved for any future images/icons/resume PDF)
└── README.md            This file
```

## How to Open in VS Code

1. Unzip the downloaded file.
2. In VS Code: `File → Open Folder…` → select the `portfolio` folder.
3. Install the **Live Server** extension (if you don't have it), then right-click `index.html` → "Open with Live Server" for the best experience, since the page uses smooth scrolling and scroll-based reveal animations.
   - Alternatively, just double-click `index.html` to open it directly in your browser — it still works, but a local server avoids minor browser file-access quirks.

## Notes

- Fonts are loaded from Google Fonts via CDN (`Space Grotesk`, `Inter`, `JetBrains Mono`) — an internet connection is needed the first time they load.
- No build step, no `npm install`, no dependencies. Just static files.
- To edit content, open `index.html`. Shared styles live in `css/styles.css`, and interactive behavior lives in `js/script.js`.
