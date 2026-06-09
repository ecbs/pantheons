// Hierarchical tree for D3 radial cluster layout
export const treeData = {
  id: 'chaos', name: 'Хаос', greek: 'Χάος', role: 'первоначало', category: 'primordial',
  description: 'Первичная пустота, из которой возникло всё сущее. Начало всех начал по Гесиоду.',
  children: [
    // ── ВЕТВЬ ГЕИ ────────────────────────────────────────────────
    {
      id: 'gaia', name: 'Гея', greek: 'Γαῖα', role: 'земля', category: 'primordial',
      description: 'Мать-Земля. Породила Урана, Понта, Горы и всех Титанов.',
      children: [
        {
          id: 'uranus', name: 'Уран', greek: 'Οὐρανός', role: 'небо', category: 'primordial',
          description: 'Небо, сын и супруг Геи. Оскоплён Кроносом — из пены его крови родилась Афродита.',
          children: [
            { id: 'aphrodite', name: 'Афродита', greek: 'Ἀφροδίτη', role: 'любовь, красота', category: 'olympian', description: 'Богиня любви. Родилась из морской пены вокруг отрезанных гениталий Урана.' },
          ]
        },
        { id: 'pontus', name: 'Понт', greek: 'Πόντος', role: 'море', category: 'primordial', description: 'Первородное море, сын Геи. Отец Нерея и Нереид.' },
        {
          id: 'ocean', name: 'Океан', greek: 'Ὠκεανός', role: 'мировой океан', category: 'titan',
          description: 'Титан, олицетворение мирового океана. Старший из Титанов.',
          children: [
            { id: 'tethys', name: 'Тефида', greek: 'Τηθύς', role: 'морская богиня', category: 'titan', description: 'Титанида, супруга Океана. Мать всех рек и Океанид.' },
            { id: 'styx', name: 'Стикс', greek: 'Στύξ', role: 'река мёртвых', category: 'titan', description: 'Богиня подземной реки, клятва богов. Дочь Океана.' },
          ]
        },
        {
          id: 'themis', name: 'Фемида', greek: 'Θέμις', role: 'закон, справедливость', category: 'titan',
          description: 'Титанида, богиня правосудия и закона. Вторая супруга Зевса.',
          children: [
            { id: 'eirene',  name: 'Эйрена',  greek: 'Εἰρήνη', role: 'мир',           category: 'titan', description: 'Богиня мира, одна из Гор, дочь Зевса и Фемиды.' },
            { id: 'dike',    name: 'Дике',    greek: 'Δίκη',    role: 'справедливость', category: 'titan', description: 'Богиня справедливости, одна из Гор.' },
            { id: 'eunomia', name: 'Эвномия', greek: 'Εὐνομία', role: 'законность',    category: 'titan', description: 'Богиня законности, одна из Гор.' },
          ]
        },
        { id: 'mnemosyne', name: 'Мнемосина', greek: 'Μνημοσύνη', role: 'память', category: 'titan', description: 'Богиня памяти, мать девяти Муз от Зевса.' },
        {
          id: 'iapetus', name: 'Иапет', greek: 'Ἰαπετός', role: 'смертный удел', category: 'titan',
          description: 'Титан, отец Прометея, Эпиметея и Атланта.',
          children: [
            { id: 'prometheus', name: 'Прометей', greek: 'Προμηθεύς', role: 'предвидение', category: 'titan', description: 'Похитил огонь для людей, был прикован к скале.' },
            { id: 'epimetheus', name: 'Эпиметей', greek: 'Ἐπιμηθεύς', role: 'запоздалое раздумье', category: 'titan', description: 'Брат Прометея. Принял Пандору и открыл её сосуд с бедами.' },
            { id: 'atlas', name: 'Атлант', greek: 'Ἄτλας', role: 'держит небосвод', category: 'titan', description: 'Титан, осуждённый держать небесный свод на плечах.' },
          ]
        },
        {
          id: 'cronus', name: 'Кронос', greek: 'Κρόνος', role: 'время, жатва', category: 'titan',
          description: 'Младший Титан. Серпом сверг отца. Пожирал детей.',
          children: [
            { id: 'hades',    name: 'Аид',      greek: 'Ἅιδης',    role: 'царство мёртвых', category: 'olympian', description: 'Бог подземного царства мёртвых.' },
            { id: 'hestia',   name: 'Гестия',   greek: 'Ἑστία',    role: 'очаг',            category: 'olympian', description: 'Богиня домашнего очага. Вечная дева.' },
            { id: 'demeter',  name: 'Деметра',  greek: 'Δημήτηρ',  role: 'плодородие',      category: 'olympian', description: 'Богиня урожая. Мать Персефоны.' },
            { id: 'poseidon', name: 'Посейдон', greek: 'Ποσειδῶν', role: 'море',             category: 'olympian', description: 'Бог морей и землетрясений.' },
            { id: 'hera',     name: 'Гера',     greek: 'Ἥρα',      role: 'брак, семья',     category: 'olympian', description: 'Богиня брака, царица богов. Супруга Зевса.' },
            {
              id: 'zeus', name: 'Зевс', greek: 'Ζεύς', role: 'верховный бог', category: 'olympian',
              description: 'Верховный бог Олимпа, владыка грома и молний.',
              children: [
                { id: 'athena',     name: 'Афина',    greek: 'Ἀθηνᾶ',    role: 'мудрость',        category: 'olympian', description: 'Богиня мудрости и войны. Вышла из головы Зевса.' },
                { id: 'hephaestus', name: 'Гефест',   greek: 'Ἥφαιστος', role: 'огонь, кузнецы',  category: 'olympian', description: 'Хромой кузнец богов.' },
                { id: 'ares',       name: 'Арес',     greek: 'Ἄρης',     role: 'война',            category: 'olympian', description: 'Бог войны и кровопролития.' },
                { id: 'apollo',     name: 'Аполлон',  greek: 'Ἀπόλλων',  role: 'свет, пророчество',category: 'olympian', description: 'Бог солнца и пророчества.' },
                { id: 'artemis',    name: 'Артемида', greek: 'Ἄρτεμις',  role: 'охота, луна',      category: 'olympian', description: 'Богиня охоты и луны.' },
                { id: 'hermes',     name: 'Гермес',   greek: 'Ἑρμῆς',   role: 'вестник',          category: 'olympian', description: 'Вестник богов, покровитель торговли.' },
                { id: 'dionysus',   name: 'Дионис',   greek: 'Διόνυσος', role: 'вино, театр',      category: 'olympian', description: 'Бог виноделия, сын Семелы.' },
                { id: 'persephone', name: 'Персефона',greek: 'Περσεφόνη',role: 'царица мёртвых',   category: 'olympian', description: 'Дочь Зевса и Деметры. Супруга Аида, царица подземного мира.' },
              ]
            },
          ]
        },
        {
          id: 'hyperion', name: 'Гиперион', greek: 'Ὑπερίων', role: 'небесный свет', category: 'titan',
          description: 'Титан света. Отец Гелиоса, Селены и Эос.',
          children: [
            { id: 'helios', name: 'Гелиос', greek: 'Ἥλιος', role: 'солнце',  category: 'titan', description: 'Бог-Солнце.' },
            { id: 'selene', name: 'Селена', greek: 'Σελήνη', role: 'луна',    category: 'titan', description: 'Богиня Луны.' },
            { id: 'eos',    name: 'Эос',    greek: 'Ἠώς',    role: 'заря',    category: 'titan', description: 'Богиня утренней зари.' },
          ]
        },
        { id: 'rhea',  name: 'Рея',  greek: 'Ῥέα',   role: 'земля, плодородие', category: 'titan', description: 'Супруга Кроноса, мать олимпийцев.' },
        { id: 'theia', name: 'Тейя', greek: 'Θεία',  role: 'блеск неба',        category: 'titan', description: 'Супруга Гипериона, мать Гелиоса и Селены.' },
        { id: 'phoebe',name: 'Феба', greek: 'Φοίβη', role: 'лунный свет',       category: 'titan', description: 'Титанида, бабка Аполлона. Владелица Дельфийского оракула.' },
      ]
    },

    // ── ВЕТВЬ ТАРТАРА ────────────────────────────────────────────
    {
      id: 'tartarus', name: 'Тартар', greek: 'Τάρταρος', role: 'бездна', category: 'primordial',
      description: 'Глубочайшая бездна под землёй. Место заточения Титанов.',
      children: [
        {
          id: 'typhoeus', name: 'Тифон', greek: 'Τυφῶν', role: 'чудовище', category: 'primordial',
          description: 'Последнее дитя Геи и Тартара. Величайший из монстров, побеждённый Зевсом.',
          children: [
            { id: 'cerberus',  name: 'Кербер',   greek: 'Κέρβερος', role: 'страж Аида',     category: 'primordial', description: 'Трёхголовый пёс, страж врат подземного мира.' },
            { id: 'hydra',     name: 'Гидра',    greek: 'Ὕδρα',     role: 'чудовище',       category: 'primordial', description: 'Лернейская гидра — многоголовая змея, убитая Гераклом.' },
            { id: 'chimera',   name: 'Химера',   greek: 'Χίμαιρα',  role: 'огнедышащий монстр', category: 'primordial', description: 'Огнедышащее чудовище с телом льва, козы и змеи.' },
            { id: 'sphinx',    name: 'Сфинкс',   greek: 'Σφίγξ',    role: 'загадка',         category: 'primordial', description: 'Крылатое чудовище с лицом женщины, терзавшее Фивы.' },
          ]
        },
      ]
    },

    // ── ВЕТВЬ ЭРОСА ──────────────────────────────────────────────
    { id: 'eros', name: 'Эрос', greek: 'Ἔρως', role: 'первобытная любовь', category: 'primordial',
      description: 'Первобытная сила любви и притяжения. Движущая сила мироздания.' },

    // ── ВЕТВЬ НИКТЫ ──────────────────────────────────────────────
    {
      id: 'nyx', name: 'Никта', greek: 'Νύξ', role: 'ночь', category: 'primordial',
      description: 'Богиня ночи. По Гесиоду, мать множества тёмных сил.',
      children: [
        { id: 'thanatos',  name: 'Танатос',  greek: 'Θάνατος', role: 'смерть',         category: 'primordial', description: 'Бог смерти, брат-близнец Гипноса.' },
        {
          id: 'hypnos', name: 'Гипнос', greek: 'Ὕπνος', role: 'сон', category: 'primordial',
          description: 'Бог сна, брат Танатоса.',
          children: [
            { id: 'morpheus',  name: 'Морфей',   greek: 'Μορφεύς', role: 'сновидения',   category: 'primordial', description: 'Бог сновидений, принимающий облик людей.' },
            { id: 'phobetor',  name: 'Фобетор',  greek: 'Φοβήτωρ', role: 'кошмары',      category: 'primordial', description: 'Бог кошмаров, принимающий облик зверей.' },
          ]
        },
        { id: 'clotho',   name: 'Клото',   greek: 'Κλωθώ',   role: 'прядёт нить жизни',   category: 'primordial', description: 'Одна из трёх Мойр. Прядёт нить жизни.' },
        { id: 'lachesis', name: 'Лахесис', greek: 'Λάχεσις', role: 'отмеряет нить жизни', category: 'primordial', description: 'Одна из трёх Мойр. Определяет длину жизни.' },
        { id: 'atropos',  name: 'Атропос', greek: 'Ἄτροπος', role: 'обрезает нить жизни', category: 'primordial', description: 'Одна из трёх Мойр. Неотвратимо обрезает нить жизни.' },
        { id: 'nemesis',   name: 'Немесида', greek: 'Νέμεσις', role: 'возмездие',     category: 'primordial', description: 'Богиня возмездия, карает тех, кто нарушает порядок.' },
        { id: 'apate',     name: 'Апата',    greek: 'Ἀπάτη',   role: 'обман',         category: 'primordial', description: 'Дух обмана и лжи.' },
        { id: 'geras',     name: 'Герас',    greek: 'Γῆρας',   role: 'старость',      category: 'primordial', description: 'Дух старости.' },
        { id: 'momos',     name: 'Мом',      greek: 'Μῶμος',   role: 'насмешка',      category: 'primordial', description: 'Дух насмешки и злословия.' },
        {
          id: 'eris', name: 'Эрида', greek: 'Ἔρις', role: 'раздор', category: 'primordial',
          description: 'Богиня раздора. Бросила яблоко с надписью «Прекраснейшей», породив Троянскую войну.',
          children: [
            { id: 'ponos',  name: 'Πόνος',  greek: 'Πόνος',  role: 'тяжкий труд', category: 'primordial', description: 'Дух тяжёлого труда, сын Эриды.' },
            { id: 'lethe',  name: 'Лета',   greek: 'Λήθη',   role: 'забвение',    category: 'primordial', description: 'Дух забвения. Дала имя реке в царстве мёртвых.' },
            { id: 'ate',    name: 'Ата',    greek: 'Ἄτη',    role: 'погибель',    category: 'primordial', description: 'Богиня помрачения рассудка, ведущего к гибели.' },
            { id: 'horkos', name: 'Горкос', greek: 'Ὅρκος',  role: 'клятва',      category: 'primordial', description: 'Дух клятвы, карающий клятвопреступников.' },
          ]
        },
      ]
    },

    // ── ВЕТВЬ ЭРЕБА ──────────────────────────────────────────────
    {
      id: 'erebus', name: 'Эреб', greek: 'Ἔρεβος', role: 'мрак', category: 'primordial',
      description: 'Олицетворение первозданного мрака подземного мира.',
      children: [
        { id: 'aether', name: 'Эфир',   greek: 'Αἰθήρ', role: 'небесный свет', category: 'primordial', description: 'Верхний светлый воздух, небесный свет.' },
        { id: 'hemera', name: 'Гемера', greek: 'Ἡμέρα', role: 'день',          category: 'primordial', description: 'Богиня дня, сменяет свою мать Никту.' },
        { id: 'charon', name: 'Харон',  greek: 'Χάρων', role: 'перевозчик душ',category: 'primordial', description: 'Перевозчик душ умерших через реку Стикс.' },
      ]
    },
  ]
};

// Visual groupings — drawn as a bracket arc around member nodes, no hierarchy implied
export const nodeGroups = [
  { id: 'moirae',    label: 'Мойры',   members: ['clotho', 'lachesis', 'atropos'] },
  { id: 'horae',     label: 'Горы',    members: ['eirene', 'dike', 'eunomia'] },
  { id: 'eris_kids', label: 'Дети Эриды', members: ['ponos', 'lethe', 'ate', 'horkos'] },
  { id: 'typhon_kids', label: 'Дети Тифона', members: ['cerberus', 'hydra', 'chimera', 'sphinx'] },
];

export const BRANCH_COLORS = {
  gaia:     '#e05a8a',
  tartarus: '#22b5cc',
  eros:     '#d4a017',
  nyx:      '#8b5cf6',
  erebus:   '#4a7abf',
};

export const categoryColors = {
  primordial: { bg: '#f0ebe0', border: '#6060a0', text: '#6060a0', label: 'Первоначала' },
  titan:      { bg: '#eef5ee', border: '#4a8a50', text: '#4a8a50', label: 'Титаны'      },
  olympian:   { bg: '#f5eeee', border: '#a04050', text: '#a04050', label: 'Олимпийцы'  },
};
