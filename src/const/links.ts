export const ANCHOR_IDS = {
  hero: 'hero',
  audit: 'audit',
  price: 'price',
  benefits: 'benefits',
  contacts: 'contacts',
  feedback: 'feedback',
} as const;

export const NAV_LINKS: { label: string; href: string }[] = [
  {
    label: 'Главная',
    href: '#' + ANCHOR_IDS.hero,
  },
  {
    label: 'Аудит за 3 дня',
    href: '#' + ANCHOR_IDS.audit,
  },
  {
    label: 'Цены',
    href: '#' + ANCHOR_IDS.price,
  },
  {
    label: 'Контакты',
    href: '#' + ANCHOR_IDS.contacts,
  },
];

export const CONTACTS: { label: string; href: string; insteadHref: string }[] =
  [
    {
      label: 'VK: ',
      insteadHref: 'vk.com/sofateam',
      href: 'vk.com/sofateam',
    },
    {
      label: 'Telegram: ',
      insteadHref: '@sofateam',
      href: '@sofateam',
    },
    {
      label: 'Email: ',
      insteadHref: 'info@sofateam.ru',
      href: 'mailto:info@sofateam.ru',
    },
  ];
