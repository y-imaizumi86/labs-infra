# LABS Infrastructure

[https://labs-infra.i-kinako.com](https://labs-infra.i-kinako.com)

**LABS Infrastructure** is a concept website for a construction company, focusing on performance optimization and modern architecture.
This project involves refactoring a legacy jQuery-based site into a modern stack using **Astro** and **GSAP**, achieving high performance and maintainability.

## 🛠 Tech Stack

![Astro](https://img.shields.io/badge/astro-%232C2052.svg?style=for-the-badge&logo=astro&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

- **Framework:** Astro (v5) - Static Site Generation (SSG)
- **Animation:** GSAP (replacing jQuery animations), Lenis (Smooth Scroll)
- **Styling:** SCSS
- **Deployment:** Cloudflare Pages

## ✨ Key Features

- **jQuery Free:** Completely removed jQuery dependencies, rewriting all animations and interactions with vanilla JS and GSAP.
- **Performance:** High Lighthouse scores achieved through SSG and optimized asset loading.
- **Responsive Design:** Fully responsive layout for all devices.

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
│   ├── layouts/
│   ├── pages/
│   └── styles/
└── astro.config.mjs
```
