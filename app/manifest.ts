import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Agrofrancegasy – Vanille, épices et cacao de Madagascar',
    short_name: 'Agrofrancegasy',
    description:
      'Exportateur de produits agricoles de Madagascar : vanille Bourbon, girofle, cacao, poivre, café, miel et épices.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f5ef',
    theme_color: '#1f3d2f',
    lang: 'fr',
    icons: [
      { src: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
