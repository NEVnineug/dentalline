// Прайс-лист перенесено з оригінального сайту (розділ «Ціни», 87 позицій).
// Ціни в євро вказані так само, як на оригінальному сайті.
export type PriceCat =
  | 'diagnostics' | 'treatment' | 'endo' | 'ceramic' | 'implant'
  | 'surgery' | 'ortho' | 'hygiene' | 'extra';

export interface PriceItem {
  name: string;
  price: string;
  value: number;
  currency: 'грн' | '€';
  note?: string;
  cat: PriceCat;
}

export const priceCategories: { id: PriceCat; label: string }[] = [
  { id: 'diagnostics', label: 'Діагностика' },
  { id: 'treatment', label: 'Лікування зубів' },
  { id: 'endo', label: 'Ендодонтичне лікування' },
  { id: 'ceramic', label: 'Керамічні реставрації' },
  { id: 'implant', label: 'Імплантація' },
  { id: 'surgery', label: 'Хірургія' },
  { id: 'ortho', label: 'Ортодонтія' },
  { id: 'hygiene', label: 'Гігієна та відбілювання' },
  { id: 'extra', label: 'Додаткові послуги' },
];

/** Безкоштовна консультація — на оригінальному сайті показується в кожному напрямку */
export const freeConsultation = { name: 'Консультація', price: 'Безкоштовно' };

export const prices: PriceItem[] = [
  // — diagnostics
  { name: "Прицільна рентгенографія", price: "200 грн", value: 200, currency: 'грн', cat: 'diagnostics' },
  { name: "Огляд з використанням стерильного інструментарію", price: "300 грн", value: 300, currency: 'грн', cat: 'diagnostics' },
  { name: "Консультація", price: "550 грн", value: 550, currency: 'грн', cat: 'diagnostics' },
  { name: "Консультація розширена з складанням плану лікування", price: "1 000 грн", value: 1000, currency: 'грн', cat: 'diagnostics' },
  { name: "Сканування 3Shape", price: "2 800 грн", value: 2800, currency: 'грн', cat: 'diagnostics' },
  // — treatment
  { name: "Тимчасове пломбування", price: "300 грн", value: 300, currency: 'грн', cat: 'treatment' },
  { name: "Тимчасова пломба", price: "400 грн", value: 400, currency: 'грн', cat: 'treatment' },
  { name: "Укріплення зуба скловолокном", price: "900 грн", value: 900, currency: 'грн', cat: 'treatment' },
  { name: "Реставрація Posterior I", price: "1 500 грн", value: 1500, currency: 'грн', cat: 'treatment' },
  { name: "Реставрація Posterior II", price: "1 800 грн", value: 1800, currency: 'грн', cat: 'treatment' },
  { name: "Лікування поверхневого карієсу", price: "1 800 грн", value: 1800, currency: 'грн', cat: 'treatment' },
  { name: "Лікування середнього карієсу", price: "2 300 грн", value: 2300, currency: 'грн', cat: 'treatment' },
  { name: "Лікування глибокого карієсу", price: "2 800 грн", value: 2800, currency: 'грн', cat: 'treatment' },
  { name: "Часткова реставрація передніх зубів", price: "2 850 грн", value: 2850, currency: 'грн', cat: 'treatment' },
  { name: "Повна художня реставрація передніх зубів", price: "3 500 грн", value: 3500, currency: 'грн', cat: 'treatment' },
  { name: "Композитний вінір", price: "5 000 грн", value: 5000, currency: 'грн', cat: 'treatment' },
  // — endo
  { name: "Первинне лікування кореневих каналів (з використанням мікроскопу)", price: "2 500 – 5 400 грн", value: 2500, currency: 'грн', cat: 'endo' },
  { name: "Лікування кореневих каналів, які лікувались раніше (з використанням мікроскопу)", price: "3 100 – 6 850 грн", value: 3100, currency: 'грн', cat: 'endo' },
  { name: "Накладання кальційвмістної пасти", price: "300 грн", value: 300, currency: 'грн', cat: 'endo' },
  { name: "Повторна ірригація", price: "500 грн", value: 500, currency: 'грн', cat: 'endo' },
  { name: "Накладання девіталізуючої пасти", price: "500 грн", value: 500, currency: 'грн', cat: 'endo' },
  { name: "Видалення скловолокна", price: "1 000 грн", value: 1000, currency: 'грн', cat: 'endo' },
  { name: "Видалення уламку інструменту", price: "1 200 грн", value: 1200, currency: 'грн', cat: 'endo' },
  { name: "Видалення вкладки", price: "1 500 грн", value: 1500, currency: 'грн', cat: 'endo' },
  { name: "Закриття перфорації", price: "1 500 грн", value: 1500, currency: 'грн', cat: 'endo' },
  { name: "Первинне лікування каналів (різець)", price: "2 500 грн", value: 2500, currency: 'грн', cat: 'endo' },
  { name: "Вторинне лікування каналів (різець)", price: "3 100 грн", value: 3100, currency: 'грн', cat: 'endo' },
  { name: "Первинне лікування каналів (премоляр)", price: "3 400 грн", value: 3400, currency: 'грн', cat: 'endo' },
  { name: "Вторинне лікування каналів (премоляр)", price: "4 650 грн", value: 4650, currency: 'грн', cat: 'endo' },
  { name: "Первинне лікування каналів (моляр)", price: "5 400 грн", value: 5400, currency: 'грн', cat: 'endo' },
  { name: "Вторинне лікування каналів (моляр) н/щ", price: "6 150 грн", value: 6150, currency: 'грн', cat: 'endo' },
  { name: "Вторинне лікування каналів (моляр) в/щ", price: "6 850 грн", value: 6850, currency: 'грн', cat: 'endo' },
  // — ceramic
  { name: "Коронка тимчасова клінічна", price: "800 грн", value: 800, currency: 'грн', cat: 'ceramic' },
  { name: "Коронка тривалого носіння PMMA", price: "2 800 грн", value: 2800, currency: 'грн', cat: 'ceramic' },
  { name: "Коронка керамічна цирконієва", price: "215 €", value: 215, currency: '€', cat: 'ceramic' },
  { name: "Накладка керамічна", price: "275 €", value: 275, currency: '€', cat: 'ceramic' },
  { name: "Коронка керамічна цирконієва з нанесенням", price: "275 €", value: 275, currency: '€', cat: 'ceramic' },
  { name: "Вінір Emax-360", price: "350 €", value: 350, currency: '€', cat: 'ceramic' },
  { name: "Коронка керамічна Emax з нанесенням", price: "350 €", value: 350, currency: '€', cat: 'ceramic' },
  { name: "Коронка з опорою на імплант Emax (цементна фіксація)", price: "375 €", value: 375, currency: '€', cat: 'ceramic' },
  { name: "Коронка з опорою на імплант Emax (гвинтова фіксація)", price: "425 €", value: 425, currency: '€', cat: 'ceramic' },
  { name: "Вінір на рефракторі", price: "475 €", value: 475, currency: '€', cat: 'ceramic' },
  { name: "Фрезерована балка на основі PMMA (All on 4/6)", price: "900 €", value: 900, currency: '€', cat: 'ceramic' },
  { name: "Фрезерована балка на основі цирконію (All on 4/6)", price: "2 800 €", value: 2800, currency: '€', cat: 'ceramic' },
  // — implant
  { name: "Імплантація Osstem", price: "16 150 грн", value: 16150, currency: 'грн', note: "ціна зі знижкою -15%", cat: 'implant' },
  { name: "Імплантація Neodent", price: "23 800 грн", value: 23800, currency: 'грн', note: "ціна зі знижкою -15%", cat: 'implant' },
  { name: "Імплантація MegaGen", price: "27 200 грн", value: 27200, currency: 'грн', note: "ціна зі знижкою -15%", cat: 'implant' },
  { name: "Імплантація Straumann/Nobel Biocare", price: "35 700 грн", value: 35700, currency: 'грн', note: "ціна зі знижкою -15%", cat: 'implant' },
  // — surgery
  { name: "Видалення молочного зуба", price: "500 грн", value: 500, currency: 'грн', cat: 'surgery' },
  { name: "Видалення зуба", price: "1 150 грн", value: 1150, currency: 'грн', cat: 'surgery' },
  { name: "Видалення зуба в/щ просте", price: "2 000 грн", value: 2000, currency: 'грн', cat: 'surgery' },
  { name: "Видалення зуба в/щ складне", price: "2 500 грн", value: 2500, currency: 'грн', cat: 'surgery' },
  { name: "Видалення зуба н/щ просте", price: "2 600 грн", value: 2600, currency: 'грн', cat: 'surgery' },
  { name: "Видалення зуба н/щ складне", price: "3 200 грн", value: 3200, currency: 'грн', cat: 'surgery' },
  { name: "Кісткова пластика", price: "250 €", value: 250, currency: '€', cat: 'surgery' },
  { name: "Синус-ліфт", price: "400 €", value: 400, currency: '€', cat: 'surgery' },
  // — ortho
  { name: "Корекція брекет-системи", price: "500 грн", value: 500, currency: 'грн', cat: 'ortho' },
  { name: "Заміна дуги", price: "800 грн", value: 800, currency: 'грн', cat: 'ortho' },
  { name: "Ретейнер", price: "1 400 грн", value: 1400, currency: 'грн', cat: 'ortho' },
  { name: "Капа ретенційна", price: "2 000 грн", value: 2000, currency: 'грн', cat: 'ortho' },
  { name: "Капа при бруксизмі", price: "3 200 грн", value: 3200, currency: 'грн', cat: 'ortho' },
  { name: "Капа Invisalign", price: "3 300 грн", value: 3300, currency: 'грн', cat: 'ortho' },
  { name: "Мікроімплант", price: "3 500 грн", value: 3500, currency: 'грн', cat: 'ortho' },
  { name: "Апарат Marco Rossa", price: "8 000 грн", value: 8000, currency: 'грн', cat: 'ortho' },
  { name: "Металева брекет-система на резинках", price: "20 000 грн", value: 20000, currency: 'грн', cat: 'ortho' },
  { name: "Металева брекет-система самолігуюча", price: "25 000 грн", value: 25000, currency: 'грн', cat: 'ortho' },
  { name: "Керамічна брекет-система GS", price: "30 000 грн", value: 30000, currency: 'грн', cat: 'ortho' },
  { name: "Керамічна самолігуюча система", price: "40 000 грн", value: 40000, currency: 'грн', cat: 'ortho' },
  // — hygiene
  { name: "Щітка зубна Curasept", price: "275 грн", value: 275, currency: 'грн', cat: 'hygiene' },
  { name: "Ополіскувач MFT з хлоракседином 0,02%", price: "300 грн", value: 300, currency: 'грн', cat: 'hygiene' },
  { name: "Додатковий стік KaVo", price: "350 грн", value: 350, currency: 'грн', cat: 'hygiene' },
  { name: "Паста зубна Curasept", price: "375 грн", value: 375, currency: 'грн', cat: 'hygiene' },
  { name: "Паста зубна Curasept Whitening", price: "950 грн", value: 950, currency: 'грн', cat: 'hygiene' },
  { name: "Профілактична гігієна (дитяча)", price: "1 100 грн", value: 1100, currency: 'грн', cat: 'hygiene' },
  { name: "Профілактична гігієна", price: "1 900 грн", value: 1900, currency: 'грн', cat: 'hygiene' },
  { name: "Профілактична гігієна (ускладнена)", price: "2 800 грн", value: 2800, currency: 'грн', cat: 'hygiene' },
  { name: "Відбілювання Beyond Soft 25-36%", price: "6 800 грн", value: 6800, currency: 'грн', cat: 'hygiene' },
  { name: "Відбілювання Beyond Bright 44% (капи + гель)", price: "20 000 грн", value: 20000, currency: 'грн', cat: 'hygiene' },
  // — extra
  { name: "Аплікаційне знеболення", price: "150 грн", value: 150, currency: 'грн', cat: 'extra' },
  { name: "Анестезія місцева", price: "200 грн", value: 200, currency: 'грн', cat: 'extra' },
  { name: "Ізоляція робочого поля (Кофердам/Optragate)", price: "250 грн", value: 250, currency: 'грн', cat: 'extra' },
  { name: "Фіксація ортопедичної конструкції (тимчасова)", price: "300 грн", value: 300, currency: 'грн', cat: 'extra' },
  { name: "Зняття відбитків C-силікон", price: "550 грн", value: 550, currency: 'грн', cat: 'extra' },
  { name: "Реєстрат прикусу", price: "550 грн", value: 550, currency: 'грн', cat: 'extra' },
  { name: "Зняття відбитків асилікон", price: "800 грн", value: 800, currency: 'грн', cat: 'extra' },
  { name: "Фіксація ортопедичної конструкції (постійна)", price: "850 грн", value: 850, currency: 'грн', cat: 'extra' },
];

export const byCat = (cats: PriceCat[]) => prices.filter((p) => cats.includes(p.cat));

/** Мінімальна ціна в гривнях серед позицій категорій (для «від …») */
export const minUah = (cats: PriceCat[]) => {
  const v = byCat(cats).filter((p) => p.currency === 'грн').map((p) => p.value);
  return v.length ? Math.min(...v) : null;
};

export const fmt = (n: number) => n.toLocaleString('uk-UA').replace(/\u00a0/g, ' ');
