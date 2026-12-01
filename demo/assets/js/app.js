/* Medviber – shared UI helpers (tabs, modals, dropdowns, toasts, tooltips, formatting) */
window.MV = window.MV || {};

(function (MV) {
  const readyFns = [];
  MV.ready = (fn) => readyFns.push(fn);
  MV.$ = (s, r = document) => r.querySelector(s);
  MV.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  MV.icons = () => window.lucide && window.lucide.createIcons();
  MV.param = (k) => new URLSearchParams(location.search).get(k);

  /* ---------- Formatting ---------- */
  MV.inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
  MV.inrShort = (n) => {
    const trim = (x) => x.toFixed(2).replace(/\.?0+$/, '');
    if (n >= 1e7) return '₹' + trim(n / 1e7) + ' Cr';
    if (n >= 1e5) return '₹' + trim(n / 1e5) + ' L';
    if (n >= 1e3) return '₹' + trim(n / 1e3) + 'K';
    return '₹' + n;
  };
  MV.date = (s, withYear = true) =>
    new Date(s + 'T00:00:00').toLocaleDateString('en-IN', withYear ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
  MV.daysFromToday = (s) => {
    const t = new Date(MV.TODAY); t.setHours(0, 0, 0, 0);
    return Math.round((new Date(s + 'T00:00:00') - t) / 86400000);
  };
  MV.dueLabel = (s) => {
    const d = MV.daysFromToday(s);
    if (d < 0) return `<span class="whitespace-nowrap text-rose-600 font-medium">${-d}d overdue</span>`;
    if (d === 0) return `<span class="whitespace-nowrap text-amber-600 font-medium">Due today</span>`;
    if (d === 1) return `<span class="whitespace-nowrap text-amber-600 font-medium">Tomorrow</span>`;
    if (d <= 7) return `<span class="whitespace-nowrap text-slate-700">In ${d} days</span>`;
    return `<span class="text-slate-500">${MV.date(s, false)}</span>`;
  };
  MV.initials = (name) =>
    name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  /* ---------- Badges ---------- */
  const TONES = {
    slate: ['bg-slate-100 text-slate-700 ring-slate-500/15', 'bg-slate-400'],
    blue: ['bg-blue-50 text-blue-700 ring-blue-600/15', 'bg-blue-500'],
    sky: ['bg-sky-50 text-sky-700 ring-sky-600/15', 'bg-sky-500'],
    violet: ['bg-violet-50 text-violet-700 ring-violet-600/15', 'bg-violet-500'],
    amber: ['bg-amber-50 text-amber-800 ring-amber-600/20', 'bg-amber-500'],
    orange: ['bg-orange-50 text-orange-700 ring-orange-600/20', 'bg-orange-500'],
    green: ['bg-emerald-50 text-emerald-700 ring-emerald-600/15', 'bg-emerald-500'],
    red: ['bg-rose-50 text-rose-700 ring-rose-600/15', 'bg-rose-500'],
    brand: ['bg-brand-50 text-brand-700 ring-brand-600/20', 'bg-brand-500'],
  };
  MV.TONES = TONES;
  const STATUS_TONE = {
    'New': 'blue', 'In production': 'amber', 'Ready': 'violet', 'Sent': 'sky', 'Viewed': 'blue',
    'Approved': 'green', 'Changes requested': 'orange', 'Rejected': 'red',
    'Draft': 'slate', 'Negotiating': 'amber', 'Accepted': 'green', 'Expired': 'slate',
    'Paid': 'green', 'Pending': 'amber', 'Overdue': 'red', 'Raised': 'blue',
    'On track': 'green', 'At risk': 'amber', 'Delayed': 'red', 'Completed': 'slate',
    'High': 'red', 'Medium': 'amber', 'Low': 'slate',
    'Active': 'green', 'Inactive': 'slate',
    'inquiry': 'blue', 'demo': 'violet', 'proposal': 'amber', 'confirmed': 'green',
  };
  MV.tone = (label) => STATUS_TONE[label] || 'slate';
  MV.badge = (label, tone, extra = '') => {
    const [cls, dot] = TONES[tone || MV.tone(label)] || TONES.slate;
    return `<span class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cls} ${extra}"><span class="h-1.5 w-1.5 rounded-full ${dot}"></span>${label}</span>`;
  };
  MV.stageBadge = (stageId) => {
    const s = MV.salesStages.find((x) => x.id === stageId);
    return MV.badge(s ? s.short : stageId, s ? s.tone : 'slate');
  };
  MV.iconChip = (icon, tone = 'slate', size = 'h-9 w-9') => {
    const [cls] = TONES[tone] || TONES.slate;
    return `<span class="grid ${size} shrink-0 place-items-center rounded-lg ring-1 ring-inset ${cls}"><i data-lucide="${icon}" class="h-4 w-4"></i></span>`;
  };

  /* ---------- Avatars ---------- */
  MV.avatar = (id, size = 'h-8 w-8 text-xs', extra = '') => {
    const m = typeof id === 'object' ? id : MV.member(id);
    if (!m) return '';
    return `<span title="${m.name}" class="inline-grid ${size} shrink-0 place-items-center rounded-full ${m.color} font-semibold text-white ${extra}">${MV.initials(m.name)}</span>`;
  };
  MV.avatarStack = (ids, size = 'h-7 w-7 text-[10px]', max = 4) => {
    const shown = ids.slice(0, max).map((id) => MV.avatar(id, size, 'ring-2 ring-white')).join('');
    const more = ids.length > max ? `<span class="inline-grid ${size} place-items-center rounded-full bg-slate-100 font-semibold text-slate-600 ring-2 ring-white">+${ids.length - max}</span>` : '';
    return `<div class="flex -space-x-2">${shown}${more}</div>`;
  };
  MV.orgLogo = (name, color = 'bg-slate-700', size = 'h-10 w-10 text-sm') =>
    `<span class="grid ${size} shrink-0 place-items-center rounded-xl ${color} font-semibold text-white shadow-sm">${MV.initials(name)}</span>`;

  /* ---------- Video thumbnail ---------- */
  MV.thumb = (themeIdx = 0, opts = {}) => {
    const t = MV.themes[themeIdx % MV.themes.length];
    const { watermark = true, duration = '', label = '', play = true, rounded = 'rounded-xl', size = 'md' } = opts;
    const iconSize = size === 'lg' ? 'h-20 w-20' : size === 'sm' ? 'h-7 w-7' : 'h-12 w-12';
    const playSize = size === 'lg' ? 'h-16 w-16' : size === 'sm' ? 'h-7 w-7' : 'h-11 w-11';
    return `
      <div class="mv-thumb relative aspect-video overflow-hidden ${rounded} bg-gradient-to-br ${t.g} ${watermark ? 'mv-watermark' : ''}">
        <div class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
        <div class="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-black/20 blur-2xl"></div>
        <div class="absolute inset-0 grid place-items-center">
          <i data-lucide="${t.icon}" class="${iconSize} text-white/25" stroke-width="1.25"></i>
        </div>
        ${play ? `<div class="absolute inset-0 grid place-items-center"><span class="mv-play grid ${playSize} place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition"><i data-lucide="play" class="${size === 'sm' ? 'h-3 w-3' : 'h-5 w-5'} translate-x-px fill-current"></i></span></div>` : ''}
        ${label ? `<span class="absolute left-2 top-2 rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">${label}</span>` : ''}
        ${duration ? `<span class="absolute bottom-2 right-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">${duration}</span>` : ''}
      </div>`;
  };

  /* ---------- Toasts ---------- */
  MV.toast = (msg, tone = 'green') => {
    let wrap = MV.$('#mv-toasts');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'mv-toasts';
      wrap.className = 'fixed bottom-4 right-4 z-[80] flex flex-col gap-2';
      document.body.appendChild(wrap);
    }
    const icon = { green: 'circle-check', red: 'circle-x', amber: 'triangle-alert', blue: 'info', brand: 'circle-check' }[tone] || 'info';
    const color = { green: 'text-emerald-500', red: 'text-rose-500', amber: 'text-amber-500', blue: 'text-blue-500', brand: 'text-brand-500' }[tone] || 'text-blue-500';
    const el = document.createElement('div');
    el.className = 'mv-toast flex min-w-[260px] max-w-sm items-start gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-pop';
    el.innerHTML = `<i data-lucide="${icon}" class="mt-0.5 h-4 w-4 shrink-0 ${color}"></i><div class="flex-1">${msg}</div>`;
    wrap.appendChild(el);
    MV.icons();
    setTimeout(() => { el.classList.add('mv-toast-out'); setTimeout(() => el.remove(), 250); }, 2800);
  };

  /* ---------- Modals & drawers ---------- */
  MV.openModal = (id) => {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    requestAnimationFrame(() => m.classList.add('is-open'));
    const f = m.querySelector('input, textarea, select');
    if (f) setTimeout(() => f.focus(), 120);
  };
  MV.closeModal = (m) => {
    if (typeof m === 'string') m = document.getElementById(m);
    if (!m) return;
    m.classList.remove('is-open');
    setTimeout(() => { m.classList.add('hidden'); document.body.classList.remove('overflow-hidden'); }, 180);
  };

  /* ---------- Global event delegation ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;

    const open = t.closest('[data-open-modal]');
    if (open) { e.preventDefault(); MV.openModal(open.dataset.openModal); return; }

    const close = t.closest('[data-close]');
    if (close) { e.preventDefault(); MV.closeModal(close.closest('.mv-modal')); return; }

    const tab = t.closest('[data-tab]');
    if (tab) {
      const group = tab.dataset.group || 'main';
      MV.$$(`[data-tab][data-group="${group}"]`).forEach((b) => b.setAttribute('aria-selected', b === tab ? 'true' : 'false'));
      MV.$$(`[data-panel][data-group="${group}"]`).forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== tab.dataset.tab));
      return;
    }

    const copy = t.closest('[data-copy]');
    if (copy) {
      e.preventDefault();
      const text = copy.dataset.copy;
      try { navigator.clipboard && navigator.clipboard.writeText(text); } catch (_) {}
      MV.toast(copy.dataset.copyMsg || 'Link copied to clipboard', 'brand');
      return;
    }

    const seg = t.closest('.mv-seg > button, [data-pills] > button');
    if (seg) Array.from(seg.parentElement.children).forEach((b) => b.setAttribute('aria-selected', b === seg ? 'true' : 'false'));

    const sw = t.closest('.mv-switch');
    if (sw) sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') === 'true' ? 'false' : 'true');

    const toastBtn = t.closest('[data-toast]');
    if (toastBtn) { MV.toast(toastBtn.dataset.toast, toastBtn.dataset.toastTone || 'green'); }

    const ddBtn = t.closest('[data-dropdown-btn]');
    MV.$$('[data-dropdown-menu]').forEach((menu) => {
      const owner = menu.closest('[data-dropdown]');
      if (ddBtn && owner && owner.contains(ddBtn)) {
        menu.classList.toggle('hidden');
        // Menus inside scrollable tables float above the clipping container
        if (!menu.classList.contains('hidden') && menu.closest('.overflow-x-auto')) {
          const r = ddBtn.getBoundingClientRect();
          menu.style.position = 'fixed';
          menu.style.top = r.bottom + 4 + 'px';
          menu.style.left = Math.max(8, r.right - menu.offsetWidth) + 'px';
          menu.style.right = 'auto';
          if (r.bottom + menu.offsetHeight > window.innerHeight - 8) menu.style.top = r.top - menu.offsetHeight - 4 + 'px';
        }
      }
      else if (!menu.contains(t) || t.closest('a, button')) menu.classList.add('hidden');
    });
  });

  window.addEventListener('scroll', () => {
    MV.$$('[data-dropdown-menu]').forEach((m) => { if (m.style.position === 'fixed') m.classList.add('hidden'); });
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      MV.$$('.mv-modal.is-open').forEach((m) => MV.closeModal(m));
      MV.$$('[data-dropdown-menu]').forEach((m) => m.classList.add('hidden'));
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      const s = MV.$('#global-search');
      if (s) { e.preventDefault(); s.focus(); }
    }
  });

  /* ---------- Chart tooltip ([data-tip]) ---------- */
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest('[data-tip]');
    let tip = MV.$('#mv-tip');
    if (!el) { if (tip) tip.classList.add('hidden'); return; }
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'mv-tip';
      tip.className = 'pointer-events-none fixed z-[90] rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs text-white shadow-pop';
      document.body.appendChild(tip);
    }
    tip.innerHTML = el.dataset.tip;
    tip.classList.remove('hidden');
  });
  document.addEventListener('mousemove', (e) => {
    const tip = MV.$('#mv-tip');
    if (tip && !tip.classList.contains('hidden')) {
      tip.style.left = Math.min(e.clientX + 12, window.innerWidth - tip.offsetWidth - 8) + 'px';
      tip.style.top = e.clientY - tip.offsetHeight - 10 + 'px';
    }
  });

  /* ---------- Modal markup helper ---------- */
  MV.modal = ({ id, title, subtitle = '', body, footer, width = 'max-w-lg' }) => `
    <div id="${id}" class="mv-modal hidden fixed inset-0 z-[70] overflow-y-auto" role="dialog" aria-modal="true">
      <div class="mv-backdrop fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]" data-close></div>
      <div class="relative flex min-h-full items-end justify-center p-4 sm:items-center">
        <div class="mv-panel relative w-full ${width} rounded-2xl bg-white shadow-pop ring-1 ring-slate-900/5">
          <div class="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
            <div>
              <h3 class="text-base font-semibold text-slate-900">${title}</h3>
              ${subtitle ? `<p class="mt-0.5 text-sm text-slate-500">${subtitle}</p>` : ''}
            </div>
            <button class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600" data-close aria-label="Close"><i data-lucide="x" class="h-4 w-4"></i></button>
          </div>
          <div class="px-6 py-5">${body}</div>
          ${footer ? `<div class="flex items-center justify-end gap-2 rounded-b-2xl border-t border-slate-100 bg-slate-50/60 px-6 py-3">${footer}</div>` : ''}
        </div>
      </div>
    </div>`;
  MV.mountModal = (html) => { document.body.insertAdjacentHTML('beforeend', html); };

  /* Form field helpers */
  MV.field = (label, input, hint = '') =>
    `<label class="block"><span class="mb-1.5 block text-sm font-medium text-slate-700">${label}</span>${input}${hint ? `<span class="mt-1 block text-xs text-slate-500">${hint}</span>` : ''}</label>`;
  MV.input = (attrs = '') => `<input ${attrs} class="mv-input" />`;
  MV.select = (opts, attrs = '') => `<select ${attrs} class="mv-input">${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
  MV.textarea = (attrs = '', rows = 3) => `<textarea rows="${rows}" ${attrs} class="mv-input resize-none"></textarea>`;
  MV.uploader = (text = 'Drop video file here or <span class="text-brand-700 font-medium">browse</span>', hint = 'MP4, MOV up to 2 GB · uploaded to S3') => `
    <div class="mv-drop flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center transition hover:border-brand-300 hover:bg-brand-50/40">
      <span class="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-slate-200"><i data-lucide="cloud-upload" class="h-5 w-5"></i></span>
      <p class="mt-2 text-sm text-slate-600">${text}</p>
      <p class="mt-0.5 text-xs text-slate-400">${hint}</p>
    </div>`;

  /* Buttons (class strings) */
  MV.btn = {
    primary: 'inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
    secondary: 'inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50',
    ghost: 'inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900',
    danger: 'inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700',
    icon: 'inline-grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800',
  };

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    if (MV.renderLayout) MV.renderLayout();
    readyFns.forEach((fn) => { try { fn(); } catch (err) { console.error(err); } });
    MV.icons();
    document.body.classList.add('mv-loaded');
  });
})(window.MV);
