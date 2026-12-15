# Historial de versiones de Puck

Puck parte de [Planly](https://github.com/drkokorev/Planly) v1.0.3 (MIT, © 2026 Daniil Kokorev).

## v0.5 — Correo de Gmail y Outlook (rama `claude/project-thread-d6rx0t`, pendiente de validar)
- Nueva sección en Ajustes, «Correo · solo lectura»: conectar y desconectar Gmail y Outlook. Se pega el ID de cliente de cada servicio (guía en `docs/correo.md`).
- Nueva pestaña «Correo» (solo aparece si hay alguna cuenta conectada): los 25 correos más recientes de cada bandeja de entrada, juntos y ordenados por fecha, con remitente, asunto, extracto y no leídos destacados. Botón para actualizar.
- Al tocar un correo se lee entero y se puede pasar a Puck «Como tarea» (a la lista, sin fecha) o «Como evento» (fecha y hora siguientes); el editor se abre relleno con el asunto, el remitente, el enlace al correo y el texto. Los correos ya pasados llevan una marca.
- Solo lectura (permisos `gmail.readonly` y `Mail.Read`); sin servidor ni secretos en el código. El acceso se guarda en este dispositivo (`localStorage` «puck.mail»), fuera de la copia de seguridad y de la sincronización. Los correos no se almacenan.
- No funciona dentro del artifact de Claude (los inicios de sesión de Google y Microsoft no se pueden abrir ahí); sí en la app publicada.
- **Detección automática** (reglas fijas, sin IA ni servicios externos): al abrir Puck o el Correo se leen los correos nuevos y se programan:
  - **Eventos** (entrevista, feria, jornada, charla, reunión, examen…) con su fecha y hora; si no hay hora, a las 9:00 con «(hora por confirmar)».
  - **Tareas** (hora solicitada o reserva, p. ej. gimnasio UPV; pedidos en camino; tarjetas de embarque) en la lista, con la fecha en el título.
  - **Recordatorios** (plazos: «antes del…», «fecha límite», «hasta el…») el día anterior al plazo a las 9:00, prioridad urgente.
  - Fechas reconocidas: «18 de diciembre», «18/12», «25/02/2027», «el jueves», «mañana», «December 18»; horas «a las 10:30», «18h», «de 10 a 14 h», «6 pm». Las fechas pasadas no se programan.
- Bloque «Detectado en el correo» arriba de la pestaña, con «Deshacer» (borra lo creado) o, si la programación automática está apagada, «Añadir» / ✕.
- Filtro: se ignoran spam (no se lee), Promociones de Gmail y los remitentes de la lista editable en Ajustes → «Remitentes ignorados» (Patreon, eDreams, ONCE; Idealista salvo mensajes o búsquedas; Ryanair, AliExpress y Amazon salvo pedidos, envíos y reservas). Los asuntos con ofertas («-50%», «rebajas», «descuento»…) nunca se programan. Los ignorados se ocultan de la bandeja («Ignorados: N» para verlos).
- Ajustes nuevos: «Programar automáticamente» (`settings.mailAuto`, activado) y reglas (`settings.mailRules`); viajan en la copia de seguridad.
- Los datos existentes (tareas, eventos, notas, ajustes) no cambian de formato.

## v0.4 — Puck como app instalable en Android (PWA)
- Manifiesto de la app renombrado a «Puck», en español, con colores oscuros (fondo y barra de estado #050506) y pantalla completa sin barra del navegador.
- Iconos nuevos con los colores de Puck (fondo casi negro, bloque verde del acento por defecto) e iconos «maskable» de 192 y 512 px para que Android los recorte bien.
- Service worker: guarda la app para usarla sin conexión, también la tipografía Manrope; página «Sin conexión» en español, inglés e italiano. Cada compilación cambia la versión de caché, y la app avisa de que hay versión nueva.
- La app pide al navegador almacenamiento persistente, para que Android no borre los datos si falta espacio.
- Copia de seguridad: ahora incluye también carpetas, notas y eventos repetitivos (antes solo tareas y ajustes). Nuevas opciones «Guardar copia en un archivo» y «Restaurar desde un archivo». Las copias antiguas siguen pudiéndose restaurar.
- Ajustes muestran «Puck v0.4» en lugar de «Planly».
- Publicación en GitHub Pages desde la rama `gh-pages`, con el contenido de `dist/` que genera `build.sh`.

## v0.3.1 — Ajustes del calendario e idiomas
- El botón «Hoy» cambia según la vista: «Hoy» en Día, «Esta semana» en Semana y «Este mes» en Mes.
- Vista Mes: la cuadrícula se ajusta al alto disponible para que se vean todas las semanas del mes; los eventos visibles por día dependen del espacio y el resto se resume en «+N más».
- Idiomas: el selector ofrece solo Español, English e Italiano. Se añade la traducción completa al italiano y se quitan las de alemán, chino e hindi. Si había guardado un idioma que ya no existe, se usa el del navegador (o inglés).

## v0.3 — Vistas Día, Semana y Mes (rama `claude/project-thread-kjsk5h`, pendiente de validar)
- Selector de vistas bajo el título, con pestañas subrayadas (estilo de la sección Calendar del vídeo de referencia): Día · Semana · Mes. El subrayado se desliza a la pestaña activa con el color de acento.
- Navegación por periodo: las flechas avanzan/retroceden un día, una semana o un mes según la vista (también con ←/→ y deslizando el dedo). «Hoy» vuelve al periodo actual y se atenúa si ya estás en él.
- El título muestra el periodo visible («Hoy», «14–20 dic», «Diciembre de 2026») y sigue abriendo el calendario mensual secundario, que queda sincronizado con la fecha seleccionada.
- Vista semanal: 7 columnas de lunes a domingo por franjas horarias, día actual y seleccionado destacados, línea de la hora actual. Pulsar un hueco crea un evento a esa hora; pulsar un evento lo edita; arrastrar lo mueve de hora y de día, y el borde inferior cambia la duración.
- Vista mensual: cuadrícula de semanas completas empezando en lunes, eventos de cada día con hora y color de prioridad, «+N más» cuando no caben. Pulsar un día lo selecciona; pulsarlo de nuevo (o su número) abre la vista Día; el botón + del día crea un evento en él.
- La vista elegida se guarda en los ajustes (`settings.cal`, por defecto «day»); los datos existentes no cambian de formato. La fecha seleccionada se conserva al cambiar de vista.
- Atajos de teclado nuevos: D, W, M para Día, Semana y Mes.
- Transiciones suaves al cambiar de vista o de periodo; la cabecera reserva el hueco de la barra de carga para que el selector no salte.
- Las flechas del día se movieron de la fila de días a la barra del selector (mismo botón, mismo comportamiento en la vista Día).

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
