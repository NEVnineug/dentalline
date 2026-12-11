import type { ImageMetadata } from 'astro';

// Кейси перенесено з розділу «Портфоліо» оригінального сайту (18 робіт).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portfolio/*.{webp,jpg,png}', { eager: true });
const img = (name: string): ImageMetadata => {
  const hit = Object.entries(files).find(([k]) => k.endsWith('/' + name));
  if (!hit) throw new Error('Missing portfolio image: ' + name);
  return hit[1].default;
};

export type CaseCat = 'implant' | 'ortho' | 'ceramic' | 'hygiene' | 'composite' | 'endo';

export interface Case {
  slug: string;
  title: string;
  date: string;
  cats: CaseCat[];
  /** Лікар (ім'я як на оригінальному сайті) */
  doctor: string;
  /** Абзаци опису */
  text: string[];
  /** Команда лікарів, якщо зазначено */
  team?: string[];
  /** Перше фото — «до», друге — «після» (якщо compare = true) */
  images: ImageMetadata[];
  compare: boolean;
}

export const caseCategories: { id: CaseCat; label: string }[] = [
  { id: 'ceramic', label: 'Керамічні реставрації' },
  { id: 'composite', label: 'Композитні реставрації' },
  { id: 'implant', label: 'Імплантація та хірургія' },
  { id: 'endo', label: 'Ендодонтія' },
  { id: 'ortho', label: 'Ортодонтія' },
  { id: 'hygiene', label: 'Гігієна та відбілювання' },
];

export const cases: Case[] = [
  {
    slug: "vyrivnyuvannya-prykusu-breketamy-z-podalshym-zastosuvannyam-elajneriv",
    title: "Вирівнювання прикусу брекетами з подальшим застосуванням елайнерів",
    date: '2024-10-26',
    cats: ["ortho"],
    doctor: "Кінаш Богдана",
    text: [],
    images: [img("after_1192.webp"), img("img_1192.webp")],
    compare: false,
  },
  {
    slug: "totalna-reabilitacziya-posmishky-pacziyentky",
    title: "Тотальна реабілітація посмішки пацієнтки",
    date: '2024-10-24',
    cats: ["implant"],
    doctor: "Чут Богдан",
    text: ["Термін виконання 10 днів. Проведено видалення зубів встановлення імплантатів на верхню та нижню щелепу та виготовлення тимчасових балкових конструкцій на обидві щелепи.", "Вся операція проведена під седацією з чітким контролем лікаря анестезіолога."],
    images: [img("e1.webp"), img("e3.webp"), img("e2.webp")],
    compare: true,
  },
  {
    slug: "klinichne-vidbilyuvannya-systemoyu-beyond-ultra-2",
    title: "Клінічне відбілювання системою Beyond ultra 2",
    date: '2024-10-24',
    cats: ["hygiene"],
    doctor: "Митулінська Ірина",
    text: ["Результат за 1 відвідування."],
    images: [img("img_5169.webp"), img("img_5170.webp"), img("img_6256.webp"), img("img_6258.webp"), img("img_7993.webp"), img("img_7995.webp")],
    compare: true,
  },
  {
    slug: "restavracziya-kompozytnym-materialom-2",
    title: "Реставрація композитним матеріалом",
    date: '2024-10-24',
    cats: ["composite"],
    doctor: "Митулінська Ірина",
    text: [],
    images: [img("photo_2024-10-02_11-28-34.webp"), img("photo_2024-10-02_11-28-34-2.webp"), img("photo_2024-10-02_11-28-35.webp"), img("photo_2024-10-02_11-28-35-2.webp")],
    compare: true,
  },
  {
    slug: "hudozhnya-restavracziya-zhuvalnogo-zubchyka",
    title: "Художня реставрація жувального зубчика",
    date: '2024-10-24',
    cats: ["composite"],
    doctor: "Чут Богдан",
    text: [],
    images: [img("photo_2024-10-02_11-26-29.webp"), img("photo_2024-10-02_11-26-30.webp")],
    compare: true,
  },
  {
    slug: "zamina-staroyi-plomby-na-kompozytnu-restavracziyu",
    title: "Заміна старої пломби на композитну реставрацію",
    date: '2024-10-24',
    cats: ["composite"],
    doctor: "Митулінська Ірина",
    text: [],
    images: [img("photo_2024-10-02_11-26-51.webp"), img("photo_2024-10-02_11-26-50.webp"), img("photo_2024-10-02_11-26-50-2.webp")],
    compare: true,
  },
  {
    slug: "restavracziya-zhuvalnyh-zubchykiv",
    title: "Реставрація жувальних зубчиків",
    date: '2024-10-24',
    cats: ["ceramic"],
    doctor: "Чут Богдан",
    text: [],
    images: [img("img_2422.webp"), img("img_2424.webp"), img("img_2423.webp")],
    compare: true,
  },
  {
    slug: "hudozhnya-kompozytna-restavracziya-segmentu",
    title: "Художня композитна реставрація сегменту",
    date: '2024-10-23',
    cats: ["composite"],
    doctor: "Чут Богдан",
    text: [],
    images: [img("do77.webp"), img("after77.webp"), img("do7.webp")],
    compare: true,
  },
  {
    slug: "kompozytna-restavracziya-zhuvalnogo-zuba",
    title: "Композитна реставрація жувальної групи зубів",
    date: '2024-10-23',
    cats: ["composite"],
    doctor: "Митулінська Ірина",
    text: [],
    images: [img("m2.webp"), img("m4.webp"), img("m3.webp"), img("m5.webp"), img("m6.webp"), img("m7.webp")],
    compare: true,
  },
  {
    slug: "kompozytna-restavracziya-rizczya",
    title: "Композитна реставрація різця",
    date: '2024-10-23',
    cats: ["ceramic"],
    doctor: "Чут Богдан",
    text: ["Виконана заміна старої пломби та перелікування кореневого каналу."],
    images: [img("do3.webp"), img("img_9537-scaled.webp")],
    compare: true,
  },
  {
    slug: "protezuvannya-frontalnoyi-grupy-zubiv-viniramy-emax-4-odynyczi",
    title: "Протезування фронтальної групи зубів вінірами Emax 4 одиниці",
    date: '2024-10-23',
    cats: ["ceramic"],
    doctor: "Чут Богдан",
    text: [],
    images: [img("img_7371.webp"), img("after5555.webp")],
    compare: true,
  },
  {
    slug: "reabilitacziya-posmishky",
    title: "Реабілітація посмішки",
    date: '2024-10-23',
    cats: ["implant", "endo"],
    doctor: "Чут Богдан",
    text: ["Проведена повна санація ротової порожнини з виготовленням коронок на основі діоксиду цирконію."],
    images: [img("img_3297.webp")],
    compare: false,
  },
  {
    slug: "protezuvannya-verhnoyi-shhelepy-viniramy-emax",
    title: "Протезування верхньої щелепи вінірами Emax",
    date: '2024-10-23',
    cats: ["implant", "ceramic"],
    doctor: "Семенюк Тарас",
    text: ["Попередньо було замінено старі реставрації переліковано кореневі канали, проведено одномоментне видалення з встановленням імпланту Osstem та виготовлення готової роботи."],
    team: ["Ортопедична частина – Семенюк Тарас", "Хірургічний етап – Філевич Володимир"],
    images: [img("do2.webp"), img("img_0040.webp")],
    compare: true,
  },
  {
    slug: "restavracziya-frontalnoyi-dilyanky",
    title: "Реставрація фронтальної ділянки",
    date: '2024-10-23',
    cats: ["ceramic"],
    doctor: "Чут Богдан",
    text: [],
    images: [img("img_9929.webp"), img("after555.webp")],
    compare: true,
  },
  {
    slug: "totalna-reabilitacziya-posmishky",
    title: "Тотальна реабілітація посмішки",
    date: '2024-10-23',
    cats: ["ceramic", "endo"],
    doctor: "Семенюк Тарас",
    text: ["Проведено підняття прикусу, заміна старих реставрацій та перелікування кореневих каналів з подальшим виготовленням керамічних реставрацій з діоксиду цирконію на верхню та нижню щелепу."],
    images: [img("img_9903.webp"), img("after4.webp"), img("img_9905.webp")],
    compare: true,
  },
  {
    slug: "implantacziya-ta-protezuvannya-koronkoyu-na-osnovi-dioksydu-czyrkoniyu",
    title: "Імплантація та протезування коронкою на основі діоксиду цирконію",
    date: '2024-10-23',
    cats: ["ceramic"],
    doctor: "Філевич Володимир",
    text: [],
    images: [img("img_9691.webp"), img("img_9759.webp"), img("img_9758.webp"), img("img_9692.webp")],
    compare: true,
  },
  {
    slug: "protezuvannya-verhnoyi-shhelepy-koronkamy-na-osnovi-dioksydu-czyrkoniyu",
    title: "Протезування верхньої щелепи коронками на основі діоксиду цирконію",
    date: '2024-10-23',
    cats: ["composite"],
    doctor: "Семенюк Тарас",
    text: [],
    images: [img("img_9434.webp"), img("img_9435.webp")],
    compare: true,
  },
  {
    slug: "restavracziya-kompozytnym-materialom",
    title: "Реставрація композитним матеріалом",
    date: '2024-10-23',
    cats: ["composite"],
    doctor: "Семенюк Тарас",
    text: [],
    images: [img("do1.webp"), img("img_9489.webp"), img("img_9334.webp"), img("img_9333.webp"), img("img_9089.webp"), img("img_9087.webp"), img("img_8803.webp"), img("img_8802.webp")],
    compare: true,
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
export const casesFor = (cat: CaseCat) => cases.filter((c) => c.cats.includes(cat));
export const casesByDoctor = (last: string) => cases.filter((c) => c.doctor.includes(last) || c.team?.some((t) => t.includes(last)));
