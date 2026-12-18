export interface SiteInfo {
  companyName: string;
  inn: string;
  ogrn: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
}

export const SITE_DATA: SiteInfo = {
  companyName: 'КТС Интеграция',
  inn: '0000000000',
  ogrn: '0000000000000',
  phone: '+7 (351) 000-00-00',
  email: 'info@kts-integra.ru',
  address: '454091, г. Челябинск, ул. ...',
  workingHours: 'Пн-Пт: 9:00 - 18:00',
};

export interface ContactItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href: string;
}

export const CONTACTS_INTRO = {
  eyebrow: 'Контакты',
  title: 'Обсудим вашу задачу',
  summary:
    'Позвоните или напишите — уточним требования, подберём оборудование и подготовим коммерческое предложение.',
} as const;

export const CONTACT_ITEMS: readonly ContactItem[] = [
  {
    id: 'phone',
    label: 'Телефон',
    value: SITE_DATA.phone,
    href: `tel:${SITE_DATA.phone.replace(/[^\d+]/g, '')}`,
  },
  {
    id: 'email',
    label: 'Почта',
    value: SITE_DATA.email,
    href: `mailto:${SITE_DATA.email}`,
  },
  {
    id: 'address',
    label: 'Адрес',
    value: SITE_DATA.address,
    href: '',
  },
  {
    id: 'hours',
    label: 'Часы работы',
    value: SITE_DATA.workingHours,
    href: '',
  },
];

export const FOOTER_SECTIONS = [
  { label: 'О компании', link: '#about' },
  { label: 'Направления', link: '#services' },
  { label: 'Вендоры', link: '#vendors' },
  { label: 'Контакты', link: '#contacts' },
] as const;

export const FOOTER_POLICY = {
  label: 'Политика обработки персональных данных',
  href: '#',
} as const;

export const CONTACT_ACTIONS = {
  callLabel: 'Позвонить',
  emailLabel: 'Написать на почту',
} as const;
