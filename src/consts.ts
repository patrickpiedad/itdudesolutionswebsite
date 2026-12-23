export const SITE = {
  title: 'IT Dude Solutions',
  description: 'Reliable IT support, Microsoft 365, cloud solutions, and cybersecurity for small businesses in Regensburg and the surrounding area.',
  descriptionDe: 'Zuverlässiger IT-Support, Microsoft 365, Cloud-Lösungen und IT-Sicherheit für kleine Unternehmen in Regensburg und Umgebung.',
  ogImage: '/og.jpg',
  footerText: '2026 IT Dude Solutions',
} as const;

export const NAV_ITEMS = {
  en: [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact Us' },
  ],
  de: [
    { href: '/de/', label: 'Startseite' },
    { href: '/de/ueber-uns/', label: 'Über uns' },
    { href: '/de/kontakt/', label: 'Kontakt' },
  ],
} as const;
