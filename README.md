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

El catálogo reúne **16 demos de Frontend Mentor y 5 proyectos independientes**. Puedes buscar por nombre, combinar filtros de tecnologías frontend y backend, y recorrer los resultados por páginas. Tus filtros se guardan en el navegador.

## Proyectos destacados

### Nodia

Gestiona negocios, finanzas personales y reservas. [Explorar el modo demo sin iniciar sesión](https://nodia-1ge.pages.dev/) · [Código de Nodia](https://github.com/oscarvalenzuela25/Nodia).

### Nodia-DB

Modela bases de datos con un editor visual de diagramas entidad-relación y exporta el esquema a SQL sin crear una cuenta. [Abrir Nodia-DB](https://nodia-db.pages.dev/)

![Editor de Nodia-DB con un esquema bancario que conecta cuentas, clientes y transacciones.](./public/nodia-db.png)

| Proyecto                   | Qué puedes hacer                                                                    | Enlaces                                                                                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Products**               | Explorar un blog reutilizable con demos temáticas y contenido gestionado en Strapi. | [Ver Products](https://products-blog-client.vercel.app/) · [Código de Products](https://github.com/oscarvalenzuela25/Products)                                   |
| **Task Board App**         | Organizar tareas en un tablero que guarda los datos localmente con IndexedDB.       | [Abrir Task Board](https://task-board-app.pages.dev/) · [Código de Task Board](https://github.com/oscarvalenzuela25/Task-Board-App)                              |
| **Password Generator App** | Generar contraseñas desde el navegador.                                             | [Abrir el generador](https://password-generator-app-five-beta.vercel.app/) · [Código del generador](https://github.com/oscarvalenzuela25/Password-Generator-App) |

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
`astro check` y conserva `dist/` como artefacto. La integración Git de Cloudflare
Pages publica desde `development` y `master` en el proyecto independiente
`portafolio` y ejecuta las mismas comprobaciones antes de publicar.

El workflow admite subir ese artefacto a Pages con Wrangler. Para activar este
modo, provisiona `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` para los
entornos `Preview` y `Production` de GitHub, desactiva los builds automáticos
de Cloudflare y habilita `PAGES_DIRECT_UPLOAD` en las variables del repositorio.
Para revertir una publicación, selecciona un despliegue de producción previo en
Cloudflare Pages y revierte el cambio correspondiente en Git.

Dependabot propone actualizaciones de npm y GitHub Actions los lunes contra
`development`. TypeScript sigue en la última versión 6 compatible con Astro
Check y el parser de ESLint. Sus rangos de peer aún excluyen TypeScript 7.

## Estructura del proyecto

| Ruta                                               | Contenido                                                                                                 |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`src/pages/`](./src/pages/)                       | Portada y rutas públicas de las demos.                                                                    |
| [`src/modules/Projects/`](./src/modules/Projects/) | Catálogo en React, con TanStack Query para gestionar los resultados y Zustand para persistir los filtros. |
| [`src/landing-projects/`](./src/landing-projects/) | Implementación y estilos de cada reto.                                                                    |
| [`src/db/projects.json`](./src/db/projects.json)   | Datos, tecnologías y enlaces de los proyectos.                                                            |

---

Desarrollado por **Oscar Valenzuela** · [GitHub](https://github.com/oscarvalenzuela25) · [LinkedIn](https://www.linkedin.com/in/oscar-valenzuela-rojas-8b54701aa/)
