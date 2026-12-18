export type DirectionIcon = 'workplace' | 'server' | 'security';

export interface Direction {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly icon: DirectionIcon;
}

export interface ProcessStep {
  readonly label: string;
  readonly description: string;
}

export const DIRECTIONS_INTRO = {
  eyebrow: 'Направления',
  title: 'Решения для всей ИТ-инфраструктуры организации',
  summary:
    'Подбираем, проектируем, поставляем и внедряем оборудование и программные решения — от рабочих мест до серверной инфраструктуры.',
} as const;

export const DIRECTIONS: readonly Direction[] = [
  {
    id: 'workplaces',
    title: 'Компьютеры и рабочие места',
    description:
      'Подбираем компьютеры и устройства из реестра Минпромторга, а также стандартные и самосборные решения.',
    tags: ['Реестровое оборудование', 'Самосборные ПК'],
    icon: 'workplace',
  },
  {
    id: 'servers',
    title: 'Серверы и инфраструктура',
    description:
      'Комплектуем серверные и инфраструктурные решения с учётом задач и требований организации.',
    tags: ['Подбор', 'Проектирование', 'Внедрение'],
    icon: 'server',
  },
  {
    id: 'software',
    title: 'Российское ПО и защита',
    description:
      'Подбираем партнёрские операционные системы и решения для защиты рабочих мест и инфраструктуры.',
    tags: ['Astra Linux', 'Альт', 'Dr.Web'],
    icon: 'security',
  },
];

export const PROCESS_TITLE = 'Весь цикл — в одной команде';

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    label: 'Подбор',
    description:
      'Подбираем оборудование под задачи организации и требования технического задания.',
  },
  {
    label: 'Проектирование',
    description: 'Помогаем сформировать техническое решение и спецификацию.',
  },
  {
    label: 'Поставка',
    description: 'Поставляем выбранное оборудование и программные решения.',
  },
  {
    label: 'Внедрение',
    description: 'Внедряем поставленные решения в инфраструктуру организации.',
  },
];
