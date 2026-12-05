export { metadata, viewport } from 'next-sanity/studio'

export default function LayoutStudio({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
