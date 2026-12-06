/* ==========================================================================
   LS SERVICE — CINEMA EDITION INTERACTIVE ENGINE
   Hero Scene Switcher · 3-Step Configurator + Obsidian Dossier ·
   Service Showroom · 4-Stage Protocol · 2-City Locations · FAQ · Booking Drawer
   ========================================================================== */
(() => {
  'use strict';

  const header = document.getElementById('cinema-header');
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const toastEl = document.getElementById('toast');
  const assetPrefix = document.body.dataset.assetPrefix || '../assets/';
  const pageCity = document.body.dataset.city || 'Санкт-Петербург';

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
  }

  /* 1. Sticky Cinema Header & Mobile Drawer */
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  function setMenuOpen(open) {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => setMenuOpen(burgerBtn.getAttribute('aria-expanded') !== 'true'));
    mobileDrawer.querySelectorAll('a, button').forEach(el => el.addEventListener('click', () => setMenuOpen(false)));
  }

  /* 2. Hero Cinema Scene Switcher */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const sceneBtns = Array.from(document.querySelectorAll('.scene-btn'));
  let sceneIdx = 0;

  function activateScene(idx) {
    sceneIdx = idx;
    heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    sceneBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
  }

  sceneBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => activateScene(i));
  });

  if (heroSlides.length > 1) {
    setInterval(() => activateScene((sceneIdx + 1) % heroSlides.length), 6500);
  }

  /* 3. Live 3-Step Visit Configurator + Obsidian Dossier */
  const CLASSES = {
    bus: {
      code: 'V-01',
      name: 'Туристический автобус',
      bay: 'Крупногабаритный пост (12–13 м)',
      img: 'real-yutong-side.jpg',
      models: 'Yutong 6128 / 6122, Higer V12 PRO'
    },
    mini: {
      code: 'V-02',
      name: 'Микроавтобус / Коммерческий',
      bay: 'Пост коммерческого транспорта',
      img: 'real-sprinter-907.jpg',
      models: 'Mercedes-Benz Sprinter 907, Iveco Daily'
    },
    vip: {
      code: 'V-03',
      name: 'Бизнес-вэн / Представительский',
      bay: 'Чистый пост бизнес-класса',
      img: 'real-black-fleet.jpg',
      models: 'Mercedes-Benz V-Class, Maybach'
    },
    fleet: {
      code: 'V-04',
      name: 'Корпоративный автопарк (3+ ед.)',
      bay: 'Выделенная линия B2B',
      img: 'real-fleet-lineup.jpg',
      models: 'Смешанный парк по договору'
    }
  };

  const TASKS = {
    to: {
      code: 'LS-01',
      title: 'Плановое ТО',
      desc: 'Регламентная замена масел, фильтров и проверка систем безопасности с фиксацией полной сервисной карты.',
      prep: [
        'Текущий пробег и дата последнего ТО',
        'VIN / модель и перечень замечаний водителя',
        'Удобное окно для постановки без сдвига рейсов'
      ]
    },
    diag: {
      code: 'LS-02',
      title: 'Компьютерная диагностика',
      desc: 'Чтение блоков ДВС, КПП, EBS/ABS и пневмоподвески с поиском первопричины и письменным заключением.',
      prep: [
        'Описание симптомов или коды на приборной панели',
        'Условия проявления неисправности (нагрузка, холод, трасса)',
        'При наличии — история прошлых ремонтов узла'
      ]
    },
    repair: {
      code: 'LS-03',
      title: 'Агрегатный ремонт и ходовая',
      desc: 'Дефектовка с фотофиксацией износа, согласование сметы до начала работ и контрольная проверка на выдаче.',
      prep: [
        'Узел обращения (ДВС, КПП, сцепление, тормоза, пневматика)',
        'Предпочтение по запчастям (со склада сервиса или свои)',
        'Желаемый срок возврата техники на линию'
      ]
    },
    b2b: {
      code: 'LS-04',
      title: 'Договор на обслуживание парка',
      desc: 'Планирование окон под расписание маршрутов, ЭДО, единая история по каждому борту в СПб и Кингисеппе.',
      prep: [
        'Список моделей и количество единиц в парке',
        'Реквизиты юрлица и предпочтительный формат расчётов',
        'Город базирования техники (СПб, Кингисепп, Усть-Луга)'
      ]
    }
  };

  const PRIORITIES = {
    plan: { code: 'P-01', label: 'Планово по графику' },
    near: { code: 'P-02', label: 'Ближайшее свободное окно' },
    urgent: { code: 'P-03', label: 'Срочно — техника снята с линии' }
  };

  const cfgState = { cls: 'bus', task: 'to', prio: 'plan', mileage: 120, addons: new Set() };

  const dImg = document.getElementById('dossier-img');
  const dSpec = document.getElementById('dossier-spec');
  const dTitle = document.getElementById('dossier-title');
  const dDesc = document.getElementById('dossier-desc');
  const dBay = document.getElementById('dossier-bay');
  const dPrio = document.getElementById('dossier-prio');
  const dList = document.getElementById('dossier-list');
  const dCta = document.getElementById('dossier-cta');
  const mileageSlider = document.getElementById('cfg-mileage');
  const mileageVal = document.getElementById('cfg-mileage-val');

  function renderDossier() {
    const c = CLASSES[cfgState.cls];
    const t = TASKS[cfgState.task];
    const p = PRIORITIES[cfgState.prio];
    if (!c || !t || !p) return;

    if (dImg) dImg.src = assetPrefix + c.img;
    if (dSpec) dSpec.textContent = `SPEC // ${c.code} · ${t.code} · ${p.code}`;
    if (dTitle) dTitle.textContent = `${t.title} · ${c.name}`;
    if (dDesc) dDesc.textContent = t.desc;
    if (dBay) dBay.textContent = c.bay;
    if (dPrio) dPrio.textContent = p.label;

    if (dList) {
      const items = [...t.prep];
      if (cfgState.addons.size > 0) {
        items.push('Дополнительно: ' + Array.from(cfgState.addons).join(', '));
      }
      dList.innerHTML = items.map(x => `<li>${x}</li>`).join('');
    }
  }

  document.querySelectorAll('[data-cfg-cls]').forEach(btn => {
    btn.addEventListener('click', () => {
      cfgState.cls = btn.dataset.cfgCls;
      document.querySelectorAll('[data-cfg-cls]').forEach(b => b.classList.toggle('is-selected', b === btn));
      renderDossier();
    });
  });

  document.querySelectorAll('[data-cfg-task]').forEach(btn => {
    btn.addEventListener('click', () => {
      cfgState.task = btn.dataset.cfgTask;
      document.querySelectorAll('[data-cfg-task]').forEach(b => b.classList.toggle('is-selected', b === btn));
      renderDossier();
    });
  });

  document.querySelectorAll('[data-cfg-prio]').forEach(btn => {
    btn.addEventListener('click', () => {
      cfgState.prio = btn.dataset.cfgPrio;
      document.querySelectorAll('[data-cfg-prio]').forEach(b => b.classList.toggle('is-selected', b === btn));
      renderDossier();
    });
  });

  if (mileageSlider && mileageVal) {
    mileageSlider.addEventListener('input', () => {
      cfgState.mileage = Number(mileageSlider.value);
      mileageVal.textContent = `${cfgState.mileage.toLocaleString('ru-RU')} 000 км`;
    });
  }

  document.querySelectorAll('[data-cfg-addon]').forEach(chip => {
    chip.addEventListener('click', () => {
      const label = chip.dataset.cfgAddon;
      if (cfgState.addons.has(label)) {
        cfgState.addons.delete(label);
        chip.classList.remove('is-selected');
      } else {
        cfgState.addons.add(label);
        chip.classList.add('is-selected');
      }
      renderDossier();
    });
  });

  renderDossier();

  /* 4. Cinema Service Showroom */
  const SERVICES = {
    to: {
      kicker: '01 // РЕГЛАМЕНТ',
      title: 'Плановое ТО-1, ТО-2 и сезонная подготовка',
      desc: 'Полный цикл регламентного обслуживания туристических и вахтовых автобусов с контролем тормозов, пневматики и рабочих жидкостей.',
      img: 'real-yutong-side.jpg',
      bullets: ['Замена масел и всех фильтров', 'Осмотр тормозной системы и колодок', 'Проверка пневмомагистралей и осушителя', 'Подготовка климата к зиме и лету']
    },
    diag: {
      kicker: '02 // ДИАГНОСТИКА',
      title: 'Компьютерная диагностика и поиск неисправностей',
      desc: 'Профильные сканеры под автобусную и коммерческую электронику: находим причину падения мощности, ошибок EBS/ABS и сбоев CAN-шины.',
      img: 'real-sprinter-907.jpg',
      bullets: ['Диагностика ДВС и топливной системы', 'Проверка модуляторов EBS и ABS', 'Калибровка пневмоподвески', 'Письменный отчёт до старта ремонта']
    },
    engine: {
      kicker: '03 // АГРЕГАТЫ',
      title: 'Ремонт двигателей, КПП и сцепления',
      desc: 'Текущий и капитальный ремонт силовых агрегатов, замена комплектов сцепления, обслуживание турбонаддува и редукторов.',
      img: 'real-iveco-daily.jpg',
      bullets: ['Дефектовка с фотофиксацией износа', 'Замена сцепления и маховиков', 'Ремонт КПП и редукторов мостов', 'Согласование сметы до начала работ']
    },
    air: {
      kicker: '04 // ПНЕВМОСИСТЕМА',
      title: 'Ходовая, тормозная и пневмосистема',
      desc: 'Устраняем утечки воздуха, меняем пневмобаллоны, суппорты, диски, амортизаторы и элементы рулевого управления.',
      img: 'real-spb-duo.jpg',
      bullets: ['Замена пневмобаллонов и кранов уровня', 'Ремонт тормозных суппортов', 'Переборка подвески и тяг', 'Проверка герметичности контуров']
    },
    b2b: {
      kicker: '05 // КОРПОРАТИВНЫМ ПАРКАМ',
      title: 'Сопровождение автопарков в СПб и Кингисеппе',
      desc: 'Единый договор для парков от 3 машин: работаем с НДС/ЭДО, держим приоритетные посты и ведём историю по каждому борту.',
      img: 'real-black-fleet.jpg',
      bullets: ['Договор и закрывающие по ЭДО', 'Приоритет при сходе с линии', 'Обслуживание в СПб и Кингисеппе', 'Личный мастер-приёмщик для парка']
    }
  };

  const shImg = document.getElementById('showroom-img');
  const shKicker = document.getElementById('showroom-kicker');
  const shTitle = document.getElementById('showroom-title');
  const shDesc = document.getElementById('showroom-desc');
  const shBullets = document.getElementById('showroom-bullets');
  const shCta = document.getElementById('showroom-cta');

  document.querySelectorAll('[data-service-key]').forEach(tab => {
    tab.addEventListener('click', () => {
      const s = SERVICES[tab.dataset.serviceKey];
      if (!s) return;
      document.querySelectorAll('[data-service-key]').forEach(t => t.classList.toggle('is-active', t === tab));
      if (shImg) shImg.src = assetPrefix + s.img;
      if (shKicker) shKicker.textContent = s.kicker;
      if (shTitle) shTitle.textContent = s.title;
      if (shDesc) shDesc.textContent = s.desc;
      if (shBullets) shBullets.innerHTML = s.bullets.map(b => `<li>${b}</li>`).join('');
      if (shCta) shCta.dataset.bookingContext = s.title;
    });
  });

  /* 5. Interactive 4-Stage Visit Protocol */
  const PROTOCOLS = {
    '1': {
      title: 'Приёмка и фиксация состояния',
      desc: 'Принимаем автобус в согласованное окно без очереди. Фиксируем пробег, комплектацию, симптомы со слов водителя и закрепляем пост.',
      docType: 'АКТ ПРИЁМКИ // № 01',
      rows: [['Статус', 'Пост закреплён'], ['Осмотр кузова и салона', 'Выполнен'], ['Замечания водителя', 'Внесены в карту']]
    },
    '2': {
      title: 'Инструментальная дефектовка и смета',
      desc: 'Проводим компьютерную и механическую диагностику. Отправляем перечень работ с фото изношенных узлов и точными сроками на согласование.',
      docType: 'ДЕФЕКТНАЯ ВЕДОМОСТЬ // № 02',
      rows: [['Фотофиксация узлов', 'Приложена'], ['Скрытые доплаты', 'Исключены'], ['Старт работ', 'После подтверждения']]
    },
    '3': {
      title: 'Выполнение работ на посту',
      desc: 'Мастера выполняют ремонт по регламенту завода-изготовителя. При выявлении смежного износа дополнительно согласуем шаг с ответственным.',
      docType: 'ЗАКАЗ-НАРЯД // № 03',
      rows: [['Запчасти', 'Со склада / клиента'], ['Контроль моментов', 'По регламенту'], ['Связь с мастером', 'Напрямую']]
    },
    '4': {
      title: 'Контрольная проверка и выдача на линию',
      desc: 'Проверяем узлы после сборки, сбрасываем и перепроверяем блоки электроники, оформляем акты для бухгалтерии и выпускаем технику в рейс.',
      docType: 'КАРТА ВЫДАЧИ // № 04',
      rows: [['Контрольный тест', 'Пройден'], ['Документы / ЭДО', 'Готовы'], ['Статус борта', 'Готов к линии']]
    }
  };

  const pTitle = document.getElementById('proto-title');
  const pDesc = document.getElementById('proto-desc');
  const pDocHead = document.getElementById('proto-doc-head');
  const pDocRows = document.getElementById('proto-doc-rows');

  document.querySelectorAll('[data-proto]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PROTOCOLS[btn.dataset.proto];
      if (!p) return;
      document.querySelectorAll('[data-proto]').forEach(b => b.classList.toggle('is-active', b === btn));
      if (pTitle) pTitle.textContent = p.title;
      if (pDesc) pDesc.textContent = p.desc;
      if (pDocHead) pDocHead.textContent = p.docType;
      if (pDocRows) {
        pDocRows.innerHTML = p.rows.map(([k, v]) => `<div class="proto-doc-row"><span>${k}</span><strong>${v}</strong></div>`).join('');
      }
    });
  });

  /* 6. Interactive 2-City Location Card */
  const LOCATIONS = {
    spb: {
      addr: 'Санкт-Петербург, Ленинградское шоссе, 99',
      area: 'Санкт-Петербург и Ленинградская область',
      hours: 'Ежедневно, 08:00–21:00',
      note: 'Крупногабаритные посты под автобусы 12–13 м, удобный заезд с магистрали.'
    },
    kng: {
      addr: 'Ленинградская область, г. Кингисепп (точный заезд уточнит мастер)',
      area: 'Кингисепп, порт Усть-Луга, Кингисеппский район',
      hours: 'Ежедневно, 08:00–21:00',
      note: 'Обслуживание и ремонт автобусов и вахтового парка без перегона техники в СПб.'
    }
  };

  const locAddr = document.getElementById('loc-addr');
  const locArea = document.getElementById('loc-area');
  const locHours = document.getElementById('loc-hours');
  const locNote = document.getElementById('loc-note');

  document.querySelectorAll('[data-loc-city]').forEach(btn => {
    btn.addEventListener('click', () => {
      const loc = LOCATIONS[btn.dataset.locCity];
      if (!loc) return;
      document.querySelectorAll('[data-loc-city]').forEach(b => b.classList.toggle('is-active', b === btn));
      if (locAddr) locAddr.textContent = loc.addr;
      if (locArea) locArea.textContent = loc.area;
      if (locHours) locHours.textContent = loc.hours;
      if (locNote) locNote.textContent = loc.note;
    });
  });

  /* 7. FAQ Accordion */
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.style.maxHeight = expanded ? '0px' : `${panel.scrollHeight}px`;
    });
  });

  /* 8. Booking Drawer */
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('booking-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const modeBtns = Array.from(document.querySelectorAll('[data-drawer-mode]'));
  const singleFields = document.getElementById('drawer-single-fields');
  const fleetFields = document.getElementById('drawer-fleet-fields');
  const ctxBox = document.getElementById('drawer-context');
  const ctxText = document.getElementById('drawer-context-text');
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('drawer-success');
  const ticketIdEl = document.getElementById('ticket-id');
  const ticketSummaryEl = document.getElementById('ticket-summary');
  const fModel = document.getElementById('f-model');
  const fMileage = document.getElementById('f-mileage');
  const fFleet = document.getElementById('f-fleet');
  const fTask = document.getElementById('f-task');
  const fName = document.getElementById('f-name');
  const fPhone = document.getElementById('f-phone');
  let drawerMode = 'single';

  function setDrawerMode(mode) {
    drawerMode = mode === 'fleet' ? 'fleet' : 'single';
    modeBtns.forEach(b => b.classList.toggle('is-active', b.dataset.drawerMode === drawerMode));
    if (singleFields) singleFields.style.display = drawerMode === 'fleet' ? 'none' : '';
    if (fleetFields) fleetFields.style.display = drawerMode === 'fleet' ? '' : 'none';
  }

  function openDrawer({ mode = 'single', context = '', prefillTask = '', prefillMileage = '' } = {}) {
    setDrawerMode(mode);
    if (form) form.style.display = '';
    if (successBox) successBox.classList.remove('is-visible');
    if (ctxBox && ctxText) {
      if (context) {
        ctxText.textContent = context;
        ctxBox.classList.add('is-visible');
      } else {
        ctxBox.classList.remove('is-visible');
      }
    }
    if (fTask && prefillTask) fTask.value = prefillTask;
    if (fMileage && prefillMileage) fMileage.value = prefillMileage;
    if (backdrop) backdrop.classList.add('is-open');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    if (backdrop) backdrop.classList.remove('is-open');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('drawer-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(btn => {
    btn.addEventListener('click', () => {
      openDrawer({
        mode: btn.dataset.bookingMode || 'single',
        context: btn.dataset.bookingContext || `Филиал: ${pageCity}`,
        prefillTask: btn.dataset.bookingContext ? `Задача: ${btn.dataset.bookingContext}.` : ''
      });
    });
  });

  if (dCta) {
    dCta.addEventListener('click', () => {
      const c = CLASSES[cfgState.cls];
      const t = TASKS[cfgState.task];
      const p = PRIORITIES[cfgState.prio];
      const addons = cfgState.addons.size ? ` Дополнительно: ${Array.from(cfgState.addons).join(', ')}.` : '';
      openDrawer({
        mode: cfgState.cls === 'fleet' || cfgState.task === 'b2b' ? 'fleet' : 'single',
        context: `${c.name} · ${t.title} · ${p.label}`,
        prefillTask: `${t.title} (${p.label}).${addons}`,
        prefillMileage: `${cfgState.mileage.toLocaleString('ru-RU')} 000 км`
      });
    });
  }

  modeBtns.forEach(b => b.addEventListener('click', () => setDrawerMode(b.dataset.drawerMode)));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  const doneBtn = document.getElementById('close-after-success');
  if (doneBtn) doneBtn.addEventListener('click', closeDrawer);
  const againBtn = document.getElementById('new-booking-btn');
  if (againBtn && form && successBox) {
    againBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = '';
      successBox.classList.remove('is-visible');
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDrawer();
      setMenuOpen(false);
    }
  });

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!fModel.value.trim() || !fName.value.trim() || !fPhone.value.trim()) {
        showToast('Заполните марку техники, имя и телефон');
        return;
      }
      const ticket = `LSS-${Math.floor(1000 + Math.random() * 8999)}`;
      if (ticketIdEl) ticketIdEl.textContent = ticket;
      if (ticketSummaryEl) {
        const extra = drawerMode === 'fleet' ? `Автопарк (${fFleet.value || '3+'} ед.)` : `1 ед.${fMileage.value ? ' · ' + fMileage.value : ''}`;
        ticketSummaryEl.innerHTML = `
          <strong>Филиал:</strong> ${esc(pageCity)}<br>
          <strong>Техника:</strong> ${esc(fModel.value.trim())} (${esc(extra)})<br>
          <strong>Контакт:</strong> ${esc(fName.value.trim())} · ${esc(fPhone.value.trim())}<br>
          <strong>Задача:</strong> ${esc(fTask.value.trim() || 'Уточнить при звонке мастера')}
        `;
      }
      form.style.display = 'none';
      if (successBox) successBox.classList.add('is-visible');
      showToast(`Заявка ${ticket} сформирована`);
    });
  }
})();
