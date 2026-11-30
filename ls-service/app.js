/* ==========================================================================
   LS SERVICE — Interactive Engineering Engine
   Blueprint Inspector · R6 Cutaway · Maintenance Configurator · Booking Drawer
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA MODELS — Coach Subsystems & R6 Engine Cutaway
     ------------------------------------------------------------------------ */
  const COACH_ZONES = {
    engine: {
      code: 'УЗЕЛ 01 / МОТОРНЫЙ ОТСЕК',
      coords: 'L: 12 200 MM · REAR COMPARTMENT · ACTIVE: 01 ENGINE',
      time: 'Диагностика: 60–90 мин',
      title: 'Силовой агрегат и топливная система',
      desc: 'Полный цикл работ по рядным дизельным двигателям заднего расположения — от поиска потери тяги и перегрева до переборки ГБЦ и капитального ремонта.',
      tags: ['Weichai WP10 / WP12', 'Cummins ISL / ISG', 'Yuchai', 'Mercedes OM457', 'Bosch Common Rail'],
      checks: [
        'Компьютерная диагностика ECU, давление в рампе, балансировка форсунок',
        'Опрессовка впуска, турбокомпрессора, интеркулера и системы охлаждения',
        'Регулировка клапанов, ремонт ГБЦ, замена прокладок и теплообменников',
        'Диагностика и обслуживание систем SCR / AdBlue и рециркуляции EGR'
      ]
    },
    transmission: {
      code: 'УЗЕЛ 02 / ТРАНСМИССИЯ И МОСТ',
      coords: 'L: 12 200 MM · DRIVETRAIN AXIS · ACTIVE: 02 TRANSMISSION',
      time: 'Диагностика: 60 мин',
      title: 'КПП, сцепление и ведущий мост',
      desc: 'Обслуживание и ремонт механических, роботизированных и автоматических коробок передач, узлов сцепления, карданных валов и редукторов заднего моста.',
      tags: ['ZF EcoLife / AS-Tronic', 'Fast Gear', 'Voith DIWA', 'Allison', 'ПГУ и сцепление'],
      checks: [
        'Чтение ошибок блока КПП, проверка давления масла и калибровка сцепления',
        'Замена диска, корзины, выжимного подшипника, маховика и ПГУ',
        'Замена масла и фильтров АКПП/МКПП, устранение течей сальников',
        'Дефектовка карданного вала, крестовин и главной пары редуктора'
      ]
    },
    pneumatics: {
      code: 'УЗЕЛ 03 / ПНЕВМАТИКА И ТОРМОЗА',
      coords: 'L: 12 200 MM · 10.0 BAR AIR CIRCUIT · ACTIVE: 03 PNEUMATICS',
      time: 'Диагностика: 45–60 мин',
      title: 'Пневмосистема, EBS/ABS и тормоза',
      desc: 'Поиск микроутечек воздуха, восстановление эффективности торможения и точная настройка систем управления уровнем пола ECAS.',
      tags: ['WABCO EBS / ECAS', 'Knorr-Bremse', 'Осушитель воздуха', 'Суппорты', 'Ретардер Voith / Telma'],
      checks: [
        'Инструментальный поиск утечек по контурам, проверка компрессора и 4-контурного крана',
        'Замена пневмобаллонов, датчиков уровня пола и калибровка подвески ECAS',
        'Переборка тормозных суппортов, замена дисков, колодок и энергоаккумуляторов',
        'Замена патрона осушителя и диагностика горного тормоза / ретардера'
      ]
    },
    chassis: {
      code: 'УЗЕЛ 04 / ХОДОВАЯ И РУЛЕВОЕ',
      coords: 'L: 12 200 MM · FRONT AXLE & STEERING · ACTIVE: 04 CHASSIS',
      time: 'Осмотр на яме: 45 мин',
      title: 'Передняя подвеска и рулевое управление',
      desc: 'Устранение стуков, вибраций, увода автобуса с траектории и преждевременного износа резины на передней оси.',
      tags: ['Независимая подвеска ZF', 'Шкворни', 'ГУР', 'Амортизаторы', 'Сход-развал'],
      checks: [
        'Проверка люфтов шкворней, шаровых опор, рулевых тяг и наконечников',
        'Оценка состояния ступичных подшипников, сайлентблоков и амортизаторов',
        'Диагностика насоса ГУР, рулевого редуктора и герметичности шлангов',
        'Контроль геометрии осей и регулировка углов установки колёс'
      ]
    },
    climate: {
      code: 'УЗЕЛ 05 / КЛИМАТ И CAN-ЭЛЕКТРИКА',
      coords: 'L: 12 200 MM · HVAC & J1939 BUS · ACTIVE: 05 CLIMATE',
      time: 'Диагностика: 60–90 мин',
      title: 'Кондиционеры, Webasto и бортовая сеть',
      desc: 'Надёжный климат в салоне в любой сезон и профессиональный поиск сложных электрических неисправностей по мультиплексной CAN-шине.',
      tags: ['Webasto / Eberspächer', 'Valeo / Spheros', 'Songz / Kelin', 'CAN / J1939', 'Генераторы 24V'],
      checks: [
        'Заправка, опрессовка и ремонт компрессоров крышных кондиционеров',
        'Чистка горелок, замена насосов и ремонт предпусковых отопителей Webasto',
        'Поиск обрывов, окислений и просадок напряжения в жгутах 24V и шине CAN',
        'Обслуживание стартеров, генераторов, АКБ и бортовых блоков управления'
      ]
    },
    body: {
      code: 'УЗЕЛ 06 / КУЗОВ И БЕЗОПАСНОСТЬ',
      coords: 'L: 12 200 MM · DOORS & ACCESS · ACTIVE: 06 BODY',
      time: 'Осмотр: 30–45 мин',
      title: 'Приводы дверей, кузов и подготовка к линии',
      desc: 'Чёткая и безопасная работа пассажирских дверей, оптики, стеклоочистителей и систем безопасности перед выпуском на маршрут.',
      tags: ['Пневмоприводы дверей', 'Замки багажников', 'Оптика и свет', 'Подготовка к ТО', 'Трапеция дворников'],
      checks: [
        'Регулировка и ремонт пневмоцилиндров, распределителей и датчиков защемления дверей',
        'Обслуживание петель, уплотнителей и газовых упоров багажных люков',
        'Регулировка головного света, замена оптики, зеркал и механизмов стеклоочистителей',
        'Комплексная проверка автобуса перед прохождением техосмотра и дальним рейсом'
      ]
    }
  };

  const ENGINE_PARTS = {
    head: {
      code: 'ДВС R6 · E1 / ГОЛОВКА БЛОКА (ГБЦ)',
      coords: 'INLINE-6 DIESEL · VALVETRAIN · ACTIVE: E1 HEAD',
      time: 'Проверка: 60–120 мин',
      title: 'Головка блока цилиндров и клапаны',
      desc: 'Верхняя часть дизеля, отвечающая за газообмен и герметичность камер сгорания. Критична к перегреву и регламентной регулировке зазоров.',
      tags: ['Регулировка клапанов', 'Опрессовка ГБЦ', 'Шлифовка плоскости', 'Прокладка ГБЦ', 'Распредвал'],
      checks: [
        'Регламентная регулировка тепловых зазоров клапанов каждые 60 000 км',
        'Проверка прорыва газов в систему охлаждения, замена прокладки ГБЦ',
        'Опрессовка, фрезеровка плоскости и притирка клапанов на стенде',
        'Замена маслосъёмных колпачков, направляющих и коромысел'
      ]
    },
    fuel: {
      code: 'ДВС R6 · E2 / ТОПЛИВНАЯ СИСТЕМА',
      coords: 'INLINE-6 DIESEL · 1800 BAR RAIL · ACTIVE: E2 COMMON RAIL',
      time: 'Диагностика: 60 мин',
      title: 'Рампа Common Rail, ТНВД и форсунки',
      desc: 'Высокоточная система впрыска высокого давления. От её состояния напрямую зависят расход дизеля, лёгкий зимний запуск и отсутствие дымности.',
      tags: ['Bosch Common Rail', 'Denso', 'Форсунки', 'ТНВД', 'Сепаратор топлива'],
      checks: [
        'Контроль заданного и фактического давления в рампе под нагрузкой',
        'Тест форсунок на слив в обратку и анализ коррекций по цилиндрам',
        'Замена медных шайб, уплотнений, дозатора и регулятора давления',
        'Промывка топливных магистралей и обслуживание сепаратора с подогревом'
      ]
    },
    block: {
      code: 'ДВС R6 · E3 / БЛОК ЦИЛИНДРОВ И ЦПГ',
      coords: 'INLINE-6 DIESEL · CRANK & PISTONS · ACTIVE: E3 BLOCK',
      time: 'Эндоскопия / замер: 90 мин',
      title: 'Блок цилиндров, поршневая и КШМ',
      desc: 'Силовая основа двигателя: гильзы, поршни, кольца, коленчатый вал и вкладыши, рассчитанные на сотни тысяч километров пробега при правильном ТО.',
      tags: ['Замер компрессии', 'Эндоскопия', 'Гильзовка', 'Коленвал и вкладыши', 'Давление масла'],
      checks: [
        'Механический замер давления масла и компрессии по всем 6 цилиндрам',
        'Видеоэндоскопия стенок цилиндров без снятия головки блока',
        'Замена коренных и шатунных вкладышей, сальников коленвала',
        'Капитальная переборка ЦПГ с контролем всех зазоров и моментов затяжки'
      ]
    },
    turbo: {
      code: 'ДВС R6 · E4 / НАДДУВ И ОХЛАЖДЕНИЕ',
      coords: 'INLINE-6 DIESEL · BOOST & CAC · ACTIVE: E4 TURBO',
      time: 'Опрессовка: 45–60 мин',
      title: 'Турбокомпрессор и интеркулер',
      desc: 'Обеспечивает номинальную тягу автобуса в гору и при полной загрузке 55 пассажиров. Негерметичный патрубок способен снизить мощность на 30%.',
      tags: ['Holset', 'BorgWarner', 'Garrett', 'Интеркулер', 'Актуатор геометрии'],
      checks: [
        'Проверка осевого и радиального люфта ротора турбины и утечек масла',
        'Дымогенератор и опрессовка впускного тракта, патрубков и интеркулера',
        'Диагностика актуатора и датчика давления наддува в динамике',
        'Замена или ремонт турбокомпрессора с обязательной проверкой подачи масла'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. HEADER, MOBILE MENU & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const heroImg = document.getElementById('hero-img');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (heroImg && y < 900) {
      heroImg.style.transform = `scale(${1.03 + y * 0.00008}) translateY(${y * 0.09}px)`;
    }
  }, { passive: true });

  // Active nav highlighting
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

  // Mobile Menu
  function setMobileMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isOpen);
  });

  mobileMenu.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => setMobileMenu(false));
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE BLUEPRINT & ENGINE CUTAWAY CONTROLLER
     ------------------------------------------------------------------------ */
  const svgCoach = document.getElementById('svg-coach');
  const svgEngine = document.getElementById('svg-engine');
  const bpCoords = document.getElementById('bp-coords');
  const bpZoneNav = document.getElementById('bp-zone-nav');
  const bpViewBtns = document.querySelectorAll('[data-bp-view]');
  const symptomChips = document.querySelectorAll('[data-symptom-target]');

  const dossierCode = document.getElementById('dossier-code');
  const dossierTime = document.getElementById('dossier-time');
  const dossierTitle = document.getElementById('dossier-title');
  const dossierDesc = document.getElementById('dossier-desc');
  const dossierTags = document.getElementById('dossier-tags');
  const dossierList = document.getElementById('dossier-list');
  const dossierBookBtn = document.getElementById('dossier-book-btn');

  let currentBpView = 'coach';
  let currentCoachZone = 'engine';
  let currentEnginePart = 'head';
  let activeSymptomText = '';

  function renderDossier(item) {
    dossierCode.textContent = item.code;
    dossierTime.textContent = item.time;
    dossierTitle.textContent = item.title;
    dossierDesc.textContent = item.desc;
    bpCoords.textContent = item.coords;

    dossierTags.innerHTML = item.tags
      .map(t => `<span class="dossier-tag">${t}</span>`)
      .join('');

    dossierList.innerHTML = item.checks
      .map(c => `<li>${c}</li>`)
      .join('');
  }

  function renderBottomPills() {
    if (currentBpView === 'coach') {
      const items = [
        ['engine', '01', 'Двигатель (задний отсек)'],
        ['transmission', '02', 'КПП и ведущий мост'],
        ['pneumatics', '03', 'Пневматика и тормоза'],
        ['chassis', '04', 'Ходовая и рулевое'],
        ['climate', '05', 'Климат и CAN-электрика'],
        ['body', '06', 'Кузов и приводы дверей']
      ];
      bpZoneNav.style.gridTemplateColumns = '';
      bpZoneNav.innerHTML = items.map(([key, num, label]) => `
        <button type="button" class="bp-zone-pill ${key === currentCoachZone ? 'is-active' : ''}" data-zone="${key}">
          <span class="bp-pill-num">${num}</span> ${label}
        </button>
      `).join('');
    } else {
      const items = [
        ['head', 'E1', 'Головка блока (ГБЦ)'],
        ['fuel', 'E2', 'Топливная Common Rail'],
        ['block', 'E3', 'Блок цилиндров и ЦПГ'],
        ['turbo', 'E4', 'Турбокомпрессор']
      ];
      bpZoneNav.style.gridTemplateColumns = 'repeat(2, 1fr)';
      bpZoneNav.innerHTML = items.map(([key, num, label]) => `
        <button type="button" class="bp-zone-pill ${key === currentEnginePart ? 'is-active' : ''}" data-engine-part="${key}">
          <span class="bp-pill-num">${num}</span> ${label}
        </button>
      `).join('');
    }
  }

  function selectCoachZone(zoneKey, keepSymptom = false) {
    if (!COACH_ZONES[zoneKey]) return;
    currentCoachZone = zoneKey;
    if (!keepSymptom) {
      activeSymptomText = '';
      symptomChips.forEach(c => c.classList.toggle('is-active', c.dataset.symptomTarget === zoneKey));
    }

    svgCoach.querySelectorAll('[data-zone]').forEach(el => {
      el.classList.toggle('is-active', el.dataset.zone === zoneKey);
    });
    bpZoneNav.querySelectorAll('[data-zone]').forEach(el => {
      el.classList.toggle('is-active', el.dataset.zone === zoneKey);
    });

    renderDossier(COACH_ZONES[zoneKey]);
  }

  function selectEnginePart(partKey) {
    if (!ENGINE_PARTS[partKey]) return;
    currentEnginePart = partKey;

    svgEngine.querySelectorAll('[data-engine-part]').forEach(el => {
      el.classList.toggle('is-active', el.dataset.enginePart === partKey);
    });
    bpZoneNav.querySelectorAll('[data-engine-part]').forEach(el => {
      el.classList.toggle('is-active', el.dataset.enginePart === partKey);
    });

    renderDossier(ENGINE_PARTS[partKey]);
  }

  function switchBlueprintView(view) {
    currentBpView = view;
    bpViewBtns.forEach(btn => {
      const active = btn.dataset.bpView === view;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    svgCoach.classList.toggle('is-hidden', view !== 'coach');
    svgEngine.classList.toggle('is-hidden', view !== 'engine');
    renderBottomPills();

    if (view === 'coach') {
      selectCoachZone(currentCoachZone, true);
    } else {
      activeSymptomText = '';
      symptomChips.forEach(c => c.classList.toggle('is-active', c.dataset.symptomTarget === 'engine'));
      selectEnginePart(currentEnginePart);
    }
  }

  bpViewBtns.forEach(btn => {
    btn.addEventListener('click', () => switchBlueprintView(btn.dataset.bpView));
  });

  // Delegate clicks & keyboard on coach SVG
  svgCoach.addEventListener('click', (e) => {
    const target = e.target.closest('[data-zone]');
    if (target) selectCoachZone(target.dataset.zone);
  });
  svgCoach.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target.closest('[data-zone]');
      if (target) {
        e.preventDefault();
        selectCoachZone(target.dataset.zone);
      }
    }
  });

  // Delegate clicks & keyboard on engine SVG
  svgEngine.addEventListener('click', (e) => {
    const target = e.target.closest('[data-engine-part]');
    if (target) selectEnginePart(target.dataset.enginePart);
  });
  svgEngine.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target.closest('[data-engine-part]');
      if (target) {
        e.preventDefault();
        selectEnginePart(target.dataset.enginePart);
      }
    }
  });

  // Delegate clicks on bottom zone pills
  bpZoneNav.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.zone) selectCoachZone(btn.dataset.zone);
    if (btn.dataset.enginePart) selectEnginePart(btn.dataset.enginePart);
  });

  // Symptom Triage Chips
  symptomChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const zone = chip.dataset.symptomTarget;
      activeSymptomText = chip.dataset.symptomLabel;
      symptomChips.forEach(c => c.classList.toggle('is-active', c === chip));
      if (currentBpView !== 'coach') switchBlueprintView('coach');
      selectCoachZone(zone, true);
    });
  });

  // Book from Dossier
  dossierBookBtn.addEventListener('click', () => {
    const activeData = currentBpView === 'coach' ? COACH_ZONES[currentCoachZone] : ENGINE_PARTS[currentEnginePart];
    const summary = activeSymptomText
      ? `${activeData.title} · Симптом: ${activeSymptomText}`
      : `${activeData.code}: ${activeData.title}`;
    openBookingDrawer({
      mode: 'single',
      context: summary,
      taskPrefill: `Диагностика / ремонт узла: ${activeData.title}${activeSymptomText ? '. Симптом: ' + activeSymptomText : ''}.`
    });
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE MAINTENANCE & FLEET CONFIGURATOR
     ------------------------------------------------------------------------ */
  const calcState = {
    mode: 'single',
    brand: 'Yutong',
    mileage: 60000,
    fleetCount: 8,
    task: 'to'
  };

  const calcModeBtns = document.querySelectorAll('[data-calc-mode]');
  const calcBrandChips = document.querySelectorAll('#calc-brand-chips .select-chip');
  const calcBrandDisplay = document.getElementById('calc-brand-display');
  const sliderSingleWrap = document.getElementById('calc-slider-single');
  const sliderFleetWrap = document.getElementById('calc-slider-fleet');
  const mileageInput = document.getElementById('calc-mileage');
  const mileageVal = document.getElementById('calc-mileage-val');
  const fleetInput = document.getElementById('calc-fleet-count');
  const fleetVal = document.getElementById('calc-fleet-val');
  const taskCards = document.querySelectorAll('#calc-task-grid .task-card');

  const consoleBadge = document.getElementById('console-badge');
  const consoleTitle = document.getElementById('console-title');
  const consoleMeta = document.getElementById('console-meta');
  const consoleDuration = document.getElementById('console-duration');
  const consoleBay = document.getElementById('console-bay');
  const consoleChecklist = document.getElementById('console-checklist');
  const consolePrep = document.getElementById('console-prep');
  const calcSubmitBtn = document.getElementById('calc-submit-btn');

  function formatNumber(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function pluralBuses(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} автобус`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} автобуса`;
    return `${n} автобусов`;
  }

  function updateCalculator() {
    const { mode, brand, mileage, fleetCount, task } = calcState;
    const isLightBus = brand.includes('Sprinter');

    let badge = '';
    let title = '';
    let meta = '';
    let duration = '';
    let bay = '';
    let checklist = [];
    let prep = '';

    if (mode === 'fleet') {
      badge = `ПРОГРАММА B2B · ${fleetCount} ЕД. ТЕХНИКИ`;
      title = `График обслуживания парка ${brand}`;
      meta = 'ДОГОВОР · БЕЗНАЛ С НДС / ЭДО · ПЕРСОНАЛЬНЫЙ МАСТЕР';
      duration = fleetCount >= 12 ? 'Поочерёдно, 2 поста' : 'Межрейсовые окна';
      bay = fleetCount >= 12 ? 'Резерв 2 постов' : 'Приоритетный пост';
      checklist = [
        `Составление индивидуального графика ТО для ${pluralBuses(fleetCount)} без срыва рейсов`,
        `Резерв ходовых фильтров, масел и расходников на складе под парк ${brand}`,
        'Единая сервисная история и дефектовка с фото/видео по каждому VIN',
        'Приоритетная постановка в бокс при внеплановой неисправности на линии',
        'Ежемесячное закрытие по ЭДО, заказ-нарядам и актам выполненных работ'
      ];
      prep = '<strong>Что подготовить:</strong> список техники (марки, модели, год выпуска), желаемый график заездов и реквизиты компании для проекта договора.';
    } else if (task === 'to') {
      const isMajor = mileage >= 120000 && mileage % 60000 === 0;
      const isMid = mileage >= 45000;
      const tier = isMajor ? 'БОЛЬШОЕ ТО-3' : (isMid ? 'РЕГЛАМЕНТ ТО-2' : 'БАЗОВОЕ ТО-1');

      badge = `${tier} · ${formatNumber(mileage)} КМ`;
      title = `${isMajor ? 'Комплексное' : (isMid ? 'Расширенное' : 'Регламентное')} ТО для ${brand}`;
      meta = isLightBus ? 'ПРОФИЛЬ: КОММЕРЧЕСКИЙ МИКРОАВТОБУС · СТАНДАРТ LSBUS' : 'ПРОФИЛЬ: ТУРИСТИЧЕСКИЙ / МЕЖГОРОД · СТАНДАРТ LSBUS';
      duration = isMajor ? '5 — 7 часов' : (isMid ? '3 — 5 часов' : '2 — 3 часа');
      bay = isLightBus ? 'Пост коммерч. техники' : '1 сквозной пост (15 м)';
      checklist = [
        'Замена моторного масла, масляного, топливных (грубой/тонкой) и воздушного фильтров',
        'Компьютерное чтение блоков ECU / EBS / ECAS и сброс сервисного интервала',
        'Осмотр ходовой на яме: пневмобаллоны, суппорты, остаток колодок, рулевые тяги',
        isMajor
          ? 'Замена масел в КПП и редукторе моста, регулировка клапанов и ревизия ремней'
          : 'Проверка приводных ремней, роликов, уровня и плотности антифриза',
        'Замена патрона осушителя воздуха и проверка герметичности тормозных контуров'
      ];
      prep = '<strong>Что подготовить:</strong> VIN-номер для точного подбора OEM-фильтров, текущий пробег и сервисную книжку (при наличии).';
    } else if (task === 'diag') {
      badge = `ДИАГНОСТИКА · ${brand.toUpperCase()}`;
      title = `Инструментальный поиск неисправности`;
      meta = 'ДИЛЕРСКИЙ СКАНЕР · J1939 · ОСЦИЛЛОГРАФИЯ';
      duration = '60 — 90 минут';
      bay = 'Пост диагностики';
      checklist = [
        'Считывание активных и архивных кодов ошибок по всем электронным блокам',
        'Проверка параметров двигателя, наддува и Common Rail в реальном времени',
        'Механическая ревизия заявленного узла на смотровой яме или колоннах',
        'Проверка жгутов проводки, датчиков и CAN-шины при плавающих ошибках',
        'Выдача диагностического листа и фото/видео-дефектовки с планом ремонта'
      ];
      prep = '<strong>Что подготовить:</strong> описание условий проявления симптома (на холодную, под нагрузкой, в гору) и фото кодов ошибок на панели.';
    } else if (task === 'repair') {
      badge = `АГРЕГАТНЫЙ РЕМОНТ · ${brand.toUpperCase()}`;
      title = `Ремонт узла по дефектовке`;
      meta = 'СОГЛАСОВАНИЕ СМЕТЫ ДО НАЧАЛА РАБОТ · ГАРАНТИЯ';
      duration = 'От 1 смены';
      bay = 'Агрегатный пост / колонны';
      checklist = [
        'Контрольный входной осмотр и верификация ранее выявленной неисправности',
        'Подбор оригинальных или проверенных OEM-запчастей с подтверждением сроков',
        'Демонтаж, ремонт или замена узла с контролем заводских моментов затяжки',
        'Контрольный запуск, компьютерная адаптация / калибровка после сборки',
        'Выходной контроль ОТК и передача автобуса с закрывающими документами'
      ];
      prep = '<strong>Что подготовить:</strong> заключение предыдущей диагностики (если есть), VIN-номер и дату, к которой автобус должен выйти на маршрут.';
    } else {
      badge = `СЕЗОННЫЙ СЕРВИС · ${brand.toUpperCase()}`;
      title = `Сезонная подготовка ${brand} к пику`;
      meta = 'КЛИМАТ · ПНЕВМАТИКА · ПРЕДПУСКОВОЙ ПОДОГРЕВ';
      duration = '3 — 4 часа';
      bay = '1 сквозной пост';
      checklist = [
        'Диагностика, чистка и запуск автономного отопителя Webasto / Eberspächer',
        'Проверка давления, герметичности и производительности крышного кондиционера',
        'Замена патрона осушителя и удаление конденсата из ресиверов пневмосистемы',
        'Тест АКБ под нагрузкой, проверка зарядки генератора и плотности антифриза',
        'Ревизия уплотнителей и регулировка пневмоприводов пассажирских дверей'
      ];
      prep = '<strong>Что подготовить:</strong> марку установленного отопителя/кондиционера (если известна) и список замечаний от водителя по салону.';
    }

    consoleBadge.textContent = badge;
    consoleTitle.textContent = title;
    consoleMeta.textContent = meta;
    consoleDuration.textContent = duration;
    consoleBay.textContent = bay;
    consoleChecklist.innerHTML = checklist
      .map((item, idx) => `<li><span class="console-check-icon">0${idx + 1}</span><span>${item}</span></li>`)
      .join('');
    consolePrep.innerHTML = prep;
  }

  calcModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      calcState.mode = btn.dataset.calcMode;
      calcModeBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      sliderSingleWrap.style.display = calcState.mode === 'single' ? '' : 'none';
      sliderFleetWrap.style.display = calcState.mode === 'fleet' ? '' : 'none';
      updateCalculator();
    });
  });

  calcBrandChips.forEach(chip => {
    chip.addEventListener('click', () => {
      calcState.brand = chip.dataset.brand;
      calcBrandDisplay.textContent = calcState.brand;
      calcBrandChips.forEach(c => c.classList.toggle('is-active', c === chip));
      updateCalculator();
    });
  });

  mileageInput.addEventListener('input', () => {
    calcState.mileage = Number(mileageInput.value);
    mileageVal.textContent = `${formatNumber(calcState.mileage)} км`;
    updateCalculator();
  });

  fleetInput.addEventListener('input', () => {
    calcState.fleetCount = Number(fleetInput.value);
    fleetVal.textContent = pluralBuses(calcState.fleetCount);
    updateCalculator();
  });

  taskCards.forEach(card => {
    card.addEventListener('click', () => {
      calcState.task = card.dataset.task;
      taskCards.forEach(c => c.classList.toggle('is-active', c === card));
      updateCalculator();
    });
  });

  calcSubmitBtn.addEventListener('click', () => {
    const contextText = `${consoleBadge.textContent} — ${consoleTitle.textContent}`;
    openBookingDrawer({
      mode: calcState.mode,
      brand: calcState.brand,
      mileage: calcState.mode === 'single' ? `${formatNumber(calcState.mileage)} км` : '',
      fleetCount: calcState.fleetCount,
      context: contextText,
      taskPrefill: `Интересует: ${consoleTitle.textContent} (${consoleBadge.textContent}).`
    });
  });

  // Initial calculator render
  updateCalculator();

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('#faq-list .faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-panel').style.maxHeight = null;
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. COPY ADDRESS & TOAST
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  const copyAddressBtn = document.getElementById('copy-address-btn');
  copyAddressBtn.addEventListener('click', async () => {
    const addr = 'Ленинградское шоссе, 99 (ООО «ЛС-Сервис»)';
    try {
      await navigator.clipboard.writeText(addr);
      showToast('Адрес скопирован: Ленинградское шоссе, 99');
    } catch {
      showToast('Адрес станции: Ленинградское шоссе, 99');
    }
  });

  /* ------------------------------------------------------------------------
     7. SLIDE-OVER BOOKING DRAWER
     ------------------------------------------------------------------------ */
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

  // Default tomorrow date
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
    singleFields.style.display = mode === 'single' ? '' : 'none';
    fleetFields.style.display = mode === 'fleet' ? '' : 'none';
  }

  function openBookingDrawer(opts = {}) {
    setDrawerMode(opts.mode || 'single');

    bookingForm.style.display = '';
    drawerSuccess.classList.remove('is-visible');

    if (opts.context) {
      contextTextEl.textContent = opts.context;
      contextPill.classList.add('is-visible');
    } else {
      contextPill.classList.remove('is-visible');
    }

    if (opts.brand) fModel.value = opts.brand;
    if (opts.mileage) fMileage.value = opts.mileage;
    if (opts.fleetCount) fFleetSize.value = opts.fleetCount;
    if (opts.taskPrefill) fTask.value = opts.taskPrefill;

    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    setTimeout(() => fModel.focus(), 260);
  }

  function closeBookingDrawer() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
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

  drawerClose.addEventListener('click', closeBookingDrawer);
  backdrop.addEventListener('click', closeBookingDrawer);
  closeAfterSuccessBtn.addEventListener('click', closeBookingDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeBookingDrawer();
    }
  });

  newBookingBtn.addEventListener('click', () => {
    bookingForm.reset();
    contextPill.classList.remove('is-visible');
    bookingForm.style.display = '';
    drawerSuccess.classList.remove('is-visible');
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!fModel.value.trim() || !fName.value.trim() || !fPhone.value.trim()) {
      showToast('Заполните марку техники, контактное лицо и телефон');
      if (!fModel.value.trim()) fModel.focus();
      else if (!fName.value.trim()) fName.focus();
      else fPhone.focus();
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 8999);
    const ticket = `LS-26-${randomNum}`;
    ticketIdEl.textContent = ticket;

    const modeLabel = drawerMode === 'fleet'
      ? `Автопарк (${fFleetSize.value || '2+'} ед.)`
      : `Один автобус${fMileage.value ? ' · ' + fMileage.value : ''}`;

    ticketSummaryEl.innerHTML = `
      <strong>Техника:</strong> ${escapeHtml(fModel.value.trim())} (${modeLabel})<br>
      <strong>Контакт:</strong> ${escapeHtml(fName.value.trim())} · ${escapeHtml(fPhone.value.trim())}<br>
      <strong>Задача:</strong> ${escapeHtml(fTask.value.trim() || 'Уточнить при звонке мастера')}
    `;

    bookingForm.style.display = 'none';
    drawerSuccess.classList.add('is-visible');
    showToast(`Заявка ${ticket} успешно отправлена`);
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
