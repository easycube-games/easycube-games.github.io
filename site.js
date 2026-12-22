(() => {
  "use strict";

  const translations = {
    "en-US": {
      title: "Easy Cube Games — One creator. Many worlds.",
      description: "Discover indie Android games by Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint and Spellarium.",
      skip: "Skip to content",
      home: "Easy Cube Games home",
      navigation: "Main navigation",
      language: "Language",
      navDaily: "Daily Puzzle",
      navGames: "The games",
      navUpcoming: "Coming soon",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Watch Easy Cube Games Shorts on YouTube",
      watchShorts: "Watch Shorts",
      eyebrow: "Independent mobile games",
      headlineOne: "One creator.",
      headlineTwo: "Many worlds.",
      intro: "I'm Vasiliy, a solo indie developer. I make offline-friendly Android games about mysteries, cozy crafting, strategy battles, automation and arcade chaos — one world at a time.",
      visitPlay: "Visit Google Play",
      explore: "Explore the games",
      worldsAlt: "A knight, a fire-and-water crystal and colorful puzzle tiles surround the Easy Cube Games logo.",
      gamesTitle: "Find your kind of play.",
      android: "11 games on Google Play",
      upcomingTitle: "In testing & coming soon.",
      upcomingNote: "Next worlds in the studio",
      updated: "Updated",
      newRelease: "New release",
      availableNow: "Available now",
      inTesting: "In testing",
      inDevelopment: "Coming soon",
      getPlay: "Get it on Google Play",
      closedTestNote: "In testing on Google Play",
      comingSoon: "Coming soon to Google Play",
      privacyPolicy: "Privacy Policy",
      googlePlay: "Google Play",

      alibiGenre: "Detective · Logic · Cozy Mystery",
      alibiSubtitle: "Detective Puzzle",
      alibiDescription: "Follow the clues, place every suspect in the right room and name the culprit across 60 handcrafted mysteries — pure logic, offline and ad-free.",
      alibiLink: "Get Alibi Manor: Detective Puzzle on Google Play",

      keepsakeGenre: "Nonogram · Watercolor · Relaxation",
      keepsakeSubtitle: "Large Print",
      keepsakeDescription: "Calm picture logic puzzles with extra-large numbers, no timers and smart hints. Reveal 129 watercolor paintings at your own pace, offline.",
      keepsakeLink: "Get Keepsake Nonogram: Large Print on Google Play",

      goblinGenre: "Strategy · Merging · Auto battles",
      goblinSubtitle: "Auto Battler",
      goblinDescription: "Build a goblin camp on a hex board. Merge buildings, boost neighboring troops and send your army into automatic battles on the road to 12 victories.",
      goblinLink: "Get Goblin Warcamp on Google Play",

      puckGenre: "Hockey · Tactics · Roguelike",
      puckSubtitle: "Ice Hockey Manager",
      puckDescription: "Coach a hockey team through a roguelike cup run. Set your lines, choose tactics and strengthen players with cards while the matches play out on the ice.",
      puckLink: "Get Puck Rogue: Ice Hockey Manager on Google Play",

      tinkerGenre: "Factory · Conveyors · Logistics",
      tinkerSubtitle: "Automation",
      tinkerDescription: "Ore in, robots out. Place miners, link smelters and assemblers with conveyor belts, and fulfill tricky production orders offline.",
      tinkerLink: "Get Tinker Factory: Automation on Google Play",

      fishGenre: "Arcade · Fishing · Boss Fights",
      fishSubtitle: "Arcade Fishing",
      fishDescription: "One-thumb arcade fishing with slapstick ragdoll chaos. Cast across 4 worlds, catch 40 fish, battle giant bosses and outsmart sneaky goblins.",
      fishLink: "Get Fish Fiasco: Arcade Fishing on Google Play",

      sewGenre: "Cozy · Crafting · Tailor Sim",
      sewSubtitle: "Tailor Atelier",
      sewDescription: "Run a sunny little tailor's workshop. Pick fabrics, measure, cut, stitch and press custom outfits for charming clients at your own relaxed pace.",
      sewLink: "Get Sew Cozy: Tailor Atelier on Google Play",

      ironGenre: "Match-3 · Strategy · Roguelite",
      ironSubtitle: "Match 3 RPG",
      ironDescription: "Match tiles to summon an army. Choose your route, recruit champions and shape each roguelite run.",
      ironLink: "Get Iron Dominion: Match 3 RPG on Google Play",

      lunisolGenre: "Logic · Suns & moons · Relaxation",
      lunisolSubtitle: "Binary Logic Puzzle",
      lunisolDescription: "Bring suns and moons into balance on a 6×6 grid. Solve 150 puzzles with hints that explain each step, then discover endless new grids.",
      lunisolLink: "Get Lunisol: Binary Logic Puzzle on Google Play",

      swipeGenre: "Reaction · Shapes · Speed",
      swipeSubtitle: "Reaction Game",
      swipeDescription: "Spot the shape and swipe its tiles before time runs out. Take on 100 levels with decoys, rotations and memory challenges, then keep going in endless mode.",
      swipeLink: "Get Swipe Sprint: Reaction Game on Google Play",

      spellGenre: "Idle · Magic · Crafting",
      spellSubtitle: "Magic Clicker",
      spellDescription: "Gather essence, craft spells and unlock fire and water. Build your magical workshop, one tap at a time.",
      spellLink: "Get Spellarium: Magic Clicker on Google Play",

      gemsmithGenre: "Cozy · Gem Cutting · Workshop",
      gemsmithSubtitle: "Cozy Gem Cutting",
      gemsmithDescription: "Crack open geodes, cut and polish real gemstones and craft bespoke jewelry in a calm coastal workshop.",

      diceGenre: "Dice · Roguelike · Strategy",
      diceSubtitle: "Roguelike Dice",
      diceDescription: "Forge your own luck. Roll five dice, score combinations, hammer new custom faces onto your dice and beat 8 escalating rounds.",

      heartsGenre: "Cards · Classic · Retro Desktop",
      heartsSubtitle: "Classic Card Game",
      heartsDescription: "Classic Hearts and five rule variants wrapped in a warm early-2000s desktop, complete with leagues and daily challenges.",

      hexagicGenre: "3D Hex · Roguelite · RPG",
      hexagicSubtitle: "Hex Roguelite RPG",
      hexagicDescription: "Explore a 3D hexagonal realm, manage your torches, draft build synergies and storm the crimson Boss Citadel.",

      earthgateGenre: "3D Sim · Comedy · Checkpoint",
      earthgateSubtitle: "Alien Border Police",
      earthgateDescription: "Inspect papers, search suitcases and spot disguised aliens trying to sneak through Earth's first intergalactic border crossing.",

      footer: "Made with care. Played your way.",
      contact: "Say hello",
      artCaption: ["PUZZLES", "MAGIC", "BATTLES"]
    },
    "ru-RU": {
      title: "Easy Cube Games — Один автор. Много миров.",
      description: "Игры для Android от Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint и Spellarium.",
      skip: "Перейти к содержимому",
      home: "Easy Cube Games — главная",
      navigation: "Основная навигация",
      language: "Язык",
      navDaily: "Пазл дня",
      navGames: "Игры",
      navUpcoming: "Скоро",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Смотреть Shorts от Easy Cube Games на YouTube",
      watchShorts: "Смотреть Shorts",
      eyebrow: "Независимые мобильные игры",
      headlineOne: "Один автор.",
      headlineTwo: "Много миров.",
      intro: "Я Василий, независимый разработчик. Создаю офлайн-игры для Android про детективы, уютное ремесло, тактические бои, автоматизацию и аркадный хаос — мир за миром.",
      visitPlay: "Открыть Google Play",
      explore: "Посмотреть игры",
      worldsAlt: "Рыцарь, кристалл огня и воды и цветные элементы головоломки вокруг логотипа Easy Cube Games.",
      gamesTitle: "Найдите свою игру.",
      android: "11 игр в Google Play",
      upcomingTitle: "В тесте и скоро выйдут.",
      upcomingNote: "Следующие миры в разработке",
      updated: "Обновлено",
      newRelease: "Новая игра",
      availableNow: "Уже доступно",
      inTesting: "В тесте",
      inDevelopment: "Скоро",
      getPlay: "Скачать в Google Play",
      closedTestNote: "Тестируется в Google Play",
      comingSoon: "Скоро в Google Play",
      privacyPolicy: "Политика конфиденциальности",
      googlePlay: "Google Play",

      alibiGenre: "Детектив · Логика · Улики",
      alibiSubtitle: "Детективная головоломка",
      alibiDescription: "Изучайте улики, расставляйте подозреваемых по комнатам и вычислите виновного в 60 уютных делах — чистая логика, без интернета и рекламы.",
      alibiLink: "Открыть Alibi Manor в Google Play",

      keepsakeGenre: "Нонограммы · Акварель · Отдых",
      keepsakeSubtitle: "Крупные цифры",
      keepsakeDescription: "Спокойные японские кроссворды с крупными цифрами, без таймеров и с понятными подсказками. Откройте 129 акварельных картин без интернета.",
      keepsakeLink: "Открыть Keepsake Nonogram в Google Play",

      goblinGenre: "Стратегия · Слияние · Автобои",
      goblinSubtitle: "Автобатлер на гексах",
      goblinDescription: "Стройте лагерь гоблинов на гексах. Объединяйте здания, усиливайте соседние отряды и отправляйте армию в автоматические бои на пути к 12 победам.",
      goblinLink: "Открыть Goblin Warcamp в Google Play",

      puckGenre: "Хоккей · Тактика · Рогалик",
      puckSubtitle: "Хоккейный менеджер",
      puckDescription: "Ведите хоккейную команду к кубку в забеге-рогалике. Собирайте звенья, выбирайте тактику и усиливайте игроков картами, пока на льду идут автоматические матчи.",
      puckLink: "Открыть Puck Rogue в Google Play",

      tinkerGenre: "Завод · Конвейеры · Логистика",
      tinkerSubtitle: "Построй завод",
      tinkerDescription: "От руды до роботов. Ставьте буры, соединяйте плавильни и сборщики конвейерами и выполняйте сложные заказы без интернета.",
      tinkerLink: "Открыть Tinker Factory в Google Play",

      fishGenre: "Аркада · Рыбалка · Боссы",
      fishSubtitle: "Аркадная рыбалка",
      fishDescription: "Аркадная рыбалка одним пальцем с весёлым рэгдолл-хаосом. 4 мира, 40 видов рыб, огромные боссы и хитрые гоблины — без интернета.",
      fishLink: "Открыть Fish Fiasco в Google Play",

      sewGenre: "Уют · Шитьё · Ателье",
      sewSubtitle: "Ателье портного",
      sewDescription: "Уютная мастерская портного: выбирайте ткани, снимайте мерки, кроите, шейте и гладьте наряды для милых клиентов в спокойном ритме.",
      sewLink: "Открыть Sew Cozy в Google Play",

      ironGenre: "Три в ряд · Стратегия · Roguelite",
      ironSubtitle: "Три в ряд RPG",
      ironDescription: "Собирайте комбинации, чтобы призвать армию. Выбирайте маршрут, набирайте героев и пробуйте новую тактику в каждом походе.",
      ironLink: "Открыть Iron Dominion в Google Play",

      lunisolGenre: "Логика · Солнца и луны · Отдых",
      lunisolSubtitle: "Логическая головоломка",
      lunisolDescription: "Найдите баланс солнц и лун на поле 6×6. Решите 150 головоломок с подсказками, которые объясняют каждый шаг, а затем открывайте бесконечные новые поля.",
      lunisolLink: "Открыть Lunisol в Google Play",

      swipeGenre: "Реакция · Фигуры · Скорость",
      swipeSubtitle: "Игра на реакцию",
      swipeDescription: "Найдите фигуру и проведите по её плиткам, пока не вышло время. Пройдите 100 уровней с обманками, поворотами и заданиями на память, а затем играйте бесконечно.",
      swipeLink: "Открыть Swipe Sprint в Google Play",

      spellGenre: "Кликер · Магия · Крафт",
      spellSubtitle: "Магический кликер",
      spellDescription: "Собирайте эссенцию, создавайте заклинания и открывайте огонь и воду. Развивайте магическую мастерскую с каждым тапом.",
      spellLink: "Открыть Spellarium в Google Play",

      gemsmithGenre: "Уют · Огранка · Мастерская",
      gemsmithSubtitle: "Огранка камней",
      gemsmithDescription: "Раскалывайте жеоды, граните и полируйте самоцветы и создавайте украшения на заказ в прибрежной мастерской.",

      diceGenre: "Кости · Рогалик · Стратегия",
      diceSubtitle: "Покер на костях",
      diceDescription: "Выкуйте свою удачу: бросайте пять костей, собирайте комбинации, перековывайте грани в кузнице и пройдите 8 раундов.",

      heartsGenre: "Карты · Классика · Ретро-ПК",
      heartsSubtitle: "Классические «Черви»",
      heartsDescription: "Классические «Черви» и пять вариантов правил в уютном стиле домашнего ПК начала 2000-х — с лигами и испытаниями.",

      hexagicGenre: "3D-гексы · Рогалик · RPG",
      hexagicSubtitle: "Гекс-рогалик RPG",
      hexagicDescription: "Исследуйте 3D-мир из гексов, берегите факелы, собирайте синергии и штурмуйте багровую Цитадель Босса.",

      earthgateGenre: "3D-симулятор · Юмор · Таможня",
      earthgateSubtitle: "Таможня пришельцев",
      earthgateDescription: "Проверяйте паспорта, обыскивайте чемоданы и разоблачайте замаскированных пришельцев на первом межгалактическом КПП Земли.",

      footer: "Создаю с душой. Играйте в удовольствие.",
      contact: "Написать мне",
      artCaption: ["ГОЛОВОЛОМКИ", "МАГИЯ", "СРАЖЕНИЯ"]
    },
    "de-DE": {
      title: "Easy Cube Games — Ein Entwickler. Viele Welten.",
      description: "Indie-Spiele für Android von Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint und Spellarium.",
      skip: "Zum Inhalt springen",
      home: "Easy Cube Games — Startseite",
      navigation: "Hauptnavigation",
      language: "Sprache",
      navDaily: "Rätsel des Tages",
      navGames: "Die Spiele",
      navUpcoming: "Demnächst",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Easy Cube Games Shorts auf YouTube ansehen",
      watchShorts: "Shorts ansehen",
      eyebrow: "Unabhängige Handyspiele",
      headlineOne: "Ein Entwickler.",
      headlineTwo: "Viele Welten.",
      intro: "Ich bin Vasiliy, ein unabhängiger Solo-Entwickler. Ich mache offline spielbare Android-Spiele voller Rätsel, gemütlichem Handwerk, Strategie, Automatisierung und Arcade-Spaß.",
      visitPlay: "Zu Google Play",
      explore: "Spiele entdecken",
      worldsAlt: "Ein Ritter, ein Kristall aus Feuer und Wasser und bunte Puzzlesteine umgeben das Logo von Easy Cube Games.",
      gamesTitle: "Finde dein Spiel.",
      android: "11 Spiele bei Google Play",
      upcomingTitle: "Im Test & demnächst.",
      upcomingNote: "Nächste Welten im Studio",
      updated: "Aktualisiert",
      newRelease: "Neu erschienen",
      availableNow: "Jetzt verfügbar",
      inTesting: "Im Test",
      inDevelopment: "Demnächst",
      getPlay: "Bei Google Play herunterladen",
      closedTestNote: "Wird bei Google Play getestet",
      comingSoon: "Bald bei Google Play",
      privacyPolicy: "Datenschutz",
      googlePlay: "Google Play",

      alibiGenre: "Detektiv · Logik · Krimi",
      alibiSubtitle: "Detektiv-Rätsel",
      alibiDescription: "Folge den Hinweisen, ordne Verdächtige den Räumen zu und überführe den Täter in 60 handgefertigten Fällen — reine Logik, offline und werbefrei.",
      alibiLink: "Alibi Manor bei Google Play herunterladen",

      keepsakeGenre: "Nonogramm · Aquarell · Entspannung",
      keepsakeSubtitle: "Großdruck",
      keepsakeDescription: "Entspannte Bildlogikrätsel mit großen Zahlen, ohne Zeitdruck und mit hilfreichen Tipps. Enthülle 129 Aquarelle in deinem Tempo, auch offline.",
      keepsakeLink: "Keepsake Nonogram bei Google Play herunterladen",

      goblinGenre: "Strategie · Fusionen · Autokämpfe",
      goblinSubtitle: "Hex-Autobattler",
      goblinDescription: "Baue ein Goblinlager auf einem Hexfeld. Verschmelze Gebäude, verstärke benachbarte Truppen und schicke deine Armee in automatische Kämpfe auf dem Weg zu 12 Siegen.",
      goblinLink: "Goblin Warcamp bei Google Play herunterladen",

      puckGenre: "Eishockey · Taktik · Roguelike",
      puckSubtitle: "Eishockey-Manager",
      puckDescription: "Führe ein Eishockeyteam in einem Roguelike-Durchlauf zum Pokal. Stelle deine Reihen auf, wähle Taktiken und verstärke Spieler mit Karten, während die Spiele auf dem Eis automatisch ablaufen.",
      puckLink: "Puck Rogue bei Google Play herunterladen",

      tinkerGenre: "Fabrik · Förderbänder · Logistik",
      tinkerSubtitle: "Fabrik bauen",
      tinkerDescription: "Vom Erz bis zum Roboter. Platziere Minen, verbinde Schmelzen und Montagewerke mit Förderbändern und erfülle knifflige Aufträge offline.",
      tinkerLink: "Tinker Factory bei Google Play herunterladen",

      fishGenre: "Arcade · Angeln · Bosskämpfe",
      fishSubtitle: "Arcade-Angeln",
      fishDescription: "Ein-Finger-Arcade-Angeln mit Ragdoll-Chaos. Wirf in 4 Welten aus, fange 40 Fische, bezwinge riesige Bosse und überliste freche Goblins.",
      fishLink: "Fish Fiasco bei Google Play herunterladen",

      sewGenre: "Gemütlich · Nähen · Atelier",
      sewSubtitle: "Schneider-Atelier",
      sewDescription: "Führe dein sonniges Schneider-Atelier. Wähle Stoffe, miss ab, schneide zu, nähe und bügle maßgeschneiderte Outfits für liebe Kunden.",
      sewLink: "Sew Cozy bei Google Play herunterladen",

      ironGenre: "Match-3 · Strategie · Roguelite",
      ironSubtitle: "Match-3-RPG",
      ironDescription: "Kombiniere Spielsteine, um eine Armee zu beschwören. Wähle deinen Weg, rekrutiere Helden und gestalte jeden Roguelite-Durchlauf neu.",
      ironLink: "Iron Dominion bei Google Play herunterladen",

      lunisolGenre: "Logik · Sonne und Mond · Entspannung",
      lunisolSubtitle: "Logikrätsel",
      lunisolDescription: "Bringe Sonnen und Monde auf einem 6×6-Raster ins Gleichgewicht. Löse 150 Rätsel mit Hinweisen, die jeden Schritt erklären. Danach warten endlos neue Rätsel.",
      lunisolLink: "Lunisol bei Google Play herunterladen",

      swipeGenre: "Reaktion · Formen · Tempo",
      swipeSubtitle: "Reaktionsspiel",
      swipeDescription: "Erkenne die Form und wische über ihre Felder, bevor die Zeit abläuft. Meistere 100 Level mit Ablenkungen, Drehungen und Gedächtnisaufgaben. Danach geht es im Endlosmodus weiter.",
      swipeLink: "Swipe Sprint bei Google Play herunterladen",

      spellGenre: "Idle · Magie · Zauberkunst",
      spellSubtitle: "Magischer Clicker",
      spellDescription: "Sammle Essenz, erschaffe Zauber und entdecke Feuer und Wasser. Baue deine magische Werkstatt auf — mit jedem Tippen ein Stück weiter.",
      spellLink: "Spellarium bei Google Play herunterladen",

      gemsmithGenre: "Gemütlich · Edelsteine · Werkstatt",
      gemsmithSubtitle: "Edelstein-Schliff",
      gemsmithDescription: "Spalte Geoden, schleife und poliere echte Edelsteine und fertige einzigartigen Schmuck in deiner Küstenwerkstatt.",

      diceGenre: "Würfel · Roguelike · Strategie",
      diceSubtitle: "Würfel-Roguelike",
      diceDescription: "Schmiede dein eigenes Glück: würfle fünf Würfel, bilde Kombinationen, schmiede neue Seiten und meistere 8 Runden.",

      heartsGenre: "Karten · Klassiker · Retro-Desktop",
      heartsSubtitle: "Klassisches Hearts",
      heartsDescription: "Klassisches Hearts und fünf Regelvarianten im warmen Desktop-Look der frühen 2000er — mit Ligen und täglichen Aufgaben.",

      hexagicGenre: "3D-Hex · Roguelite · RPG",
      hexagicSubtitle: "Hex-Roguelite RPG",
      hexagicDescription: "Erkunde eine 3D-Hexfeldwelt, verwalte deine Fackeln, baue starke Synergien auf und stürme die Boss-Zitadelle.",

      earthgateGenre: "3D-Sim · Humor · Grenzkontrolle",
      earthgateSubtitle: "Grenzkontrolle 3D",
      earthgateDescription: "Prüfe Papiere, durchsuche Koffer und entlarve getarnte Aliens an der ersten intergalaktischen Grenze der Erde.",

      footer: "Mit Sorgfalt entwickelt. Für deinen Spielstil.",
      contact: "Schreib mir",
      artCaption: ["RÄTSEL", "MAGIE", "KÄMPFE"]
    },
    "fr-FR": {
      title: "Easy Cube Games — Un créateur. De nombreux mondes.",
      description: "Découvrez les jeux Android indépendants d’Easy Cube Games : Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint et Spellarium.",
      skip: "Aller au contenu",
      home: "Easy Cube Games — Accueil",
      navigation: "Navigation principale",
      language: "Langue",
      navDaily: "Puzzle du jour",
      navGames: "Les jeux",
      navUpcoming: "Bientôt",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Regarder les Shorts d’Easy Cube Games sur YouTube",
      watchShorts: "Voir les Shorts",
      eyebrow: "Jeux mobiles indépendants",
      headlineOne: "Un créateur.",
      headlineTwo: "De nombreux mondes.",
      intro: "Je m’appelle Vasiliy et je crée des jeux Android solo, jouables hors ligne : enquêtes, artisanat cosy, stratégie, automatisation et chaos arcade, un monde à la fois.",
      visitPlay: "Voir sur Google Play",
      explore: "Découvrir les jeux",
      worldsAlt: "Un chevalier, un cristal de feu et d’eau et des pièces de puzzle colorées entourent le logo d’Easy Cube Games.",
      gamesTitle: "Trouvez votre jeu.",
      android: "11 jeux sur Google Play",
      upcomingTitle: "En test et bientôt disponibles.",
      upcomingNote: "Les prochains mondes du studio",
      updated: "Mis à jour",
      newRelease: "Nouveauté",
      availableNow: "Disponible",
      inTesting: "En test",
      inDevelopment: "Bientôt",
      getPlay: "Télécharger sur Google Play",
      closedTestNote: "En test sur Google Play",
      comingSoon: "Bientôt sur Google Play",
      privacyPolicy: "Confidentialité",
      googlePlay: "Google Play",

      alibiGenre: "Détective · Logique · Enquête",
      alibiSubtitle: "Jeu de détective",
      alibiDescription: "Suivez les indices, placez chaque suspect dans la bonne pièce et démasquez le coupable dans 60 enquêtes conçues à la main, hors ligne et sans pub.",
      alibiLink: "Télécharger Alibi Manor sur Google Play",

      keepsakeGenre: "Logimage · Aquarelle · Détente",
      keepsakeSubtitle: "Gros chiffres",
      keepsakeDescription: "Nonogrammes apaisants en gros chiffres, sans chronomètre et avec des indices clairs. Révélez 129 aquarelles à votre rythme, même hors ligne.",
      keepsakeLink: "Télécharger Keepsake Nonogram sur Google Play",

      goblinGenre: "Stratégie · Fusion · Combats auto",
      goblinSubtitle: "Combats automatiques",
      goblinDescription: "Bâtissez un camp de gobelins sur des cases hexagonales. Fusionnez les bâtiments, renforcez les troupes voisines et lancez votre armée dans des combats automatiques pour atteindre 12 victoires.",
      goblinLink: "Télécharger Goblin Warcamp sur Google Play",

      puckGenre: "Hockey · Tactique · Roguelike",
      puckSubtitle: "Manager de hockey sur glace",
      puckDescription: "Menez une équipe de hockey vers la coupe dans une aventure roguelike. Composez vos lignes, choisissez vos tactiques et renforcez les joueurs avec des cartes pendant que les matchs se jouent automatiquement.",
      puckLink: "Télécharger Puck Rogue sur Google Play",

      tinkerGenre: "Usine · Convoyeurs · Logistique",
      tinkerSubtitle: "Automatisation",
      tinkerDescription: "Du minerai aux robots. Posez des foreuses, reliez fonderies et assembleurs par convoyeurs et livrez chaque commande hors ligne.",
      tinkerLink: "Télécharger Tinker Factory sur Google Play",

      fishGenre: "Arcade · Pêche · Boss géants",
      fishSubtitle: "Pêche Arcade",
      fishDescription: "Pêche arcade à un doigt pleine de chaos ragdoll. Explorez 4 mondes, attrapez 40 poissons, affrontez des boss géants et déjouez les gobelins.",
      fishLink: "Télécharger Fish Fiasco sur Google Play",

      sewGenre: "Cosy · Couture · Atelier",
      sewSubtitle: "Atelier de couture",
      sewDescription: "Tenez un petit atelier de couture ensoleillé. Choisissez les tissus, mesurez, coupez, cousez et repassez des tenues sur mesure pour vos clients.",
      sewLink: "Télécharger Sew Cozy sur Google Play",

      ironGenre: "Match-3 · Stratégie · Roguelite",
      ironSubtitle: "RPG Match-3",
      ironDescription: "Alignez des tuiles pour invoquer une armée. Choisissez votre chemin, recrutez des champions et façonnez chaque aventure roguelite.",
      ironLink: "Télécharger Iron Dominion sur Google Play",

      lunisolGenre: "Logique · Soleils et lunes · Détente",
      lunisolSubtitle: "Sudoku binaire",
      lunisolDescription: "Équilibrez les soleils et les lunes sur une grille de 6×6. Résolvez 150 énigmes avec des indices qui expliquent chaque étape, puis découvrez de nouvelles grilles à l’infini.",
      lunisolLink: "Télécharger Lunisol sur Google Play",

      swipeGenre: "Réflexes · Formes · Rapidité",
      swipeSubtitle: "Jeu de réflexe",
      swipeDescription: "Repérez la forme et balayez ses cases avant la fin du temps imparti. Relevez 100 niveaux avec des leurres, des rotations et des défis de mémoire, puis passez au mode infini.",
      swipeLink: "Télécharger Swipe Sprint sur Google Play",

      spellGenre: "Incrémental · Magie · Création",
      spellSubtitle: "Clicker magique",
      spellDescription: "Récoltez de l’essence, créez des sorts et découvrez le feu et l’eau. Développez votre atelier magique, une touche à la fois.",
      spellLink: "Télécharger Spellarium sur Google Play",

      gemsmithGenre: "Cosy · Gemmes · Atelier",
      gemsmithSubtitle: "Taille de gemmes",
      gemsmithDescription: "Ouvrez des géodes, taillez et polissez de vraies pierres précieuses et façonnez des bijoux uniques dans votre atelier côtier.",

      diceGenre: "Dés · Roguelike · Stratégie",
      diceSubtitle: "Roguelike de dés",
      diceDescription: "Forgez votre chance : lancez cinq dés, marquez des combinaisons, gravez de nouvelles faces et franchissez 8 manches.",

      heartsGenre: "Cartes · Classique · Bureau rétro",
      heartsSubtitle: "Les Cœurs classiques",
      heartsDescription: "Le jeu des Cœurs classique et cinq variantes dans un bureau rétro chaleureux des années 2000, avec ligues et défis.",

      hexagicGenre: "Hex 3D · Roguelite · RPG",
      hexagicSubtitle: "RPG Roguelite Hex",
      hexagicDescription: "Explorez un monde 3D d’hexagones, gérez vos torches, bâtissez des synergies et partez à l’assaut de la Citadelle du Boss.",

      earthgateGenre: "Sim 3D · Humour · Frontière",
      earthgateSubtitle: "Police frontière",
      earthgateDescription: "Vérifiez les papiers, fouillez les valises et démasquez les extraterrestres déguisés au premier poste-frontière galactique de la Terre.",

      footer: "Des jeux créés avec soin. À vous de jouer.",
      contact: "Écrivez-moi",
      artCaption: ["ÉNIGMES", "MAGIE", "BATAILLES"]
    },
    "es-ES": {
      title: "Easy Cube Games — Un creador. Muchos mundos.",
      description: "Descubre los juegos indie para Android de Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint y Spellarium.",
      skip: "Saltar al contenido",
      home: "Easy Cube Games — Inicio",
      navigation: "Navegación principal",
      language: "Idioma",
      navDaily: "Puzle del día",
      navGames: "Los juegos",
      navUpcoming: "Próximamente",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Ver Shorts de Easy Cube Games en YouTube",
      watchShorts: "Ver Shorts",
      eyebrow: "Juegos móviles independientes",
      headlineOne: "Un creador.",
      headlineTwo: "Muchos mundos.",
      intro: "Soy Vasiliy, un desarrollador independiente en solitario. Creo juegos para Android sin conexión sobre misterios, artesanía acogedora, batallas tácticas, automatización y caos arcade.",
      visitPlay: "Visitar Google Play",
      explore: "Descubrir los juegos",
      worldsAlt: "Un caballero, un cristal de fuego y agua y piezas de puzle de colores rodean el logotipo de Easy Cube Games.",
      gamesTitle: "Encuentra tu juego.",
      android: "11 juegos en Google Play",
      upcomingTitle: "En pruebas y próximamente.",
      upcomingNote: "Los próximos mundos del estudio",
      updated: "Actualizado",
      newRelease: "Nuevo juego",
      availableNow: "Ya disponible",
      inTesting: "En pruebas",
      inDevelopment: "Próximamente",
      getPlay: "Descargar en Google Play",
      closedTestNote: "En pruebas en Google Play",
      comingSoon: "Próximamente en Google Play",
      privacyPolicy: "Privacidad",
      googlePlay: "Google Play",

      alibiGenre: "Detective · Lógica · Misterio",
      alibiSubtitle: "Puzzle detective",
      alibiDescription: "Sigue las pistas, coloca a cada sospechoso en su habitación y señala al culpable en 60 casos artesanales: pura lógica, sin internet ni anuncios.",
      alibiLink: "Descargar Alibi Manor en Google Play",

      keepsakeGenre: "Nonograma · Acuarela · Relax",
      keepsakeSubtitle: "Letra XL",
      keepsakeDescription: "Puzles lógicos relajantes con números grandes, sin reloj y con pistas claras. Descubre 129 acuarelas a tu ritmo y sin conexión.",
      keepsakeLink: "Descargar Keepsake Nonogram en Google Play",

      goblinGenre: "Estrategia · Fusión · Batallas auto",
      goblinSubtitle: "Batallas automáticas",
      goblinDescription: "Construye un campamento de goblins en un tablero hexagonal. Fusiona edificios, refuerza las tropas vecinas y envía a tu ejército a batallas automáticas para alcanzar 12 victorias.",
      goblinLink: "Descargar Goblin Warcamp en Google Play",

      puckGenre: "Hockey · Táctica · Roguelike",
      puckSubtitle: "Mánager de hockey sobre hielo",
      puckDescription: "Lleva a un equipo de hockey hasta la copa en una aventura roguelike. Forma tus líneas, elige la táctica y mejora a tus jugadores con cartas mientras los partidos se juegan solos.",
      puckLink: "Descargar Puck Rogue en Google Play",

      tinkerGenre: "Fábrica · Cintas · Logística",
      tinkerSubtitle: "Automatización",
      tinkerDescription: "Del mineral al robot. Coloca mineros, conecta fundiciones y ensambladoras con cintas transportadoras y cumple cada pedido sin internet.",
      tinkerLink: "Descargar Tinker Factory en Google Play",

      fishGenre: "Arcade · Pesca · Jefes",
      fishSubtitle: "Pesca Arcade",
      fishDescription: "Pesca arcade con un dedo y mucho caos ragdoll. Lanza la caña en 4 mundos, atrapa 40 peces, derrota jefes gigantes y burla a los goblins.",
      fishLink: "Descargar Fish Fiasco en Google Play",

      sewGenre: "Acogedor · Costura · Taller",
      sewSubtitle: "Taller de Costura",
      sewDescription: "Dirige un pequeño taller de costura lleno de sol. Elige telas, mide, corta, cose y plancha prendas únicas para clientes encantadores.",
      sewLink: "Descargar Sew Cozy en Google Play",

      ironGenre: "Combina 3 · Estrategia · Roguelite",
      ironSubtitle: "RPG de combinar 3",
      ironDescription: "Combina fichas para invocar un ejército. Elige tu ruta, recluta campeones y da forma a cada aventura roguelite.",
      ironLink: "Descargar Iron Dominion en Google Play",

      lunisolGenre: "Lógica · Soles y lunas · Relax",
      lunisolSubtitle: "Puzle de lógica binaria",
      lunisolDescription: "Equilibra soles y lunas en una cuadrícula de 6×6. Resuelve 150 puzles con pistas que explican cada paso y descubre después nuevas cuadrículas sin fin.",
      lunisolLink: "Descargar Lunisol en Google Play",

      swipeGenre: "Reflejos · Formas · Velocidad",
      swipeSubtitle: "Reflejos rápidos",
      swipeDescription: "Encuentra la figura y desliza el dedo por sus casillas antes de que se acabe el tiempo. Supera 100 niveles con señuelos, giros y retos de memoria, y sigue jugando en el modo infinito.",
      swipeLink: "Descargar Swipe Sprint en Google Play",

      spellGenre: "Incremental · Magia · Creación",
      spellSubtitle: "Clicker mágico",
      spellDescription: "Recoge esencia, crea hechizos y descubre el fuego y el agua. Desarrolla tu taller mágico, toque a toque.",
      spellLink: "Descargar Spellarium en Google Play",

      gemsmithGenre: "Acogedor · Gemas · Taller",
      gemsmithSubtitle: "Talla de gemas",
      gemsmithDescription: "Abre geodas, talla y pule piedras preciosas reales y diseña joyas a medida en un tranquilo taller costero.",

      diceGenre: "Dados · Roguelike · Estrategia",
      diceSubtitle: "Dados roguelike",
      diceDescription: "Forja tu propia suerte: lanza cinco dados, puntúa combinaciones, forja caras nuevas y supera 8 rondas crecientes.",

      heartsGenre: "Cartas · Clásico · Escritorio retro",
      heartsSubtitle: "Corazones clásico",
      heartsDescription: "Corazones clásico y cinco variantes envueltos en un acogedor escritorio de principios de los 2000, con ligas y desafíos.",

      hexagicGenre: "Hex 3D · Roguelite · RPG",
      hexagicSubtitle: "RPG Roguelite Hex",
      hexagicDescription: "Explora un reino hexagonal en 3D, gestiona tus antorchas, arma sinergias y conquista la Ciudadela del Jefe.",

      earthgateGenre: "Sim 3D · Comedia · Frontera",
      earthgateSubtitle: "Control fronterizo",
      earthgateDescription: "Revisa pasaportes, registra maletas y descubre a los alienígenas disfrazados en el primer paso fronterizo intergaláctico de la Tierra.",

      footer: "Hechos con cariño. Juega a tu manera.",
      contact: "Escríbeme",
      artCaption: ["PUZLES", "MAGIA", "BATALLAS"]
    },
    "pt-BR": {
      title: "Easy Cube Games — Um criador. Muitos mundos.",
      description: "Conheça os jogos indie para Android da Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint e Spellarium.",
      skip: "Ir para o conteúdo",
      home: "Easy Cube Games — Início",
      navigation: "Navegação principal",
      language: "Idioma",
      navDaily: "Puzzle do dia",
      navGames: "Os jogos",
      navUpcoming: "Em breve",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Assistir Shorts da Easy Cube Games no YouTube",
      watchShorts: "Ver Shorts",
      eyebrow: "Jogos independentes para celular",
      headlineOne: "Um criador.",
      headlineTwo: "Muitos mundos.",
      intro: "Sou Vasiliy, um desenvolvedor independente solo. Crio jogos para Android que funcionam offline sobre mistérios, artesanato aconchegante, batalhas táticas, automação e caos arcade.",
      visitPlay: "Visitar o Google Play",
      explore: "Conhecer os jogos",
      worldsAlt: "Um cavaleiro, um cristal de fogo e água e peças coloridas de quebra-cabeça cercam o logotipo da Easy Cube Games.",
      gamesTitle: "Encontre seu jogo.",
      android: "11 jogos no Google Play",
      upcomingTitle: "Em teste e em breve.",
      upcomingNote: "Próximos mundos do estúdio",
      updated: "Atualizado",
      newRelease: "Lançamento",
      availableNow: "Já disponível",
      inTesting: "Em teste",
      inDevelopment: "Em breve",
      getPlay: "Baixar no Google Play",
      closedTestNote: "Em teste no Google Play",
      comingSoon: "Em breve no Google Play",
      privacyPolicy: "Privacidade",
      googlePlay: "Google Play",

      alibiGenre: "Detetive · Lógica · Mistério",
      alibiSubtitle: "Jogo de Detetive",
      alibiDescription: "Siga as pistas, posicione cada suspeito no cômodo certo e aponte o culpado em 60 casos artesanais — pura lógica, offline e sem anúncios.",
      alibiLink: "Baixar Alibi Manor no Google Play",

      keepsakeGenre: "Nonograma · Aquarela · Relaxamento",
      keepsakeSubtitle: "Letra XL",
      keepsakeDescription: "Quebra-cabeças lógicos relaxantes com números grandes, sem cronômetro e com dicas claras. Revele 129 aquarelas no seu ritmo, offline.",
      keepsakeLink: "Baixar Keepsake Nonogram no Google Play",

      goblinGenre: "Estratégia · Fusão · Batalhas auto",
      goblinSubtitle: "Batalhas automáticas",
      goblinDescription: "Construa um acampamento de goblins num tabuleiro hexagonal. Una construções, fortaleça as tropas vizinhas e envie seu exército para batalhas automáticas rumo a 12 vitórias.",
      goblinLink: "Baixar Goblin Warcamp no Google Play",

      puckGenre: "Hóquei · Tática · Roguelike",
      puckSubtitle: "Manager de hóquei no gelo",
      puckDescription: "Leve um time de hóquei até a copa numa jornada roguelike. Monte suas linhas, escolha a tática e fortaleça os jogadores com cartas enquanto as partidas acontecem sozinhas.",
      puckLink: "Baixar Puck Rogue no Google Play",

      tinkerGenre: "Fábrica · Esteiras · Logística",
      tinkerSubtitle: "Automação",
      tinkerDescription: "Do minério ao robô. Instale mineradores, conecte fundições e montadoras com esteiras e entregue cada pedido offline.",
      tinkerLink: "Baixar Tinker Factory no Google Play",

      fishGenre: "Arcade · Pesca · Chefes",
      fishSubtitle: "Pesca Arcade",
      fishDescription: "Pesca arcade com um dedo e caos ragdoll divertido. Explore 4 mundos, pesque 40 peixes, enfrente chefes gigantes e drible goblins travessos.",
      fishLink: "Baixar Fish Fiasco no Google Play",

      sewGenre: "Aconchegante · Costura · Ateliê",
      sewSubtitle: "Ateliê de Costura",
      sewDescription: "Cuide de um ateliê de costura acolhedor. Escolha tecidos, meça, corte, costure e passe roupas sob medida para clientes queridos.",
      sewLink: "Baixar Sew Cozy no Google Play",

      ironGenre: "Combine 3 · Estratégia · Roguelite",
      ironSubtitle: "RPG de combinar 3",
      ironDescription: "Combine peças para invocar um exército. Escolha seu caminho, recrute campeões e dê forma a cada jornada roguelite.",
      ironLink: "Baixar Iron Dominion no Google Play",

      lunisolGenre: "Lógica · Sóis e luas · Relaxamento",
      lunisolSubtitle: "Quebra-cabeça lógico",
      lunisolDescription: "Equilibre sóis e luas numa grade de 6×6. Resolva 150 quebra-cabeças com dicas que explicam cada passo e descubra depois novas grades sem fim.",
      lunisolLink: "Baixar Lunisol no Google Play",

      swipeGenre: "Reflexos · Formas · Velocidade",
      swipeSubtitle: "Jogo de reflexo",
      swipeDescription: "Encontre a figura e deslize o dedo pelas peças antes que o tempo acabe. Encare 100 fases com distrações, rotações e desafios de memória, depois continue no modo infinito.",
      swipeLink: "Baixar Swipe Sprint no Google Play",

      spellGenre: "Incremental · Magia · Criação",
      spellSubtitle: "Clicker mágico",
      spellDescription: "Colete essência, crie feitiços e descubra o fogo e a água. Desenvolva sua oficina mágica, um toque de cada vez.",
      spellLink: "Baixar Spellarium no Google Play",

      gemsmithGenre: "Aconchegante · Joias · Oficina",
      gemsmithSubtitle: "Lapidação de Joias",
      gemsmithDescription: "Abra geodos, lapide e pula pedras preciosas reais e crie joias sob medida numa oficina tranquila à beira-mar.",

      diceGenre: "Dados · Roguelike · Estratégia",
      diceSubtitle: "Dados roguelike",
      diceDescription: "Forje sua própria sorte: role cinco dados, faça combinações, forje novas faces e vença 8 rodadas cada vez mais intensas.",

      heartsGenre: "Cartas · Clássico · Desktop retrô",
      heartsSubtitle: "Copas clássico",
      heartsDescription: "Copas clássico e cinco variantes num nostálgico desktop dos anos 2000, com ligas e desafios diários.",

      hexagicGenre: "Hex 3D · Roguelite · RPG",
      hexagicSubtitle: "RPG Roguelite Hex",
      hexagicDescription: "Explore um reino hexagonal em 3D, gerencie suas tochas, monte sinergias e conquiste a Cidadela do Chefe.",

      earthgateGenre: "Sim 3D · Comédia · Fronteira",
      earthgateSubtitle: "Guarda de Fronteira",
      earthgateDescription: "Inspecione passaportes, reviste malas e flagre alienígenas disfarçados no primeiro posto de fronteira intergaláctico da Terra.",

      footer: "Feitos com carinho. Jogue do seu jeito.",
      contact: "Fale comigo",
      artCaption: ["QUEBRA-CABEÇAS", "MAGIA", "BATALHAS"]
    },
    "it-IT": {
      title: "Easy Cube Games — Un autore. Tanti mondi.",
      description: "Scopri i giochi indie per Android di Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint e Spellarium.",
      skip: "Vai al contenuto",
      home: "Easy Cube Games — Pagina iniziale",
      navigation: "Navigazione principale",
      language: "Lingua",
      navDaily: "Puzzle del giorno",
      navGames: "I giochi",
      navUpcoming: "In arrivo",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Guarda gli Shorts di Easy Cube Games su YouTube",
      watchShorts: "Guarda gli Shorts",
      eyebrow: "Giochi mobile indipendenti",
      headlineOne: "Un autore.",
      headlineTwo: "Tanti mondi.",
      intro: "Sono Vasiliy, uno sviluppatore indipendente solitario. Creo giochi Android giocabili offline tra indagini, artigianato rilassante, battaglie tattiche, automazione e caos arcade.",
      visitPlay: "Vai su Google Play",
      explore: "Scopri i giochi",
      worldsAlt: "Un cavaliere, un cristallo di fuoco e acqua e tessere colorate circondano il logo di Easy Cube Games.",
      gamesTitle: "Trova il tuo gioco.",
      android: "11 giochi su Google Play",
      upcomingTitle: "In test e in arrivo.",
      upcomingNote: "I prossimi mondi dello studio",
      updated: "Aggiornato",
      newRelease: "Nuova uscita",
      availableNow: "Già disponibile",
      inTesting: "In test",
      inDevelopment: "In arrivo",
      getPlay: "Scarica su Google Play",
      closedTestNote: "In test su Google Play",
      comingSoon: "Presto su Google Play",
      privacyPolicy: "Privacy",
      googlePlay: "Google Play",

      alibiGenre: "Detective · Logica · Giallo",
      alibiSubtitle: "Gioco Detective",
      alibiDescription: "Segui gli indizi, sistema ogni sospettato nella stanza giusta e scopri il colpevole in 60 casi realizzati a mano — pura logica, offline e senza pubblicità.",
      alibiLink: "Scarica Alibi Manor su Google Play",

      keepsakeGenre: "Nonogram · Acquerello · Relax",
      keepsakeSubtitle: "Numeri XL",
      keepsakeDescription: "Rompicapo logici rilassanti con numeri grandi, senza timer e con suggerimenti chiari. Svela 129 acquerelli al tuo ritmo, anche offline.",
      keepsakeLink: "Scarica Keepsake Nonogram su Google Play",

      goblinGenre: "Strategia · Fusioni · Battaglie auto",
      goblinSubtitle: "Autobattler esagonale",
      goblinDescription: "Costruisci un accampamento di goblin su una griglia esagonale. Unisci gli edifici, potenzia le truppe vicine e manda il tuo esercito in battaglie automatiche verso 12 vittorie.",
      goblinLink: "Scarica Goblin Warcamp su Google Play",

      puckGenre: "Hockey · Tattica · Roguelike",
      puckSubtitle: "Manager di hockey su ghiaccio",
      puckDescription: "Guida una squadra di hockey alla coppa in un’avventura roguelike. Componi le linee, scegli la tattica e potenzia i giocatori con le carte mentre le partite si svolgono da sole.",
      puckLink: "Scarica Puck Rogue su Google Play",

      tinkerGenre: "Fabbrica · Nastri · Logistica",
      tinkerSubtitle: "Gestionale",
      tinkerDescription: "Dal minerale al robot. Piazza estrattori, collega fonderie e assemblatori con nastri trasportatori e completa ordini ingegnosi offline.",
      tinkerLink: "Scarica Tinker Factory su Google Play",

      fishGenre: "Arcade · Pesca · Boss",
      fishSubtitle: "Pesca Arcade",
      fishDescription: "Pesca arcade con un dito e caos ragdoll irresistibile. Lancia in 4 mondi, pesca 40 specie, sfida boss giganti e gioca d’astuzia contro i goblin.",
      fishLink: "Scarica Fish Fiasco su Google Play",

      sewGenre: "Rilassante · Cucito · Sartoria",
      sewSubtitle: "Atelier di Sartoria",
      sewDescription: "Gestisci una piccola sartoria piena di luce. Scegli i tessuti, misura, taglia, cuci e stira abiti su misura per clienti adorabili.",
      sewLink: "Scarica Sew Cozy su Google Play",

      ironGenre: "Match-3 · Strategia · Roguelite",
      ironSubtitle: "GDR match-3",
      ironDescription: "Abbina le tessere per evocare un esercito. Scegli il percorso, recluta campioni e dai forma a ogni avventura roguelite.",
      ironLink: "Scarica Iron Dominion su Google Play",

      lunisolGenre: "Logica · Soli e lune · Relax",
      lunisolSubtitle: "Rompicapo di logica binaria",
      lunisolDescription: "Bilancia soli e lune su una griglia 6×6. Risolvi 150 rompicapi con suggerimenti che spiegano ogni passaggio, poi scopri nuove griglie senza fine.",
      lunisolLink: "Scarica Lunisol su Google Play",

      swipeGenre: "Riflessi · Forme · Velocità",
      swipeSubtitle: "Gioco di riflessi",
      swipeDescription: "Trova la figura e scorri sulle sue caselle prima che scada il tempo. Affronta 100 livelli con distrazioni, rotazioni e sfide di memoria, poi continua nella modalità infinita.",
      swipeLink: "Scarica Swipe Sprint su Google Play",

      spellGenre: "Incrementale · Magia · Creazione",
      spellSubtitle: "Clicker magico",
      spellDescription: "Raccogli essenza, crea incantesimi e scopri il fuoco e l’acqua. Fai crescere il tuo laboratorio magico, un tocco alla volta.",
      spellLink: "Scarica Spellarium su Google Play",

      gemsmithGenre: "Rilassante · Gemme · Laboratorio",
      gemsmithSubtitle: "Taglio di gemme",
      gemsmithDescription: "Apri geodi, taglia e lucida vere pietre preziose e realizza gioielli su misura in un tranquillo laboratorio sul mare.",

      diceGenre: "Dadi · Roguelike · Strategia",
      diceSubtitle: "Dadi roguelike",
      diceDescription: "Forgia la tua fortuna: lancia cinque dadi, componi combinazioni, forgia nuove facce e supera 8 turni sempre più intensi.",

      heartsGenre: "Carte · Classico · Desktop retrò",
      heartsSubtitle: "Cuori classico",
      heartsDescription: "Cuori classico e cinque varianti su una calda scrivania dei primi anni 2000, con leghe e sfide quotidiane.",

      hexagicGenre: "Esagoni 3D · Roguelite · GDR",
      hexagicSubtitle: "RPG Roguelite Hex",
      hexagicDescription: "Esplora un regno 3D di esagoni, gestisci le torce, crea sinergie e assalta la Cittadella del Boss.",

      earthgateGenre: "Sim 3D · Umorismo · Frontiera",
      earthgateSubtitle: "Frontiera Simulator",
      earthgateDescription: "Controlla i documenti, fruga nelle valigie e smaschera gli alieni travestiti al primo valico intergalattico della Terra.",

      footer: "Creati con cura. Gioca a modo tuo.",
      contact: "Scrivimi",
      artCaption: ["ROMPICAPI", "MAGIA", "BATTAGLIE"]
    },
    "pl-PL": {
      title: "Easy Cube Games — Jeden twórca. Wiele światów.",
      description: "Poznaj niezależne gry na Androida od Easy Cube Games: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint i Spellarium.",
      skip: "Przejdź do treści",
      home: "Easy Cube Games — strona główna",
      navigation: "Nawigacja główna",
      language: "Język",
      navDaily: "Łamigłówka dnia",
      navGames: "Gry",
      navUpcoming: "Wkrótce",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Oglądaj Shorts Easy Cube Games na YouTube",
      watchShorts: "Oglądaj Shorts",
      eyebrow: "Niezależne gry mobilne",
      headlineOne: "Jeden twórca.",
      headlineTwo: "Wiele światów.",
      intro: "Mam na imię Vasiliy i samodzielnie tworzę gry na Androida działające offline: zagadki detektywistyczne, przytulne rzemiosło, bitwy taktyczne, automatyzację i zręcznościowy chaos.",
      visitPlay: "Odwiedź Google Play",
      explore: "Poznaj gry",
      worldsAlt: "Rycerz, kryształ ognia i wody oraz kolorowe elementy łamigłówki otaczają logo Easy Cube Games.",
      gamesTitle: "Znajdź swoją grę.",
      android: "11 gier w Google Play",
      upcomingTitle: "W testach i wkrótce.",
      upcomingNote: "Kolejne światy ze studia",
      updated: "Aktualizacja",
      newRelease: "Nowa gra",
      availableNow: "Już dostępne",
      inTesting: "W testach",
      inDevelopment: "Wkrótce",
      getPlay: "Pobierz z Google Play",
      closedTestNote: "W testach w Google Play",
      comingSoon: "Wkrótce w Google Play",
      privacyPolicy: "Polityka prywatności",
      googlePlay: "Google Play",

      alibiGenre: "Detektyw · Logika · Tajemnica",
      alibiSubtitle: "Zagadki logiczne",
      alibiDescription: "Śledź poszlaki, rozmieść podejrzanych w pokojach i wskaż winnego w 60 ręcznie ułożonych sprawach — czysta logika, offline i bez reklam.",
      alibiLink: "Pobierz Alibi Manor z Google Play",

      keepsakeGenre: "Nonogramy · Akwarela · Relaks",
      keepsakeSubtitle: "Duże cyfry",
      keepsakeDescription: "Spokojne obrazki logiczne z dużymi cyframi, bez limitu czasu i z mądrymi podpowiedziami. Odkryj 129 akwarelowych ilustracji offline.",
      keepsakeLink: "Pobierz Keepsake Nonogram z Google Play",

      goblinGenre: "Strategia · Łączenie · Bitwy",
      goblinSubtitle: "Automatyczne bitwy",
      goblinDescription: "Zbuduj obóz goblinów na heksagonalnej planszy. Łącz budynki, wzmacniaj sąsiednie oddziały i wysyłaj armię do automatycznych bitew na drodze do 12 zwycięstw.",
      goblinLink: "Pobierz Goblin Warcamp z Google Play",

      puckGenre: "Hokej · Taktyka · Roguelike",
      puckSubtitle: "Menedżer hokeja na lodzie",
      puckDescription: "Poprowadź drużynę hokejową po puchar w wyprawie roguelike. Ustawiaj formacje, wybieraj taktykę i wzmacniaj zawodników kartami, a mecze rozegrają się automatycznie.",
      puckLink: "Pobierz Puck Rogue z Google Play",

      tinkerGenre: "Fabryka · Taśmociągi · Logistyka",
      tinkerSubtitle: "Zbuduj Fabrykę",
      tinkerDescription: "Od rudy po roboty. Stawiaj kopalnie, łącz piece i montownie taśmociągami oraz realizuj wymagające zamówienia bez internetu.",
      tinkerLink: "Pobierz Tinker Factory z Google Play",

      fishGenre: "Zręcznościowa · Wędkarstwo · Bossowie",
      fishSubtitle: "Wędkarstwo Arcade",
      fishDescription: "Zręcznościowe wędkarstwo jednym palcem z komicznym chaosem ragdoll. 4 światy, 40 ryb, wielcy bossowie i przebiegłe gobliny offline.",
      fishLink: "Pobierz Fish Fiasco z Google Play",

      sewGenre: "Przytulna · Szycie · Pracownia",
      sewSubtitle: "Pracownia krawiecka",
      sewDescription: "Prowadź słoneczną pracownię krawiecką. Dobieraj tkaniny, mierz, krój, szyj i prasuj stroje dla uroczych klientów we własnym tempie.",
      sewLink: "Pobierz Sew Cozy z Google Play",

      ironGenre: "Dopasuj 3 · Strategia · Roguelite",
      ironSubtitle: "RPG z dopasowywaniem 3",
      ironDescription: "Dopasowuj kafelki, by przywołać armię. Wybieraj trasę, rekrutuj bohaterów i kształtuj każdą wyprawę roguelite.",
      ironLink: "Pobierz Iron Dominion z Google Play",

      lunisolGenre: "Logika · Słońca i księżyce · Relaks",
      lunisolSubtitle: "Łamigłówka logiczna",
      lunisolDescription: "Zrównoważ słońca i księżyce na planszy 6×6. Rozwiąż 150 łamigłówek ze wskazówkami wyjaśniającymi każdy krok, a potem odkrywaj kolejne plansze bez końca.",
      lunisolLink: "Pobierz Lunisol z Google Play",

      swipeGenre: "Refleks · Kształty · Szybkość",
      swipeSubtitle: "Gra na refleks",
      swipeDescription: "Znajdź kształt i przesuń palcem po jego polach, zanim skończy się czas. Pokonaj 100 poziomów ze zmyłkami, obrotami i zadaniami pamięciowymi, a potem graj w trybie bez końca.",
      swipeLink: "Pobierz Swipe Sprint z Google Play",

      spellGenre: "Klikanie · Magia · Tworzenie",
      spellSubtitle: "Magiczny kliker",
      spellDescription: "Zbieraj esencję, twórz zaklęcia i odkrywaj ogień oraz wodę. Rozwijaj swój magiczny warsztat, krok po kroku, dotknięcie po dotknięciu.",
      spellLink: "Pobierz Spellarium z Google Play",

      gemsmithGenre: "Przytulna · Klejnoty · Warsztat",
      gemsmithSubtitle: "Szlifowanie kamieni",
      gemsmithDescription: "Rozłupuj geody, szlifuj i poleruj prawdziwe kamienie szlachetne oraz twórz biżuterię na zamówienie w nadmorskim warsztacie.",

      diceGenre: "Kości · Roguelike · Strategia",
      diceSubtitle: "Kości roguelike",
      diceDescription: "Wykuj własne szczęście: rzucaj pięcioma kośćmi, układaj kombinacje, przekuwaj ścianki w kuźni i przejdź 8 rund.",

      heartsGenre: "Karty · Klasyka · Retro pulpit",
      heartsSubtitle: "Klasyczne Kiery",
      heartsDescription: "Klasyczne Kiery i pięć wariantów zasad w przytulnej oprawie komputera z początku lat 2000., z ligami i wyzwaniami.",

      hexagicGenre: "Heksy 3D · Roguelite · RPG",
      hexagicSubtitle: "Heks-Roguelite RPG",
      hexagicDescription: "Odkrywaj świat 3D z heksów, pilnuj pochodni, twórz potężne buildy i zdobądź szkarłatną Cytadelę Bossa.",

      earthgateGenre: "Symulator 3D · Humor · Granica",
      earthgateSubtitle: "Kontrola graniczna",
      earthgateDescription: "Sprawdzaj dokumenty, przeszukuj walizki i demaskuj zakamuflowanych kosmitów na pierwszym międzygalaktycznym przejściu Ziemi.",

      footer: "Tworzone z sercem. Graj po swojemu.",
      contact: "Napisz do mnie",
      artCaption: ["ŁAMIGŁÓWKI", "MAGIA", "BITWY"]
    },
    "tr-TR": {
      title: "Easy Cube Games — Tek geliştirici. Pek çok dünya.",
      description: "Easy Cube Games’in bağımsız Android oyunlarını keşfet: Alibi Manor, Keepsake Nonogram, Goblin Warcamp, Puck Rogue, Tinker Factory, Fish Fiasco, Sew Cozy, Iron Dominion, Lunisol, Swipe Sprint ve Spellarium.",
      skip: "İçeriğe geç",
      home: "Easy Cube Games ana sayfası",
      navigation: "Ana gezinme",
      language: "Dil",
      navDaily: "Günün Bulmacası",
      navGames: "Oyunlar",
      navUpcoming: "Yakında",
      youtubeShorts: "YouTube Shorts",
      youtubeAria: "Easy Cube Games Shorts videolarını YouTube’da izle",
      watchShorts: "Shorts izle",
      eyebrow: "Bağımsız mobil oyunlar",
      headlineOne: "Tek geliştirici.",
      headlineTwo: "Pek çok dünya.",
      intro: "Ben Vasiliy, tek başına çalışan bağımsız bir geliştiriciyim. Gizem, sıcak el işi, strateji savaşları, otomasyon ve arcade eğlencesi dolu çevrimdışı Android oyunları yapıyorum.",
      visitPlay: "Google Play’e git",
      explore: "Oyunları keşfet",
      worldsAlt: "Bir şövalye, ateş ve su kristali ve renkli bulmaca taşları Easy Cube Games logosunu çevreliyor.",
      gamesTitle: "Sana göre bir oyun bul.",
      android: "Google Play’de 11 oyun",
      upcomingTitle: "Testte ve yakında.",
      upcomingNote: "Stüdyodaki yeni dünyalar",
      updated: "Güncellendi",
      newRelease: "Yeni oyun",
      availableNow: "Şimdi yayında",
      inTesting: "Testte",
      inDevelopment: "Yakında",
      getPlay: "Google Play’den indir",
      closedTestNote: "Google Play’de test ediliyor",
      comingSoon: "Yakında Google Play’de",
      privacyPolicy: "Gizlilik Politikası",
      googlePlay: "Google Play",

      alibiGenre: "Dedektif · Mantık · Gizem",
      alibiSubtitle: "Dedektif Oyunu",
      alibiDescription: "İpuçlarını takip et, her şüpheliyi doğru odaya yerleştir ve özenle hazırlanmış 60 vakada suçluyu bul — saf mantık, çevrimdışı ve reklamsız.",
      alibiLink: "Alibi Manor’ı Google Play’den indir",

      keepsakeGenre: "Nonogram · Suluboya · Rahatlama",
      keepsakeSubtitle: "Büyük Yazı",
      keepsakeDescription: "Büyük rakamlı, süre baskısız ve açıklayıcı ipuçlu sakin mantık bulmacaları. 129 suluboya tabloyu kendi hızında ve internetsiz açığa çıkar.",
      keepsakeLink: "Keepsake Nonogram’ı Google Play’den indir",

      goblinGenre: "Strateji · Birleştirme · Otomatik savaş",
      goblinSubtitle: "Altıgen Otomatik Savaş",
      goblinDescription: "Altıgen bir alanda goblin kampı kur. Binaları birleştir, komşu birlikleri güçlendir ve 12 zafere ulaşmak için ordunu otomatik savaşlara gönder.",
      goblinLink: "Goblin Warcamp’i Google Play’den indir",

      puckGenre: "Buz hokeyi · Taktik · Roguelike",
      puckSubtitle: "Buz hokeyi menajeri",
      puckDescription: "Bir hokey takımını roguelike macerasında kupaya taşı. Beşlilerini kur, taktiklerini seç ve maçlar buzda otomatik oynanırken oyuncularını kartlarla güçlendir.",
      puckLink: "Puck Rogue’u Google Play’den indir",

      tinkerGenre: "Fabrika · Konveyör · Lojistik",
      tinkerSubtitle: "Fabrika Kurma",
      tinkerDescription: "Cevherden robota. Madenciler kur, dökümhaneleri ve montaj hatlarını konveyör bantlarıyla bağla ve zorlu siparişleri internetsiz tamamla.",
      tinkerLink: "Tinker Factory’yi Google Play’den indir",

      fishGenre: "Arcade · Balıkçılık · Bosslar",
      fishSubtitle: "Balık Tutma",
      fishDescription: "Tek parmakla oynanan komik ragdoll kaoslu arcade balıkçılık. 4 dünyada olta at, 40 balık yakala, dev bosslarla kapış ve kurnaz goblinleri atlat.",
      fishLink: "Fish Fiasco’yu Google Play’den indir",

      sewGenre: "Rahatlatıcı · Dikiş · Atölye",
      sewSubtitle: "Terzi Atölyesi",
      sewDescription: "Sıcacık bir terzi atölyesi işlet. Kumaş seç, ölç, kes, dik ve sevimli müşterilerin için kendi hızında özel kıyafetler ütüle.",
      sewLink: "Sew Cozy’yi Google Play’den indir",

      ironGenre: "3 eşleştir · Strateji · Roguelite",
      ironSubtitle: "3 eşleştirmeli RYO",
      ironDescription: "Taşları eşleştirerek bir ordu çağır. Rotanı seç, şampiyonlar topla ve her roguelite maceranı kendi kararlarınla şekillendir.",
      ironLink: "Iron Dominion’ı Google Play’den indir",

      lunisolGenre: "Mantık · Güneş ve ay · Rahatlama",
      lunisolSubtitle: "Mantık Bulmacası",
      lunisolDescription: "6×6’lık bir tabloda güneşlerle ayları dengele. Her adımı açıklayan ipuçlarıyla 150 bulmacayı çöz, ardından sınırsız yeni tabloları keşfet.",
      lunisolLink: "Lunisol’u Google Play’den indir",

      swipeGenre: "Refleks · Şekiller · Hız",
      swipeSubtitle: "Refleks Oyunu",
      swipeDescription: "Süre dolmadan şekli bul ve parmağını karelerinin üzerinden kaydır. Yanıltıcı kareler, döndürülmüş şekiller ve hafıza görevleriyle dolu 100 bölümü tamamla, ardından sonsuz modda devam et.",
      swipeLink: "Swipe Sprint’i Google Play’den indir",

      spellGenre: "Tıklama · Büyü · Üretim",
      spellSubtitle: "Büyülü tıklama oyunu",
      spellDescription: "Öz topla, büyüler üret, ateşi ve suyu keşfet. Her dokunuşla büyü atölyeni biraz daha geliştir.",
      spellLink: "Spellarium’u Google Play’den indir",

      gemsmithGenre: "Rahatlatıcı · Değerli Taş · Atölye",
      gemsmithSubtitle: "Taş Kesim Atölyesi",
      gemsmithDescription: "Jeotları kır, gerçek değerli taşları kesip parlat ve sahil atölyende özel takılar tasarla.",

      diceGenre: "Zar · Roguelike · Strateji",
      diceSubtitle: "Zar Oyunu",
      diceDescription: "Kendi şansını döv: beş zar at, kombinasyonlar yap, zarlarına yeni yüzler döv ve 8 zorlu turu geç.",

      heartsGenre: "Kart · Klasik · Retro Masaüstü",
      heartsSubtitle: "Klasik Kupa",
      heartsDescription: "Klasik Kupa ve beş farklı kural modu, ligler ve görevlerle 2000’lerin başından sıcak bir retro masaüstünde.",

      hexagicGenre: "3B Altıgen · Roguelite · RYO",
      hexagicSubtitle: "Altıgen Roguelite",
      hexagicDescription: "3B altıgen diyarı keşfet, meşalelerini yönet, güçlü sinerjiler kur ve kızıl Boss Kalesi’ni fethet.",

      earthgateGenre: "3B Sim · Komedi · Gümrük",
      earthgateSubtitle: "Gümrük Polisi 3D",
      earthgateDescription: "Belgeleri incele, bavulları ara ve Dünya’nın ilk galaksiler arası sınır kapısından sızmaya çalışan kılık değiştirmiş uzaylıları yakala.",

      footer: "Özenle geliştirildi. Kendi tarzında oyna.",
      contact: "Bana yaz",
      artCaption: ["BULMACALAR", "BÜYÜ", "SAVAŞLAR"]
    }
  };

  const languageSelect = document.querySelector("#language-select");
  const storageKey = "easycube.language";
  const supportedLanguages = Object.keys(translations);

  function resolveLanguage(language) {
    if (typeof language !== "string") return undefined;
    const normalized = language.toLowerCase();
    return supportedLanguages.find(locale => locale.toLowerCase() === normalized)
      || supportedLanguages.find(locale => locale.split("-")[0] === normalized.split("-")[0]);
  }

  function preferredLanguage() {
    try {
      const saved = resolveLanguage(localStorage.getItem(storageKey));
      if (saved) return saved;
    } catch {
      // Browser privacy settings can disable storage; language selection still works.
    }
    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
    return browserLanguages.map(resolveLanguage).find(Boolean) || "en-US";
  }

  function setLanguage(language) {
    const copy = translations[language];
    if (!copy) return;
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      if (copy[element.dataset.i18n] !== undefined) {
        element.textContent = copy[element.dataset.i18n];
      }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      if (copy[element.dataset.i18nAria] !== undefined) {
        element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
      }
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
      if (copy[element.dataset.i18nAlt] !== undefined) {
        element.alt = copy[element.dataset.i18nAlt];
      }
    });
    languageSelect.value = language;
    document.querySelectorAll(".art-caption span").forEach((element, index) => {
      element.textContent = copy.artCaption[index];
    });
  }

  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
    try {
      localStorage.setItem(storageKey, languageSelect.value);
    } catch {
      // Keep the selected language for this visit even when it cannot be saved.
    }
  });

  setLanguage(preferredLanguage());
  languageSelect.disabled = false;
})();
