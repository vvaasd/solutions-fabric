import type { IconName } from '@/types';

export const ANCHOR_IDS = {
  about: 'about',
  register: 'register',
} as const;

export const NAV_LINKS: { label: string; href: string }[] = [
  {
    label: 'О нас',
    href: '#' + ANCHOR_IDS.about,
  },
];

export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  {
    label: '',
    href: '',
    icon: 'vk',
  },
];

export const CONTACTS: { label: string; href: string }[] = [
  {
    label: '',
    href: '',
  },
];
