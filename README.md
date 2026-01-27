# LABS Infrastructure

[https://labs-infra.i-kinako.com](https://labs-infra.i-kinako.com)

**LABS Infrastructure** is a conceptual corporate website for a fictional next-generation construction firm.

The design philosophy visualizes "Infrastructure" through a **"System Architecture"** lens. Utilizing a **"Gray Boxing"** aesthetic, the interface prioritizes structure, logic, and raw data over decoration, embodying the stability and scale required in modern infrastructure.

Built with a performance-first mindset, this project demonstrates how to achieve complex, interactive web experiences using lightweight, native web technologies without relying on heavy animation libraries.

## 🛠 Tech Stack

![Astro](https://img.shields.io/badge/astro-%232C2052.svg?style=for-the-badge&logo=astro&logoColor=white)
![Alpine.js](https://img.shields.io/badge/alpinejs-%238BC0D0.svg?style=for-the-badge&logo=alpine.js&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

- **Framework:** Astro (v5) - Static Site Generation (SSG) for ultimate performance.
- **Interactivity:** Alpine.js - Minimalist reactive state management.
- **Animation:** CSS Transitions + Alpine Intersect - Native, GPU-accelerated animations.
- **Scroll:** Lenis - Smooth scrolling for a premium feel.
- **Styling:** SCSS - Modular styling with BEM naming convention.
- **Deployment:** Cloudflare Pages.

## ✨ Key Features

- **Concept-Driven Design:** A unique "Gray Boxing" visual style that strips away excess to reveal the structural beauty of information.
- **Lightweight Architecture:** Achieved complex interactive effects using only CSS and lightweight JavaScript (Alpine.js), resulting in minimal bundle size.
- **High Performance:** Optimized for Core Web Vitals, ensuring instant loading and smooth interaction (60fps).
- **Type Safety:** Fully typed codebase with TypeScript, ensuring reliability and maintainability.

## 🧞 Commands

| Command           | Action                  |
| :---------------- | :---------------------- |
| `npm install`     | Installs dependencies   |
| `npm run dev`     | Starts local dev server |
| `npm run build`   | Build for production    |
| `npm run preview` | Preview build locally   |

## 📂 Project Structure

```text
/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/    # Header, Footer
│   │   └── sections/  # Mv, About, Service, Company
│   ├── layouts/
│   ├── lib/           # Utility scripts (smooth scroll, etc.)
│   ├── pages/
│   ├── styles/        # Global styles (Animation, Variables, Reset)
│   ├── entrypoint.ts  # Alpine.js configuration
│   └── env.d.ts       # Type definitions
└── astro.config.mjs
```
