export type PortfolioLanguage = 'es' | 'en';

export const portfolioLanguageParam = 'default-language';

export const portfolioLanguageQuery = (language: PortfolioLanguage) =>
  `?${portfolioLanguageParam}=${language}`;

export const portfolioMessages = {
  es: {
    title: 'Oscar Valenzuela · Casos de estudio y proyectos',
    description: 'Explora Nodia con NodiaAI, el editor visual Nodia DB y más proyectos web de Oscar Valenzuela.',
    skip: 'Saltar al catálogo',
    home: 'Inicio de Oscar Valenzuela',
    nodiaHome: 'Ir al inicio de Nodia',
    navigation: 'Portafolio',
    cases: 'Casos',
    projects: 'Proyectos',
    preferences: 'Preferencias de visualización',
    language: 'Idioma',
    palette: 'Tema de color',
    searchTheme: 'Buscar un tema',
    themePlaceholder: 'Nombre del tema…',
    noThemes: 'No encontramos temas con ese nombre.',
    darkMode: 'Modo oscuro',
    heading: 'Casos de estudio',
    intro: 'Una plataforma de gestión con IA y un editor visual para diseñar bases de datos.',
    allProjects: 'Todos los proyectos',
    source: 'Ver código',
    sourceFor: (name: string) => `Ver código de ${name}`,
    noCatalog: 'Activa JavaScript para filtrar el catálogo. Los casos destacados están disponibles arriba.',
    studies: {
      21: {
        context: 'Plataforma de gestión',
        imageDescription: 'Inicio de la demo de Nodia con el acceso rápido y las tarjetas de productos',
        action: 'Explorar Nodia',
        details: [
          ['Interfaz', 'React, TypeScript y Material UI'],
          ['Servidores y datos', 'NestJS y PostgreSQL'],
          ['IA', 'NodiaAI con GPT y Gemini'],
        ],
      },
      20: {
        context: 'Editor de esquemas',
        imageDescription: 'Diagrama de proyectos con cuatro tablas relacionadas en Nodia DB',
        action: 'Abrir Nodia DB',
        details: [
          ['Interfaz', 'React, TypeScript y Material UI'],
          ['Estado y compilación', 'Zustand y Vite'],
          ['Almacenamiento', 'IndexedDB y archivos locales'],
        ],
      },
    },
  },
  en: {
    title: 'Oscar Valenzuela · Case studies and projects',
    description: 'Explore Nodia with NodiaAI, the Nodia DB visual editor, and more web projects by Oscar Valenzuela.',
    skip: 'Skip to the catalog',
    home: 'Oscar Valenzuela home',
    nodiaHome: 'Go to Nodia home',
    navigation: 'Portfolio',
    cases: 'Case studies',
    projects: 'Projects',
    preferences: 'Display preferences',
    language: 'Language',
    palette: 'Color theme',
    searchTheme: 'Find a theme',
    themePlaceholder: 'Theme name…',
    noThemes: 'No themes match that name.',
    darkMode: 'Dark mode',
    heading: 'Case studies',
    intro: 'An AI-powered management platform and a visual editor for designing databases.',
    allProjects: 'All projects',
    source: 'View code',
    sourceFor: (name: string) => `View code for ${name}`,
    noCatalog: 'Enable JavaScript to filter the catalog. The featured case studies are available above.',
    studies: {
      21: {
        context: 'Management platform',
        imageDescription: 'Nodia demo home with the shortcut and product cards',
        action: 'Explore Nodia',
        details: [
          ['Interface', 'React, TypeScript, and Material UI'],
          ['Backend and data', 'NestJS and PostgreSQL'],
          ['AI', 'NodiaAI with GPT and Gemini'],
        ],
      },
      20: {
        context: 'Schema editor',
        imageDescription: 'Project diagram with four related tables in Nodia DB',
        action: 'Open Nodia DB',
        details: [
          ['Interface', 'React, TypeScript, and Material UI'],
          ['State and builds', 'Zustand and Vite'],
          ['Storage', 'IndexedDB and local files'],
        ],
      },
    },
  },
};
