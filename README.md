# Service Care · Página web

Página de presentación de **Service Care Servicios Generales EIRL**: limpieza de muebles,
alfombras, colchones y tapices en Lima.

- **Web:** Next.js, publicada en Vercel
- **Panel de contenido:** Sanity Studio en `/studio`. Ahí los dueños publican servicios,
  promociones y testimonios para **Servicio Residencial** y **Soluciones Corporativas**.

👉 Instrucciones paso a paso: [GUIA.md](./GUIA.md)

## Estructura

```
app/(sitio)/      Página pública (page.js) y estilos (globals.css)
app/studio/       Panel de Sanity embebido en /studio
cms/              Esquemas del panel (servicio, testimonio) y menú
components/       Carrusel, tarjetas, encabezado, íconos
lib/sitio.js      Teléfonos, correo, horario, Instagram  ← editar aquí
lib/contenidoPorDefecto.js  Servicios que se muestran si el panel está vacío
public/           Fotos y logo
```
