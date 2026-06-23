---
status: implemented
title: Hello World Page
---

1. Check /app/src/styles/global.css exists and starts with `@import "tailwindcss";`. If not, create it with that import as the first line.

2. Check /app/src/main.tsx exists and imports the global stylesheet. If not, create it with the standard Vite + React entry point that imports /app/src/styles/global.css and renders the App component.

3. Create /app/src/pages/HelloWorldPage.tsx — a full-page centered layout displaying a large "Hello, World!" heading and a short friendly subtitle beneath it.

4. Update /app/src/App.tsx to render the HelloWorldPage component as its only content.
