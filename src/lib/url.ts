/** Додає base-path (для деплою в підпапку, напр. GitHub Pages) до внутрішніх посилань */
export const url = (path = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|tel:|mailto:|viber:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : '/' + path;
  return base + p;
};
