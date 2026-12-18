export interface AboutInfo {
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly industries: readonly string[];
  readonly formatsTitle: string;
  readonly formats: readonly string[];
  readonly scopeTitle: string;
  readonly scope: readonly string[];
}

export const ABOUT_INFO: AboutInfo = {
  eyebrow: 'О компании',
  title: 'КТС Интеграция работает с 2000 года',
  summary:
    'Опытные инженеры и менеджеры помогают подобрать оборудование под задачи и бюджет — без избыточных позиций в спецификации. Работаем с учреждениями и предприятиями, участвуя в закупках как поставщик.',
  industries: ['Госучреждения', 'Образование', 'Медицина', 'Промышленность'],
  formatsTitle: 'Форматы закупок',
  formats: ['44-ФЗ', '223-ФЗ', 'Коммерческие закупки', 'Прямые договоры'],
  scopeTitle: 'Со стороны поставщика',
  scope: [
    'Подбираем и комплектуем оборудование по техническому заданию.',
    'Помогаем сформировать техническое решение или спецификацию.',
    'Готовим или сопровождаем закупочную документацию и заявку.',
  ],
};
