/* Medviber – shared app shell (sidebar + topbar) */
window.MV = window.MV || {};

(function (MV) {
  const NAV = [
    { section: 'Overview' },
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: 'dashboard.html' },
    { section: 'Sales pipeline' },
    { id: 'leads', label: 'Leads', icon: 'inbox', href: 'leads.html', count: () => MV.leads.filter((l) => l.stage !== 'confirmed').length },
    { id: 'demos', label: 'Demo Videos', icon: 'clapperboard', href: 'demos.html', count: () => MV.demos.filter((d) => ['In production', 'Ready'].includes(d.status)).length, hot: true },
    { id: 'proposals', label: 'Proposals', icon: 'file-text', href: 'proposals.html' },
    { section: 'Delivery' },
    { id: 'projects', label: 'Projects', icon: 'folder-kanban', href: 'projects.html', count: () => MV.projects.filter((p) => p.stage < 5).length },
    { id: 'invoices', label: 'Invoices', icon: 'receipt-indian-rupee', href: 'invoices.html' },
    { id: 'clients', label: 'Clients', icon: 'building-2', href: 'clients.html' },
    { section: 'Workspace' },
    { id: 'team', label: 'Team', icon: 'users', href: 'team.html' },
    { id: 'settings', label: 'Settings', icon: 'settings', href: 'settings.html' },
  ];

  const CRUMB = {
    dashboard: ['Overview', 'Dashboard'],
    leads: ['Sales pipeline', 'Leads'],
    'lead-detail': ['Sales pipeline', 'Leads', 'Lead details'],
    demos: ['Sales pipeline', 'Demo Videos'],
    proposals: ['Sales pipeline', 'Proposals'],
    projects: ['Delivery', 'Projects'],
    'project-detail': ['Delivery', 'Projects', 'Project details'],
    invoices: ['Delivery', 'Invoices'],
    clients: ['Delivery', 'Clients'],
    team: ['Workspace', 'Team'],
    settings: ['Workspace', 'Settings'],
  };
  const ACTIVE_ALIAS = { 'lead-detail': 'leads', 'project-detail': 'projects' };

  MV.logo = (dark = false) => `
    <a href="dashboard.html" class="flex items-center gap-2.5">
      <span class="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-sm shadow-brand-700/30">
        <i data-lucide="play" class="h-4 w-4 translate-x-px fill-white text-white"></i>
        <span class="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 ${dark ? 'border-slate-900' : 'border-white'} bg-rose-400"></span>
      </span>
      <span class="leading-tight">
        <span class="block text-[15px] font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}">Medviber</span>
        <span class="block text-[11px] font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}">Project Flow</span>
      </span>
    </a>`;

  function sidebar(page) {
    const active = ACTIVE_ALIAS[page] || page;
    const me = MV.member(MV.currentUser);
    const items = NAV.map((n) => {
      if (n.section) return `<p class="mb-1 mt-5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">${n.section}</p>`;
      const on = n.id === active;
      const c = n.count ? n.count() : null;
      return `
        <a href="${n.href}" class="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${on ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
          <i data-lucide="${n.icon}" class="h-[18px] w-[18px] ${on ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'}"></i>
          <span class="flex-1">${n.label}</span>
          ${c ? `<span class="rounded-full px-2 py-0.5 text-[11px] font-semibold ${on ? 'bg-brand-600 text-white' : n.hot ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}">${c}</span>` : ''}
        </a>`;
    }).join('');

    return `
      <div class="flex h-full flex-col">
        <div class="flex h-16 items-center justify-between px-5">
          ${MV.logo()}
          <button class="${MV.btn.icon} lg:hidden" data-sidebar-close aria-label="Close menu"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
        <nav class="mv-scroll flex-1 overflow-y-auto px-3 pb-4">${items}</nav>
        <div class="border-t border-slate-100 p-3">
          <div class="mb-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-3.5 text-white">
            <div class="flex items-center gap-2 text-xs font-medium text-slate-300"><i data-lucide="hard-drive" class="h-3.5 w-3.5"></i> S3 video storage</div>
            <div class="mt-2 flex items-baseline justify-between"><span class="text-sm font-semibold">412 GB</span><span class="text-xs text-slate-400">of 1 TB</span></div>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div class="h-full w-[41%] rounded-full bg-gradient-to-r from-brand-400 to-brand-300"></div></div>
          </div>
          <a href="team.html" class="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-100">
            <span class="relative">${MV.avatar(me, 'h-9 w-9 text-xs')}<span class="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"></span></span>
            <span class="min-w-0 flex-1 leading-tight">
              <span class="block truncate text-sm font-semibold text-slate-800">${me.name}</span>
              <span class="block truncate text-xs text-slate-500">${me.role}</span>
            </span>
            <i data-lucide="chevrons-up-down" class="h-4 w-4 text-slate-400"></i>
          </a>
        </div>
      </div>`;
  }

  function topbar(page) {
    const crumbs = CRUMB[page] || [];
    const unread = MV.notifications.filter((n) => n.unread).length;
    const me = MV.member(MV.currentUser);
    const crumbHtml = crumbs.map((c, i) => {
      const last = i === crumbs.length - 1;
      return `${i ? `<i data-lucide="chevron-right" class="hidden h-3.5 sm:block w-3.5 text-slate-300"></i>` : ''}<span class="${last ? 'font-medium text-slate-800' : 'hidden text-slate-400 sm:inline'}">${c}</span>`;
    }).join('');

    const notif = MV.notifications.map((n) => `
      <a href="#" class="flex gap-3 px-4 py-3 hover:bg-slate-50">
        ${MV.iconChip(n.icon, n.tone, 'h-8 w-8')}
        <div class="min-w-0 flex-1 text-sm text-slate-600">${n.text}<div class="mt-0.5 text-xs text-slate-400">${n.time} ago</div></div>
        ${n.unread ? '<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500"></span>' : ''}
      </a>`).join('');

    return `
      <div class="flex h-16 items-center gap-3 px-4 lg:px-8">
        <button class="${MV.btn.icon} lg:hidden" data-sidebar-open aria-label="Open menu"><i data-lucide="menu" class="h-5 w-5"></i></button>
        <nav class="flex min-w-0 items-center gap-1.5 text-sm">${crumbHtml}</nav>
        <div class="ml-auto flex items-center gap-2">
          <div class="relative hidden md:block">
            <i data-lucide="search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i>
            <input id="global-search" type="text" placeholder="Search leads, projects, clients…" class="h-9 w-72 rounded-lg border-0 bg-slate-100/80 pl-9 pr-12 text-sm text-slate-700 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-500" />
            <kbd class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 text-[10px] font-medium text-slate-400">Ctrl K</kbd>
          </div>

          <div class="relative" data-dropdown>
            <button data-dropdown-btn class="${MV.btn.primary} h-9 !px-3"><i data-lucide="plus" class="h-4 w-4"></i><span class="hidden sm:inline">New</span></button>
            <div data-dropdown-menu class="mv-menu hidden absolute right-0 z-40 mt-2 w-60 overflow-hidden rounded-xl bg-white p-1.5 shadow-pop ring-1 ring-slate-900/5">
              ${[
                ['inbox', 'New lead / inquiry', 'leads.html?new=1', 'blue'],
                ['clapperboard', 'Request demo video', 'demos.html?new=1', 'violet'],
                ['file-text', 'Add proposal', 'proposals.html?new=1', 'amber'],
                ['folder-plus', 'Create project', 'projects.html', 'brand'],
                ['receipt-indian-rupee', 'Record invoice', 'invoices.html?new=1', 'green'],
              ].map(([i, l, h, t]) => `<a href="${h}" class="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50">${MV.iconChip(i, t, 'h-7 w-7')}${l}</a>`).join('')}
            </div>
          </div>

          <div class="relative" data-dropdown>
            <button data-dropdown-btn class="${MV.btn.icon} relative h-9 w-9" aria-label="Notifications">
              <i data-lucide="bell" class="h-[18px] w-[18px]"></i>
              ${unread ? `<span class="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">${unread}</span>` : ''}
            </button>
            <div data-dropdown-menu class="mv-menu hidden absolute right-0 z-40 mt-2 w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl bg-white shadow-pop ring-1 ring-slate-900/5">
              <div class="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p class="text-sm font-semibold text-slate-900">Notifications</p>
                <button class="text-xs font-medium text-brand-700 hover:underline" data-toast="All notifications marked as read">Mark all read</button>
              </div>
              <div class="max-h-96 divide-y divide-slate-100 overflow-y-auto">${notif}</div>
            </div>
          </div>

          <div class="relative" data-dropdown>
            <button data-dropdown-btn class="flex items-center gap-2 rounded-full p-0.5 hover:ring-2 hover:ring-slate-200">${MV.avatar(me, 'h-8 w-8 text-xs')}</button>
            <div data-dropdown-menu class="mv-menu hidden absolute right-0 z-40 mt-2 w-56 overflow-hidden rounded-xl bg-white p-1.5 shadow-pop ring-1 ring-slate-900/5">
              <div class="px-2.5 py-2"><p class="text-sm font-semibold text-slate-900">${me.name}</p><p class="text-xs text-slate-500">${me.email}</p></div>
              <div class="my-1 h-px bg-slate-100"></div>
              <a href="team.html" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50"><i data-lucide="user" class="h-4 w-4 text-slate-400"></i>My profile</a>
              <a href="settings.html" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50"><i data-lucide="settings" class="h-4 w-4 text-slate-400"></i>Settings</a>
              <a href="client-review.html" target="_blank" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50"><i data-lucide="external-link" class="h-4 w-4 text-slate-400"></i>Preview client page</a>
              <div class="my-1 h-px bg-slate-100"></div>
              <a href="login.html" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-rose-600 hover:bg-rose-50"><i data-lucide="log-out" class="h-4 w-4"></i>Sign out</a>
            </div>
          </div>
        </div>
      </div>`;
  }

  MV.renderLayout = () => {
    const page = document.body.dataset.page;
    const sb = document.getElementById('sidebar');
    const tb = document.getElementById('topbar');
    if (sb) {
      sb.className = 'mv-sidebar fixed inset-y-0 left-0 z-50 w-64 -translate-x-full border-r border-slate-200/80 bg-white transition-transform duration-200 lg:translate-x-0';
      sb.innerHTML = sidebar(page);
      const overlay = document.createElement('div');
      overlay.id = 'sidebar-overlay';
      overlay.className = 'fixed inset-0 z-40 hidden bg-slate-900/40 lg:hidden';
      document.body.appendChild(overlay);
      const open = () => { sb.classList.remove('-translate-x-full'); overlay.classList.remove('hidden'); };
      const close = () => { sb.classList.add('-translate-x-full'); overlay.classList.add('hidden'); };
      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-sidebar-open]')) open();
        if (e.target.closest('[data-sidebar-close]') || e.target === overlay) close();
      });
    }
    if (tb) {
      tb.className = 'sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md';
      tb.innerHTML = topbar(page);
    }
  };

  /* Shared page header */
  MV.pageHeader = ({ title, subtitle = '', actions = '' }) => `
    <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">${title}</h1>
        ${subtitle ? `<p class="mt-1 text-sm text-slate-500">${subtitle}</p>` : ''}
      </div>
      ${actions ? `<div class="flex flex-wrap items-center gap-2">${actions}</div>` : ''}
    </div>`;
})(window.MV);
