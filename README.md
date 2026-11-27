# Mahmoud Gamal | Portfolio

Personal portfolio of **Mahmoud Gamal**, a full-stack developer from Cairo working with Java Spring Boot and React.

The page is built around one idea: a request travelling through a Spring application. Each layer (Controller, Service, Domain, View) opens a project that shows how I work at that level. A scripted "Ask Mahmoud" chat answers common questions about my work.

## Features

- Request-lifecycle project section with a scroll-driven progress rail
- "Ask Mahmoud" chat (scripted answers written from my CV and repos; a live AI version is planned as v2)
- English and Arabic (RTL) with a language switch, remembered between visits
- Responsive layout, keyboard focus styles, reduced-motion support
- No frameworks and no build step: plain HTML, CSS and JavaScript
- Open Graph preview image and favicon

## Projects shown

| Layer | Project | Stack |
| --- | --- | --- |
| Controller | [Nile Mart](https://github.com/Mahmoud-Gamal11/Nile-Mart-Spring-Boot-) (with [v1](https://github.com/Mahmoud-Gamal11/NileMart) and [v2](https://github.com/Mahmoud-Gamal11/nile-mart-core-spring-fundemental)) | Java 21, Spring Boot, Thymeleaf |
| Service | [Masr Delivery](https://github.com/Mahmoud-Gamal11/Masr-Delivery-) | Java, OOP, Factory, promotions |
| Domain | [Al-Manara Bank](https://github.com/Mahmoud-Gamal11/Al-Manara-Bank-System) | Java, inheritance, enums |
| View | [Elmostaqbal AC](https://mahmoud-gamal11.github.io/Elmostaqbal-Air-Condition-/) | HTML, CSS, RTL |
| View | [PresenceHub](https://mahmoud-gamal11.github.io/PresenceHub-Attendence/) | HTML, CSS, JavaScript, Bootstrap |
| View | [LoCal Kitchen](https://mahmoud-gamal11.github.io/LoCal-Kitchen/) | HTML, CSS |

## Structure

```text
.
├── index.html          Page markup
├── css/style.css       All styles
├── js/
│   ├── config.js       Contact details and links (edit here)
│   ├── i18n.js         English and Arabic text, chat answers
│   └── main.js         Language switch, chat, scroll rail
└── assets/             Favicon, preview image, CV (PDF)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Edit content

- Contact links: `js/config.js`. An empty value hides that link.
- Page text and chat answers: `js/i18n.js` (keep the `en` and `ar` keys in sync).
- Projects: `index.html`, inside the `#work` section.

## Deploy

Static files only. On GitHub: Settings > Pages > Deploy from branch `main`, folder `/ (root)`.

## Roadmap

- v2: a real Spring Boot backend behind the chat, answering only from my CV and project data, with a static fallback.
- Recruiter mode: paste a job description and see the most relevant projects.
- Architecture diagrams per project.

## License

All rights reserved. Content and design by Mahmoud Gamal.
