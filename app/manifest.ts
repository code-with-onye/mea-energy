import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MEA Energy',
    short_name: 'MEA Energy',
    description:
      'A resourceful global energy partner delivering oil & gas solutions across Nigeria and West Africa.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2E6B4F',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
