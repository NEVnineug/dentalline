/* Dental Line — клієнтська логіка (vanilla, без залежностей) */

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header scroll state ---------- */
const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Mega menu ---------- */
$$('[data-drop]').forEach((drop) => {
  const btn = $<HTMLButtonElement>('[data-drop-btn]', drop)!;
  let t: number | undefined;
  const set = (open: boolean) => {
    drop.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (canHover) {
    drop.addEventListener('mouseenter', () => { clearTimeout(t); set(true); });
    drop.addEventListener('mouseleave', () => { t = window.setTimeout(() => set(false), 160); });
  }
  btn.addEventListener('click', () => set(!drop.classList.contains('is-open')));
  drop.addEventListener('focusout', (e) => {
    if (!drop.contains(e.relatedTarget as Node)) set(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drop.classList.contains('is-open')) { set(false); btn.focus(); } });
  document.addEventListener('click', (e) => { if (!drop.contains(e.target as Node)) set(false); });
});

/* ---------- Mobile menu ---------- */
const menu = $('[data-menu]');
const menuBtn = $<HTMLButtonElement>('[data-menu-btn]');
const setMenu = (open: boolean) => {
  if (!menu || !menuBtn) return;
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  root.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn?.addEventListener('click', () => setMenu(menu!.hidden));
$$('a', menu ?? document.createElement('div')).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false); });
window.matchMedia('(min-width: 1061px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* ---------- Opening hours status (Europe/Kyiv) ---------- */
(() => {
  const els = $$('[data-open-status]');
  if (!els.length) return;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const mins = h * 60 + m;
  const sched: Record<string, [number, number] | null> = {
    Mon: [540, 1200], Tue: [540, 1200], Wed: [540, 1200], Thu: [540, 1200], Fri: [540, 1200], Sat: [540, 900], Sun: null,
  };
  const order = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = sched[wd];
  let state = 'closed';
  let text = '';
  const fmt = (x: number) => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
  if (today && mins >= today[0] && mins < today[1]) {
    state = 'open';
    text = `Відчинено до ${fmt(today[1])}`;
  } else if (today && mins < today[0]) {
    text = `Відчиняємось о ${fmt(today[0])}`;
  } else {
    let i = order.indexOf(wd);
    for (let k = 1; k <= 7; k++) {
      const d = order[(i + k) % 7];
      if (sched[d]) {
        text = k === 1 ? `Відчинимось завтра о ${fmt(sched[d]![0])}` : `Відчинимось у понеділок о ${fmt(sched[d]![0])}`;
        break;
      }
    }
  }
  els.forEach((el) => {
    el.dataset.state = state;
    const span = el.querySelector('span');
    if (span) span.textContent = text;
  });
})();

/* ---------- Booking dialog ---------- */
const dialog = $<HTMLDialogElement>('[data-booking]');
let lastFocus: HTMLElement | null = null;
const openBooking = (service?: string, message?: string) => {
  if (!dialog) return;
  const form = $<HTMLFormElement>('form', dialog)!;
  resetForm(form);
  const sel = $<HTMLSelectElement>('[data-service-select]', dialog);
  const pageService = document.body.dataset.service;
  if (sel) sel.value = service ?? pageService ?? '';
  const msg = $<HTMLTextAreaElement>('textarea', dialog);
  if (msg) msg.value = message ?? '';
  lastFocus = document.activeElement as HTMLElement;
  setMenu(false);
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => $<HTMLInputElement>('input[name=name]', dialog)?.focus(), 60);
};
const closeBooking = () => dialog?.close();
dialog?.addEventListener('close', () => {
  document.body.style.overflow = '';
  lastFocus?.focus?.();
});
dialog?.addEventListener('click', (e) => { if (e.target === dialog) closeBooking(); });
$$('[data-close]', dialog ?? document).forEach((b) => b.addEventListener('click', closeBooking));
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-book]');
  if (!t) return;
  e.preventDefault();
  openBooking(t.dataset.book || undefined, t.dataset.bookMsg || undefined);
});

/* ---------- Phone (+38 0XX XXX XX XX) ----------
   Вільне введення в будь-якому звичному форматі (067…, +380…, 80…),
   нормалізація та форматування — при виході з поля і перед відправкою. */
const localPhone = (raw: string) => {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('380')) d = d.slice(2);
  else if (d.startsWith('80')) d = d.slice(1);
  d = d.replace(/^0+/, '0');
  if (d.length === 9 && d[0] !== '0') d = '0' + d;
  return d;
};
const formatPhone = (raw: string) => {
  const d = localPhone(raw);
  if (d.length !== 10 || d[0] !== '0') return raw.trim();
  return `+38 (${d.slice(0, 3)}) ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8, 10)}`;
};
const phoneDigits = (v: string) => v.replace(/\D/g, '');
$$<HTMLInputElement>('[data-phone]').forEach((inp) => {
  inp.addEventListener('input', () => {
    const clean = inp.value.replace(/[^\d+()\s-]/g, '');
    if (clean !== inp.value) inp.value = clean;
  });
  inp.addEventListener('blur', () => { inp.value = formatPhone(inp.value); });
});

/* ---------- Lead forms ---------- */
const serviceLabel = (form: HTMLFormElement, key: string) =>
  $$<HTMLOptionElement>('[data-service-select] option', form).find((o) => o.value === key)?.textContent?.trim() || 'Консультація';

function resetForm(form: HTMLFormElement) {
  form.reset();
  $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
  const done = $('[data-done]', form);
  const fb = $('[data-fallback]', form);
  if (done) done.hidden = true;
  if (fb) fb.hidden = true;
}

const validate = (form: HTMLFormElement) => {
  let ok = true;
  const name = $<HTMLInputElement>('input[name=name]', form)!;
  const phone = $<HTMLInputElement>('input[name=phone]', form)!;
  const nameOk = name.value.trim().length >= 2;
  phone.value = formatPhone(phone.value);
  const digits = phoneDigits(phone.value);
  const phoneOk = digits.length === 12 && digits.startsWith('380');
  name.closest('.field')!.classList.toggle('is-invalid', !nameOk);
  phone.closest('.field')!.classList.toggle('is-invalid', !phoneOk);
  name.setAttribute('aria-invalid', String(!nameOk));
  phone.setAttribute('aria-invalid', String(!phoneOk));
  if (!nameOk) { name.focus(); ok = false; } else if (!phoneOk) { phone.focus(); ok = false; }
  return ok;
};

$$<HTMLFormElement>('[data-lead-form]').forEach((form) => {
  $$<HTMLInputElement>('input', form).forEach((i) =>
    i.addEventListener('input', () => {
      const f = i.closest('.field');
      if (f?.classList.contains('is-invalid')) f.classList.remove('is-invalid');
    }),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (($<HTMLInputElement>('input[name=website]', form)?.value ?? '') !== '') return; // honeypot
    if (!validate(form)) return;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get('name') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      service: serviceLabel(form, String(fd.get('service') ?? '')),
      message: String(fd.get('message') ?? '').trim(),
      page: document.title,
      url: location.href,
      source: form.dataset.source ?? 'site',
    };
    const btn = $<HTMLButtonElement>('button[type=submit]', form)!;
    const endpoint = document.body.dataset.endpoint;
    btn.setAttribute('aria-busy', 'true');

    const showDone = () => {
      const done = $<HTMLElement>('[data-done]', form)!;
      const title = $('[data-done-title]', done);
      if (title) title.textContent = `Дякуємо, ${data.name}! Заявку отримано`;
      done.hidden = false;
      done.focus();
      window.dispatchEvent(new CustomEvent('lead:submitted', { detail: data }));
      // Аналітика (якщо підключено GTM / GA4)
      (window as any).dataLayer?.push?.({ event: 'generate_lead', form_source: data.source, service: data.service });
    };
    const showFallback = async () => {
      const text = `Запис на прийом\nІм’я: ${data.name}\nТелефон: ${data.phone}\nПослуга: ${data.service}${data.message ? `\nКоментар: ${data.message}` : ''}`;
      try { await navigator.clipboard.writeText(text); } catch {}
      const fb = $<HTMLElement>('[data-fallback]', form)!;
      $('[data-fb-text]', fb)!.textContent = text;
      const vb = $<HTMLAnchorElement>('[data-fb-viber]', fb);
      if (vb) vb.href = `viber://chat?number=%2B380960050205&draft=${encodeURIComponent(text)}`;
      fb.hidden = false;
      fb.focus();
    };

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        showDone();
      } else {
        await showFallback();
      }
    } catch {
      await showFallback();
    } finally {
      btn.removeAttribute('aria-busy');
    }
  });
});

/* ---------- Reveal on scroll ---------- */
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  $$('[data-reveal]').forEach((el) => io.observe(el));
} else {
  $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
}

/* ---------- Before / after compare ---------- */
$$('[data-compare]').forEach((cmp) => {
  const range = $<HTMLInputElement>('input[type=range]', cmp)!;
  const set = (v: number) => cmp.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => set(Number(range.value)));
  set(Number(range.value));
  // Підказка-рух при першій появі
  if (!reduceMotion && 'IntersectionObserver' in window && cmp.hasAttribute('data-hint')) {
    const o = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      let t0: number | null = null;
      const anim = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min((t - t0) / 1400, 1);
        const v = 50 + Math.sin(p * Math.PI * 2) * 14 * (1 - p);
        set(v);
        range.value = String(v);
        if (p < 1) requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
    }, { threshold: 0.6 });
    o.observe(cmp);
  }
});

/* ---------- Horizontal scrollers with arrows ---------- */
$$('[data-scroller]').forEach((wrap) => {
  const track = $<HTMLElement>('[data-track]', wrap)!;
  const prev = $<HTMLButtonElement>('[data-prev]', wrap);
  const next = $<HTMLButtonElement>('[data-next]', wrap);
  const step = () => {
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '20');
    return first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
  };
  const update = () => {
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});

/* ---------- Tabs (case showcase) ---------- */
$$('[data-tabs]').forEach((tabs) => {
  const btns = $$<HTMLButtonElement>('[role=tab]', tabs);
  const panels = $$<HTMLElement>('[role=tabpanel]', tabs);
  const activate = (i: number, focus = false) => {
    btns.forEach((b, k) => {
      const on = k === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    if (focus) btns[i].focus();
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => activate(i));
    b.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (dir) { e.preventDefault(); activate((i + dir + btns.length) % btns.length, true); }
    });
  });
});

/* ---------- Filters (portfolio) ---------- */
$$('[data-filter]').forEach((wrap) => {
  const btns = $$<HTMLButtonElement>('[data-filter-btn]', wrap);
  const items = $$<HTMLElement>('[data-cats]');
  const empty = $('[data-filter-empty]');
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      const v = b.dataset.filterBtn!;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let shown = 0;
      items.forEach((it) => {
        const on = v === 'all' || it.dataset.cats!.split(' ').includes(v);
        it.hidden = !on;
        if (on) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      const u = new URL(location.href);
      if (v === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', v);
      history.replaceState(null, '', u);
    }),
  );
  const initial = new URL(location.href).searchParams.get('cat');
  if (initial) btns.find((b) => b.dataset.filterBtn === initial)?.click();
});

/* ---------- Price list: search + category nav ---------- */
(() => {
  const box = $('[data-price]');
  if (!box) return;
  const input = $<HTMLInputElement>('[data-price-search]', box);
  const groups = $$<HTMLElement>('[data-price-group]', box);
  const empty = $('[data-price-empty]', box);
  const clear = $<HTMLButtonElement>('[data-price-clear]', box);
  const norm = (s: string) => s.toLowerCase().replace(/[’'ʼ`]/g, '').replace(/\s+/g, ' ').trim();
  input?.addEventListener('input', () => {
    const q = norm(input.value);
    let total = 0;
    groups.forEach((g) => {
      let n = 0;
      $$<HTMLElement>('[data-price-row]', g).forEach((r) => {
        const on = !q || norm(r.dataset.name!).includes(q);
        r.hidden = !on;
        if (on) n++;
      });
      g.hidden = n === 0;
      total += n;
    });
    if (empty) empty.hidden = total > 0;
    if (clear) clear.hidden = !q;
  });
  clear?.addEventListener('click', () => { input!.value = ''; input!.dispatchEvent(new Event('input')); input!.focus(); });

  // Підсвітка активної категорії у навігації
  const links = $$<HTMLAnchorElement>('[data-price-nav] a');
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]));
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.removeAttribute('aria-current'));
          const a = map.get(en.target.id);
          if (a) {
            a.setAttribute('aria-current', 'true');
            a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
          }
        }
      }),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    groups.forEach((g) => io.observe(g));
  }
})();

/* ---------- Lightbox (case gallery) ---------- */
(() => {
  const lb = $<HTMLDialogElement>('[data-lightbox]');
  if (!lb) return;
  const img = $<HTMLImageElement>('img', lb)!;
  const items = $$<HTMLAnchorElement>('[data-lb-item]');
  const counter = $('[data-lb-count]', lb);
  let idx = 0;
  const show = (i: number) => {
    idx = (i + items.length) % items.length;
    img.src = items[idx].href;
    img.alt = items[idx].dataset.alt ?? '';
    if (counter) counter.textContent = `${idx + 1} / ${items.length}`;
  };
  items.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); show(i); lb.showModal(); }));
  $('[data-lb-prev]', lb)?.addEventListener('click', () => show(idx - 1));
  $('[data-lb-next]', lb)?.addEventListener('click', () => show(idx + 1));
  $('[data-lb-close]', lb)?.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
})();

/* ---------- Video: play only when visible ---------- */
$$<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
  if (reduceMotion) { v.removeAttribute('autoplay'); v.pause(); return; }
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.2 });
  io.observe(v);
});
