# Guía para publicar la web de Service Care

Todo se hace desde el navegador: no necesitas VS Code ni instalar nada.

---

## Paso 1. Crear el repositorio en GitHub

1. Entra a <https://github.com/new>.
2. **Repository name:** `servicecare-web`
3. Elige **Private** o **Public** (cualquiera funciona con Vercel).
4. **No** marques "Add a README", ".gitignore" ni "license" (deja el repositorio vacío).
5. Clic en **Create repository**.

## Paso 2. Subir los archivos

1. En la página del repositorio recién creado, haz clic en el enlace **"uploading an existing file"**.
2. Abre en tu computadora la carpeta `servicecare-web` (está dentro de *PROYECTO SERVICE CARE*).
3. Selecciona **todo lo que hay dentro** (Ctrl + A) y **arrástralo** a la ventana de GitHub.
   - Arrastra el contenido, no la carpeta `servicecare-web` en sí.
   - Asegúrate de que se vean los archivos `.gitignore` y `.env.example`. Si Windows los oculta,
     en el Explorador ve a *Vista → Mostrar → Elementos ocultos*.
4. Espera a que terminen de cargar (son unos 46 archivos), escribe un mensaje como
   `Primera versión de la web` y pulsa **Commit changes**.
5. Revisa que en GitHub aparezcan las carpetas `app`, `cms`, `components`, `lib`, `public`
   y los archivos `package.json`, `package-lock.json`, `sanity.config.js`, `next.config.mjs`.

## Paso 3. Publicar en Vercel

1. Entra a <https://vercel.com/new> e importa el repositorio `servicecare-web`.
2. Vercel detecta **Next.js** solo. No cambies nada y pulsa **Deploy**.
3. En 1–2 minutos tendrás tu web en una dirección como `https://servicecare-web.vercel.app`.

> La página ya funciona aunque Sanity todavía no esté configurado: muestra los servicios y
> precios del tarifario. Los testimonios aparecen como “¿Ya trabajaste con nosotros?” hasta
> que se publique el primero.

## Paso 4. Crear el panel de Sanity (para que los dueños publiquen)

1. Entra a <https://www.sanity.io/manage> y crea una cuenta (puedes usar Google o GitHub).
2. Clic en **Create new project**. Nombre: `Service Care`.
   - Si te pregunta por el dataset, usa **production** con visibilidad **Public**.
3. Copia el **Project ID** (un código de 8 caracteres, por ejemplo `a1b2c3d4`).
4. En ese mismo proyecto de Sanity, ve a **API → CORS origins → Add CORS origin**:
   - URL: tu dirección de Vercel, por ejemplo `https://servicecare-web.vercel.app`
   - Marca **Allow credentials** ✅ y guarda.
5. En **Vercel → tu proyecto → Settings → Environment Variables** agrega estas dos:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SANITY_PROJECT_ID` | el Project ID que copiaste |
   | `NEXT_PUBLIC_SANITY_DATASET` | `production` |

6. Ve a **Deployments**, abre el menú `⋯` del último deployment y pulsa **Redeploy**.
7. Entra a `https://TU-WEB.vercel.app/studio` e inicia sesión con la misma cuenta de Sanity.

## Paso 5. Dar acceso a los dueños

1. En <https://www.sanity.io/manage> → tu proyecto → **Members → Invite members**.
2. Escribe el correo de cada dueño y elige el rol **Editor**.
3. Ellos reciben una invitación por correo, crean su cuenta y desde entonces entran a
   `https://TU-WEB.vercel.app/studio` (o `tudominio.com/studio` cuando tengas dominio).

## Cómo publican los dueños (para pasarles)

En el panel verán dos carpetas, cada una con sus dos carruseles:

- **Servicio Residencial** → *Carrusel de servicios y promociones* · *Carrusel de testimonios*
- **Soluciones Corporativas** → *Carrusel de servicios y promociones* · *Carrusel de testimonios*

Para agregar algo: entran al carrusel → botón **+** (crear) → llenan los campos → **Publish**.
La web se actualiza sola en aproximadamente **1 minuto**.

Campos útiles de los servicios:

- **Precio**: `S/ 155`, `Desde S/ 85`… Si se deja vacío, aparece **“Cotiza gratis”**.
- **Precio anterior**: sale tachado; sirve para promociones.
- **Etiqueta destacada**: un letrero sobre la foto, como `PROMO` o `-20%`.
- **Mostrar hasta**: la promoción se oculta sola después de esa fecha.
- **Orden**: 1 sale primero, 2 después, etc.
- **Visible en la página**: desmarcarlo oculta la tarjeta sin borrarla.

Importante: cuando un carrusel tiene al menos un servicio publicado en el panel, la web deja de
mostrar los servicios de ejemplo de esa sección. Conviene cargar todos los servicios en el panel
de una vez.

Los testimonios deben ser de clientes reales y con su permiso.

## Cambiar teléfonos, correo, horario o Instagram

Están en el archivo `lib/sitio.js`. En GitHub ábrelo, pulsa el lápiz ✏️ (Edit), cambia el dato
y pulsa **Commit changes**. Vercel publica el cambio solo en 1–2 minutos.

## Cuando compren el dominio

1. Vercel → tu proyecto → **Settings → Domains → Add** → escribe el dominio (ej. `servicecare.pe`)
   y sigue las instrucciones de DNS que te muestra Vercel en el panel de donde lo compraron.
2. En Sanity → **API → CORS origins**, agrega también `https://servicecare.pe` con
   **Allow credentials**.
3. En `lib/sitio.js` cambia `url:` por el dominio nuevo.

## Para probar en una computadora (opcional, requiere Node.js 20+)

```bash
npm install
npm run dev
```

Luego abre <http://localhost:3000> (web) y <http://localhost:3000/studio> (panel).
Para el panel local agrega `http://localhost:3000` en los CORS origins de Sanity y crea un
archivo `.env.local` copiando `.env.example` con tu Project ID.
