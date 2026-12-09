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
