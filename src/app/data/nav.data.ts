export interface NavItem {
  label: string;
  link: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'О компании', link: '#about' },
  { label: 'Направления', link: '#services' },
  { label: 'Вендоры', link: '#vendors' },
  { label: 'Контакты', link: '#contacts' },
];
