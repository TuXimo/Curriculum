# Portfolio de Máximo Brunetti

Usá Node 22.12+ y npm 10. Instalá con `npm ci` y ejecutá `npm run dev`.
Verificá con `npm run check`, generá el sitio con `npm run build` y revisalo con `npm run preview`.
En Netlify vinculá el repositorio. El archivo netlify.toml configura la publicación de dist.

## Edición en src/data

- cv.ts contiene perfil, contacto y enlaces de descarga de los CV en Google Docs. Editá los documentos de Drive para actualizar los PDF sin volver a publicar. Si cambiás los documentos, actualizá también sus enlaces en netlify.toml, que redirige las rutas anteriores /files/cv_en.pdf y /files/cv_es.pdf.
- En experience.ts copiá un registro, asignale un id único y completá las fechas AAAA-MM. Usá null para el final de un trabajo actual. El orden se calcula automáticamente.
- Editá los estudios en education.ts. Si corresponde, guardá el diploma en public/img e indicá su ruta.
- En projects.ts duplicá un registro con un nuevo id. Usá projects, jams o university como categoría. Indicá portada y galería con src y textos alternativos (alt.en y alt.es), enlace y claves de tecnologías. Las rutas públicas comienzan en /img/.
- Agregá los SVG a color a public/icons y sus variantes monocromáticas a public/icons/mono. Registralos en technologies.ts (el campo glyph corresponde al nombre del SVG monocromático sin extensión). En skills.ts elegí un nivel del 1 al 5.
- Completá en y es junto a cada texto. translations.ts contiene etiquetas compartidas. La ruta / corresponde al inglés y /es/ al español. Los enlaces anteriores con ?lang=en-US o ?lang=es-ES redirigen a la ruta correspondiente.

Los íconos de tecnologías provienen de Devicon (https://devicon.dev). Los íconos de navegación y contacto usan SVG individuales de Font Awesome Free.
El ícono de Android proviene de los [recursos gráficos oficiales de Google](https://developer.android.com/distribute/marketing-tools/brand-guidelines). Android is a trademark of Google LLC. The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the [Creative Commons 3.0 Attribution License](https://creativecommons.org/licenses/by/3.0/).
