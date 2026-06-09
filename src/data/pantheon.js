// Pure tree layout (one parent per child) — guarantees no edge crossings.
// Positions: radial, centre=(0,0), rings at r=200/370/540/720/920.
// Angles are standard math (measured from +x axis, screen y inverted).

export const nodes = [
  // ── Ring 0 ──────────────────────────────────────────────────────
  {
    id: 'chaos',
    position: { x: 0, y: 0 },
    data: { label: 'Хаос', greek: 'Χάος', description: 'Первичная пустота, из которой возникло всё сущее. Начало всех начал по Гесиоду.', category: 'primordial' },
  },

  // ── Ring 1 (r=200, 5 nodes, step=72°, start=-90°) ────────────────
  { id: 'gaia',    position: { x: 0,    y: -200 }, data: { label: 'Гея',   greek: 'Γαῖα',    description: 'Мать-Земля. Породила Урана, Понта, Титанов. Праматерь богов.', category: 'primordial' } },
  { id: 'tartarus',position: { x: 190,  y: -62  }, data: { label: 'Тартар',greek: 'Τάρταρος',description: 'Глубочайшая бездна под землёй. Место заточения Титанов после Титаномахии.', category: 'primordial' } },
  { id: 'eros',    position: { x: 118,  y: 162  }, data: { label: 'Эрос',  greek: 'Ἔρως',    description: 'Первобытная сила любви и притяжения. У Гесиода — движущая сила мироздания.', category: 'primordial' } },
  { id: 'nyx',     position: { x: -118, y: 162  }, data: { label: 'Никта', greek: 'Νύξ',     description: 'Богиня ночи. Породила Эфир и Гемеру вместе с Эребом.', category: 'primordial' } },
  { id: 'erebus',  position: { x: -190, y: -62  }, data: { label: 'Эреб',  greek: 'Ἔρεβος',  description: 'Олицетворение первозданного мрака. Вместе с Никтой породил Эфир и Гемеру.', category: 'primordial' } },

  // ── Ring 2 — дети Геи и Эреба ────────────────────────────────────
  { id: 'uranus',  position: { x: -185, y: -320 }, data: { label: 'Уран',    greek: 'Οὐρανός', description: 'Небо, сын и супруг Геи. Отец Титанов. Был оскоплён Кроносом — из его крови родились Эринии, из пены морской — Афродита.', category: 'primordial' } },
  { id: 'pontus',  position: { x: 185,  y: -320 }, data: { label: 'Понт',    greek: 'Πόντος',  description: 'Первородное море, сын Геи. Отец морских божеств, Нереид.', category: 'primordial' } },
  { id: 'aether',  position: { x: -348, y: 127  }, data: { label: 'Эфир',    greek: 'Αἰθήρ',   description: 'Верхний светлый воздух, небесный свет. Сын Эреба и Никты.', category: 'primordial' } },
  { id: 'hemera',  position: { x: -357, y: -96  }, data: { label: 'Гемера',  greek: 'Ἡμέρα',   description: 'Богиня дня, дочь Эреба и Никты. Каждый день сменяет свою мать Никту.', category: 'primordial' } },
  // Афродита рождается из пены от крови Урана — дочь Урана
  { id: 'aphrodite',position:{ x: -320, y: -210 }, data: { label: 'Афродита',greek: 'Ἀφροδίτη',description: 'Богиня любви и красоты. По Гесиоду, родилась из морской пены вокруг отрезанных гениталий Урана, брошенных в море.', category: 'olympian' } },

  // ── Ring 3 — Титаны, дети Геи ────────────────────────────────────
  { id: 'cronus',   position: { x: -347, y: -414 }, data: { label: 'Кронос',  greek: 'Κρόνος',    description: 'Младший Титан, сверг отца Урана серпом. Правил в Золотой век. Пожирал детей, боясь пророчества.', category: 'titan' } },
  { id: 'rhea',     position: { x: -140, y: -522 }, data: { label: 'Рея',     greek: 'Ῥέα',       description: 'Титанида, супруга Кроноса, мать олимпийских богов. Спасла Зевса, подложив Кроносу камень.', category: 'titan' } },
  { id: 'hyperion', position: { x: 94,   y: -532 }, data: { label: 'Гиперион',greek: 'Ὑπερίων',   description: 'Титан небесного света. Отец Гелиоса, Селены и Эос.', category: 'titan' } },
  { id: 'theia',    position: { x: 310,  y: -442 }, data: { label: 'Тейя',    greek: 'Θεία',       description: 'Титанида, супруга Гипериона. Мать Гелиоса, Селены и Эос.', category: 'titan' } },
  { id: 'prometheus',position:{ x: 468,  y: -270 }, data: { label: 'Прометей',greek: 'Προμηθεύς', description: 'Сын Титана Иапета. Похитил огонь и отдал людям. Был прикован к скале, где орёл клевал его печень.', category: 'titan' } },

  // ── Ring 4 — дети Кроноса и Гипериона ───────────────────────────
  { id: 'hades',    position: { x: -685, y: -223 }, data: { label: 'Аид',     greek: 'Ἅιδης',   description: 'Бог подземного царства мёртвых. Правит царством теней с Персефоной.', category: 'olympian' } },
  { id: 'hestia',   position: { x: -583, y: -423 }, data: { label: 'Гестия',  greek: 'Ἑστία',   description: 'Богиня домашнего очага. Старшая дочь Кроноса, осталась вечной девой.', category: 'olympian' } },
  { id: 'demeter',  position: { x: -423, y: -583 }, data: { label: 'Деметра', greek: 'Δημήτηρ', description: 'Богиня плодородия. Мать Персефоны. Её горе зимой — причина смены сезонов.', category: 'olympian' } },
  { id: 'poseidon', position: { x: -223, y: -685 }, data: { label: 'Посейдон',greek: 'Ποσειδῶν',description: 'Бог морей, землетрясений и лошадей. Правит подводным царством с трезубцем.', category: 'olympian' } },
  { id: 'zeus',     position: { x: 0,    y: -720 }, data: { label: 'Зевс',    greek: 'Ζεύς',    description: 'Верховный бог Олимпа, владыка грома и молний. Сверг Кроноса и освободил братьев.', category: 'olympian' } },
  { id: 'hera',     position: { x: 223,  y: -685 }, data: { label: 'Гера',    greek: 'Ἥρα',     description: 'Богиня брака, царица богов. Супруга Зевса. Покровительница замужних женщин.', category: 'olympian' } },
  { id: 'helios',   position: { x: 440,  y: -575 }, data: { label: 'Гелиос',  greek: 'Ἥλιος',   description: 'Бог-Солнце. Каждый день объезжает небо на огненной колеснице.', category: 'titan' } },
  { id: 'selene',   position: { x: 590,  y: -415 }, data: { label: 'Селена',  greek: 'Σελήνη',  description: 'Богиня Луны. Каждую ночь проезжает по небу на серебряной колеснице.', category: 'titan' } },
  { id: 'eos',      position: { x: 680,  y: -230 }, data: { label: 'Эос',     greek: 'Ἠώς',     description: 'Богиня утренней зари. Открывает ворота Олимпа для колесницы брата Гелиоса.', category: 'titan' } },

  // ── Ring 5 — дети Зевса ─────────────────────────────────────────
  { id: 'athena',    position: { x: -745, y: -540 }, data: { label: 'Афина',   greek: 'Ἀθηνᾶ',    description: 'Богиня мудрости, войны и ремёсел. Родилась из головы Зевса в полном боевом облачении.', category: 'olympian' } },
  { id: 'hephaestus',position: { x: -540, y: -745 }, data: { label: 'Гефест',  greek: 'Ἥφαιστος', description: 'Бог огня и кузнечного мастерства. Хромой кузнец богов, создатель их оружия.', category: 'olympian' } },
  { id: 'ares',      position: { x: -285, y: -875 }, data: { label: 'Арес',    greek: 'Ἄρης',      description: 'Бог войны и кровопролития. Олицетворяет дикую, разрушительную сторону войны.', category: 'olympian' } },
  { id: 'apollo',    position: { x: 0,    y: -920 }, data: { label: 'Аполлон', greek: 'Ἀπόλλων',   description: 'Бог солнца, искусств и пророчества. Брат-близнец Артемиды, сын Лето.', category: 'olympian' } },
  { id: 'artemis',   position: { x: 285,  y: -875 }, data: { label: 'Артемида',greek: 'Ἄρτεμις',   description: 'Богиня охоты и целомудрия. Сестра-близнец Аполлона, дочь Лето.', category: 'olympian' } },
  { id: 'hermes',    position: { x: 540,  y: -745 }, data: { label: 'Гермес',  greek: 'Ἑρμῆς',     description: 'Бог торговли и вестник богов. Крылатые сандалии, проводник душ в царство мёртвых.', category: 'olympian' } },
  { id: 'dionysus',  position: { x: 745,  y: -540 }, data: { label: 'Дионис',  greek: 'Διόνυσος',  description: 'Бог виноделия и театра. Сын Зевса и смертной Семелы — единственный олимпиец от смертной.', category: 'olympian' } },
];

// Pure tree — one parent per child, no duplicate edges → no crossings.
const edgeDefaults = { type: 'default', animated: false };

export const edges = [
  // Хаос → ring 1
  { ...edgeDefaults, id: 'c-g',   source: 'chaos',   target: 'gaia'     },
  { ...edgeDefaults, id: 'c-t',   source: 'chaos',   target: 'tartarus' },
  { ...edgeDefaults, id: 'c-er',  source: 'chaos',   target: 'eros'     },
  { ...edgeDefaults, id: 'c-n',   source: 'chaos',   target: 'nyx'      },
  { ...edgeDefaults, id: 'c-e',   source: 'chaos',   target: 'erebus'   },

  // Гея → ring 2 + ring 3
  { ...edgeDefaults, id: 'g-u',   source: 'gaia',    target: 'uranus'   },
  { ...edgeDefaults, id: 'g-p',   source: 'gaia',    target: 'pontus'   },
  { ...edgeDefaults, id: 'g-cr',  source: 'gaia',    target: 'cronus'   },
  { ...edgeDefaults, id: 'g-rh',  source: 'gaia',    target: 'rhea'     },
  { ...edgeDefaults, id: 'g-hy',  source: 'gaia',    target: 'hyperion' },
  { ...edgeDefaults, id: 'g-th',  source: 'gaia',    target: 'theia'    },
  { ...edgeDefaults, id: 'g-pr',  source: 'gaia',    target: 'prometheus'},

  // Уран → Афродита (особое рождение)
  {
    ...edgeDefaults, id: 'u-a', source: 'uranus', target: 'aphrodite',
    label: 'из пены',
    style: { stroke: '#a855f7', strokeDasharray: '6 3', strokeWidth: 1.2 },
    labelStyle: { fill: '#a855f7', fontSize: 10 },
    labelBgStyle: { fill: '#0a0a12', fillOpacity: 0.9 },
  },

  // Эреб → ring 2
  { ...edgeDefaults, id: 'e-ae',  source: 'erebus',  target: 'aether'   },
  { ...edgeDefaults, id: 'e-he',  source: 'erebus',  target: 'hemera'   },

  // Кронос → ring 4 (Олимпийцы)
  { ...edgeDefaults, id: 'cr-hd', source: 'cronus',  target: 'hades'    },
  { ...edgeDefaults, id: 'cr-hs', source: 'cronus',  target: 'hestia'   },
  { ...edgeDefaults, id: 'cr-dm', source: 'cronus',  target: 'demeter'  },
  { ...edgeDefaults, id: 'cr-ps', source: 'cronus',  target: 'poseidon' },
  { ...edgeDefaults, id: 'cr-z',  source: 'cronus',  target: 'zeus'     },
  { ...edgeDefaults, id: 'cr-hr', source: 'cronus',  target: 'hera'     },

  // Гиперион → ring 4
  { ...edgeDefaults, id: 'hy-hl', source: 'hyperion',target: 'helios'   },
  { ...edgeDefaults, id: 'hy-sl', source: 'hyperion',target: 'selene'   },
  { ...edgeDefaults, id: 'hy-eo', source: 'hyperion',target: 'eos'      },

  // Зевс → ring 5
  { ...edgeDefaults, id: 'z-at',  source: 'zeus',    target: 'athena'   },
  { ...edgeDefaults, id: 'z-hp',  source: 'zeus',    target: 'hephaestus'},
  { ...edgeDefaults, id: 'z-ar',  source: 'zeus',    target: 'ares'     },
  { ...edgeDefaults, id: 'z-ap',  source: 'zeus',    target: 'apollo'   },
  { ...edgeDefaults, id: 'z-art', source: 'zeus',    target: 'artemis'  },
  { ...edgeDefaults, id: 'z-hm',  source: 'zeus',    target: 'hermes'   },
  { ...edgeDefaults, id: 'z-di',  source: 'zeus',    target: 'dionysus' },
];

export const categoryColors = {
  primordial: { bg: '#0d0d1f', border: '#4a4a9a', text: '#8888cc', label: 'Первоначала' },
  titan:      { bg: '#0d1a0d', border: '#4a7a50', text: '#80bb88', label: 'Титаны'      },
  olympian:   { bg: '#1a0d0d', border: '#8a4a50', text: '#cc8088', label: 'Олимпийцы'  },
};
