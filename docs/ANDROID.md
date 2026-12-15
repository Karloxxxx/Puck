# Instalar Puck en Android

1. Abre en Chrome para Android la dirección de GitHub Pages del repositorio (https://karloxxxx.github.io/Puck/).
2. Menú ⋮ → «Instalar aplicación» (o «Añadir a pantalla de inicio» → «Instalar»).
3. Puck aparece en el cajón de aplicaciones y se abre a pantalla completa, también sin conexión.

## Datos
- Los datos se guardan en el almacenamiento del navegador del teléfono, ligados a esa dirección. No se suben a ningún servidor.
- Para pasar datos desde otra copia de Puck (por ejemplo el artifact de Claude): Ajustes → Copia de seguridad → «Copiar copia de seguridad» o «Guardar copia en un archivo» en el origen, y «Pegar desde el portapapeles» o «Restaurar desde un archivo» en el teléfono. Restaurar sustituye los datos del teléfono.
- Desinstalar la app o borrar los datos de Chrome para ese sitio borra los datos: guarda copias de vez en cuando.
- La sincronización entre dispositivos necesita el servidor de Planly (`server/`), que GitHub Pages no tiene: ahí aparece como «no disponible».

## Publicar una versión nueva
`./build.sh` genera `dist/`; su contenido se publica en la rama `gh-pages` (Ajustes del repositorio → Pages → Deploy from a branch → `gh-pages` / `/ (root)`).
