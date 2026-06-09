export const categoryColors = {
  primordial: { bg: '#f0ebe0', border: '#6060a0', text: '#6060a0', label: 'Первоначала' },
  titan:      { bg: '#eef5ee', border: '#4a8a50', text: '#4a8a50', label: 'Титаны'      },
  olympian:   { bg: '#f5eeee', border: '#a04050', text: '#a04050', label: 'Олимпийцы'  },
};

// ─── ГЕСИОД · Теогония ────────────────────────────────────────────────────────

const hesiodTree = {
  id: 'chaos', name: 'Хаос', greek: 'Χάος', role: 'первоначало', category: 'primordial',
  description: 'Первичная пустота, из которой возникло всё сущее. Начало всех начал по Гесиоду.',
  children: [
    {
      id: 'gaia', name: 'Гея', greek: 'Γαῖα', role: 'земля', category: 'primordial',
      description: 'Мать-Земля. Породила Урана, Понта и всех Титанов. Первоисток большинства богов.',
      children: [
        {
          id: 'uranus', name: 'Уран', greek: 'Οὐρανός', role: 'небо', category: 'primordial',
          description: 'Небо, сын и супруг Геи. Оскоплён Кроносом — из морской пены вокруг его крови родилась Афродита.',
          children: [
            { id: 'aphrodite', name: 'Афродита', greek: 'Ἀφροδίτη', role: 'любовь, красота', category: 'olympian', description: 'Богиня любви. Родилась из морской пены, куда упали отрезанные гениталии Урана.' },
          ]
        },
        {
          id: 'pontus', name: 'Понт', greek: 'Πόντος', role: 'первородное море', category: 'primordial',
          description: 'Первородное море, порождённое Геей без супруга. Отец морских богов.',
          children: [
            {
              id: 'nereus', name: 'Нерей', greek: 'Νηρεύς', role: 'морской старец', category: 'primordial',
              description: 'Добрый морской старец, вещун. Сын Понта и Геи. Отец 50 Нереид.',
              children: [
                { id: 'thetis',      name: 'Фетида',    greek: 'Θέτις',      role: 'морская нимфа', category: 'primordial', description: 'Нереида, мать Ахилла. Зевс и Посейдон боялись жениться на ней из-за пророчества.' },
                { id: 'amphitrite',  name: 'Амфитрита', greek: 'Ἀμφιτρίτη', role: 'царица морей',   category: 'primordial', description: 'Нереида, супруга Посейдона, царица морей.' },
                { id: 'galatea',     name: 'Галатея',   greek: 'Γαλάτεια',   role: 'морская нимфа', category: 'primordial', description: 'Нереида, возлюбленная Полифема.' },
                { id: 'doris',       name: 'Дорида',    greek: 'Δωρίς',      role: 'морская нимфа', category: 'primordial', description: 'Нереида, мать Нереид в некоторых версиях.' },
                { id: 'nereids_etc', name: 'Нереиды',   greek: 'Νηρηΐδες',   role: 'морские нимфы', category: 'primordial', description: '50 морских нимф — дочерей Нерея. Олицетворяют благосклонность моря к мореплавателям.' },
              ]
            },
            {
              id: 'thaumas', name: 'Тавмант', greek: 'Θαύμας', role: 'морские чудеса', category: 'primordial',
              description: 'Морской бог, олицетворение чудес и тайн моря. Сын Понта и Геи.',
              children: [
                { id: 'iris',    name: 'Ирида',   greek: 'Ἶρις',      role: 'радуга, вестница', category: 'primordial', description: 'Богиня радуги, вестница богов. По Гесиоду — дочь Тавманта.' },
                { id: 'aello',   name: 'Аэлло',   greek: 'Ἀελλώ',     role: 'вихрь',            category: 'primordial', description: 'Гарпия, «вихреносная». Дочь Тавманта.' },
                { id: 'ocypete', name: 'Окипета', greek: 'Ὠκυπέτη',   role: 'быстрый полёт',    category: 'primordial', description: 'Гарпия, «быстрокрылая». Дочь Тавманта.' },
                { id: 'celaeno', name: 'Келено',  greek: 'Κελαινώ',   role: 'тёмная буря',      category: 'primordial', description: 'Гарпия, «тёмная». Дочь Тавманта.' },
              ]
            },
            {
              id: 'phorcys', name: 'Форкий', greek: 'Φόρκυς', role: 'морской страж', category: 'primordial',
              description: 'Морской бог, страж морских глубин. Сын Понта и Геи. С сестрой Кето породил ужасных чудовищ.',
              children: [
                { id: 'deino',    name: 'Дейно',    greek: 'Δεινώ',    role: 'ужас',      category: 'primordial', description: 'Одна из трёх Грай — седых старух, делящих на троих один глаз и один зуб.' },
                { id: 'enyo_g',   name: 'Энио',     greek: 'Ἐνυώ',    role: 'война',     category: 'primordial', description: 'Одна из трёх Грай. Богиня войны.' },
                { id: 'pemphredo', name: 'Пемфредо', greek: 'Πεμφρηδώ', role: 'оса',      category: 'primordial', description: 'Одна из трёх Грай.' },
                { id: 'stheno',   name: 'Стено',    greek: 'Σθεννώ',   role: 'сила',      category: 'primordial', description: 'Горгона, старшая из трёх сестёр. Бессмертна.' },
                { id: 'euryale',  name: 'Эвриала',  greek: 'Εὐρυάλη',  role: 'ширь моря', category: 'primordial', description: 'Горгона, средняя из трёх сестёр. Бессмертна.' },
                {
                  id: 'medusa', name: 'Медуза', greek: 'Μέδουσα', role: 'горгона', category: 'primordial',
                  description: 'Единственная смертная горгона. Убита Персеем — из её шеи родились Пегас и Хрисаор.',
                  children: [
                    { id: 'pegasus',   name: 'Пегас',    greek: 'Πήγασος',  role: 'крылатый конь', category: 'primordial', description: 'Крылатый конь, рождённый из крови Медузы.' },
                    { id: 'chrysaor',  name: 'Хрисаор',  greek: 'Χρυσάωρ',  role: 'золотой меч',   category: 'primordial',
                      description: 'Сын Посейдона и Медузы, рождённый из её шеи.',
                    },
                  ]
                },
                {
                  id: 'echidna', name: 'Ехидна', greek: 'Ἔχιδνα', role: 'полузмея', category: 'primordial',
                  description: 'Полуженщина-полузмея, мать многих чудовищ. Дочь Форкия и Кето.',
                  children: [
                    { id: 'orthrus', name: 'Орфр', greek: 'Ὄρθρος', role: 'двуглавый пёс', category: 'primordial', description: 'Двуглавый пёс, страж скота Гериона. Сын Тифона и Ехидны.' },
                  ]
                },
                { id: 'ladon', name: 'Ладон', greek: 'Λάδων', role: 'дракон', category: 'primordial', description: 'Змей, охраняющий яблоки Гесперид. Сын Форкия и Кето.' },
              ]
            },
            { id: 'ceto',    name: 'Кето',    greek: 'Κητώ',    role: 'морские чудища', category: 'primordial', description: 'Богиня морских чудовищ. Дочь Понта и Геи, сестра и супруга Форкия.' },
            { id: 'eurybia', name: 'Эвривия', greek: 'Εὐρύβια', role: 'морская сила',   category: 'primordial', description: 'Дочь Понта и Геи, богиня морской мощи. Мать Астрея, Палланта и Перса.' },
          ]
        },
        {
          id: 'ocean', name: 'Океан', greek: 'Ὠκεανός', role: 'мировой океан', category: 'titan',
          description: 'Старший Титан, олицетворение реки-океана, опоясывающей мир. Отец всех рек и Океанид.',
          children: [
            { id: 'tethys',   name: 'Тефида',   greek: 'Τηθύς',     role: 'морская богиня', category: 'titan', description: 'Титанида, супруга Океана. Мать трёх тысяч рек и трёх тысяч Океанид.' },
            { id: 'styx',     name: 'Стикс',    greek: 'Στύξ',      role: 'река мёртвых',   category: 'titan', description: 'Богиня подземной реки. Клятва богов. Дочь Океана.' },
            { id: 'metis',    name: 'Метида',   greek: 'Μῆτις',     role: 'мудрость',       category: 'titan', description: 'Первая супруга Зевса. Проглочена им из страха, что её сын свергнет Зевса. Из чрева Зевса родилась Афина.' },
            { id: 'eurynome', name: 'Эвринома', greek: 'Εὐρυνόμη',  role: 'широкий луг',    category: 'titan', description: 'Океанида, третья супруга Зевса. Мать трёх Харит.' },
            { id: 'doris_o',  name: 'Дорида',   greek: 'Δωρίς',     role: 'морская дарительница', category: 'titan', description: 'Океанида, супруга Нерея, мать 50 Нереид.' },
            { id: 'clymene',  name: 'Климена',  greek: 'Κλυμένη',   role: 'слава', category: 'titan', description: 'Океанида, мать Прометея и Атланта в некоторых версиях.' },
            { id: 'perseis',  name: 'Перса',    greek: 'Πέρση',     role: 'разрушение',     category: 'titan', description: 'Океанида, супруга Гелиоса. Мать Цирцеи и Ээта.' },
          ]
        },
        {
          id: 'themis', name: 'Фемида', greek: 'Θέμις', role: 'закон, справедливость', category: 'titan',
          description: 'Титанида, богиня правосудия и закона. Вторая супруга Зевса, мать Гор и Мойр.',
          children: [
            { id: 'eirene',  name: 'Эйрена',  greek: 'Εἰρήνη', role: 'мир',           category: 'titan', description: 'Богиня мира, одна из Гор.' },
            { id: 'dike',    name: 'Дике',    greek: 'Δίκη',    role: 'справедливость', category: 'titan', description: 'Богиня справедливости, одна из Гор.' },
            { id: 'eunomia', name: 'Эвномия', greek: 'Εὐνομία', role: 'законность',    category: 'titan', description: 'Богиня законности, одна из Гор.' },
            { id: 'clotho',   name: 'Клото',   greek: 'Κλωθώ',   role: 'прядёт нить',   category: 'primordial', description: 'Одна из трёх Мойр. Прядёт нить жизни.' },
            { id: 'lachesis', name: 'Лахесис', greek: 'Λάχεσις', role: 'отмеряет нить', category: 'primordial', description: 'Одна из трёх Мойр. Определяет длину жизни.' },
            { id: 'atropos',  name: 'Атропос', greek: 'Ἄτροπος', role: 'обрезает нить', category: 'primordial', description: 'Одна из трёх Мойр. Неотвратимо обрезает нить жизни.' },
          ]
        },
        {
          id: 'mnemosyne', name: 'Мнемосина', greek: 'Μνημοσύνη', role: 'память', category: 'titan',
          description: 'Богиня памяти, третья супруга Зевса. Девять ночей породила от него девять Муз.',
          children: [
            { id: 'calliope',    name: 'Каллиопа',   greek: 'Καλλιόπη',   role: 'эпос',          category: 'olympian', description: 'Муза эпической поэзии. Старшая и прекраснейшая из Муз. Мать Орфея.' },
            { id: 'clio',        name: 'Клио',       greek: 'Κλειώ',      role: 'история',        category: 'olympian', description: 'Муза истории. Изображается со свитком.' },
            { id: 'erato',       name: 'Эрато',      greek: 'Ἐρατώ',      role: 'любовная лирика', category: 'olympian', description: 'Муза любовной и свадебной поэзии.' },
            { id: 'euterpe',     name: 'Эвтерпа',    greek: 'Εὐτέρπη',    role: 'музыка, лирика', category: 'olympian', description: 'Муза лирической поэзии и музыки.' },
            { id: 'melpomene',   name: 'Мельпомена', greek: 'Μελπομένη',  role: 'трагедия',       category: 'olympian', description: 'Муза трагедии. Изображается с маской и мечом.' },
            { id: 'polyhymnia',  name: 'Полигимния', greek: 'Πολύμνια',   role: 'гимны',          category: 'olympian', description: 'Муза священных гимнов и риторики.' },
            { id: 'terpsichore', name: 'Терпсихора', greek: 'Τερψιχόρη',  role: 'танец',          category: 'olympian', description: 'Муза танца и хорового пения.' },
            { id: 'thalia_m',    name: 'Талия',      greek: 'Θάλεια',     role: 'комедия',        category: 'olympian', description: 'Муза комедии и лёгкой поэзии.' },
            { id: 'urania',      name: 'Урания',     greek: 'Οὐρανία',    role: 'астрономия',     category: 'olympian', description: 'Муза астрономии. Изображается с небесным глобусом.' },
          ]
        },
        {
          id: 'iapetus', name: 'Иапет', greek: 'Ἰαπετός', role: 'смертный удел', category: 'titan',
          description: 'Титан, олицетворение смертного удела. Отец Прометея, Эпиметея, Атланта и Меноития.',
          children: [
            { id: 'prometheus', name: 'Прометей', greek: 'Προμηθεύς', role: 'предвидение', category: 'titan', description: 'Похитил огонь у богов и отдал людям. Прикован к скале, где орёл каждый день клевал его печень.' },
            { id: 'epimetheus', name: 'Эпиметей', greek: 'Ἐπιμηθεύς', role: 'запоздалое раздумье', category: 'titan', description: 'Брат Прометея. Принял Пандору и открыл её сосуд, выпустив все беды в мир.' },
            { id: 'atlas',      name: 'Атлант',   greek: 'Ἄτλας',     role: 'держит небосвод', category: 'titan', description: 'Осуждён держать небесный свод на плечах. Предложил Гераклу яблоки Гесперид.' },
            { id: 'menoetius',  name: 'Меноитий', greek: 'Μενοίτιος', role: 'дерзость',        category: 'titan', description: 'Сын Иапета, поражённый молнией Зевса за буйный нрав и низвергнутый в Эреб.' },
          ]
        },
        {
          id: 'coeus', name: 'Коэй', greek: 'Κοῖος', role: 'небесная ось', category: 'titan',
          description: 'Титан, олицетворение северной небесной оси. Супруг Фебы.',
          children: [
            {
              id: 'leto', name: 'Лето', greek: 'Λητώ', role: 'материнство', category: 'titan',
              description: 'Дочь Коэя и Фебы. Возлюбленная Зевса, мать Аполлона и Артемиды. Гера из зависти преследовала её — Лето родила на острове Делос.',
              children: [
                { id: 'apollo',  name: 'Аполлон',  greek: 'Ἀπόλλων', role: 'свет, пророчество', category: 'olympian', description: 'Бог солнца, пророчества и искусств. Сын Зевса и Лето.' },
                { id: 'artemis', name: 'Артемида', greek: 'Ἄρτεμις', role: 'охота, луна',        category: 'olympian', description: 'Богиня охоты и луны. Сестра-близнец Аполлона.' },
              ]
            },
            {
              id: 'asteria', name: 'Астерия', greek: 'Ἀστερία', role: 'падающие звёзды', category: 'titan',
              description: 'Богиня падающих звёзд, дочь Коэя и Фебы. Спасаясь от Зевса, превратилась в перепела, затем в остров Делос.',
              children: [
                { id: 'hecate', name: 'Геката', greek: 'Ἑκάτη', role: 'магия, перекрёстки', category: 'titan', description: 'Дочь Астерии и Перса. Богиня магии, ночи и перекрёстков. Гесиод превозносит её как одну из величайших богинь.' },
              ]
            },
          ]
        },
        {
          id: 'crius', name: 'Крий', greek: 'Κρεῖος', role: 'созвездия', category: 'titan',
          description: 'Титан, связанный с небесными созвездиями. Отец Астрея, Палланта и Перса.',
          children: [
            {
              id: 'astraeus', name: 'Астрей', greek: 'Ἀστραῖος', role: 'звёздное небо', category: 'titan',
              description: 'Отец звёзд и ветров. Сын Крия. С Эос породил четыре ветра и звёзды.',
              children: [
                { id: 'boreas',     name: 'Борей',      greek: 'Βορέας',    role: 'северный ветер', category: 'primordial', description: 'Бог северного ветра, сын Астрея и Эос. Похитил Орифию.' },
                { id: 'zephyrus',   name: 'Зефир',      greek: 'Ζέφυρος',   role: 'западный ветер', category: 'primordial', description: 'Бог западного, тёплого ветра. Сын Астрея и Эос.' },
                { id: 'notus',      name: 'Нот',        greek: 'Νότος',      role: 'южный ветер',    category: 'primordial', description: 'Бог южного ветра, приносящего туман и дождь.' },
                { id: 'eurus',      name: 'Эвр',        greek: 'Εὖρος',      role: 'восточный ветер', category: 'primordial', description: 'Бог восточного ветра.' },
                { id: 'eosphoros',  name: 'Эосфор',     greek: 'Ἑωσφόρος',  role: 'утренняя звезда', category: 'primordial', description: 'Утренняя звезда (Венера), сын Астрея и Эос.' },
              ]
            },
            { id: 'pallas_t', name: 'Паллант', greek: 'Πάλλας', role: 'военное искусство', category: 'titan', description: 'Титан, сын Крия. В войне богов с Титанами сражался на стороне последних.' },
            { id: 'perses_t', name: 'Перс',    greek: 'Πέρσης', role: 'разрушение',        category: 'titan', description: 'Титан, сын Крия. Отец Гекаты по некоторым версиям.' },
          ]
        },
        {
          id: 'cronus', name: 'Кронос', greek: 'Κρόνος', role: 'время, жатва', category: 'titan',
          description: 'Младший и хитрейший из Титанов. Серпом оскопил Урана, низверг его. Пожирал детей, страшась пророчества.',
          children: [
            { id: 'hades',    name: 'Аид',      greek: 'Ἅιδης',    role: 'царство мёртвых', category: 'olympian', description: 'Властитель подземного царства мёртвых, брат Зевса.' },
            { id: 'hestia',   name: 'Гестия',   greek: 'Ἑστία',    role: 'очаг',             category: 'olympian', description: 'Богиня домашнего очага. Уступила место на Олимпе Дионису.' },
            { id: 'demeter',  name: 'Деметра',  greek: 'Δημήτηρ',  role: 'плодородие, зерно', category: 'olympian', description: 'Богиня урожая. Когда Персефону похитил Аид, Деметра наслала засуху.' },
            { id: 'poseidon', name: 'Посейдон', greek: 'Ποσειδῶν', role: 'море, землетрясения', category: 'olympian', description: 'Владыка морей и землетрясений. Брат Зевса, получил море при жеребьёвке.' },
            { id: 'hera',     name: 'Гера',     greek: 'Ἥρα',      role: 'брак, семья',       category: 'olympian',
              description: 'Богиня брака и царица богов. Супруга Зевса.',
              children: [
                { id: 'hephaestus', name: 'Гефест',    greek: 'Ἥφαιστος', role: 'огонь, кузнецы',  category: 'olympian', description: 'По Гесиоду, рождён Герой одной, без Зевса, — в ответ на рождение Афины. Хромой бог-кузнец.' },
                { id: 'hebe',       name: 'Геба',       greek: 'Ἥβη',      role: 'вечная юность',   category: 'olympian', description: 'Богиня юности, дочь Зевса и Геры. Виночерпий богов, супруга обожествлённого Геракла.' },
                { id: 'eileithyia', name: 'Эйлитийя',  greek: 'Εἰλείθυια', role: 'роды',           category: 'olympian', description: 'Богиня родовспоможения, дочь Зевса и Геры.' },
              ]
            },
            {
              id: 'zeus', name: 'Зевс', greek: 'Ζεύς', role: 'верховный бог', category: 'olympian',
              description: 'Верховный бог Олимпа, владыка грома и молний. Победил Кроноса и Титанов в Титаномахии.',
              children: [
                { id: 'athena',     name: 'Афина',     greek: 'Ἀθηνᾶ',    role: 'мудрость, война',    category: 'olympian', description: 'Родилась в доспехах из головы Зевса, поглотившего Метиду.' },
                { id: 'ares',       name: 'Арес',      greek: 'Ἄρης',     role: 'война',               category: 'olympian', description: 'Бог войны и кровопролития, сын Зевса и Геры.' },
                { id: 'hermes',     name: 'Гермес',    greek: 'Ἑρμῆς',   role: 'вестник, торговля',   category: 'olympian', description: 'Вестник богов, покровитель торговли и путников. Сын Зевса и Майи.' },
                { id: 'dionysus',   name: 'Дионис',    greek: 'Διόνυσος', role: 'вино, театр',          category: 'olympian', description: 'Бог виноделия и экстаза. Сын Зевса и Семелы.' },
                { id: 'persephone', name: 'Персефона', greek: 'Περσεφόνη',role: 'царица мёртвых',       category: 'olympian', description: 'Дочь Зевса и Деметры. Похищена Аидом, царица подземного мира.' },
                { id: 'aglaea',     name: 'Аглая',     greek: 'Ἀγλαΐα',   role: 'блеск, красота',     category: 'olympian', description: 'Одна из трёх Харит (Граций). Дочь Зевса и Эвриномы.' },
                { id: 'euphrosyne', name: 'Эвфросина', greek: 'Εὐφροσύνη', role: 'веселье, радость',   category: 'olympian', description: 'Одна из трёх Харит. Дочь Зевса и Эвриномы.' },
                { id: 'thalia_ch',  name: 'Талия',     greek: 'Θάλεια',    role: 'цветение',           category: 'olympian', description: 'Одна из трёх Харит. Дочь Зевса и Эвриномы.' },
                { id: 'pan',        name: 'Пан',        greek: 'Πάν',       role: 'пастухи, природа',   category: 'olympian', description: 'Козлоногий бог пастухов и природы. Сын Гермеса.' },
              ]
            },
          ]
        },
        {
          id: 'hyperion', name: 'Гиперион', greek: 'Ὑπερίων', role: 'небесный свет', category: 'titan',
          description: 'Титан небесного света. Отец трёх светил.',
          children: [
            {
              id: 'helios', name: 'Гелиос', greek: 'Ἥλιος', role: 'солнце', category: 'titan',
              description: 'Бог-Солнце. Каждый день объезжает мир на золотой колеснице.',
              children: [
                { id: 'circe',  name: 'Цирцея', greek: 'Κίρκη',  role: 'волшебница', category: 'titan', description: 'Дочь Гелиоса и Персы. Могущественная волшебница, превратившая спутников Одиссея в свиней.' },
                { id: 'aeetes', name: 'Ээт',    greek: 'Αἴήτης', role: 'царь Колхиды', category: 'titan', description: 'Сын Гелиоса, царь Колхиды, хранитель Золотого руна.' },
                { id: 'phaethon', name: 'Фаэтон', greek: 'Φαέθων', role: 'падение с неба', category: 'titan', description: 'Сын Гелиоса. Не удержал коней солнечной колесницы — Зевс поразил его молнией.' },
              ]
            },
            { id: 'selene', name: 'Селена', greek: 'Σελήνη', role: 'луна',   category: 'titan', description: 'Богиня Луны, объезжающая небо на серебряной колеснице.' },
            { id: 'eos',    name: 'Эос',    greek: 'Ἠώς',    role: 'заря',   category: 'titan', description: 'Богиня утренней зари. Мать ветров и звёзд от Астрея.' },
          ]
        },
        { id: 'rhea',   name: 'Рея',    greek: 'Ῥέα',     role: 'земля, плодородие', category: 'titan', description: 'Супруга Кроноса, мать олимпийских богов. Спасла Зевса, подсунув Кроносу камень.' },
        { id: 'theia',  name: 'Тейя',   greek: 'Θεία',    role: 'блеск неба',        category: 'titan', description: 'Супруга Гипериона, мать Гелиоса, Селены и Эос.' },
        { id: 'phoebe', name: 'Феба',   greek: 'Φοίβη',   role: 'лунный свет',       category: 'titan', description: 'Супруга Коэя. Владелица Дельфийского оракула до Аполлона, передала ему пророческий дар.' },
        { id: 'brontes',  name: 'Бронт',   greek: 'Βρόντης',  role: 'гром',    category: 'primordial', description: 'Один из трёх Циклопов. Выковал молнии для Зевса.' },
        { id: 'steropes', name: 'Стероп',  greek: 'Στερόπης', role: 'молния',  category: 'primordial', description: 'Один из трёх Циклопов, сын Урана и Геи.' },
        { id: 'arges',    name: 'Арг',     greek: 'Ἄργης',    role: 'зарница', category: 'primordial', description: 'Один из трёх Циклопов, сын Урана и Геи.' },
        { id: 'cottus',   name: 'Котт',    greek: 'Κόττος',   role: 'сторукий', category: 'primordial', description: 'Один из трёх Гекатонхейров (Сторуких). Сто рук, пятьдесят голов.' },
        { id: 'briareus', name: 'Бриарей', greek: 'Βριάρεως', role: 'сторукий', category: 'primordial', description: 'Сторукий великан, сын Урана. Помог богам победить Титанов.' },
        { id: 'gyges',    name: 'Гиес',    greek: 'Γύγης',    role: 'сторукий', category: 'primordial', description: 'Один из трёх Гекатонхейров, стражник Тартара.' },
      ]
    },
    {
      id: 'tartarus', name: 'Тартар', greek: 'Τάρταρος', role: 'бездна', category: 'primordial',
      description: 'Глубочайшая бездна под землёй, столь же далёкая от Гадеса, как небо от земли.',
      children: [
        {
          id: 'typhoeus', name: 'Тифон', greek: 'Τυφῶν', role: 'чудовище', category: 'primordial',
          description: 'Последнее дитя Геи и Тартара. Стоглавый дракон, бросивший вызов самому Зевсу. Побеждён и низвергнут под Этну.',
          children: [
            { id: 'cerberus', name: 'Кербер',  greek: 'Κέρβερος', role: 'страж Аида',          category: 'primordial', description: 'Трёхголовый пёс, страж врат подземного мира.' },
            { id: 'hydra',    name: 'Гидра',   greek: 'Ὕδρα',     role: 'чудовище',            category: 'primordial', description: 'Лернейская гидра — многоголовая водяная змея, убитая Гераклом.' },
            { id: 'chimera',  name: 'Химера',  greek: 'Χίμαιρα',  role: 'огнедышащий монстр',  category: 'primordial', description: 'Огнедышащее чудовище: голова льва, туловище козы, хвост змеи.' },
            { id: 'sphinx',   name: 'Сфинкс',  greek: 'Σφίγξ',    role: 'загадка',              category: 'primordial', description: 'Крылатое чудовище с лицом женщины. Терзало Фивы, пока Эдип не разгадал загадку.' },
            { id: 'nemean_lion', name: 'Немейский лев', greek: 'Νεμέας λέων', role: 'чудовище', category: 'primordial', description: 'Неуязвимый лев, опустошавший Немею. Первый подвиг Геракла.' },
          ]
        },
      ]
    },
    { id: 'eros', name: 'Эрос', greek: 'Ἔρως', role: 'первобытная любовь', category: 'primordial',
      description: 'Первобытная сила любви и притяжения. Движущая сила мироздания, наряду с Хаосом возникшая в начале.' },
    {
      id: 'nyx', name: 'Никта', greek: 'Νύξ', role: 'ночь', category: 'primordial',
      description: 'Богиня ночи. Гесиод называет её матерью огромного числа тёмных сил и абстракций.',
      children: [
        { id: 'moros',    name: 'Морос',    greek: 'Μόρος',    role: 'рок',           category: 'primordial', description: 'Дух неотвратимого рока. Старший сын Никты.' },
        { id: 'thanatos', name: 'Танатос',  greek: 'Θάνατος',  role: 'смерть',        category: 'primordial', description: 'Бог смерти, брат-близнец Гипноса. Сердце его — железо.' },
        {
          id: 'hypnos', name: 'Гипнос', greek: 'Ὕπνος', role: 'сон', category: 'primordial',
          description: 'Бог сна, брат Танатоса. Живёт в царстве мёртвых у реки Лета.',
          children: [
            { id: 'morpheus',  name: 'Морфей',  greek: 'Μορφεύς', role: 'сновидения', category: 'primordial', description: 'Бог сновидений, принимающий облик людей. Сын Гипноса.' },
            { id: 'phobetor',  name: 'Фобетор', greek: 'Φοβήτωρ', role: 'кошмары',    category: 'primordial', description: 'Бог кошмаров, принимающий облик зверей. Брат Морфея.' },
            { id: 'phantasos', name: 'Фантас',  greek: 'Φάντασος', role: 'иллюзии',   category: 'primordial', description: 'Бог иллюзий, принимающий облик неодушевлённых предметов.' },
          ]
        },
        { id: 'nemesis',  name: 'Немесида', greek: 'Νέμεσις',  role: 'возмездие',       category: 'primordial', description: 'Богиня возмездия. Карает тех, кто нарушает порядок или гордится сверх меры.' },
        { id: 'apate',    name: 'Апата',    greek: 'Ἀπάτη',    role: 'обман',            category: 'primordial', description: 'Дух обмана и лжи.' },
        { id: 'philotes', name: 'Филотес',  greek: 'Φιλότης',  role: 'любовь, дружба',   category: 'primordial', description: 'Дух привязанности и дружбы.' },
        { id: 'geras',    name: 'Герас',    greek: 'Γῆρας',    role: 'старость',         category: 'primordial', description: 'Дух старости, ненавистный богам.' },
        { id: 'oizys',    name: 'Оизис',    greek: 'Ὀϊζύς',    role: 'страдание, горе',  category: 'primordial', description: 'Дух страдания и горя.' },
        { id: 'momos',    name: 'Мом',      greek: 'Μῶμος',    role: 'насмешка',         category: 'primordial', description: 'Дух насмешки и злословия. Изгнан с Олимпа.' },
        { id: 'ker',      name: 'Кер',      greek: 'Κήρ',      role: 'насильственная смерть', category: 'primordial', description: 'Богиня насильственной смерти. Во время битв уносит убитых.' },
        {
          id: 'eris', name: 'Эрида', greek: 'Ἔρις', role: 'раздор', category: 'primordial',
          description: 'Богиня раздора, дочь Никты. Бросила яблоко «Прекраснейшей» — это послужило причиной Троянской войны.',
          children: [
            { id: 'ponos',    name: 'Πόνος',   greek: 'Πόνος',   role: 'тяжкий труд',  category: 'primordial', description: 'Дух изнурительного труда.' },
            { id: 'lethe',    name: 'Лета',    greek: 'Λήθη',    role: 'забвение',      category: 'primordial', description: 'Дух забвения. Дала имя подземной реке.' },
            { id: 'ate',      name: 'Ата',     greek: 'Ἄτη',     role: 'помрачение рассудка', category: 'primordial', description: 'Богиня безумия и погибельного соблазна.' },
            { id: 'horkos',   name: 'Горкос',  greek: 'Ὅρκος',   role: 'клятва',        category: 'primordial', description: 'Дух клятвы, карающий клятвопреступников.' },
            { id: 'limos',    name: 'Лимос',   greek: 'Λιμός',   role: 'голод',         category: 'primordial', description: 'Дух голода и нужды.' },
            { id: 'algos',    name: 'Алгос',   greek: 'Ἄλγος',   role: 'боль',          category: 'primordial', description: 'Дух боли.' },
            { id: 'dysnomia', name: 'Диснойя', greek: 'Δυσνομία', role: 'беззаконие',   category: 'primordial', description: 'Дух беззакония, противоположность Эвномии.' },
          ]
        },
        { id: 'hesperides_nyx', name: 'Геспериды', greek: 'Ἑσπερίδες', role: 'золотые яблоки', category: 'primordial', description: 'Нимфы заката, дочери Никты. Хранительницы золотых яблок, дарующих бессмертие, у края мира.' },
      ]
    },
    {
      id: 'erebus', name: 'Эреб', greek: 'Ἔρεβος', role: 'мрак', category: 'primordial',
      description: 'Олицетворение первозданного мрака, рождённый вместе с Никтой из Хаоса.',
      children: [
        { id: 'aether', name: 'Эфир',   greek: 'Αἰθήρ', role: 'верхний свет', category: 'primordial', description: 'Верхний, чистый воздух — небесный свет, рождённый от Эреба и Никты.' },
        { id: 'hemera', name: 'Гемера', greek: 'Ἡμέρα', role: 'день',         category: 'primordial', description: 'Богиня дня. Когда Никта уходит, Гемера выходит ей навстречу.' },
        { id: 'charon', name: 'Харон',  greek: 'Χάρων', role: 'перевозчик душ', category: 'primordial', description: 'Перевозчик душ умерших через реку Стикс. За плату — монета на веко или в рот.' },
      ]
    },
  ]
};

const hesiodGroups = [
  { id: 'moirae',      label: 'Мойры',        members: ['clotho', 'lachesis', 'atropos'] },
  { id: 'horae',       label: 'Горы',         members: ['eirene', 'dike', 'eunomia'] },
  { id: 'muses',       label: 'Музы',         members: ['calliope','clio','erato','euterpe','melpomene','polyhymnia','terpsichore','thalia_m','urania'] },
  { id: 'charites',    label: 'Хариты',       members: ['aglaea', 'euphrosyne', 'thalia_ch'] },
  { id: 'cyclopes',    label: 'Циклопы',      members: ['brontes', 'steropes', 'arges'] },
  { id: 'hecatonchires', label: 'Гекатонхейры', members: ['cottus', 'briareus', 'gyges'] },
  { id: 'graiae',      label: 'Грайи',        members: ['deino', 'enyo_g', 'pemphredo'] },
  { id: 'gorgons',     label: 'Горгоны',      members: ['stheno', 'euryale', 'medusa'] },
  { id: 'harpies',     label: 'Гарпии',       members: ['aello', 'ocypete', 'celaeno'] },
  { id: 'winds',       label: 'Ветра',        members: ['boreas', 'zephyrus', 'notus', 'eurus'] },
  { id: 'typhon_kids', label: 'Дети Тифона',  members: ['cerberus', 'hydra', 'chimera', 'sphinx'] },
  { id: 'eris_kids',   label: 'Дети Эриды',   members: ['ponos', 'lethe', 'ate', 'horkos'] },
  { id: 'nereids',     label: 'Нереиды',      members: ['thetis', 'amphitrite', 'galatea', 'doris', 'nereids_etc'] },
];

const hesiodBranchColors = {
  gaia:     '#e05a8a',
  tartarus: '#22b5cc',
  eros:     '#d4a017',
  nyx:      '#8b5cf6',
  erebus:   '#4a7abf',
};

// ─── ГОМЕР · Илиада и Одиссея ─────────────────────────────────────────────────
// Ключевые отличия от Гесиода:
// • Нет космогонии — начало с Кроноса
// • Афродита — дочь Зевса и Дионы (Илиада V, 370), не рождена из пены моря
// • Гефест сброшен с Олимпа самим Зевсом (Илиада I, 590)
// • Ирида (не Гермес) — главная вестница богов в Илиаде
// • Лето, Диона, Майя — матери детей Зевса, явно названы
// • Нет Хаоса, Тартара, Эроса, Никты как самостоятельных первоначал

const homerTree = {
  id: 'h_kronos', name: 'Кронос', greek: 'Κρόνος', role: 'отец богов', category: 'titan',
  description: 'Царь Титанов, отец олимпийских богов. У Гомера — свергнутый владыка старого порядка, упоминается как «Кронид» в эпитетах Зевса.',
  children: [
    {
      id: 'h_zeus', name: 'Зевс', greek: 'Ζεύς', role: 'владыка богов и людей', category: 'olympian',
      description: '«Отец людей и богов». В Илиаде взвешивает судьбы воинов на золотых весах, управляет ходом Троянской войны.',
      children: [
        { id: 'h_athena', name: 'Афина', greek: 'Ἀθηνᾶ', role: 'мудрость, война', category: 'olympian',
          description: 'Дочь Зевса. В Илиаде — главная покровительница греков, лично вмешивается в битву, направляет стрелу Пандара.' },
        { id: 'h_apollo', name: 'Аполлон', greek: 'Ἀπόλλων', role: 'стрелы, пророчество', category: 'olympian',
          description: 'Сын Зевса и Лето. Покровитель троянцев. Насылает мор на греков. Впоследствии направляет стрелу Париса в пяту Ахилла.' },
        { id: 'h_artemis', name: 'Артемида', greek: 'Ἄρτεμις', role: 'охота, луна', category: 'olympian',
          description: 'Сестра Аполлона, дочь Зевса и Лето. В Илиаде держит сторону Трои. Гера бьёт её луком по щекам.' },
        { id: 'h_ares', name: 'Арес', greek: 'Ἄρης', role: 'битва, кровопролитие', category: 'olympian',
          description: 'Сын Зевса и Геры. В Илиаде воюет за троянцев, ранен копьём Диомеда с помощью Афины.' },
        { id: 'h_hephaestus', name: 'Гефест', greek: 'Ἥφαιστος', role: 'огонь, кузнечное дело', category: 'olympian',
          description: 'Сын Зевса и Геры. В Илиаде I: сброшен Зевсом с Олимпа, упал на Лемнос. Выковал новые доспехи Ахилла для Фетиды.' },
        { id: 'h_hermes', name: 'Гермес', greek: 'Ἑρμῆς', role: 'вестник, проводник', category: 'olympian',
          description: 'Вестник Зевса. В Илиаде провожает Приама в стан Ахилла. В Одиссее помогает Одиссею у Цирцеи.' },
        { id: 'h_dionysus', name: 'Дионис', greek: 'Διόνυσος', role: 'вино', category: 'olympian',
          description: 'Сын Зевса и смертной Семелы. В Илиаде лишь вскользь упомянут — гомеровский эпос ещё не знает его полного мифа.' },
        // Ключевое отличие: у Гомера Афродита — дочь Зевса и Дионы
        { id: 'h_aphrodite', name: 'Афродита', greek: 'Ἀφροδίτη', role: 'любовь, красота', category: 'olympian',
          description: 'Дочь Зевса и Дионы (Илиада V, 370—417). Покровительница Париса и Трои. Ранена Диомедом, бежит к матери Дионе.' },
        { id: 'h_iris', name: 'Ирида', greek: 'Ἶρις', role: 'вестница богов', category: 'olympian',
          description: 'Богиня радуги, главная вестница богов в Илиаде. Передаёт приказы Зевса смертным и богам. У Гесиода — дочь Тавманта.' },
        { id: 'h_persephone', name: 'Персефона', greek: 'Περσεφόνη', role: 'царица мёртвых', category: 'olympian',
          description: 'Дочь Зевса и Деметры. В Одиссее — грозная владычица царства мёртвых, у ног которой собираются тени.' },
        { id: 'h_hebe', name: 'Геба', greek: 'Ἥβη', role: 'юность', category: 'olympian',
          description: 'Дочь Зевса и Геры, богиня вечной юности. Виночерпий богов. После апофеоза стала супругой Геракла.' },
      ]
    },
    { id: 'h_hera', name: 'Гера', greek: 'Ἥρα', role: 'царица богов, брак', category: 'olympian',
      description: 'Супруга и сестра Зевса. В Илиаде — главная покровительница греков. Ненавидит Трою со времён суда Париса. Обманывает Зевса с помощью Афродиты.' },
    { id: 'h_poseidon', name: 'Посейдон', greek: 'Ποσειδῶν', role: 'море, землетрясения', category: 'olympian',
      description: 'Брат Зевса, владыка морей. В Илиаде тайно помогает грекам вопреки воле Зевса. Строитель стен Трои, которые сам же разрушит.' },
    { id: 'h_demeter', name: 'Деметра', greek: 'Δημήτηρ', role: 'зерно, плодородие', category: 'olympian',
      description: 'Богиня хлеба и земледелия, сестра Зевса. У Гомера упоминается как дарительница злаков, без мифа о Персефоне.' },
    { id: 'h_hestia', name: 'Гестия', greek: 'Ἑστία', role: 'очаг', category: 'olympian',
      description: 'Богиня домашнего очага, сестра Зевса. В гомеровском эпосе почти не действует — олимпийский совет обходится без неё.' },
    { id: 'h_hades', name: 'Аид', greek: 'Ἅιδης', role: 'царство мёртвых', category: 'olympian',
      description: 'Брат Зевса, владыка подземного царства. В Илиаде однажды ранен стрелой Геракла. В Одиссее его царство посещает Одиссей.' },
  ]
};

const homerGroups = [
  { id: 'h_leto_kids', label: 'Дети Лето', members: ['h_apollo', 'h_artemis'] },
];

const homerBranchColors = {
  h_zeus:     '#c47a2a',
  h_hera:     '#9b4dca',
  h_poseidon: '#2a7fc4',
  h_demeter:  '#4a8a50',
  h_hestia:   '#c46a2a',
  h_hades:    '#555577',
};

// ─── СКАНДИНАВСКИЙ ПАНТЕОН · Старшая и Младшая Эдды ─────────────────────────
// Источники: «Прорицание вёльвы», «Младшая Эдда» Снорри Стурлусона
// Три ветви:
// • Бор → Один, Вили, Ве (Асы)
// • Локи → Хель, Фенрир, Ёрмунганд, Слейпнир (дети хаоса)
// • Ньёрд → Фрейр, Фрейя (Ваны)

const norseTree = {
  id: 'n_buri', name: 'Бури', greek: 'Búri', role: 'первый бог', category: 'primordial',
  description: 'Первый из богов, явившийся из льда, который лизала корова Аудумла. Дед Одина.',
  children: [
    {
      id: 'n_bor', name: 'Бор', greek: 'Borr', role: 'отец богов', category: 'primordial',
      description: 'Сын Бури и великанши Бестлы. Вместе с сыновьями убил Имира и создал мир из его тела.',
      children: [
        {
          id: 'n_odin', name: 'Один', greek: 'Óðinn', role: 'верховный бог', category: 'olympian',
          description: 'Всеотец, повелитель Асгарда. Бог мудрости, войны и смерти. Пожертвовал глазом ради мудрости, висел девять ночей на Иггдрасиле ради рун.',
          children: [
            { id: 'n_thor', name: 'Тор', greek: 'Þórr', role: 'гром, молния', category: 'olympian',
              description: 'Бог грома, сын Одина и великанши Ёрд (Земли). Защитник людей и богов. Владелец молота Мьёльнир. В Рагнарёк убьёт Ёрмунганда и падёт от его яда.' },
            { id: 'n_baldr', name: 'Бальдр', greek: 'Baldr', role: 'свет, красота', category: 'olympian',
              description: 'Прекраснейший из богов, сын Одина и Фригг. Убит из-за козней Локи стрелой из омелы. Его смерть — главное предвестие Рагнарёка.' },
            { id: 'n_hod', name: 'Хёд', greek: 'Höðr', role: 'слепота, судьба', category: 'olympian',
              description: 'Слепой бог, сын Одина и Фригг. Обманут Локи и невольно убил Бальдра. Впоследствии убит Вали в отмщение.' },
            { id: 'n_tyr', name: 'Тюр', greek: 'Týr', role: 'война, закон', category: 'olympian',
              description: 'Бог войны и правосудия. Пожертвовал правой рукой, чтобы сковать волка Фенрира. В Рагнарёк падёт в бою с псом Гармом.' },
            { id: 'n_vidar', name: 'Видар', greek: 'Víðarr', role: 'молчание, месть', category: 'olympian',
              description: 'Молчаливый бог мести, сын Одина и великанши Грид. В Рагнарёк убьёт Фенрира в отмщение за гибель Одина. Переживёт конец мира.' },
            { id: 'n_vali', name: 'Вали', greek: 'Váli', role: 'мщение', category: 'olympian',
              description: 'Сын Одина, рождённый специально для мести за Бальдра. Убил Хёда. Один из немногих богов, кто переживёт Рагнарёк.' },
            { id: 'n_hermod', name: 'Хермод', greek: 'Hermóðr', role: 'вестник богов', category: 'olympian',
              description: 'Посланник богов, сын Одина. Скакал девять ночей в Хель, чтобы вернуть Бальдра, но Хель потребовала невозможного.' },
            { id: 'n_bragi', name: 'Браги', greek: 'Bragi', role: 'поэзия', category: 'olympian',
              description: 'Бог скальдической поэзии, сын Одина. Мудрейший оратор Асгарда. Муж Идунн — хранительницы молодильных яблок.' },
          ]
        },
        { id: 'n_vili', name: 'Вили', greek: 'Vili', role: 'воля, разум', category: 'primordial',
          description: 'Брат Одина, сын Бора. Дал первым людям (Аску и Эмбле) разум и движение.' },
        { id: 'n_ve', name: 'Ве', greek: 'Véi', role: 'святость, чувства', category: 'primordial',
          description: 'Младший брат Одина. Дал людям облик, речь и чувства.' },
      ]
    },
    {
      id: 'n_loki', name: 'Локи', greek: 'Loki', role: 'обман, хаос', category: 'titan',
      description: 'Бог хитрости, сын великанов Фарбаути и Лаувейи. Кровный побратим Одина. Виновник смерти Бальдра. Скован до Рагнарёка, когда возглавит войско великанов.',
      children: [
        { id: 'n_hel', name: 'Хель', greek: 'Hel', role: 'царство мёртвых', category: 'titan',
          description: 'Дочь Локи и великанши Ангрбоды. Правительница Нифльхель — царства умерших не в бою. Наполовину живая, наполовину мертва.' },
        { id: 'n_fenrir', name: 'Фенрир', greek: 'Fenrir', role: 'волк-разрушитель', category: 'titan',
          description: 'Гигантский волк, сын Локи и Ангрбоды. Скован цепью Глейпнир ценой руки Тюра. В Рагнарёк вырвется и поглотит Одина.' },
        { id: 'n_jormungandr', name: 'Ёрмунганд', greek: 'Jörmungandr', role: 'мировой змей', category: 'titan',
          description: 'Мировой змей, сын Локи и Ангрбоды. Обвивает землю, кусая собственный хвост. В Рагнарёк убьёт Тора — и сам падёт от него.' },
        { id: 'n_sleipnir', name: 'Слейпнир', greek: 'Sleipnir', role: 'восьминогий конь', category: 'titan',
          description: 'Восьминогий конь Одина, быстрейший в девяти мирах. Рождён Локи, принявшим облик кобылы, от жеребца Свадильфари.' },
      ]
    },
    {
      id: 'n_njord', name: 'Ньёрд', greek: 'Njörðr', role: 'море, ветер', category: 'titan',
      description: 'Ван, бог моря и попутного ветра. После войны Асов и Ванов перешёл в Асгард как заложник. Отец Фрейра и Фрейи.',
      children: [
        { id: 'n_freyr', name: 'Фрейр', greek: 'Freyr', role: 'плодородие, солнце', category: 'olympian',
          description: 'Ван, бог плодородия и лета, сын Ньёрда. Отдал волшебный меч ради любви к великанше Герд — потому в Рагнарёк будет беззащитен.' },
        { id: 'n_freyja', name: 'Фрейя', greek: 'Freyja', role: 'любовь, война, сейд', category: 'olympian',
          description: 'Ванадис, богиня любви и войны, дочь Ньёрда. Владелица ожерелья Брисингамен. Получает половину павших воинов в свои чертоги Фолькванг.' },
      ]
    },
  ]
};

const norseGroups = [
  { id: 'n_odin_brothers', label: 'Сыновья Бора',    members: ['n_odin', 'n_vili', 'n_ve'] },
  { id: 'n_loki_kids',     label: 'Дети Локи',        members: ['n_hel', 'n_fenrir', 'n_jormungandr', 'n_sleipnir'] },
  { id: 'n_vanir',         label: 'Ваны',             members: ['n_njord', 'n_freyr', 'n_freyja'] },
];

const norseBranchColors = {
  n_bor:   '#3a6aaa',
  n_loki:  '#c04030',
  n_njord: '#4a8a50',
};

// ─── Экспорт всех источников ──────────────────────────────────────────────────

export const SOURCES = [
  {
    id: 'hesiod',
    label: 'Гесиод',
    subtitle: 'Теогония',
    treeData: hesiodTree,
    nodeGroups: hesiodGroups,
    branchColors: hesiodBranchColors,
    rootLabel: 'ХАОС',
    rootGreek: 'Χάος',
  },
  {
    id: 'homer',
    label: 'Гомер',
    subtitle: 'Илиада · Одиссея',
    treeData: homerTree,
    nodeGroups: homerGroups,
    branchColors: homerBranchColors,
    rootLabel: 'КРОНОС',
    rootGreek: 'Κρόνος',
  },
  {
    id: 'norse',
    label: 'Скандинавия',
    subtitle: 'Старшая · Младшая Эдды',
    treeData: norseTree,
    nodeGroups: norseGroups,
    branchColors: norseBranchColors,
    rootLabel: 'БУРИ',
    rootGreek: 'Búri',
  },
];
