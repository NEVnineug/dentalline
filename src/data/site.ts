// Єдине джерело контактних даних клініки (взято з оригінального сайту dentalline.if.ua)
export const site = {
  name: 'Dental Line',
  legalName: 'Стоматологічна клініка Dental Line',
  tagline: 'Професійна стоматологія в Івано-Франківську',
  city: 'Івано-Франківськ',
  address: 'вулиця Івасюка, 78',
  addressFull: 'Івано-Франківськ, вулиця Івасюка, 78',
  founded: 2020,
  phones: [
    { display: '(096) 005 02 05', href: 'tel:+380960050205', e164: '+380960050205' },
    { display: '(099) 009 02 01', href: 'tel:+380990090201', e164: '+380990090201' },
  ],
  hours: [
    { days: 'Пн – Пт', time: '9:00 – 20:00' },
    { days: 'Субота', time: '9:00 – 15:00' },
    { days: 'Неділя', time: 'вихідний' },
  ],
  // schema.org openingHours
  openingHoursSpec: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
    { dayOfWeek: ['Saturday'], opens: '09:00', closes: '15:00' },
  ],
  social: {
    viber: 'viber://chat?number=%2B380960050205',
    telegram: 'https://t.me/DentalLine1',
    instagram: 'https://www.instagram.com/dentalline__/',
    facebook:
      'https://www.facebook.com/p/%D0%A6%D0%B5%D0%BD%D1%82%D1%80-%D0%A1%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D1%96%D1%96%CC%88-Dental-Line-100063838491588/',
  },
  map: {
    embed:
      'https://maps.google.com/maps?q=%D0%A6%D0%B5%D0%BD%D1%82%D1%80%20%D1%81%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D1%96%D1%97%20Dental%20Line&t=m&z=15&output=embed&iwloc=near',
    link: 'https://www.google.com/maps/search/?api=1&query=%D0%A6%D0%B5%D0%BD%D1%82%D1%80+%D1%81%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D1%96%D1%97+Dental+Line+%D0%86%D0%B2%D0%B0%D1%81%D1%8E%D0%BA%D0%B0+78',
  },
  // Рейтинг з віджета Google-відгуків на оригінальному сайті: «Відмінно», 5 зірок, 95 відгуків
  rating: { label: 'Відмінно', stars: 5, count: 95, source: 'Google' },
  headDoctor: 'Богдан Чут',

  /**
   * Куди відправляти заявки з форм.
   * Вкажіть URL обробника (наприклад, Formspree, Make/Zapier webhook або власний endpoint,
   * що пересилає заявку в Telegram/CRM). Дані надсилаються POST-запитом у форматі JSON:
   * { name, phone, service, message, page }.
   * Якщо порожньо — після заповнення форми користувачу пропонується надіслати заявку
   * у Viber / Telegram або зателефонувати (текст заявки копіюється автоматично).
   */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
};

export type Site = typeof site;
