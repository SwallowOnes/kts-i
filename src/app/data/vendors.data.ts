export type BrandKind = 'hardware' | 'software';
export type BrandFilter = 'all' | 'registry' | BrandKind;

export interface Brand {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly description: string;
  readonly color: string;
  readonly logo: string;
  readonly logoWidth?: number;
  readonly kind: BrandKind;
  readonly isRussianRegistry?: boolean;
  readonly registryLabel?: string;
  readonly categories: readonly string[];
}

export interface BrandFilterOption {
  readonly id: BrandFilter;
  readonly label: string;
}

export const BRAND_FILTERS: readonly BrandFilterOption[] = [
  { id: 'all', label: 'Все вендоры' },
  { id: 'registry', label: 'Реестровые решения' },
  { id: 'hardware', label: 'Техника и серверы' },
  { id: 'software', label: 'Программное обеспечение' },
];

export const BRANDS: readonly Brand[] = [
  {
    id: 'aquarius',
    name: 'Аквариус',
    summary: 'ПК, серверы и системы хранения данных.',
    description:
      'Российские клиентские системы, ноутбуки, моноблоки, серверы и СХД для госсектора и бизнеса.',
    color: '#005AA7',
    logo: 'brands/aquarius.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['ПК', 'Ноутбуки', 'Серверы'],
  },
  {
    id: 'depo',
    name: 'DEPO',
    summary: 'Компьютеры, рабочие станции и серверы.',
    description:
      'Отечественные автоматизированные рабочие места (АРМ), серверные платформы и тонкие клиенты.',
    color: '#0072CE',
    logo: 'brands/depo.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['ПК', 'Моноблоки', 'Серверы'],
  },
  {
    id: 'icl',
    name: 'ICL Техно',
    summary: 'Ноутбуки, ПК, панели и медтехника.',
    description:
      'Российские ноутбуки, системные блоки, интерактивные панели и медицинские комплексы.',
    color: '#009B77',
    logo: 'brands/icl.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['Ноутбуки', 'ПК', 'Мониторы'],
  },
  {
    id: 'graviton',
    name: 'Гравитон',
    summary: 'ПК, моноблоки и серверы.',
    description:
      'Отечественная вычислительная техника: от офисных ПК и моноблоков до высоконагруженных серверов.',
    color: '#E53935',
    logo: 'brands/graviton.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['ПК', 'Моноблоки', 'Серверы'],
  },
  {
    id: 'yadro',
    name: 'YADRO',
    summary: 'Серверы, системы хранения и рабочие станции.',
    description:
      'Российские серверы VEGMAN, системы хранения данных TATLIN и корпоративные рабочие станции.',
    color: '#2E7D32',
    logo: 'brands/yadro.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['Серверы', 'СХД'],
  },
  {
    id: 'katyusha',
    name: 'Катюша',
    summary: 'Принтеры и МФУ российского производства.',
    description:
      'Российская экосистема корпоративной печати: принтеры и МФУ формата А4/А3 для госучреждений.',
    color: '#D81B60',
    logo: 'brands/katyusha.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['Принтеры', 'МФУ'],
  },
  {
    id: 'kraftway',
    name: 'Kraftway',
    summary: 'Защищённые ПК, серверы и системы хранения.',
    description:
      'Российский производитель доверенных ПК, моноблоков, серверов, СХД и защищённых рабочих станций из реестра Минпромторга РФ.',
    color: '#0054A6',
    logo: 'brands/kraftway.png',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['ПК', 'Серверы', 'СХД'],
  },
  {
    id: 'systeme-electric',
    name: 'Систэм Электрик',
    summary: 'ИБП и оборудование для ЦОД.',
    description:
      'Российский производитель источников бесперебойного питания (ИБП), стоечного оборудования и решений для инженерной инфраструктуры ЦОД.',
    color: '#3DCD58',
    logo: 'brands/systeme-electric.svg',
    kind: 'hardware',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минпромторга',
    categories: ['ИБП', 'Серверные стойки', 'Инфраструктура'],
  },
  {
    id: 'astra',
    name: 'Astra Linux',
    summary: 'Защищённая операционная система и ПО.',
    description:
      'Российская защищённая операционная система и инфраструктурное ПО, сертифицированные ФСТЭК и Минобороны России.',
    color: '#0066B3',
    logo: 'brands/astra.svg',
    kind: 'software',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минцифры РФ',
    categories: ['ОС', 'Виртуализация', 'Инфраструктурное ПО'],
  },
  {
    id: 'redos',
    name: 'РЕД ОС',
    summary: 'Операционная система для ПК и серверов.',
    description:
      'Российская многопользовательская операционная система общего назначения для рабочих станций и серверов госзаказчиков.',
    color: '#D9272E',
    logo: 'brands/redos.svg',
    kind: 'software',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минцифры РФ',
    categories: ['ОС', 'Серверные ОС', 'СУБД'],
  },
  {
    id: 'alt-linux',
    name: 'Базальт СПО',
    summary: 'ОС для школ, рабочих станций и серверов.',
    description:
      'Семейство российских операционных систем «Альт Рабочая станция», «Альт Образование» и «Альт Сервер» для школ и организаций.',
    color: '#E31E24',
    logo: 'brands/alt-linux.svg',
    kind: 'software',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минцифры РФ',
    categories: ['ОС', 'Образование', 'Серверные ОС'],
  },
  {
    id: 'drweb',
    name: 'Dr.Web',
    summary: 'Антивирусная защита организаций.',
    description:
      'Российские средства антивирусной защиты рабочих станций, серверов, почтовых систем и мобильных устройств для госсектора и бизнеса.',
    color: '#6BB536',
    logo: 'brands/drweb.svg',
    kind: 'software',
    isRussianRegistry: true,
    registryLabel: 'Реестр Минцифры РФ',
    categories: ['Антивирусы', 'Инфобез', 'Защита сетей'],
  },
  {
    id: 'hp',
    name: 'HP',
    summary: 'Ноутбуки, рабочие станции и офисная печать.',
    description:
      'Корпоративные ноутбуки, рабочие станции, принтеры и МФУ серий LaserJet и OfficeJet.',
    color: '#0096D6',
    logo: 'brands/hp.svg',
    kind: 'hardware',
    categories: ['Ноутбуки', 'Принтеры', 'МФУ'],
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    summary: 'Ноутбуки, ПК и серверное оборудование.',
    description:
      'Бизнес-ноутбуки ThinkPad и ThinkBook, настольные ПК ThinkCentre, мониторы и серверы.',
    color: '#E2231A',
    logo: 'brands/lenovo.svg',
    kind: 'hardware',
    categories: ['Ноутбуки', 'ПК', 'Мониторы'],
  },
  {
    id: 'kyocera',
    name: 'Kyocera',
    summary: 'Принтеры и МФУ для офиса.',
    description:
      'Надёжные лазерные принтеры и МФУ серий ECOSYS и TASKalfa с низкой стоимостью отпечатка.',
    color: '#DA0F2A',
    logo: 'brands/kyocera.svg',
    kind: 'hardware',
    categories: ['Принтеры', 'МФУ'],
  },
  {
    id: 'pantum',
    name: 'Pantum',
    summary: 'Принтеры и МФУ для организаций.',
    description:
      'Доступные и экономичные лазерные принтеры и МФУ для офисов, школ и медицинских кабинетов.',
    color: '#E30613',
    logo: 'brands/pantum.svg',
    kind: 'hardware',
    categories: ['Принтеры', 'МФУ'],
  },
  {
    id: 'chuwi',
    name: 'CHUWI',
    summary: 'Ноутбуки, мини-ПК и планшеты.',
    description:
      'Ультрабуки, компактные мини-ПК, планшеты-трансформеры и рабочие станции для офисной и мобильной работы.',
    color: '#E60012',
    logo: 'brands/chuwi.png',
    kind: 'hardware',
    categories: ['Ноутбуки', 'Мини-ПК', 'Планшеты'],
  },
  {
    id: 'msi',
    name: 'MSI',
    summary: 'Ноутбуки, ПК, серверы и мониторы.',
    description:
      'Бизнес-ноутбуки, компактные мини-ПК, моноблоки, мониторы, серверные платформы и комплектующие для рабочих станций.',
    color: '#FF0000',
    logo: 'brands/msi.svg',
    kind: 'hardware',
    categories: ['Ноутбуки', 'Моноблоки', 'Мини-ПК', 'Мониторы'],
  },
];
