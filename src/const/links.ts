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
    href: '/#' + ANCHOR_IDS.hero,
  },
  {
    label: 'Аудит за 3 дня',
    href: '/#' + ANCHOR_IDS.audit,
  },
  {
    label: 'Цены',
    href: '/#' + ANCHOR_IDS.price,
  },
  {
    label: 'Контакты',
    href: '/#' + ANCHOR_IDS.contacts,
  },
];

export const CONTACTS: {
  label: string;
  href?: string;
  insteadHref?: string;
}[] = [
  {
    label: 'VK: ',
    insteadHref: 'vk.ru/sofateam',
    href: 'https://vk.ru/sofateam',
  },
  {
    label: 'Телефон: ',
    insteadHref: '+7(965)-896-80-11',
    href: 'tel:+79658968011',
  },
  {
    label: 'Email: welcome@solutionfactory.ru',
  },
];
