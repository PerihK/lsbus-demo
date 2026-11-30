/* ==========================================================================
   LS SERVICE — Interactive Studio Motion & Functional Engine
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Architectural Curtain Entrance
  -------------------------------------------------------------------------- */
  const curtain = document.getElementById('curtain');
  const curtainCounter = document.getElementById('curtain-counter');
  const curtainProgress = document.getElementById('curtain-progress');

  function finishEntrance() {
    if (curtain) curtain.classList.add('is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
  }

  if (prefersReduced || !curtain) {
    finishEntrance();
  } else {
    let pct = 0;
    const step = () => {
      pct = Math.min(100, pct + 28);
      if (curtainCounter) curtainCounter.textContent = String(pct).padStart(2, '0');
      if (curtainProgress) curtainProgress.style.width = `${pct}%`;
      if (pct < 100) {
        window.setTimeout(step, 95);
      } else {
        window.setTimeout(finishEntrance, 180);
      }
    };
    window.setTimeout(step, 60);
  }

  /* --------------------------------------------------------------------------
     2. Live Saint Petersburg Telemetry Clock (UTC+3)
  -------------------------------------------------------------------------- */
  const clockEl = document.getElementById('spb-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now);
      clockEl.textContent = formatted;
    } catch {
      clockEl.textContent = '09:00–21:00';
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  /* --------------------------------------------------------------------------
     3. Header Scroll State & Subtle Parallax
  -------------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const heroImg = document.querySelector('.hero__img');
  const facilityImg = document.querySelector('.facility__img');
  const facilityBanner = document.querySelector('.facility__banner');

  /* --------------------------------------------------------------------------
     4. Scroll-Scrubbed Manifesto (Forge Automotive signature reveal)
  -------------------------------------------------------------------------- */
  const manifestoEl = document.getElementById('scrub-manifesto');
  let scrubWords = [];

  if (manifestoEl) {
    const rawWords = manifestoEl.textContent.trim().split(/\s+/);
    const total = rawWords.length;
    manifestoEl.innerHTML = rawWords
      .map((word, idx) => {
        const lower = word.toLowerCase();
        const isAccent =
          lower === 'инженерный' ||
          lower === 'сервис,' ||
          idx >= total - 3;
        const cls = isAccent ? 'scrub-word is-accent' : 'scrub-word';
        return `<span class="${cls}">${word}</span>`;
      })
      .join(' ');
    scrubWords = Array.from(manifestoEl.querySelectorAll('.scrub-word'));
  }

  let ticking = false;
  function onScrollFrame() {
    ticking = false;
    const y = window.scrollY;

    if (header) {
      header.classList.toggle('is-scrolled', y > 36);
    }

    if (!prefersReduced) {
      if (heroImg && y < window.innerHeight * 1.4) {
        heroImg.style.setProperty('--parallax-y', `${Math.round(y * 0.16)}px`);
      }

      if (facilityImg && facilityBanner) {
        const rect = facilityBanner.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          const offset = (progress - 0.5) * 90;
          facilityImg.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        }
      }

      if (manifestoEl && scrubWords.length) {
        const rect = manifestoEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.88;
        const end = vh * 0.24;
        const rawProgress = (start - rect.top) / (start - end + rect.height * 0.35);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        const litCount = Math.ceil(clamped * scrubWords.length);
        scrubWords.forEach((word, idx) => {
          word.classList.toggle('is-lit', idx < litCount);
        });
      }
    }
  }

  function requestScrollFrame() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  onScrollFrame();

  /* --------------------------------------------------------------------------
     5. Scroll Reveal Observer
  -------------------------------------------------------------------------- */
  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((el) => observer.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-in'));
  }

  /* --------------------------------------------------------------------------
     6. Simulated Studio Pointlight & Subtle Cursor Ring
  -------------------------------------------------------------------------- */
  const spotlightZones = document.querySelectorAll('[data-spotlight]');
  const cursorRing = document.getElementById('cursor-ring');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer && !prefersReduced) {
    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (cursorRing && !cursorRing.classList.contains('is-visible')) {
        cursorRing.classList.add('is-visible');
      }

      spotlightZones.forEach((zone) => {
        const rect = zone.getBoundingClientRect();
        if (
          e.clientX >= rect.left - 120 &&
          e.clientX <= rect.right + 120 &&
          e.clientY >= rect.top - 120 &&
          e.clientY <= rect.bottom + 120
        ) {
          zone.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          zone.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }
      });
    }, { passive: true });

    const interactiveSelector = 'a, button, input, select, textarea, .cfg-pill, .discipline-item__trigger';
    document.addEventListener('pointerover', (e) => {
      if (cursorRing && e.target.closest(interactiveSelector)) {
        cursorRing.classList.add('is-active');
      }
    });
    document.addEventListener('pointerout', (e) => {
      if (cursorRing && e.target.closest(interactiveSelector)) {
        cursorRing.classList.remove('is-active');
      }
    });

    function animateCursor() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursorRing) {
        const offset = cursorRing.classList.contains('is-active') ? 27 : 17;
        cursorRing.style.transform = `translate3d(${(cx - offset).toFixed(1)}px, ${(cy - offset).toFixed(1)}px, 0)`;
      }
      window.requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  /* --------------------------------------------------------------------------
     7. Split Showroom — Interactive Disciplines Controller
  -------------------------------------------------------------------------- */
  const disciplineItems = document.querySelectorAll('.discipline-item');
  const stageImages = document.querySelectorAll('[data-stage-img]');
  const stageCode = document.getElementById('stage-code');
  const stageTag = document.getElementById('stage-tag');
  const stageScope = document.getElementById('stage-scope');

  function previewStage(item) {
    const key = item.dataset.discipline;
    stageImages.forEach((img) => {
      img.classList.toggle('is-active', img.dataset.stageImg === key);
    });
    if (stageCode) stageCode.textContent = `CODE // ${item.dataset.code || '#LS-01'}`;
    if (stageTag) stageTag.textContent = item.dataset.tag || '';
    if (stageScope) stageScope.textContent = item.dataset.scope || '';
  }

  function activateDiscipline(item) {
    disciplineItems.forEach((el) => {
      const isTarget = el === item;
      el.classList.toggle('is-active', isTarget);
      const trigger = el.querySelector('.discipline-item__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', String(isTarget));
    });
    previewStage(item);
  }

  disciplineItems.forEach((item) => {
    const trigger = item.querySelector('.discipline-item__trigger');
    if (trigger) {
      trigger.addEventListener('click', () => activateDiscipline(item));
    }
    item.addEventListener('pointerenter', () => {
      if (window.innerWidth > 1120) previewStage(item);
    });
  });

  /* --------------------------------------------------------------------------
     8. 3-Step Visit Configurator Engine
  -------------------------------------------------------------------------- */
  const cfgState = {
    vehicle: 'coach',
    task: 'to',
    urgency: 'planned',
  };

  const vehicleData = {
    coach: {
      code: 'V-01',
      label: 'Туристический автобус',
      bay: 'Крупногабаритный пост',
      prefill: 'Туристический автобус (Yutong / Higer)',
      clientType: 'Одна машина',
    },
    sprinter: {
      code: 'V-02',
      label: 'Микроавтобус / Коммерческий',
      bay: 'Коммерческий пост',
      prefill: 'Микроавтобус (Sprinter / Iveco Daily)',
      clientType: 'Одна машина',
    },
    executive: {
      code: 'V-03',
      label: 'Бизнес-вэн / Представительский',
      bay: 'Пост точного сервиса',
      prefill: 'Mercedes-Benz V-Class / Бизнес-вэн',
      clientType: 'Одна машина',
    },
    fleet: {
      code: 'V-04',
      label: 'Корпоративный парк (3+ ед.)',
      bay: 'Выделенная линия по графику',
      prefill: 'Корпоративный парк (3+ единиц)',
      clientType: 'Корпоративный автопарк',
    },
  };

  const taskData = {
    to: {
      code: 'LS-01',
      title: 'Регламентное ТО',
      serviceValue: 'Регламентное ТО (#LS-01)',
      summary: 'Проводим плановое обслуживание по пробегу и состоянию узлов с фиксацией полной сервисной карты.',
      prep: [
        'Текущий пробег и ориентировочная дата последнего ТО',
        'VIN / модель и перечень текущих замечаний водителя',
        'Удобное окно для снятия техники с маршрута',
      ],
    },
    diagnostics: {
      code: 'LS-02',
      title: 'Инструментальная диагностика',
      serviceValue: 'Диагностика и электроника (#LS-02)',
      summary: 'Сканируем электронные блоки, проверяем пневматику, топливную аппаратуру и ходовую под нагрузкой.',
      prep: [
        'Коды ошибок или индикаторы на панели, если они появлялись',
        'Условия проявления: на холодную, под нагрузкой или в движении',
        'Результаты предыдущих осмотров, если сохранились',
      ],
    },
    repair: {
      code: 'LS-03',
      title: 'Агрегатный и слесарный ремонт',
      serviceValue: 'Агрегатный и слесарный ремонт (#LS-03)',
      summary: 'Согласуем перечень операций, доступность деталей и точный срок возврата автомобиля в эксплуатацию.',
      prep: [
        'Узел или заключение диагностики, если причина уже известна',
        'Предпочтения по оригинальным или проверенным комплектующим',
        'Желаемая дата готовности транспорта к рейсу',
      ],
    },
    contract: {
      code: 'LS-04',
      title: 'Договорное сопровождение парка',
      serviceValue: 'Сопровождение автопарков B2B (#LS-04)',
      summary: 'Выстраиваем регулярный график постановки машин, выделенные окна и единый документооборот с юрлицом.',
      prep: [
        'Состав автопарка: марки, модели и количество единиц',
        'Средние месячные пробеги и интенсивность линии',
        'Карточка организации для подготовки проекта договора',
      ],
    },
  };

  const urgencyData = {
    planned: {
      mode: 'Плановый слот по графику',
      note: 'Подберём точное окно постановки заранее, чтобы не сдвигать рейсы.',
    },
    soon: {
      mode: 'Приоритетное ближайшее окно',
      note: 'Уточним свободный пост в ближайшие рабочие смены и подтвердим заезд.',
    },
    downtime: {
      mode: 'Срочная приёмка · техника с линии',
      note: 'Ставим задачу в высокий приоритет для ускоренной диагностики и возврата в строй.',
    },
  };

  const dossierId = document.getElementById('dossier-id');
  const dossierTitle = document.getElementById('dossier-title');
  const dossierSummary = document.getElementById('dossier-summary');
  const dossierBay = document.getElementById('dossier-bay');
  const dossierMode = document.getElementById('dossier-mode');
  const dossierPrep = document.getElementById('dossier-prep');
  const dossierApplyBtn = document.getElementById('dossier-apply-btn');

  function renderDossier() {
    const v = vehicleData[cfgState.vehicle];
    const t = taskData[cfgState.task];
    const u = urgencyData[cfgState.urgency];

    if (dossierId) dossierId.textContent = `SPEC // ${v.code} · ${t.code}`;
    if (dossierTitle) dossierTitle.textContent = `${t.title} · ${v.label}`;
    if (dossierSummary) dossierSummary.textContent = `${t.summary} ${u.note}`;
    if (dossierBay) dossierBay.textContent = v.bay;
    if (dossierMode) dossierMode.textContent = u.mode;
    if (dossierPrep) {
      dossierPrep.innerHTML = t.prep.map((line) => `<li>${line}</li>`).join('');
    }
  }

  document.querySelectorAll('[data-cfg-group]').forEach((group) => {
    const key = group.dataset.cfgGroup;
    group.querySelectorAll('.cfg-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.cfg-pill').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        cfgState[key] = btn.dataset.value;
        renderDossier();
      });
    });
  });

  renderDossier();

  /* --------------------------------------------------------------------------
     9. Fullscreen Clip-Path Menu Controller
  -------------------------------------------------------------------------- */
  const menuEl = document.getElementById('fullscreen-menu');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const menuPreviewImg = document.getElementById('menu-preview-img');
  const menuPreviewCaption = document.getElementById('menu-preview-caption');

  function openMenu() {
    if (!menuEl) return;
    closeBooking();
    menuEl.classList.add('is-open');
    menuEl.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    if (menuClose) menuClose.focus();
  }

  function closeMenu() {
    if (!menuEl || !menuEl.classList.contains('is-open')) return;
    menuEl.classList.remove('is-open');
    menuEl.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (menuEl && menuEl.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (menuClose) menuClose.addEventListener('click', closeMenu);

  document.querySelectorAll('.fs-menu__link').forEach((link) => {
    link.addEventListener('pointerenter', () => {
      if (menuPreviewImg && link.dataset.menuImage) {
        menuPreviewImg.src = link.dataset.menuImage;
      }
      if (menuPreviewCaption && link.dataset.menuCaption) {
        menuPreviewCaption.textContent = link.dataset.menuCaption;
      }
    });
    link.addEventListener('click', () => closeMenu());
  });

  /* --------------------------------------------------------------------------
     10. Slide-Over Booking Drawer Controller
  -------------------------------------------------------------------------- */
  const drawer = document.getElementById('booking-drawer');
  const bookingForm = document.getElementById('booking-form');
  const bookingError = document.getElementById('booking-error');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSummary = document.getElementById('booking-summary');
  const successCode = document.getElementById('success-code');
  const bookingReset = document.getElementById('booking-reset');

  const bfService = document.getElementById('bf-service');
  const bfVehicle = document.getElementById('bf-vehicle');
  const bfName = document.getElementById('bf-name');
  const bfPhone = document.getElementById('bf-phone');
  const bfDetails = document.getElementById('bf-details');

  function openBooking(prefill = {}) {
    if (!drawer) return;
    closeMenu();
    if (bookingForm) bookingForm.hidden = false;
    if (bookingSuccess) bookingSuccess.hidden = true;
    if (bookingError) bookingError.hidden = true;

    if (prefill.service && bfService) bfService.value = prefill.service;
    if (prefill.vehicle && bfVehicle) bfVehicle.value = prefill.vehicle;
    if (prefill.details && bfDetails) bfDetails.value = prefill.details;
    if (prefill.clientType && bookingForm) {
      const radio = bookingForm.querySelector(`input[name="clientType"][value="${prefill.clientType}"]`);
      if (radio) radio.checked = true;
    }

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    window.setTimeout(() => {
      if (bfService && !bfService.value) {
        bfService.focus();
      } else if (bfVehicle && !bfVehicle.value) {
        bfVehicle.focus();
      } else if (bfName) {
        bfName.focus();
      }
    }, 180);
  }

  function closeBooking() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBooking({
        service: btn.dataset.prefillService || '',
        vehicle: btn.dataset.prefillVehicle || '',
        clientType: btn.dataset.prefillVehicle && btn.dataset.prefillVehicle.includes('парк')
          ? 'Корпоративный автопарк'
          : '',
      });
    });
  });

  if (dossierApplyBtn) {
    dossierApplyBtn.addEventListener('click', () => {
      const v = vehicleData[cfgState.vehicle];
      const t = taskData[cfgState.task];
      const u = urgencyData[cfgState.urgency];
      openBooking({
        service: t.serviceValue,
        vehicle: v.prefill,
        clientType: v.clientType,
        details: `Спецификация ${v.code}/${t.code} · Режим: ${u.mode}. `,
      });
    });
  }

  document.querySelectorAll('[data-close-booking]').forEach((btn) => {
    btn.addEventListener('click', closeBooking);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeBooking();
    }
  });

  /* Form Validation & Submission */
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (bookingError) bookingError.hidden = true;

      const formData = new FormData(bookingForm);
      const clientType = String(formData.get('clientType') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const vehicle = String(formData.get('vehicle') || '').trim();
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const details = String(formData.get('details') || '').trim();

      const digits = phone.replace(/\D/g, '');
      if (!service || !vehicle || !name || digits.length < 10) {
        if (bookingError) {
          bookingError.textContent = 'Проверьте обязательные поля: направление, транспорт, имя и корректный номер телефона (от 10 цифр).';
          bookingError.hidden = false;
        }
        return;
      }

      const code = `#LS-${Math.floor(1000 + Math.random() * 9000)}`;
      if (successCode) successCode.textContent = `ЗАЯВКА ${code}`;

      const rows = [
        ['Формат', clientType],
        ['Дисциплина', service],
        ['Транспорт', vehicle],
        ['Контакт', `${name} · ${phone}`],
        ['Комментарий', details || 'Не указан'],
        ['Площадка', 'Ленинградское шоссе, 99 · СПб'],
      ];

      if (bookingSummary) {
        bookingSummary.innerHTML = rows
          .map(([dt, dd]) => {
            const safeDt = dt.replace(/</g, '&lt;');
            const safeDd = dd.replace(/</g, '&lt;');
            return `<div class="booking-summary__row"><dt>${safeDt}</dt><dd>${safeDd}</dd></div>`;
          })
          .join('');
      }

      bookingForm.hidden = true;
      if (bookingSuccess) bookingSuccess.hidden = false;
    });
  }

  if (bookingReset && bookingForm) {
    bookingReset.addEventListener('click', () => {
      bookingForm.reset();
      bookingForm.hidden = false;
      if (bookingSuccess) bookingSuccess.hidden = true;
    });
  }
})();
