/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Le serveur compresse les images (WebP/AVIF, tailles adaptées à l'écran).
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
  },
}

export default nextConfig
