export interface HeroSlide {
  id: number;
  image: string;
  title: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1920&h=1080&q=85',
    title: 'Серверная инфраструктура',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1920&h=1080&q=85',
    title: 'Рабочие места',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&h=1080&q=85',
    title: 'Инженерные системы',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&h=1080&q=85',
    title: 'ЦОД',
  },
];
