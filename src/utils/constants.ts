export const SITE = {
  name: 'Studio Meridian',
  tagline: 'Form · Silence · Narrative',
  email: 'hello@studiomeridian.studio',
  year: new Date().getFullYear(),
} as const

export const NAV_LINKS = [
  { label: 'Index', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Studio', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
] as const

export const GALLERY_ITEMS = [
  {
    id: '01',
    title: 'Chromatic Void',
    category: 'Visual Identity',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80&auto=format&fit=crop',
    aspect: 'portrait' as const,
  },
  {
    id: '02',
    title: 'Still Waters',
    category: 'Editorial',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=80&auto=format&fit=crop',
    aspect: 'landscape' as const,
  },
  {
    id: '03',
    title: 'Monolith Series',
    category: 'Art Direction',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80&auto=format&fit=crop',
    aspect: 'square' as const,
  },
  {
    id: '04',
    title: 'Quiet Architecture',
    category: 'Digital Experience',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1515405295571-0214a45ae880?w=1200&q=80&auto=format&fit=crop',
    aspect: 'landscape' as const,
  },
  {
    id: '05',
    title: 'Pale Horizon',
    category: 'Photography',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop',
    aspect: 'portrait' as const,
  },
  {
    id: '06',
    title: 'Negative Space',
    category: 'Brand System',
    year: '2022',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80&auto=format&fit=crop',
    aspect: 'square' as const,
  },
] as const

export const WORK_ITEMS = GALLERY_ITEMS.map((item) => ({
  ...item,
  description:
    'An exploration of restraint and presence — where every element earns its place through deliberate absence.',
}))
