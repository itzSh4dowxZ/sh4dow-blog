# sh4dow / blog

Blog personal de sh4dow. Astro, TypeScript y CSS generan un sitio estático a partir de Markdown con metadatos YAML. Las publicaciones incluidas son ejemplos ficticios.

## Desarrollo local

Usa Node.js 24.24.0, indicado en `.nvmrc`, y el archivo de bloqueo de npm.

```sh
nvm use
npm ci
npm run dev
```

Para revisar la compilación y probar el resultado estático:

```sh
npm run check
npm run build
npm run preview
npm audit
npm audit --omit=dev
```

## Escribir y publicar desde Obsidian

1. Guarda borradores, material privado y notas sobre máquinas activas en un vault de Obsidian **fuera del repositorio público**. Tampoco los guardes en ramas, confirmaciones, archivos adjuntos o directorios del sitio.
2. Cuando una nota esté aprobada para publicarse, crea una rama desde `main` y copia solo la versión pública. Para un artículo usa `src/content/articles/<slug>/index.md`. Para un Write-up de un ejercicio retirado usa `src/content/writeups/retired/<slug>/index.md`. Escribe el nombre de la carpeta en minúsculas, con letras ASCII, números y guiones.
3. Completa los metadatos y usa `##` y `###` para las secciones que deben aparecer en el índice. Sustituye los enlaces propios de Obsidian, como `[[nota]]` o `![[imagen.png]]`, por sintaxis Markdown. Si una imagen no forma parte de la publicación, retira su referencia. Si se publica, guárdala en la carpeta del artículo y enlázala como `![Descripción de la imagen](./imagen.png)`.
4. Lee la publicación en local y revisa todo el cambio con `git diff --cached` después de preparar los archivos. Incluye en la revisión imágenes, metadatos y enlaces. Abre un pull request para que se apruebe explícitamente la versión que se va a hacer pública.

Ejemplo de metadatos:

```yaml
---
title: "Título de la publicación"
date: "2025-06-18"
category: "Aprendizaje"
difficulty: "Inicial"
tags: ["Documentación"]
description: "Resumen de la publicación."
status: "publicado"
example: true
---
```

Las dificultades válidas son `Inicial`, `Intermedia` y `Avanzada`. Las categorías provienen de los metadatos de las publicaciones. Usa `example: true` para muestras ficticias: el sitio las identifica visualmente y pide a los buscadores que no indexen sus páginas. El esquema de contenido solo acepta el estado `publicado`. La carpeta de publicación requiere Markdown sin HTML incrustado, enlaces HTTP, HTTPS o relativos, e imágenes locales con texto alternativo.

Los filtros de categoría y dificultad necesitan JavaScript. Las páginas de cada tipo y todos los artículos se pueden abrir sin él.

El archivo `package.json` fija `css-select` y `css-what` a versiones corregidas dentro de SVGO, una dependencia de Astro.

## Despliegue manual en Vercel Hobby

1. Cuando corresponda publicar, crea o vincula desde Vercel CLI un proyecto personal en Hobby. Configura **Astro**, Node.js **24.x**, instalación `npm ci`, compilación `npm run build` y salida `dist`. Para mantener el despliegue manual, deja el proyecto sin integración automática con el repositorio.
2. Si ya conoces la URL pública, configura `SITE_URL` en Vercel con esa URL, por ejemplo `https://blog.example.com`. La compilación la usa para generar enlaces canónicos y metadatos Open Graph.
3. Desde una copia revisada, ejecuta `vercel deploy --prod` cuando quieras publicar. El primer despliegue de un proyecto nuevo se considera producción incluso sin `--prod`. Verifica la URL que devuelve Vercel.

El sitio no requiere claves ni tokens de aplicación. Inicia sesión con Vercel CLI y conserva la configuración local de Vercel y los archivos de entorno fuera del historial.

Consulta la documentación de [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) y del [despliegue manual con Vercel CLI](https://vercel.com/docs/cli/deploying-from-cli).

## Tipografías

Bodoni Moda, DM Sans e IBM Plex Mono se sirven desde `public/assets` con sus licencias SIL Open Font License.
