# Historial de versiones de Puck

Puck parte de [Planly](https://github.com/drkokorev/Planly) v1.0.3 (MIT, © 2026 Daniil Kokorev).

## v0.2.1 — Selector de hora con la estética de la app
- El desplegable nativo de hora (blanco y azul) se sustituye por un selector propio: columnas de horas y minutos (de 5 en 5), tema oscuro y color de acento, se abre bajo el campo o encima si no cabe.
- Se mantiene el mismo funcionamiento: al cambiar el inicio se recalcula el fin, chips de duración intactos, flechas ↑/↓ suben o bajan 5 min, Escape cierra sólo el selector.
- Los controles nativos restantes (calendario de fecha) siguen ahora el tema oscuro.
- Barras de desplazamiento finas, oscuras y sin flechas, coherentes con el tema (también en Windows).
- «Duración»: al pulsar la fila se despliegan justo debajo las duraciones predefinidas (15 min … 3 h); se quitan los chips que había bajo «Hecho». El control −/+ se mantiene para una duración a mano.
- «Repetir → Días de la semana»: los días quedan separados 10 px de la barra superior y repartidos en 7 columnas iguales, centrados con ella.

## v0.2 — Rediseño visual y temas de acento (rama `feature/visual-redesign`, pendiente de validar)
- Nueva identidad oscura: fondos casi negros, superficies gris carbón, bordes finos, esquinas moderadas, tipografía Manrope (con fuentes del sistema como respaldo).
- Sistema de diseño centralizado en variables CSS: paletas de acento (`--a-*`), tokens de modo (fondo, superficies, bordes, textos) y tokens derivados (acento, suave, hover, activo, luminiscencia, foco).
- 7 temas de acento seleccionables: rojo, azul, verde, naranja, rosa, amarillo y blanco; cada uno con tono principal, claro, profundo, complementario y halo propios, y superficies levemente teñidas.
- Luminiscencia sutil sólo en elementos clave: botón principal, día actual/seleccionado, indicador de la hora actual, barra de progreso, pestaña activa, carpeta/chip seleccionado, interruptores y elementos arrastrados.
- Selector de color en Ajustes: aplica al instante con transición suave y se guarda con el resto de ajustes (persiste entre sesiones y se sincroniza).
- Escritorio (≥1024 px): la barra de pestañas pasa a ser una barra lateral.
- El tema oscuro es el predeterminado; el modo claro y «Auto» siguen disponibles. Migración: un ajuste «Auto» heredado se cambia una vez a «Oscuro»; los acentos antiguos (índigo, morado, turquesa, grafito) pasan al más parecido.
- La prioridad media tiene ahora un color fijo (azul cielo) en lugar del color de acento, para que los colores de las tareas no cambien con el tema.

## v0.1 — Planly original
- Código de Planly v1.0.3 sin modificaciones.
