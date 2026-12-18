export interface HeroStat {
  readonly value: string;
  readonly label: string;
}

export interface HeroContent {
  readonly title: string;
  readonly subtitle: string;
  readonly stats: readonly HeroStat[];
  readonly primaryActionLabel: string;
  readonly secondaryActionLabel: string;
}

export const HERO_POSITIONING = 'Системный интегратор · Оборудование и ПО';

export interface HeroSlide {
  id: number;
  image: string;
  imageSmall: string;
  srcset: string;
  title: string;
}

export const HERO_CONTENT: HeroContent = {
  title: 'ИТ-инфраструктура, которой можно доверять',
  subtitle:
    'Один подрядчик — от рабочего места до серверной. Проектируем, поставляем, внедряем и обслуживаем.',
  stats: [
    { value: '25+', label: 'лет на рынке' },
    { value: '200+', label: 'проектов' },
    { value: '20+', label: 'авторизаций' },
  ],
  primaryActionLabel: 'Обсудить задачу',
  secondaryActionLabel: 'Наши направления',
};

const slide = (id: number, name: string, title: string): HeroSlide => ({
  id,
  title,
  image: `images/hero/${name}-1920.jpg`,
  imageSmall: `images/hero/${name}-960.jpg`,
  srcset: `images/hero/${name}-960.jpg 960w, images/hero/${name}-1920.jpg 1920w`,
});

export const HERO_SLIDES: readonly HeroSlide[] = [
  slide(1, 'server-room', 'Серверная инфраструктура'),
  slide(2, 'workplaces', 'Рабочие места'),
  slide(3, 'engineering', 'Инженерные системы'),
  slide(4, 'datacenter', 'ЦОД'),
];
