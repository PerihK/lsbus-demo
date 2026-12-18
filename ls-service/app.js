/* ==========================================================================
   LS SERVICE — Full Tactile Interactive Engine
   1. Hero Fleet Stage Switcher
   2. Live 3-Step Configurator + Slider + Addons + Visual Dossier
   3. Interactive Symptom Triage & Service Showroom
   4. Interactive 4-Stage Visit Protocol with Live Artifacts
   5. Clickable Bay & Gate Architectural Map
   6. FAQ & Slide-Over Booking Drawer
   ========================================================================== */

(() => {
  'use strict';

  /* 0. Header, Active Nav, Mobile Menu & Scroll Reveal */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
  }, { passive: true });

  const sections = navLinks
    .map(l => {
      const href = l.getAttribute('href') || '';
      return href.startsWith('#') && href.length > 1 ? document.querySelector(href) : null;
    })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => navObserver.observe(s));
  }

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.querySelectorAll('a, button').forEach(el => el.addEventListener('click', () => setMobileMenu(false)));
  }

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* Helper: smooth image swap */
  function swapImage(imgEl, newSrc) {
    if (!imgEl || !newSrc || imgEl.getAttribute('src') === newSrc) return;
    imgEl.classList.add('is-swapping');
    setTimeout(() => {
      imgEl.src = newSrc;
      imgEl.onload = () => imgEl.classList.remove('is-swapping');
      setTimeout(() => imgEl.classList.remove('is-swapping'), 180);
    }, 140);
  }

  /* ------------------------------------------------------------------------
     1. HERO INTERACTIVE FLEET STAGE SWITCHER
     ------------------------------------------------------------------------ */
  const heroTabs = document.querySelectorAll('.stage-tab');
  const heroPhoto = document.getElementById('hero-photo');
  const heroPhotoTag = document.getElementById('hero-photo-tag');
  const heroStageSpec = document.getElementById('hero-stage-spec');

  heroTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      heroTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      swapImage(heroPhoto, tab.dataset.heroImg);
      if (heroPhotoTag) heroPhotoTag.textContent = tab.dataset.heroTag || '';
      if (heroStageSpec) heroStageSpec.textContent = tab.dataset.heroSpec || '';
    });
  });

  /* ------------------------------------------------------------------------
     2. LIVE VISUAL 3-STEP VISIT CONFIGURATOR + SLIDER + ADDONS
     ------------------------------------------------------------------------ */
  const vcfg = {
    vehicle: 'coach',
    task: 'to',
    urgency: 'planned',
    mileage: 60000,
    fleetSize: 8,
    addons: new Map()
  };

  const VCFG_VEHICLES = {
    coach: {
      code: 'V-01',
      label: 'Туристический автобус',
      bay: 'Крупногабаритный пост (до 15 м)',
      prefill: 'Туристический автобус (Yutong / Higer)',
      img: 'assets/real-yutong-side.jpg',
      mode: 'single',
      baseHours: 3.5
    },
    sprinter: {
      code: 'V-02',
      label: 'Микроавтобус / Коммерческий',
      bay: 'Коммерческий пост (до 7.5 м)',
      prefill: 'Микроавтобус (Mercedes-Benz Sprinter / Iveco Daily)',
      img: 'assets/real-sprinter-907.jpg',
      mode: 'single',
      baseHours: 2.5
    },
    executive: {
      code: 'V-03',
      label: 'Бизнес-вэн / Представительский',
      bay: 'Пост чистовой приёмки',
      prefill: 'Mercedes-Benz V-Class / Бизнес-вэн',
      img: 'assets/real-black-fleet.jpg',
      mode: 'single',
      baseHours: 2.0
    },
    fleet: {
      code: 'V-04',
      label: 'Корпоративный парк (3+ ед.)',
      bay: 'Выделенная линия по графику',
      prefill: 'Корпоративный автопарк',
      img: 'assets/real-fleet-lineup.jpg',
      mode: 'fleet',
      baseHours: 4.0
    }
  };

  const VCFG_TASKS = {
    to: {
      code: 'LS-01',
      title: 'Регламентное ТО',
      extraHours: 0,
      summary: 'Плановое обслуживание по пробегу и состоянию узлов с фиксацией полной сервисной карты по VIN.',
      prep: [
        'Замена масел и фильтров по регламенту пробега',
        'Осмотр ходовой, тормозов и пневмоконтуров по 48 точкам',
        'Шприцевание узлов и проверка эксплуатационных жидкостей'
      ]
    },
    diagnostics: {
      code: 'LS-02',
      title: 'Инструментальная диагностика',
      extraHours: -1.5,
      summary: 'Компьютерное сканирование ECU / EBS / ECAS, проверка CAN-шины, топливной аппаратуры и ходовой под нагрузкой.',
      prep: [
        'Чтение активных и архивных ошибок всех электронных блоков',
        'Инструментальная проверка симптомов на яме или колоннах',
        'Письменный диагностический лист с приоритетами ремонта'
      ]
    },
    repair: {
      code: 'LS-03',
      title: 'Агрегатный и слесарный ремонт',
      extraHours: 2.0,
      summary: 'Восстановление узлов и агрегатов с фото-дефектовкой, согласованием деталей и контролем ОТК.',
      prep: [
        'Согласование точного перечня операций и сметы до старта',
        'Резервирование оригинальных или проверенных OEM-деталей',
        'Контрольная сборка с динамометрической проверкой и тестом'
      ]
    },
    contract: {
      code: 'LS-04',
      title: 'Договорное сопровождение парка',
      extraHours: 0.5,
      summary: 'Регулярный график постановки машин в межрейсовые окна, персональный мастер-приёмщик и безнал с ЭДО.',
      prep: [
        'Составление сводного календаря ТО по всем бортам парка',
        'Закрепление приоритетных окон и склада ходовых расходников',
        'Единый договор, ЭДО и история обслуживания по каждому VIN'
      ]
    }
  };

  const VCFG_URGENCY = {
    planned: { mode: 'Плановый слот по графику', pctAdd: 0 },
    soon: { mode: 'Приоритетное ближайшее окно', pctAdd: 18 },
    downtime: { mode: 'Срочно · техника снята с линии', pctAdd: 32 }
  };

  const dossierCard = document.getElementById('dossier-card');
  const vcfgIdEl = document.getElementById('vcfg-dossier-id');
  const vcfgImgEl = document.getElementById('vcfg-dossier-img');
  const vcfgRegEl = document.getElementById('vcfg-dossier-reg');
  const vcfgTimeEl = document.getElementById('vcfg-dossier-time');
  const vcfgTitleEl = document.getElementById('vcfg-dossier-title');
  const vcfgSummaryEl = document.getElementById('vcfg-dossier-summary');
  const vcfgMeterLabel = document.getElementById('vcfg-meter-label');
  const vcfgMeterFill = document.getElementById('vcfg-meter-fill');
  const vcfgBayEl = document.getElementById('vcfg-dossier-bay');
  const vcfgModeEl = document.getElementById('vcfg-dossier-mode');
  const vcfgPrepEl = document.getElementById('vcfg-dossier-prep');
  const vcfgApplyBtn = document.getElementById('vcfg-apply-btn');
  const vcfgMobileTag = document.getElementById('vcfg-mobile-tag');
  const vcfgMobileTitle = document.getElementById('vcfg-mobile-title');

  const mileageWrap = document.getElementById('vcfg-mileage-wrap');
  const fleetWrap = document.getElementById('vcfg-fleet-wrap');
  const mileageInput = document.getElementById('vcfg-mileage');
  const mileageOut = document.getElementById('vcfg-mileage-out');
  const fleetInput = document.getElementById('vcfg-fleet-size');
  const fleetOut = document.getElementById('vcfg-fleet-out');

  const maintenanceType = document.getElementById('maintenance-type');
  const maintenanceChoice = document.getElementById('maintenance-choice');
  if (maintenanceType) maintenanceType.addEventListener('change', () => renderVisitDossier());

  function selectedMaintenance() {
    if (vcfg.task !== 'to') return { tag: 'Пробег', bonus: 0 };
    return maintenanceType?.value === '1'
      ? { tag: 'ТО-1', bonus: 0, note: '10–15 тыс. км' }
      : { tag: 'ТО-2', bonus: 1, note: '15–20 тыс. км' };
  }

  function formatKm(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function renderVisitDossier(animate = true) {
    const v = VCFG_VEHICLES[vcfg.vehicle];
    const t = VCFG_TASKS[vcfg.task];
    const u = VCFG_URGENCY[vcfg.urgency];
    const isFleet = v.mode === 'fleet' || vcfg.task === 'contract';

    if (mileageWrap) mileageWrap.style.display = isFleet ? 'none' : '';
    if (fleetWrap) fleetWrap.style.display = isFleet ? '' : 'none';

    const reg = selectedMaintenance();
    if (maintenanceChoice) maintenanceChoice.hidden = vcfg.task !== 'to';
    if (mileageOut) mileageOut.textContent = `${formatKm(vcfg.mileage)} км`;
    const windowsPerWeek = Math.max(1, Math.round(vcfg.fleetSize / 4));
    if (fleetOut) fleetOut.textContent = `${vcfg.fleetSize} ед. · ${windowsPerWeek} окна / нед`;

    let addonHours = 0;
    vcfg.addons.forEach(h => { addonHours += h; });
    const rawHours = Math.max(1, v.baseHours + t.extraHours + (vcfg.task === 'to' && !isFleet ? reg.bonus : 0) + addonHours);
    const timeText = rawHours >= 7 ? '1 рабочая смена' : `≈ ${rawHours.toFixed(1).replace('.0', '')} — ${(rawHours + 1.5).toFixed(1).replace('.0', '')} ч на посту`;

    swapImage(vcfgImgEl, v.img);
    if (vcfgIdEl) vcfgIdEl.textContent = `SPEC // ${v.code} · ${t.code}`;
    if (vcfgRegEl) vcfgRegEl.textContent = isFleet ? `ПАРК · ${vcfg.fleetSize} МАШИН` : `${reg.tag} · ${formatKm(vcfg.mileage)} КМ`;
    if (vcfgTimeEl) vcfgTimeEl.textContent = timeText;
    if (vcfgTitleEl) vcfgTitleEl.textContent = `${t.title} · ${v.label}`;
    if (vcfgSummaryEl) {
      vcfgSummaryEl.textContent = isFleet
        ? `${t.summary} Под ваш парк (${vcfg.fleetSize} ед.) выделим ориентировочно ${windowsPerWeek} плановых окна в неделю.`
        : reg.note ? `${t.summary} ${reg.tag} · ${reg.note}.` : t.summary;
    }

    const totalOps = t.prep.length + vcfg.addons.size;
    const meterPct = Math.min(100, Math.round(28 + rawHours * 8 + u.pctAdd));
    if (vcfgMeterLabel) vcfgMeterLabel.textContent = `${totalOps} операций · ${u.mode}`;
    if (vcfgMeterFill) vcfgMeterFill.style.width = `${meterPct}%`;

    if (vcfgBayEl) vcfgBayEl.textContent = v.bay;
    if (vcfgModeEl) vcfgModeEl.textContent = u.mode;
    if (vcfgMobileTag) vcfgMobileTag.textContent = `${isFleet ? vcfg.fleetSize + ' ед.' : reg.tag} · ${timeText.replace(' на посту', '')}`;
    if (vcfgMobileTitle) vcfgMobileTitle.textContent = `${t.title} · ${v.label}`;

    const listItems = [...t.prep];
    vcfg.addons.forEach((_, name) => listItems.push(`Дополнительно: ${name}`));
    if (vcfgPrepEl) vcfgPrepEl.innerHTML = listItems.map(line => `<li>${line}</li>`).join('');

    if (animate && dossierCard) {
      dossierCard.classList.remove('is-pulse');
      void dossierCard.offsetWidth;
      dossierCard.classList.add('is-pulse');
    }
  }

  document.querySelectorAll('[data-vcfg-group]').forEach(group => {
    const key = group.dataset.vcfgGroup;
    group.querySelectorAll('.cfg-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.cfg-pill').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        vcfg[key] = btn.dataset.value;
        renderVisitDossier(true);
      });
    });
  });

  if (mileageInput) {
    mileageInput.addEventListener('input', () => {
      vcfg.mileage = Number(mileageInput.value);
      renderVisitDossier(false);
    });
  }

  if (fleetInput) {
    fleetInput.addEventListener('input', () => {
      vcfg.fleetSize = Number(fleetInput.value);
      renderVisitDossier(false);
    });
  }

  document.querySelectorAll('.addon-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.addon;
      const hrs = Number(chip.dataset.addonHours || 0);
      if (vcfg.addons.has(name)) {
        vcfg.addons.delete(name);
        chip.classList.remove('is-active');
        chip.querySelector('.addon-plus').textContent = '+';
      } else {
        vcfg.addons.set(name, hrs);
        chip.classList.add('is-active');
        chip.querySelector('.addon-plus').textContent = '✓';
      }
      renderVisitDossier(true);
    });
  });

  if (vcfgApplyBtn) {
    vcfgApplyBtn.addEventListener('click', () => {
      const v = VCFG_VEHICLES[vcfg.vehicle];
      const t = VCFG_TASKS[vcfg.task];
      const u = VCFG_URGENCY[vcfg.urgency];
      const isFleet = v.mode === 'fleet' || vcfg.task === 'contract';
      const addonsStr = vcfg.addons.size ? ` Доп. проверки: ${Array.from(vcfg.addons.keys()).join(', ')}.` : '';
      openBookingDrawer({
        mode: isFleet ? 'fleet' : 'single',
        brand: isFleet ? `${v.prefill} (${vcfg.fleetSize} ед.)` : v.prefill,
        mileage: isFleet ? '' : `${formatKm(vcfg.mileage)} км`,
        fleetCount: isFleet ? vcfg.fleetSize : undefined,
        context: `${!isFleet && vcfg.task === 'to' ? selectedMaintenance().tag : t.title} · ${v.label} (${u.mode})`,
        taskPrefill: `Спецификация ${v.code}/${t.code}: ${!isFleet && vcfg.task === 'to' ? selectedMaintenance().tag : t.title}. Режим: ${u.mode}.${addonsStr}`
      });
    });
  }

  renderVisitDossier(false);

  /* ------------------------------------------------------------------------
     3. INTERACTIVE SYMPTOM TRIAGE & SERVICE SHOWROOM
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = {
    to: {
      code: '01 / ПЛАНОВОЕ ТО',
      sla: 'Срок на посту: от 2 часов',
      title: 'Плановое ТО и регламент',
      desc: 'Регламентное обслуживание ТО-1, ТО-2 и сезонная подготовка с учётом реального пробега и режима городских/междугородних маршрутов.',
      img: 'assets/ls-0523.jpg',
      tags: ['ТО-1 · 10–15 тыс. км', 'ТО-2 · 15–20 тыс. км', 'Карта 48 точек', 'Ведение VIN'],
      checks: [
        'Замена моторного масла, фильтров ДВС, топливных и воздушных элементов',
        'Шприцевание узлов, проверка приводных ремней, роликов и жидкостей',
        'Осмотр ходовой, суппортов и пневмоконтуров с записью в карту машины'
      ],
      note: 'Подберём фильтры и масла заранее по VIN'
    },
    diag: {
      code: '02 / ДИАГНОСТИКА ECU',
      sla: 'Срок на посту: 60–90 мин',
      title: 'Компьютерная диагностика систем',
      desc: 'Точная локализация ошибок на приборной панели, потери мощности, аварийного режима КПП и сбоев пневмоподвески без «гадания» и лишних замен.',
      img: 'assets/real-yutong-side.jpg',
      tags: ['Weichai / Cummins', 'WABCO EBS / ECAS', 'CAN / SAE J1939'],
      checks: [
        'Чтение и расшифровка активных и архивных кодов ECU, EBS, ABS, ECAS и КПП',
        'Проверка жгутов 24V, датчиков и CAN-шины под реальной нагрузкой',
        'Выдача диагностического листа с приоритетами: критично сейчас / планово позже'
      ],
      note: 'По итогам осмотра сразу даём понятный план ремонта'
    },
    engine: {
      code: '03 / ДВИГАТЕЛИ И ТОПЛИВО',
      sla: 'Срок: по дефектовке',
      title: 'Двигатели и топливная аппаратура',
      desc: 'Текущий и капитальный ремонт рядных дизельных моторов Weichai, Cummins, Yuchai, Mercedes-Benz и Iveco — от устранения течей и потери тяги до переборки ГБЦ.',
      img: 'assets/real-fleet-lineup.jpg',
      tags: ['Common Rail Bosch', 'ГБЦ и клапаны', 'Турбонаддув', 'Охлаждение', 'SCR / AdBlue'],
      checks: [
        'Проверка давления в рампе, тест форсунок на слив, опрессовка впуска и турбины',
        'Регулировка тепловых зазоров клапанов, ремонт ГБЦ и замена прокладок',
        'Обслуживание системы охлаждения, радиаторов, интеркулера и систем EGR/SCR'
      ],
      note: 'Дефектовка с фото/видео до начала сборки'
    },
    chassis: {
      code: '04 / ХОДОВАЯ И ПНЕВМАТИКА',
      sla: 'Срок: от 1 смены',
      title: 'Подвеска, тормоза и пневмосистема',
      desc: 'Восстановление герметичности воздушных контуров, плавности хода и эффективности торможения на загруженных туристических и коммерческих машинах.',
      img: 'assets/real-sprinter-907.jpg',
      tags: ['Пневмобаллоны', 'Суппорты и диски', 'Шкворни', 'Осушитель воздуха', 'Калибровка ECAS'],
      checks: [
        'Поиск микроутечек воздуха, проверка компрессора, 4-контурного крана и осушителя',
        'Переборка тормозных суппортов, замена колодок, дисков и энергоаккумуляторов',
        'Замена пневмобаллонов, шкворней, рулевых тяг, сайлентблоков и амортизаторов'
      ],
      note: 'Ходовые колодки, диски и баллоны держим на складе'
    },
    trans: {
      code: '05 / ТРАНСМИССИЯ И МОСТЫ',
      sla: 'Срок: 1–3 дня',
      title: 'Трансмиссия, сцепление и редукторы',
      desc: 'Обслуживание и ремонт механических и автоматических коробок ZF, Fast Gear, Voith, Allison, замена сцепления, ПГУ, карданных валов и задних мостов.',
      img: 'assets/real-iveco-daily.jpg',
      tags: ['ZF EcoLife / AS-Tronic', 'Fast Gear', 'Voith DIWA', 'Сцепление и ПГУ', 'Кардан и мост'],
      checks: [
        'Диагностика блока КПП, проверка давления масла и адаптация сцепления',
        'Замена комплекта сцепления, выжимного подшипника, маховика и ПГУ',
        'Замена масел/фильтров КПП и редуктора, устранение течей сальников'
      ],
      note: 'Используем специнструмент и динамометрический контроль'
    },
    climate: {
      code: '06 / КЛИМАТ, ЭЛЕКТРИКА, ДВЕРИ',
      sla: 'Срок на посту: от 2 часов',
      title: 'Климат, отопители, электрика и двери',
      desc: 'Комфорт пассажиров и безотказная работа бортовых систем в петербургскую зиму и летний туристический пик.',
      img: 'assets/real-black-fleet.jpg',
      tags: ['Webasto / Eberspächer', 'Крышные кондиционеры', 'Генераторы 24V', 'Приводы дверей', 'Оптика'],
      checks: [
        'Чистка горелок, ремонт и диагностика предпусковых подогревателей Webasto',
        'Заправка, опрессовка и ремонт компрессоров крышных кондиционеров',
        'Регулировка и ремонт пневмоприводов пассажирских дверей и датчиков защемления'
      ],
      note: 'Сезонная подготовка до старта пиковых перевозок'
    }
  };

  let activeSvcKey = 'to';
  const svcRows = document.querySelectorAll('.showroom-row');
  const symptomChips = document.querySelectorAll('.symptom-chip');
  const svcImg = document.getElementById('svc-img');
  const svcCode = document.getElementById('svc-code');
  const svcSlaBadge = document.getElementById('svc-sla-badge');
  const svcTitle = document.getElementById('svc-title');
  const svcDesc = document.getElementById('svc-desc');
  const svcTags = document.getElementById('svc-tags');
  const svcChecks = document.getElementById('svc-checks');
  const svcNote = document.getElementById('svc-note');
  const svcBookBtn = document.getElementById('svc-book-btn');

  function selectService(key) {
    const data = SERVICES_DATA[key];
    if (!data) return;
    activeSvcKey = key;

    svcRows.forEach(r => {
      const on = r.dataset.svc === key;
      r.classList.toggle('is-active', on);
      r.setAttribute('aria-selected', String(on));
    });
    symptomChips.forEach(c => c.classList.toggle('is-active', c.dataset.serviceJump === key));

    swapImage(svcImg, data.img);
    if (svcImg) svcImg.alt = data.title;
    if (svcCode) svcCode.textContent = data.code;
    if (svcSlaBadge) svcSlaBadge.textContent = data.sla;
    if (svcTitle) svcTitle.textContent = data.title;
    if (svcDesc) svcDesc.textContent = data.desc;
    if (svcNote) svcNote.textContent = data.note;
    if (svcTags) svcTags.innerHTML = data.tags.map(t => `<span class="svc-tag">${t}</span>`).join('');
    if (svcChecks) svcChecks.innerHTML = data.checks.map(c => `<li>${c}</li>`).join('');
  }

  svcRows.forEach(row => row.addEventListener('click', () => selectService(row.dataset.svc)));
  symptomChips.forEach(chip => chip.addEventListener('click', () => selectService(chip.dataset.serviceJump)));

  if (svcBookBtn) {
    svcBookBtn.addEventListener('click', () => {
      const data = SERVICES_DATA[activeSvcKey];
      openBookingDrawer({
        mode: 'single',
        context: data.title,
        taskPrefill: `Направление: ${data.title} (${data.code}).`
      });
    });
  }

  selectService('to');

  /* ------------------------------------------------------------------------
     4. INTERACTIVE 4-STAGE PROTOCOL STEPPER + LIVE ARTIFACTS
     ------------------------------------------------------------------------ */
  const PROTOCOL_STEPS = [
    {
      pill: 'ЭТАП 01 / БРОНЬ ПОСТА · 15 МИНУТ',
      title: 'Закрепляем свободный пост под ваш график рейсов',
      desc: 'Вы передаёте марку, пробег и время, когда автобус должен вернуться на маршрут. Мастер-приёмщик подтверждает свободный пост, пропуск на территорию и заранее резервирует ходовые фильтры.',
      artifact: `
        <div class="artifact-head"><span>КАРТА БРОНИРОВАНИЯ ПОСТА</span><span class="artifact-badge">ПОДТВЕРЖДЕНО</span></div>
        <div class="artifact-rows">
          <div class="artifact-row"><span>Выделенный пост</span><strong>Пост № 1 · Яма до 15 м</strong></div>
          <div class="artifact-row"><span>Площадка СПб</span><strong>п. Парголово, ул. Ленинградская, 99</strong></div>
          <div class="artifact-row"><span>Резерв расходников</span><span class="status-ok">ГОТОВ К ПРИЕЗДУ</span></div>
          <div class="artifact-row"><span>Возврат на линию</span><strong>Строго до 18:00</strong></div>
        </div>`
    },
    {
      pill: 'ЭТАП 02 / СКАНЕР И ЯМА · 45–90 МИНУТ',
      title: 'Инструментальная проверка и карта 48 точек',
      desc: 'Подключаем дилерский сканер (ECU / EBS / ECAS / КПП) и осматриваем автобус на смотровой яме с LED-подсветкой. Отделяем критичные дефекты от плановых рекомендаций.',
      artifact: `
        <div class="artifact-head"><span>ДИАГНОСТИЧЕСКИЙ ЛИСТ · 48 ТОЧЕК</span><span class="artifact-badge">В РАБОТЕ</span></div>
        <div class="artifact-rows">
          <div class="artifact-row"><span>Блок ДВС (Weichai / CAN)</span><span class="status-ok">НОРМА · 0 ОШИБОК</span></div>
          <div class="artifact-row"><span>Пневмоконтур и ECAS</span><span class="status-ok">10.0 BAR · ГЕРМЕТИЧНО</span></div>
          <div class="artifact-row"><span>Передние колодки (остаток)</span><span class="status-warn">25% · ПЛАНОВАЯ ЗАМЕНА</span></div>
          <div class="artifact-row"><span>Патрон осушителя воздуха</span><span class="status-red">ТРЕБУЕТ ЗАМЕНЫ</span></div>
        </div>`
    },
    {
      pill: 'ЭТАП 03 / ФОТО-ДЕФЕКТОВКА · ДО НАЧАЛА РЕМОНТА',
      title: 'Ни рубля сверху без вашего прямого согласия',
      desc: 'Отправляем фото и короткое видео выявленного узла в мессенджер вместе с прозрачной сметой по работам и деталям. Работы начинаем только после вашего «Ок».',
      artifact: `
        <div class="artifact-head"><span>СООБЩЕНИЕ МАСТЕРА В МЕССЕНДЖЕР</span><span class="artifact-badge">СОГЛАСОВАНИЕ</span></div>
        <div class="artifact-rows">
          <div class="artifact-row"><span>Фото / видео узла</span><strong>Прикреплено (3 файла)</strong></div>
          <div class="artifact-row"><span>Детали (оригинал / OEM)</span><strong>На складе · в наличии</strong></div>
          <div class="artifact-row"><span>Смета и точный срок</span><span class="status-ok">ЗАФИКСИРОВАНЫ</span></div>
          <div class="artifact-row"><span>Старт работ</span><strong>После подтверждения</strong></div>
        </div>`
    },
    {
      pill: 'ЭТАП 04 / ОТК И ВЫХОД НА ЛИНИЮ',
      title: 'Контрольный тест, документы и карта следующего ТО',
      desc: 'После сборки проверяем моменты затяжки, давление систем и отсутствие ошибок сканером. Выдаём закрывающие документы (ЭДО / безнал) и рекомендации к следующему пробегу.',
      artifact: `
        <div class="artifact-head"><span>АКТ ВЫДАЧИ И КОНТРОЛЬ ОТК</span><span class="artifact-badge">ГОТОВ К РЕЙСУ</span></div>
        <div class="artifact-rows">
          <div class="artifact-row"><span>Контрольный запуск и сканер</span><span class="status-ok">ПРОЙДЕН</span></div>
          <div class="artifact-row"><span>Запись в историю VIN</span><span class="status-ok">ОБНОВЛЕНА</span></div>
          <div class="artifact-row"><span>Закрывающие документы</span><strong>Заказ-наряд + ЭДО</strong></div>
          <div class="artifact-row"><span>Следующее плановое ТО</span><strong>Через 15 000 км</strong></div>
        </div>`
    }
  ];

  let protoIdx = 0;
  const protoTabs = document.querySelectorAll('.stepper-tab');
  const protoProgress = document.getElementById('stepper-progress');
  const protoPill = document.getElementById('proto-pill');
  const protoTitle = document.getElementById('proto-title');
  const protoDesc = document.getElementById('proto-desc');
  const protoArtifact = document.getElementById('proto-artifact');
  const protoPrev = document.getElementById('proto-prev');
  const protoNext = document.getElementById('proto-next');

  function setProtocolStep(idx) {
    protoIdx = (idx + PROTOCOL_STEPS.length) % PROTOCOL_STEPS.length;
    const step = PROTOCOL_STEPS[protoIdx];

    protoTabs.forEach((tab, i) => {
      const on = i === protoIdx;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
    });

    if (protoProgress) protoProgress.style.width = `${((protoIdx + 1) / PROTOCOL_STEPS.length) * 100}%`;
    if (protoPill) protoPill.textContent = step.pill;
    if (protoTitle) protoTitle.textContent = step.title;
    if (protoDesc) protoDesc.textContent = step.desc;
    if (protoArtifact) protoArtifact.innerHTML = step.artifact;
  }

  protoTabs.forEach(tab => tab.addEventListener('click', () => setProtocolStep(Number(tab.dataset.proto))));
  if (protoPrev) protoPrev.addEventListener('click', () => setProtocolStep(protoIdx - 1));
  if (protoNext) protoNext.addEventListener('click', () => setProtocolStep(protoIdx + 1));
  setProtocolStep(0);

  /* ------------------------------------------------------------------------
     5. INTERACTIVE CLICKABLE BAY & GATE MAP
     ------------------------------------------------------------------------ */
  const BAY_INFO = {
    bay1: {
      label: 'ПОСТ № 1 · ЯМА ДО 15 М',
      title: 'Пост № 1 · Смотровая яма до 15 метров',
      desc: 'Полноценный пост со смотровой ямой до 15 м для планового ТО, диагностики ходовой, тормозной и пневмосистемы туристических и коммерческих автобусов.',
      path: 'M 40 158 Q 130 158 156 112 L 156 58 Q 156 44 188 44 L 314 44',
      dot: [314, 44]
    },
    bay2: {
      label: 'ПОСТ № 2 · ЯМА ДО 15 М',
      title: 'Пост № 2 · Смотровая яма до 15 метров',
      desc: 'Второй крупногабаритный пост со смотровой ямой до 15 м: обслуживание ходовой, пневмоподвески, сцепления, КПП и редукторов автобусов.',
      path: 'M 40 158 Q 130 158 156 112 L 156 58 Q 156 44 188 44 L 424 44',
      dot: [424, 44]
    },
    bay3: {
      label: 'ПОСТ № 3 · ЯМА ДО 15 М',
      title: 'Пост № 3 · Смотровая яма до 15 метров',
      desc: 'Третий пост со смотровой ямой до 15 м для диагностики, электрики, ремонта двигателей и узлов пассажирского и коммерческого транспорта.',
      path: 'M 40 158 Q 130 158 156 112 L 156 96 Q 156 96 188 96 L 314 96',
      dot: [314, 96]
    },
    bay4: {
      label: 'АВТОПОДЪЁМНИК · СПб',
      title: 'Автоподъёмник для легковых авто и малого коммерческого транспорта',
      desc: 'Выделенный автоподъёмник на площадке в п. Парголово для обслуживания легковых автомобилей и малого коммерческого транспорта (Mercedes-Benz, Iveco, ГАЗель).',
      path: 'M 40 158 Q 130 158 156 112 L 156 96 Q 156 96 188 96 L 424 96',
      dot: [424, 96]
    },
    gate: {
      label: 'ВЪЕЗД / КПП',
      title: 'Удобный въезд · п. Парголово, ул. Ленинградская, 99',
      desc: 'Комфортный заезд для 12–15-метровых туристических автобусов, микроавтобусов и легковых автомобилей.',
      path: 'M 40 158 Q 130 158 156 124',
      dot: [156, 124]
    },
    parking: {
      label: 'СТОЯНКА ОЖИДАНИЯ',
      title: 'Стоянка ожидания для колонн и выдачи техники',
      desc: 'Удобно для корпоративных автопарков: можно пригнать автобус заранее или оставить на время ожидания запчастей.',
      path: 'M 40 158 Q 130 158 156 112 L 156 76 Q 156 58 124 58',
      dot: [124, 58]
    }
  };

  const mapZones = document.querySelectorAll('.map-zone');
  const mapPills = document.querySelectorAll('[data-bay-btn]');
  const mapLabel = document.getElementById('map-active-label');
  const mapTitle = document.getElementById('map-bay-title');
  const mapDesc = document.getElementById('map-bay-desc');
  const mapRoute = document.getElementById('map-route-path');
  const mapDot = document.getElementById('map-route-dot');

  function selectBay(key) {
    const b = BAY_INFO[key];
    if (!b) return;
    mapZones.forEach(z => z.classList.toggle('is-active', z.dataset.bay === key));
    mapPills.forEach(p => p.classList.toggle('is-active', p.dataset.bayBtn === key));
    if (mapLabel) mapLabel.textContent = b.label;
    if (mapTitle) mapTitle.textContent = b.title;
    if (mapDesc) mapDesc.textContent = b.desc;
    if (mapRoute) mapRoute.setAttribute('d', b.path);
    if (mapDot) {
      mapDot.setAttribute('cx', String(b.dot[0]));
      mapDot.setAttribute('cy', String(b.dot[1]));
    }
  }

  mapZones.forEach(zone => {
    zone.addEventListener('click', () => selectBay(zone.dataset.bay));
    zone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectBay(zone.dataset.bay);
      }
    });
  });

  mapPills.forEach(pill => pill.addEventListener('click', () => selectBay(pill.dataset.bayBtn)));

  /* ------------------------------------------------------------------------
     6. FAQ, TOAST & SLIDE-OVER BOOKING DRAWER
     ------------------------------------------------------------------------ */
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
      const addr = 'Санкт-Петербург, п. Парголово, ул. Ленинградская, 99 (ООО «ЛС-Сервис»)';
      try {
        await navigator.clipboard.writeText(addr);
        showToast('Адрес скопирован: п. Парголово, ул. Ленинградская, 99');
      } catch {
        showToast('Адрес станции: п. Парголово, ул. Ленинградская, 99');
      }
    });
  }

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

  drawerModeBtns.forEach(btn => btn.addEventListener('click', () => setDrawerMode(btn.dataset.drawerMode)));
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

  function trackServiceGoal(goalName) {
    try {
      const cfg = window.lsServiceConfig || {};
      if (cfg.metricaId && typeof window.ym === 'function') {
        window.ym(Number(cfg.metricaId), 'reachGoal', goalName);
      }
      if (typeof window.lsServiceAnalytics === 'function') {
        window.lsServiceAnalytics(goalName);
      }
    } catch (_) {
      /* ignore analytics errors */
    }
  }

  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => trackServiceGoal('service_contact_phone'));
  });

  if (bookingForm) {
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const formHintEl = bookingForm.querySelector('.form-hint');
    const cfg = window.lsServiceConfig || {};

    if (cfg.orderEndpoint && formHintEl) {
      formHintEl.innerHTML = 'Нажимая кнопку, вы соглашаетесь с <a href="' + (cfg.basePath || '') + 'politika-konfidencialnosti/" style="text-decoration:underline;">политикой обработки персональных данных</a>. Заявка сразу поступает мастеру-приёмщику.';
    }

    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!fModel.value.trim() || !fName.value.trim() || !fPhone.value.trim()) {
        showToast('Заполните марку техники, контактное лицо и телефон');
        if (!fModel.value.trim()) fModel.focus();
        else if (!fName.value.trim()) fName.focus();
        else fPhone.focus();
        return;
      }

      const hpInput = bookingForm.querySelector('input[name="website"]');
      const activeCity = document.body.dataset.city || 'Санкт-Петербург';
      const payload = {
        city: activeCity,
        mode: drawerMode,
        model: fModel.value.trim(),
        mileage: fMileage ? fMileage.value.trim() : '',
        visit_date: fDate ? fDate.value : '',
        fleet_size: fFleetSize ? fFleetSize.value : '',
        context: contextText ? contextText.textContent.trim() : '',
        task: fTask ? fTask.value.trim() : '',
        name: fName.value.trim(),
        phone: fPhone.value.trim(),
        page_url: window.location.pathname,
        website: hpInput ? hpInput.value : ''
      };

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      let ticket = `LS-26-${Math.floor(1000 + Math.random() * 8999)}`;

      if (cfg.orderEndpoint) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Отправляем заявку...';
        }
        try {
          const resp = await fetch(cfg.orderEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.ok) {
            throw new Error(data.error || 'Не удалось отправить заявку. Позвоните по номеру ' + (activeCity === 'Кингисепп' ? '+7 (964) 329-03-29.' : '+7 (963) 329-03-29.'));
          }
          ticket = data.ticket_id || ticket;
          trackServiceGoal('service_booking_success');
        } catch (err) {
          showToast(err.message || 'Ошибка отправки. Попробуйте ещё раз или позвоните.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
          return;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        }
      }

      if (ticketIdEl) ticketIdEl.textContent = ticket;

      const modeLabel = drawerMode === 'fleet'
        ? `Автопарк (${payload.fleet_size || '3+'} ед.)`
        : `Одна единица${payload.mileage ? ' · ' + payload.mileage : ''}`;

      if (ticketSummaryEl) {
        ticketSummaryEl.innerHTML = `
          <strong>Филиал:</strong> ${escapeHtml(payload.city)}<br>
          <strong>Техника:</strong> ${escapeHtml(payload.model)} (${escapeHtml(modeLabel)})<br>
          <strong>Контакт:</strong> ${escapeHtml(payload.name)} · ${escapeHtml(payload.phone)}<br>
          <strong>Задача:</strong> ${escapeHtml(payload.task || 'Уточнить при звонке мастера')}
        `;
      }

      bookingForm.style.display = 'none';
      if (drawerSuccess) drawerSuccess.classList.add('is-visible');
      showToast(cfg.orderEndpoint ? `Заявка ${ticket} принята в работу` : `Заявка ${ticket} сформирована`);
    });
  }
})();
