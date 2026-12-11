import chut from '../assets/doctors/chut.webp';
import semenyuk from '../assets/doctors/semenyuk.webp';
import filevych from '../assets/doctors/filevych.webp';
import mytulinska from '../assets/doctors/mytulinska.webp';
import kinash from '../assets/doctors/kinash.webp';
import type { ImageMetadata } from 'astro';

export interface Doctor {
  slug: string;
  first: string;
  last: string;
  role: string; // коротка спеціалізація для карток
  experience: number; // років
  bio: string; // з оригінального сайту
  focus: string[];
  courses: { title: string; by?: string }[];
  moreCourses?: string;
  photo: ImageMetadata;
  head?: boolean;
  /** Ключі послуг, з якими працює лікар (для підбору на сторінках послуг) */
  services: string[];
}

export const doctors: Doctor[] = [
  {
    slug: 'chut',
    first: 'Богдан',
    last: 'Чут',
    role: 'Головний лікар · ортопед-терапевт',
    experience: 8,
    head: true,
    bio: 'Досвід роботи 8 років. Основний напрямок – керамічні реставрації, ортопедія на імплантатах та терапевтичне лікування.',
    focus: ['Керамічні реставрації', 'Ортопедія на імплантатах', 'Терапевтичне лікування'],
    courses: [
      { title: 'Функціональна та естетична реабілітація керамічними реставраціями', by: 'Доменіко Месероні' },
      { title: 'Сучасна реабілітація посмішки', by: 'Крістіан Коучман' },
      { title: 'BOPT препарування в цифрових протоколах', by: 'Карло Поджіо' },
      { title: 'Кісткова регенерація', by: 'Джорджуа Ломбардо' },
      { title: 'Ортопедичні протоколи сучасної стоматології', by: 'Джошуа Поланскі' },
      { title: 'Вторинна ендодонтія', by: 'Віталій Весна' },
      { title: 'Видалення зламаних інструментів з кореневих каналів', by: 'Станіслав Геранін' },
    ],
    moreCourses: 'Та багато інших…',
    photo: chut,
    services: ['ceramic', 'implant', 'composite', 'endo'],
  },
  {
    slug: 'semenyuk',
    first: 'Тарас',
    last: 'Семенюк',
    role: 'Лікар-ортопед · ендодонтія під мікроскопом',
    experience: 8,
    bio: 'Досвід роботи 8 років в напрямку ортопедичної стоматології та спеціалізується на переліковуванні кореневих каналів під мікроскопом.',
    focus: ['Ортопедична стоматологія', 'Перелікування кореневих каналів під мікроскопом'],
    courses: [
      { title: 'Керамічні вініри', by: 'Анатолій Токар' },
      { title: 'Цифрова гнатологія', by: 'Ара Геочкенян' },
      { title: 'Основи функціональної стоматології', by: 'Євген Случевський' },
      { title: 'Первинна ендодонтія', by: 'Віталій Весна' },
      { title: 'Цільнокерамічні реставрації', by: 'Роман Ільків' },
      { title: 'Пряма реставрація Anteriores', by: 'Катерина Дзись' },
    ],
    photo: semenyuk,
    services: ['ceramic', 'endo', 'composite'],
  },
  {
    slug: 'filevych',
    first: 'Володимир',
    last: 'Філевич',
    role: 'Хірург-імплантолог',
    experience: 7,
    bio: 'Досвід роботи 7 років в напрямку хірургічної стоматології.',
    focus: ['Хірургічна стоматологія', 'Імплантація'],
    courses: [
      { title: 'Парадонтальна та переімплантна хірургія. Аугментація м’яких тканин', by: 'Мирослав Солонько' },
      { title: 'Практична імплантація', by: 'Роман Куцак' },
      { title: 'Синус-ліфт', by: 'Валерій Камінський' },
      { title: 'Модульна програма Osstem Implant Advanced Surgery' },
    ],
    moreCourses: 'Та інші…',
    photo: filevych,
    services: ['implant'],
  },
  {
    slug: 'mytulinska',
    first: 'Ірина',
    last: 'Митулінська',
    role: 'Лікар-терапевт',
    experience: 4,
    bio: 'Досвід роботи 4 роки у терапевтичній стоматології.',
    focus: ['Терапевтична стоматологія', 'Композитні реставрації', 'Ендодонтія'],
    courses: [
      { title: 'Пряма реставрація бокової ділянки', by: 'Олександр Маланюк' },
      { title: 'Композитні реставрації фронтальної ділянки', by: 'Орест Вакула' },
      { title: 'Композитні вініри', by: 'Олександр Фецич' },
      { title: 'Direct posterior restoration', by: 'Володимир Мальченко' },
      { title: 'Пряма художня реставрація', by: 'Христина Шутка' },
      { title: 'Первинна та вторинна ендодонтія', by: 'Віталій Весна' },
      { title: 'Вторинна ендодонтія', by: 'Олександр Тихонь' },
    ],
    moreCourses: 'Та інші…',
    photo: mytulinska,
    services: ['composite', 'endo', 'hygiene'],
  },
  {
    slug: 'bogdana-kinash',
    first: 'Богдана',
    last: 'Кінаш',
    role: 'Лікар-ортодонт',
    experience: 5,
    bio: 'Досвід – 5 років в напрямку ортодонтії. Спеціалізація в постановці брекет-систем, виготовленні апаратів для вирівнювання прикусу та моделюванні елайнерів.',
    focus: ['Брекет-системи', 'Апарати для вирівнювання прикусу', 'Моделювання елайнерів'],
    courses: [
      { title: 'Техніка прямої дуги', by: 'Світлана Камалова' },
      { title: 'Практичний типодонт', by: 'Андрій Тодорюк' },
      { title: 'Особливості лікування патологій ІІ класу', by: 'Світлана Камалова' },
      { title: 'Мікроімпланти в ортодонтії', by: 'Оксана Сорока' },
      { title: 'Функція та біомеханіка в ортодонтії', by: 'Олег Казнох' },
    ],
    photo: kinash,
    services: ['ortho'],
  },
];

export const doctorBySlug = (slug: string) => doctors.find((d) => d.slug === slug);
export const doctorByName = (full: string) =>
  doctors.find((d) => full.includes(d.last) && full.includes(d.first));

/** Лікарі, релевантні напрямку, — першими; решта після них */
export const doctorsFor = (service: string) => {
  const rel = doctors.filter((d) => d.services.includes(service));
  return rel.length ? rel : doctors;
};

export const yearsWord = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'рік';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'роки';
  return 'років';
};
