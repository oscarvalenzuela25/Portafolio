<p align="center">
  <img src="./public/logo.svg" width="72" height="72" alt="">
</p>

<h1 align="center">Portafolio de Oscar Valenzuela</h1>

<p align="center">Aplicaciones web, herramientas interactivas y retos de Frontend Mentor.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-6C2BD9?style=flat-square&amp;logo=astro&amp;logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/React-086B8D?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-28649A?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript">
</p>

<p align="center">
  <strong><a href="https://portfolio.nodia-tools.cv/">Explorar el portafolio</a></strong>
  · <a href="#proyectos-destacados">Proyectos destacados</a>
  · <a href="#desarrollo-local">Desarrollo local</a>
</p>

---

La portada presenta los casos de Nodia y Nodia DB. El catálogo reúne **16 demos de Frontend Mentor y 5 proyectos independientes**. Puedes buscar por nombre, descripción o tecnología, combinar filtros de tecnologías frontend y backend, y recorrer los resultados por páginas. Tus filtros se guardan en el navegador.

La portada está disponible en [español](https://portfolio.nodia-tools.cv/?default-language=es) e [inglés](https://portfolio.nodia-tools.cv/?default-language=en). El parámetro `default-language` abre el idioma indicado y el selector del encabezado permite cambiarlo. La ruta directa en inglés es `/en/`. La paleta y el modo claro u oscuro se guardan en el navegador.

El selector usa los 44 temas de [Nodia](https://github.com/oscarvalenzuela25/Nodia/tree/0e8ecd8593f3fb5d844c27e7c384f9d7a1f6b1b8/nodia-client/src/themes), en el mismo orden y con sus variantes clara y oscura. El catálogo local conserva sus identificadores y colores. Los temas derivados de tweakcn se distribuyen con su [licencia Apache 2.0](public/licenses/tweakcn.txt).

## Proyectos destacados

### Nodia

Gestiona negocios, finanzas y reservas. NodiaAI integra GPT y Gemini en el harness de Nodia. Conecta una sesión del proveedor en modo Agentic o configura una API key. [Abrir Nodia](https://nodia-tools.cv/) · [Código de Nodia](https://github.com/oscarvalenzuela25/Nodia).

### Nodia DB

Editor visual de diagramas entidad-relación del monorepo de Nodia. Usa React, TypeScript, Vite, Material UI y Zustand. Guarda los diagramas en el navegador y exporta el esquema a SQL. [Abrir Nodia DB](https://db.nodia-tools.cv/) · [Código del editor](https://github.com/oscarvalenzuela25/Nodia/tree/development/nodia-db).

![Editor de Nodia DB con un esquema de ejemplo de proyectos, tareas e integrantes.](./public/nodia-db-editor.jpg)

| Proyecto                   | Qué puedes hacer                                                                    | Enlaces                                                                                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Products**               | Explorar un blog reutilizable con demos temáticas y contenido gestionado en Strapi. | [Ver Products](https://products-blog-client.vercel.app/) · [Código de Products](https://github.com/oscarvalenzuela25/Products)                                   |
| **Task Board App**         | Organizar tareas en un tablero que guarda los datos localmente con IndexedDB.       | [Abrir Task Board](https://task-board-app.pages.dev/) · [Código de Task Board](https://github.com/oscarvalenzuela25/Task-Board-App)                              |
| **Password Generator App** | Generar contraseñas desde el navegador.                                             | [Abrir el generador](https://password-generator-app-9fq.pages.dev/) · [Código del generador](https://github.com/oscarvalenzuela25/Password-Generator-App) |

## Retos de Frontend Mentor

- [Dashboard de redes sociales](https://portfolio.nodia-tools.cv/12-social-media-dashboard-with-theme-switcher/) con cambio de tema.
- [Formulario de registro](https://portfolio.nodia-tools.cv/6-intro-component-with-sign-up-form/) con validación de campos.
- [Componente de valoración](https://portfolio.nodia-tools.cv/16-star-rating-component/) con selección de una a cinco estrellas.

## Desarrollo local

Usa la versión **Node.js 24 LTS** de [`.node-version`](.node-version) y npm.

```sh
git clone https://github.com/oscarvalenzuela25/Portafolio.git
cd Portafolio
npm ci
npm run dev
```

El sitio se abre en [localhost:4321](http://localhost:4321). El catálogo lee un archivo JSON local, así que puedes explorarlo sin configurar una API.

| Comando           | Qué hace                                                           |
| ----------------- | ------------------------------------------------------------------ |
| `npm run lint`    | Analiza el código con ESLint.                                      |
| `npm run build`   | Ejecuta `astro check` y genera el sitio estático en `dist/`.       |
| `npm run preview` | Sirve el sitio generado para revisarlo en local después del build. |

## Publicación

`development` es la rama predeterminada y publica la vista previa. Abre los PR
de trabajo contra esa rama y promueve versiones revisadas a `master`. Los
pushes a `master` publican en [portfolio.nodia-tools.cv](https://portfolio.nodia-tools.cv/).

GitHub Actions instala desde el lockfile, ejecuta ESLint, valida el build con
`astro check` y guarda `dist/` como artefacto. Después, Wrangler sube ese mismo
artefacto al proyecto independiente `portafolio`. El workflow compara la
portada y el ejercicio de valoración publicados con sus archivos del artefacto.

La variable `PAGES_DIRECT_UPLOAD` habilita la publicación en los entornos de
GitHub `Preview` y `Production`. Cada entorno define
`CLOUDFLARE_ACCOUNT_ID` y el secreto `CLOUDFLARE_API_TOKEN`. Las
compilaciones por push de la integración Git de Cloudflare se desactivan para
que cada versión tenga una sola publicación.

Para revertir una publicación, selecciona un despliegue de producción previo en
Cloudflare Pages y revierte el cambio correspondiente en Git.

Dependabot propone actualizaciones de npm y GitHub Actions los lunes contra
`development`. TypeScript sigue en la última versión 6 compatible con Astro
Check y el parser de ESLint. Sus rangos de peer aún excluyen TypeScript 7.

## Estructura del proyecto

| Ruta                                               | Contenido                                                                                                 |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`src/pages/`](./src/pages/)                       | Portada y rutas públicas de las demos.                                                                    |
| [`src/modules/Projects/`](./src/modules/Projects/) | Catálogo en React con filtrado local y persistencia de preferencias mediante Zustand. |
| [`src/landing-projects/`](./src/landing-projects/) | Implementación y estilos de cada reto.                                                                    |
| [`src/db/projects.json`](./src/db/projects.json)   | Datos, tecnologías y enlaces de los proyectos.                                                            |

---

Desarrollado por **Oscar Valenzuela** · [GitHub](https://github.com/oscarvalenzuela25) · [LinkedIn](https://www.linkedin.com/in/oscar-valenzuela-rojas-8b54701aa/)
