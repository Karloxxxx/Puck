# Conectar Puck con Gmail y Outlook (v0.5)

Puck se conecta a tu correo **solo para leer**: nunca envía, borra ni modifica correos.
No hay servidor: el inicio de sesión se hace directamente entre tu navegador y Google/Microsoft,
y el acceso queda guardado solo en ese dispositivo (no va en la copia de seguridad ni en la sincronización).

Funciona en la app publicada (`https://karloxxxx.github.io/Puck/`), no dentro del artifact de Claude.

Para que Google y Microsoft dejen entrar a Puck hay que registrarlo una vez en cada uno.
Es gratis para uso personal. Al terminar tendrás dos **ID de cliente** (son públicos, no son contraseñas)
que se pegan en Puck → Ajustes → *Correo · solo lectura*.

Dirección de redirección que piden ambos (cópiala tal cual, con la barra final):

```
https://karloxxxx.github.io/Puck/
```

## 1. Gmail (Google Cloud, ~10 min)

1. Entra en <https://console.cloud.google.com/> con tu cuenta de Gmail y crea un proyecto (por ejemplo «Puck»).
2. Menú → *APIs y servicios* → *Biblioteca* → busca **Gmail API** → *Habilitar*.
3. Menú → *Google Auth Platform* (o *Pantalla de consentimiento de OAuth*) → *Comenzar*:
   - Nombre de la app: Puck. Correo de asistencia: el tuyo.
   - Público: **Externo**.
   - Datos de contacto: tu correo. Acepta y crea.
4. *Público* (Audience) → *Usuarios de prueba* → *Añadir usuarios* → tu dirección de Gmail.
   Deja la app en modo **Prueba**: así no hace falta que Google la verifique.
5. *Acceso a datos* (Data access) → *Añadir o quitar permisos* → marca
   `https://www.googleapis.com/auth/gmail.readonly` → *Actualizar* → *Guardar*.
6. *Clientes* → *Crear cliente* → tipo **Aplicación web**:
   - Orígenes de JavaScript autorizados: `https://karloxxxx.github.io`
   - URI de redirección autorizados: `https://karloxxxx.github.io/Puck/`
7. Copia el **ID de cliente** (termina en `.apps.googleusercontent.com`). No necesitas el secreto: no lo copies en ningún sitio.

Al conectar, Google mostrará el aviso «Google no ha verificado esta aplicación»: es normal en modo prueba.
Pulsa *Continuar*.

## 2. Outlook (Microsoft Entra, ~10 min)

1. Entra en <https://entra.microsoft.com/> (o <https://portal.azure.com/> → *Microsoft Entra ID*) con tu cuenta.
   Si es una cuenta personal (outlook.com / hotmail) y te pide crear un directorio o una cuenta gratuita de Azure, hazlo:
   el registro de aplicaciones no tiene coste.
2. *Aplicaciones* → *Registros de aplicaciones* → *Nuevo registro*:
   - Nombre: Puck.
   - Tipos de cuenta: **Cuentas de cualquier directorio organizativo y cuentas personales de Microsoft**.
   - URI de redirección: plataforma **Aplicación de página única (SPA)** → `https://karloxxxx.github.io/Puck/`.
3. Registrar. En *Información general* copia el **Id. de aplicación (cliente)**.
4. *Permisos de API* → comprueba que estén `User.Read`, y añade *Microsoft Graph* → *Permisos delegados* → `Mail.Read`.
   No hace falta ningún secreto ni certificado.

## 3. En Puck

Ajustes → *Correo · solo lectura* → pega el ID de cliente de Gmail u Outlook → *Conectar* → elige tu cuenta y acepta.
Aparece la pestaña **Correo** con los últimos 25 correos de cada bandeja de entrada.
Toca un correo para leerlo y pulsa *Como tarea* (va a la lista, sin fecha) o *Como evento* (abre el editor con fecha y hora).

## Limitaciones

- Gmail da un acceso de 1 hora; cuando caduca, Puck muestra «la sesión ha caducado» y basta con pulsar *Conectar*
  (si ya diste permiso, vuelve sin pedir nada). Outlook se renueva solo, aunque Microsoft puede pedir entrar de nuevo
  si no abres Puck en unas 24 horas.
- Los correos no se guardan en Puck: se leen al abrir la pestaña. Sin conexión no se ven.
- Solo bandeja de entrada y los 25 más recientes de cada cuenta.
