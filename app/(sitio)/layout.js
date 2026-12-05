import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/poppins/800.css'
import '@fontsource-variable/nunito-sans'
import './globals.css'
import { sitio } from '@/lib/sitio'

export const metadata = {
  metadataBase: new URL(sitio.url),
  title: 'Service Care | Limpieza de muebles, alfombras y colchones en Lima',
  description:
    'Lavado, desinfección y secado de muebles, alfombras, colchones y tapices para hogares y empresas en Lima. Delivery y cotización gratis.',
  keywords: ['limpieza de muebles', 'lavado de alfombras', 'lavado de colchones', 'limpieza de tapices', 'Lima', 'Service Care'],
  openGraph: {
    title: 'Service Care · Tus aliados de limpieza',
    description: 'Muebles, alfombras y colchones como nuevos, en tu casa o tu empresa. Cotización gratis.',
    images: ['/fotos/sala-modular.webp'],
    locale: 'es_PE',
    type: 'website',
  },
}

export const viewport = { themeColor: '#2e2c7a' }

export default function LayoutSitio({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
