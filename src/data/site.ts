// Replace public/cv/andre-costa-cv.pdf to update the CV without changing links.
export const site = {
  name: 'André Costa',
  githubUrl: 'https://github.com/costandre01',
  linkedinUrl: 'https://www.linkedin.com/in/andre-costa-/',
  linkedinLabel: 'linkedin.com/in/andre-costa',
  email: 'costandre01@gmail.com',
  // Shared production origin for prerender, canonical, sitemap and social metadata.
  url: (import.meta.env.VITE_SITE_URL?.trim() || 'https://andre-costa-portfolio.vercel.app').replace(/\/+$/, ''),
  photo: { url: '/images/andre-costa.webp', available: true, width: 308, height: 410 },
  cv: { url: '/cv/andre-costa-cv.pdf', available: true },
}
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
] as const
