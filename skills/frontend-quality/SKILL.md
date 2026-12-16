---
name: frontend-quality
description: Criterios de implementación y verificación para el frontend Astro y React del portafolio.
---

# Calidad frontend del portafolio

Aplica esta guía al implementar o revisar rutas, componentes, estilos, filtros,
datos, hidratación y pruebas. Consulta la matriz de `AGENTS.md` para las skills
especializadas de la tarea.

## Arquitectura

- Mantén el contenido y la composición estáticos en `.astro`. Usa islas React
  para interacción que requiera estado o eventos. Mantén las props tipadas y
  selecciona la directiva `client:*` según cuándo se necesita la interacción.
- Conserva las URLs públicas, la navegación entre demos y el aislamiento de sus
  estilos. Reutiliza el layout y los tokens compartidos.
- Mantén `src/db/projects.json` como fuente del catálogo. Usa selectores de
  Zustand que devuelvan valores estables y deriva los resultados a partir de los
  filtros canónicos. Conserva la lectura de preferencias ya guardadas.
- Mantén los secretos fuera de las variables `PUBLIC_*`, que se incluyen en
  el cliente. Usa rutas del sitio que funcionen también en vistas previas.

## Interacción y revisión

- Comprueba nombres accesibles, orden de foco, teclado, reducción de movimiento
  y el layout móvil cuando el cambio afecte a controles visibles.
- Para el catálogo, cubre búsqueda, selección y limpieza de filtros, cambio de
  página y recarga con filtros guardados. Verifica el estado vacío con una
  búsqueda sin coincidencias.
- Para demos interactivas, prueba la acción principal por su ruta pública.
  Para cambios de build, verifica la portada y las 16 demos generadas.
- Ejecuta `npm run lint` y `npm run build`. Comprueba el HTML generado cuando
  cambies rutas, assets o metadatos. Registra los escenarios probados y los
  bloqueos que queden.
