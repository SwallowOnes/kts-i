export interface NavItem {
  label: string;
  link: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'О компании', link: '#about' },
  { label: 'Направления', link: '#services' },
  { label: 'Вендоры', link: '#vendors' },
  { label: 'Проекты', link: '#cases' },
  { label: 'Контакты', link: '#contacts' },
];
