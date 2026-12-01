/* ==========================================================================
   LS SERVICE — Interactive Engine (3-Step Configurator + FAQ + Booking Drawer)
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Header, Active Nav, Mobile Menu & Scroll Reveal */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
  }, { passive: true });

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(sec => navObserver.observe(sec));
  }

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });
    mobileMenu.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => setMobileMenu(false));
    });
  }

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* 2. 3-Step Visit Configurator & Live Technical Dossier */
  const vcfgState = {
    vehicle: 'coach',
    task: 'to',
    urgency: 'planned'
  };

  const VCFG_VEHICLES = {
    coach: {
      code: 'V-01',
      label: 'Туристический автобус',
      bay: 'Крупногабаритный пост (до 15 м)',
      prefill: 'Туристический автобус (Yutong / Higer)',
      mode: 'single'
    },
    sprinter: {
      code: 'V-02',
      label: 'Микроавтобус / Коммерческий',
      bay: 'Коммерческий пост',
      prefill: 'Микроавтобус (Mercedes-Benz Sprinter / Iveco Daily)',
      mode: 'single'
    },
    executive: {
      code: 'V-03',
      label: 'Бизнес-вэн / Представительский',
      bay: 'Пост точного сервиса',
      prefill: 'Mercedes-Benz V-Class / Бизнес-вэн',
      mode: 'single'
    },
    fleet: {
      code: 'V-04',
      label: 'Корпоративный парк (3+ ед.)',
      bay: 'Выделенная линия по графику',
      prefill: 'Корпоративный автопарк (3+ единиц)',
      mode: 'fleet'
    }
  };

  const VCFG_TASKS = {
    to: {
      code: 'LS-01',
      title: 'Регламентное ТО',
      summary: 'Проводим плановое обслуживание по пробегу и состоянию узлов с фиксацией полной сервисной карты.',
      prep: [
        'Текущий пробег и ориентировочная дата последнего ТО',
        'VIN / модель и перечень текущих замечаний водителя',
        'Удобное окно для снятия техники с маршрута'
      ]
    },
    diagnostics: {
      code: 'LS-02',
      title: 'Инструментальная диагностика',
      summary: 'Сканируем электронные блоки, проверяем пневматику, топливную аппаратуру и ходовую под нагрузкой.',
      prep: [
        'Коды ошибок или индикаторы на панели, если они появлялись',
        'Условия проявления: на холодную, под нагрузкой или в движении',
        'Результаты предыдущих осмотров, если сохранились'
      ]
    },
    repair: {
      code: 'LS-03',
      title: 'Агрегатный и слесарный ремонт',
      summary: 'Согласуем перечень операций, доступность деталей и точный срок возврата автомобиля в эксплуатацию.',
      prep: [
        'Узел или заключение диагностики, если причина уже известна',
        'Предпочтения по оригинальным или проверенным комплектующим',
        'Желаемая дата готовности транспорта к рейсу'
      ]
    },
    contract: {
      code: 'LS-04',
      title: 'Договорное сопровождение парка',
      summary: 'Выстраиваем регулярный график постановки машин, выделенные окна и единый документооборот с юрлицом.',
      prep: [
        'Состав автопарка: марки, модели и количество единиц',
        'Средние месячные пробеги и интенсивность линии',
        'Карточка организации для подготовки проекта договора'
      ]
    }
  };

  const VCFG_URGENCY = {
    planned: {
      mode: 'Плановый слот по графику',
      note: 'Подберём точное окно постановки заранее, чтобы не сдвигать рейсы.'
    },
    soon: {
      mode: 'Приоритетное ближайшее окно',
      note: 'Уточним свободный пост в ближайшие рабочие смены и подтвердим заезд.'
    },
    downtime: {
      mode: 'Срочная приёмка · техника с линии',
      note: 'Ставим задачу в высокий приоритет для ускоренной диагностики и возврата в строй.'
    }
  };

  const vcfgIdEl = document.getElementById('vcfg-dossier-id');
  const vcfgTitleEl = document.getElementById('vcfg-dossier-title');
  const vcfgSummaryEl = document.getElementById('vcfg-dossier-summary');
  const vcfgBayEl = document.getElementById('vcfg-dossier-bay');
  const vcfgModeEl = document.getElementById('vcfg-dossier-mode');
  const vcfgPrepEl = document.getElementById('vcfg-dossier-prep');
  const vcfgApplyBtn = document.getElementById('vcfg-apply-btn');

  function renderVisitDossier() {
    const v = VCFG_VEHICLES[vcfgState.vehicle];
    const t = VCFG_TASKS[vcfgState.task];
    const u = VCFG_URGENCY[vcfgState.urgency];

    if (vcfgIdEl) vcfgIdEl.textContent = `SPEC // ${v.code} · ${t.code}`;
    if (vcfgTitleEl) vcfgTitleEl.textContent = `${t.title} · ${v.label}`;
    if (vcfgSummaryEl) vcfgSummaryEl.textContent = `${t.summary} ${u.note}`;
    if (vcfgBayEl) vcfgBayEl.textContent = v.bay;
    if (vcfgModeEl) vcfgModeEl.textContent = u.mode;
    if (vcfgPrepEl) {
      vcfgPrepEl.innerHTML = t.prep.map(line => `<li>${line}</li>`).join('');
    }
  }

  document.querySelectorAll('[data-vcfg-group]').forEach(group => {
    const key = group.dataset.vcfgGroup;
    group.querySelectorAll('.cfg-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.cfg-pill').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        vcfgState[key] = btn.dataset.value;
        renderVisitDossier();
      });
    });
  });

  if (vcfgApplyBtn) {
    vcfgApplyBtn.addEventListener('click', () => {
      const v = VCFG_VEHICLES[vcfgState.vehicle];
      const t = VCFG_TASKS[vcfgState.task];
      const u = VCFG_URGENCY[vcfgState.urgency];
      openBookingDrawer({
        mode: v.mode,
        brand: v.prefill,
        fleetCount: v.mode === 'fleet' ? 5 : undefined,
        context: `${t.title} · ${v.label} (${u.mode})`,
        taskPrefill: `Спецификация ${v.code}/${t.code}: ${t.title}. Режим приёмки: ${u.mode}.`
      });
    });
  }

  renderVisitDossier();

  /* 3. FAQ Accordion */
  const faqItems = document.querySelectorAll('#faq-list .faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        const ot = other.querySelector('.faq-trigger');
        const op = other.querySelector('.faq-panel');
        if (ot) ot.setAttribute('aria-expanded', 'false');
        if (op) op.style.maxHeight = null;
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* 4. Copy Address & Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const addr = 'Ленинградское шоссе, 99 (ООО «ЛС-Сервис»)';
      try {
        await navigator.clipboard.writeText(addr);
        showToast('Адрес скопирован: Ленинградское шоссе, 99');
      } catch {
        showToast('Адрес станции: Ленинградское шоссе, 99');
      }
    });
  }

  /* 5. Slide-Over Booking Drawer */
  const drawer = document.getElementById('booking-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerModeBtns = document.querySelectorAll('[data-drawer-mode]');
  const singleFields = document.getElementById('drawer-single-fields');
  const fleetFields = document.getElementById('drawer-fleet-fields');
  const contextPill = document.getElementById('drawer-context-pill');
  const contextTextEl = document.getElementById('drawer-context-text');

  const bookingForm = document.getElementById('booking-form');
  const drawerSuccess = document.getElementById('drawer-success');
  const ticketIdEl = document.getElementById('ticket-id');
  const ticketSummaryEl = document.getElementById('ticket-summary');
  const newBookingBtn = document.getElementById('new-booking-btn');
  const closeAfterSuccessBtn = document.getElementById('close-after-success-btn');

  const fModel = document.getElementById('f-model');
  const fMileage = document.getElementById('f-mileage');
  const fFleetSize = document.getElementById('f-fleet-size');
  const fTask = document.getElementById('f-task');
  const fName = document.getElementById('f-name');
  const fPhone = document.getElementById('f-phone');
  const fDate = document.getElementById('f-date');

  let drawerMode = 'single';

  if (fDate) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    fDate.value = tomorrow.toISOString().split('T')[0];
  }

  function setDrawerMode(mode) {
    drawerMode = mode;
    drawerModeBtns.forEach(btn => {
      const active = btn.dataset.drawerMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (singleFields) singleFields.style.display = mode === 'single' ? '' : 'none';
    if (fleetFields) fleetFields.style.display = mode === 'fleet' ? '' : 'none';
  }

  function openBookingDrawer(opts = {}) {
    setMobileMenu(false);
    setDrawerMode(opts.mode || 'single');

    if (bookingForm) bookingForm.style.display = '';
    if (drawerSuccess) drawerSuccess.classList.remove('is-visible');

    if (contextPill && contextTextEl) {
      if (opts.context) {
        contextTextEl.textContent = opts.context;
        contextPill.classList.add('is-visible');
      } else {
        contextPill.classList.remove('is-visible');
      }
    }

    if (opts.brand && fModel) fModel.value = opts.brand;
    if (opts.mileage && fMileage) fMileage.value = opts.mileage;
    if (opts.fleetCount && fFleetSize) fFleetSize.value = opts.fleetCount;
    if (opts.taskPrefill && fTask) fTask.value = opts.taskPrefill;

    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('drawer-open');
    setTimeout(() => { if (fModel) fModel.focus(); }, 220);
  }

  function closeBookingDrawer() {
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('drawer-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(btn => {
    btn.addEventListener('click', () => {
      openBookingDrawer({
        mode: btn.dataset.bookingMode || 'single',
        context: btn.dataset.bookingContext || '',
        taskPrefill: btn.dataset.bookingContext ? `Задача: ${btn.dataset.bookingContext}.` : ''
      });
    });
  });

  drawerModeBtns.forEach(btn => {
    btn.addEventListener('click', () => setDrawerMode(btn.dataset.drawerMode));
  });

  if (drawerClose) drawerClose.addEventListener('click', closeBookingDrawer);
  if (backdrop) backdrop.addEventListener('click', closeBookingDrawer);
  if (closeAfterSuccessBtn) closeAfterSuccessBtn.addEventListener('click', closeBookingDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingDrawer();
      setMobileMenu(false);
    }
  });

  if (newBookingBtn && bookingForm && drawerSuccess) {
    newBookingBtn.addEventListener('click', () => {
      bookingForm.reset();
      if (contextPill) contextPill.classList.remove('is-visible');
      bookingForm.style.display = '';
      drawerSuccess.classList.remove('is-visible');
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!fModel.value.trim() || !fName.value.trim() || !fPhone.value.trim()) {
        showToast('Заполните марку техники, контактное лицо и телефон');
        if (!fModel.value.trim()) fModel.focus();
        else if (!fName.value.trim()) fName.focus();
        else fPhone.focus();
        return;
      }

      const ticket = `LS-26-${Math.floor(1000 + Math.random() * 8999)}`;
      if (ticketIdEl) ticketIdEl.textContent = ticket;

      const modeLabel = drawerMode === 'fleet'
        ? `Автопарк (${fFleetSize.value || '3+'} ед.)`
        : `Одна единица${fMileage.value ? ' · ' + fMileage.value : ''}`;

      if (ticketSummaryEl) {
        ticketSummaryEl.innerHTML = `
          <strong>Техника:</strong> ${escapeHtml(fModel.value.trim())} (${escapeHtml(modeLabel)})<br>
          <strong>Контакт:</strong> ${escapeHtml(fName.value.trim())} · ${escapeHtml(fPhone.value.trim())}<br>
          <strong>Задача:</strong> ${escapeHtml(fTask.value.trim() || 'Уточнить при звонке мастера')}
        `;
      }

      bookingForm.style.display = 'none';
      if (drawerSuccess) drawerSuccess.classList.add('is-visible');
      showToast(`Заявка ${ticket} сформирована`);
    });
  }
})();
