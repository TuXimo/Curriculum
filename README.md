# Portfolio de Máximo Brunetti

Usá Node 22.12+ y npm 10. Instalá con `npm ci` y ejecutá `npm run dev`.
Verificá con `npm run check`, generá el sitio con `npm run build` y revisalo con `npm run preview`.
En Netlify vinculá el repositorio. El archivo netlify.toml configura la publicación de dist.

## Edición en src/data

- cv.ts contiene perfil, contacto y enlaces. Reemplazá los PDF en public/files/cv_en.pdf y public/files/cv_es.pdf.
- En experience.ts copiá un registro, asignale un id único y completá las fechas AAAA-MM. Usá null para el final de un trabajo actual. El orden se calcula automáticamente.
- Editá los estudios en education.ts y guardá certificados en public/img.
- En projects.ts duplicá un registro con un nuevo id. Usá projects o jams como categoría. Indicá portada, galería, enlace y claves de tecnologías. Las rutas públicas comienzan en /img/.
- Agregá los SVG a public/icons y registralos en technologies.ts antes de referenciarlos. En skills.ts elegí un nivel del 1 al 5.
- Completá en y es junto a cada texto. translations.ts contiene etiquetas compartidas. Las rutas son / y /es/.

Los íconos de tecnologías provienen de Devicon (https://devicon.dev). Los íconos de navegación y contacto usan Font Awesome Free.
