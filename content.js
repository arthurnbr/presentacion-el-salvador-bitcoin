// Guion + puesta en escena de la presentación.
// Cada "beat" = un clic (breaking point). `say` = lo que dices (en **negrita** = palabras clave).
window.DECK = {
  meta: {
    title: 'El Salvador y el Bitcoin',
    targetSeconds: 540,
    kahootPin: ''
  },

  timeline: {
    y: 930,
    events: [
      { id: 'e1', x: 2560,  date: '7 SEP 2021', label: 'Ley Bitcoin' },
      { id: 'e2', x: 4960,  date: 'SEP 2021',   label: 'Cajeros y Chivo Wallet' },
      { id: 'e3', x: 7360,  date: '2022–2024',  label: 'Los problemas' },
      { id: 'e4', x: 9760,  date: '29 ENE 2025', label: 'El giro: el FMI gana' },
      { id: 'e5', x: 12160, date: 'NOV 2026',   label: 'Hoy' }
    ],
    eras: [
      { currency: 'dollar',  from: 1200, to: 14200 },
      { currency: 'bitcoin', from: 2560, to: 9760,  style: 'solid' },
      { currency: 'bitcoin', from: 9760, to: 14200, style: 'dashed' }
    ]
  },

  slides: [
    // ───────────────────────────────── INTRO
    {
      id: 'intro', kind: 'intro', label: 'Introducción', event: null,
      anchor: [0, 0], minutes: 0.9,
      tips: '*El Salvador* = « el sal-va-**DOR** ». *Bitcoin* = « bit-**KÓ**in ». *dólar* = « **DÓ**-lar ». Parle lentement, regarde la classe.',
      elements: [
        { id: 'i-title', type: 'title', at: [140, 150], w: 1100,
          text: 'El Salvador\ny el Bitcoin',
          sub: 'Cinco años del primer país con una moneda digital oficial' },
        { id: 'i-flag', type: 'photo', at: [1380, 110], w: 400, tilt: 3, 
          src: 'img/flag.png' },
        { id: 'i-map', type: 'photo', at: [1340, 370], w: 440, tilt: -2, 
          src: 'img/map.png', caption: 'América Central' },
        { id: 'i-pop', type: 'stat', at: [150, 540], w: 320, 
          value: 6, prefix: '≈ ', suffix: ' M', label: 'habitantes', accent: 'blue' },
        { id: 'i-dollar', type: 'card', at: [520, 520], w: 380, tilt: -1.5, imgH: 100, 
          eyebrow: 'Desde 2001', title: 'Moneda: el dólar (USD)',
          body: 'El Salvador no tiene moneda propia.', img: 'img/dollar.jpg', accent: 'green' },
        { id: 'i-btc', type: 'card', at: [940, 540], w: 360, tilt: 2, imgH: 100, 
          eyebrow: '2021', title: 'Y el bitcoin…', body: 'una moneda digital, como moneda oficial.',
          img: 'img/coin.jpg', accent: 'orange' }
      ],
      beats: [
        { say: 'Hola a todos. Hoy voy a hablar de **El Salvador** y de su economía.',
          fr: 'Bonjour à tous. Aujourd\'hui je vais parler du Salvador et de son économie.',
          show: ['i-title', 'i-flag'], cam: { x: 960, y: 500, z: 1.02, r: 0 } },
        { say: 'El Salvador es un país pequeño de **América Central**, con más o menos **seis millones** de habitantes.',
          fr: 'Le Salvador est un petit pays d\'Amérique centrale, avec à peu près six millions d\'habitants.',
          show: ['i-map', 'i-pop'], cam: { x: 960, y: 540, z: 1, r: 0 } },
        { say: 'Este país no tiene su propia moneda. Desde el año **2001**, usa el **dólar** de Estados Unidos.',
          fr: 'Ce pays n\'a pas sa propre monnaie. Depuis 2001, il utilise le dollar américain.',
          show: ['i-dollar'], cam: { x: 960, y: 560, z: 1.02, r: -0.5 } },
        { say: 'Y en **2021**, hizo algo único en el mundo: adoptó el **bitcoin**, una moneda digital, como **moneda oficial**.',
          fr: 'Et en 2021, il a fait quelque chose d\'unique au monde : il a adopté le bitcoin, une monnaie numérique, comme monnaie officielle.',
          show: ['i-btc'], cam: { x: 960, y: 560, z: 1.02, r: 0.5 } },
        { say: 'Hoy, **cinco años después**, el experimento ha **fracasado** en gran parte. Vamos a ver por qué, con una **pequeña historia**.',
          fr: 'Aujourd\'hui, cinq ans plus tard, l\'expérience a en grande partie échoué. Voyons pourquoi, avec une petite histoire.',
          preview: true, cam: 'story' }
      ]
    },

    // ───────────────────────────────── 1. LEY BITCOIN
    {
      id: 'ley', kind: 'event', label: '2021 · Ley Bitcoin y promesas', event: 'e1',
      anchor: [2400, 0], minutes: 1.6,
      tips: '*Nayib Bukele* = « na-**ÍB** bou-**KÉ**-lé ». *remesas* = l\'argent que les émigrés envoient à leur famille (≈ 1/4 de l\'économie du pays !). *volcán* = « vol-**KAN** ». *minar* = miner (créer des bitcoins avec des ordinateurs).',
      elements: [
        { id: 'l-bukele', type: 'photo', at: [140, 90], w: 300, tilt: -2, 
          src: 'img/bukele.jpg', caption: 'Nayib Bukele · presidente desde 2019' },
        { id: 'l-ley', type: 'card', at: [490, 90], w: 500, tilt: 1, 
          eyebrow: 'Decreto Legislativo N.º 57', title: '« Ley Bitcoin »',
          body: 'Aprobada en junio de 2021. En vigor el 7 de septiembre de 2021.', accent: 'ink' },
        { id: 'l-stamp', type: 'stamp', at: [480, 340], w: 560, tilt: -5, 
          text: 'Primer país del mundo', accent: 'orange' },
        { id: 'l-def', type: 'definition', at: [1110, 90], w: 720, 
          term: 'moneda de curso legal',
          def: 'Una moneda que todos deben aceptar para pagar. Es obligatoria.' },
        { id: 'l-oblig', type: 'chip', at: [1110, 320], w: 720, tone: 'neg',
          text: 'Todos los negocios deben aceptar el bitcoin' },
        { id: 'l-p0', type: 'title', at: [1110, 425], w: 720, eyebrow: 'Tres promesas', text: '' },
        { id: 'l-p1', type: 'card', at: [1110, 475], w: 240, tilt: -2, 
          eyebrow: 'Promesa 1', title: 'Inversiones y turistas', accent: 'blue' },
        { id: 'l-p2', type: 'card', at: [1370, 490], w: 240, tilt: 1.5, 
          eyebrow: 'Promesa 2', title: 'Remesas más baratas', body: 'menos comisiones', accent: 'green' },
        { id: 'l-p3', type: 'card', at: [1630, 475], w: 240, tilt: 3, 
          eyebrow: 'Promesa 3', title: 'Bancos para los pobres', body: 'servicios financieros', accent: 'orange' },
        { id: 'l-city', type: 'photo', at: [140, 80], w: 540, tilt: -2,
          src: 'img/bitcoincity.jpg', caption: 'Bukele y la maqueta de « Bitcoin City »' },
        { id: 'l-volcano', type: 'photo', at: [720, 90], w: 360, tilt: 2.5,
          src: 'img/volcano.jpg', caption: 'Volcán de Conchagua, La Unión' },
        { id: 'l-tax', type: 'chip', at: [720, 360], w: 360, tone: 'pos', text: 'Energía del volcán · casi sin impuestos' },
        { id: 'l-mine', type: 'definition', at: [140, 530], w: 560,
          term: 'minar', def: 'Usar ordenadores (y mucha energía) para crear bitcoins.' }
      ],
      beats: [
        { say: 'Todo empieza el **7 de septiembre de 2021**.',
          fr: 'Tout commence le 7 septembre 2021.',
          rail: 'e1', cam: { x: 960, y: 540, z: 1, r: 0 } },
        { say: 'El presidente **Nayib Bukele**…',
          fr: 'Le président Nayib Bukele…',
          show: ['l-bukele'], cam: { x: 600, y: 520, z: 1.12, r: -1 } },
        { say: '…crea la « **Ley Bitcoin** ».',
          fr: '…crée la « Loi Bitcoin ».',
          show: ['l-ley'] },
        { say: 'Así, El Salvador es el **primer país del mundo** que usa el bitcoin como **moneda de curso legal**.',
          fr: 'Ainsi, le Salvador est le premier pays au monde à utiliser le bitcoin comme monnaie légale.',
          show: ['l-stamp', 'l-def'], cam: { x: 960, y: 540, z: 1, r: 0 } },
        { say: 'Esto significa que todos los negocios **deben** aceptar el bitcoin para pagar.',
          fr: 'Ça veut dire que tous les commerces doivent accepter le bitcoin comme paiement.',
          show: ['l-oblig'] },
        { say: 'Bukele tiene **tres grandes promesas**:',
          fr: 'Bukele a trois grandes promesses :',
          show: ['l-p0'], cam: { x: 1300, y: 520, z: 1.12, r: 1 } },
        { say: '— atraer **inversiones** y **turistas**,',
          fr: '— attirer des investissements et des touristes,',
          show: ['l-p1'] },
        { say: '— pagar menos comisiones en las **remesas** (el dinero que los emigrantes envían a su familia),',
          fr: '— payer moins de commissions sur les remesas (l\'argent que les émigrés envoient à leur famille),',
          show: ['l-p2'] },
        { say: '— y dar **servicios financieros** a la gente pobre.',
          fr: '— et donner des services financiers aux gens pauvres.',
          show: ['l-p3'] },
        { say: 'Unos meses después, Bukele anuncia también un proyecto futurista: **« Bitcoin City »**, una ciudad construida al pie de un **volcán**.',
          fr: 'Quelques mois plus tard, Bukele annonce aussi un projet futuriste : « Bitcoin City », une ville construite au pied d\'un volcan.',
          dim: ['l-bukele', 'l-ley', 'l-stamp', 'l-def', 'l-oblig'],
          show: ['l-city', 'l-volcano'], cam: { x: 620, y: 440, z: 1.06, r: -1 } },
        { say: 'La idea: usar la **energía del volcán** para « **minar** » bitcoins, casi sin impuestos.',
          fr: 'L\'idée : utiliser l\'énergie du volcan pour « miner » des bitcoins, presque sans impôts.',
          show: ['l-tax', 'l-mine'] }
      ]
    },

    // ───────────────────────────────── 2. CAJEROS + CHIVO WALLET
    {
      id: 'chivo', kind: 'event', label: '2021 · Cajeros y Chivo Wallet', event: 'e2',
      anchor: [4800, 0], minutes: 1.3,
      tips: '*¿Cómo hacer esto?* = « comment faire ça ? » : prends un air perplexe, laisse 2 s. Pendant le clic 2, **présente le distributeur à l\'oral** (photo prise à El Zonte, la « plage bitcoin »). *cajero* = distributeur. *Chivo* = « **TCHI**-vo » (argot = « cool »).',
      elements: [
        { id: 'c-how', type: 'puzzle', at: [360, 230], w: 1200,
          text: 'Pero… ¿cómo hacer esto?', sub: '¿Cómo pagar con bitcoin en todo el país?' },
        { id: 'c-atm', type: 'photo', at: [140, 80], w: 380, tilt: -2,
          src: 'img/atm.jpg', caption: 'Cajero bitcoin en El Zonte' },
        { id: 'c-infra', type: 'card', at: [560, 90], w: 440, tilt: 1,
          eyebrow: 'Infraestructura', title: 'Cajeros bitcoin en todo el país',
          body: 'Para cambiar bitcoins por dólares.', accent: 'ink' },
        { id: 'c-150', type: 'stat', at: [580, 340], w: 400,
          value: 150, prefix: '$', suffix: ' M', label: 'para el proyecto', accent: 'ink' },
        { id: 'c-50', type: 'stat', at: [580, 530], w: 400,
          value: 50, prefix: '+ $', suffix: ' M', label: 'en cajeros y otros gastos', accent: 'ink' },
        { id: 'c-phone', type: 'phone', at: [1100, 80], w: 270, tilt: -3,
          app: 'Chivo Wallet', balance: '$30.00', note: 'Bono de bienvenida', state: 'on' },
        { id: 'c-30', type: 'stat', at: [1420, 120], w: 400,
          value: 30, prefix: '$', label: 'regalados a cada ciudadano', sub: 'al descargar la app', accent: 'orange' },
        { id: 'c-users', type: 'chip', at: [1420, 380], w: 420, tone: 'pos', text: '2,1 millones de usuarios en 2021' }
      ],
      beats: [
        { say: 'Pero… **¿cómo hacer esto?** ¿Cómo pagar con bitcoin en **todo el país**?',
          fr: 'Mais… comment faire ça ? Comment payer en bitcoin dans tout le pays ?',
          rail: 'e2', show: ['c-how'], cam: { x: 960, y: 480, z: 1.06, r: 0 } },
        { say: 'Primero, el gobierno instala **cajeros bitcoin** en todo el país, para cambiar bitcoins por dólares.',
          fr: 'D\'abord, le gouvernement installe des distributeurs bitcoin dans tout le pays, pour échanger des bitcoins contre des dollars.',
          hide: ['c-how'], show: ['c-atm', 'c-infra'], cam: { x: 560, y: 520, z: 1.06, r: -1 } },
        { say: 'En total, gasta unos **150 millones de dólares** en el proyecto, y **50 millones más** en cajeros y otros gastos.',
          fr: 'Au total, il dépense environ 150 millions de dollars dans le projet, et 50 millions de plus en distributeurs et autres frais.',
          show: ['c-150', 'c-50'] },
        { say: 'Después, crea una aplicación: la **« Chivo Wallet »**, una **cartera digital**.',
          fr: 'Ensuite, il crée une application : la « Chivo Wallet », un portefeuille numérique.',
          show: ['c-phone'], cam: { x: 1360, y: 520, z: 1.06, r: 1 } },
        { say: 'Y para motivar a la gente, regala **30 dólares** en bitcoin a cada ciudadano que descarga la aplicación. Al principio, **2,1 millones** de personas la descargan.',
          fr: 'Et pour motiver les gens, il offre 30 dollars en bitcoin à chaque citoyen qui télécharge l\'application. Au début, 2,1 millions de personnes la téléchargent.',
          show: ['c-30', 'c-users'] }
      ]
    },

    // ───────────────────────────────── 3. LOS PROBLEMAS (+ Bitcoin City, momento de humor)
    {
      id: 'problemas', kind: 'event', label: 'Los problemas', event: 'e3',
      anchor: [7200, 0], minutes: 1.6,
      tips: '*FMI* = dis les lettres : « **É**-fé **É**-mé **I** ». *volátil* = « vo-**LÁ**-til ». *encuesta* = sondage. *volcán* = « vol-**KAN** ». Dernier clic = blague : ton faussement surpris, petite pause avant « nunca ».',
      elements: [
        { id: 'p-title', type: 'title', at: [140, 60], w: 1300, eyebrow: 'Pero…', text: 'Tres problemas' },
        { id: 'p-donut', type: 'donut', at: [140, 270], w: 380,
          value: 91.8, label: 'no usó el bitcoin en 2024', sub: 'Encuesta Iudop–UCA, enero 2025', accent: 'red' },
        { id: 'p-split', type: 'split', at: [560, 270], w: 500,
          value: 0.7, label: 'de las remesas llegan en cripto', rest: 'el resto: dólares por bancos y agencias' },
        { id: 'p-spark', type: 'sparkline', at: [1100, 270], w: 760, h: 250,
          points: [['sep 21', 47], ['nov 21', 69], ['nov 22', 16], ['mar 24', 73], ['dic 24', 100], ['oct 25', 126], ['nov 26', 69]],
          prefix: '$', suffix: 'k', caption: 'Precio de 1 bitcoin (aprox., miles de dólares)' },
        { id: 'p-imf', type: 'card', at: [1100, 640], w: 760, tilt: 1,
          eyebrow: 'FMI · Fondo Monetario Internacional', title: 'Muy preocupado',
          body: 'El bitcoin es un riesgo para la economía del país.', accent: 'blue' },
        { id: 'p-city', type: 'photo', at: [380, 90], w: 640, tilt: -2.5,
          src: 'img/bitcoincity.jpg', caption: '« Bitcoin City », anunciada en noviembre de 2021' },
        { id: 'p-volcano', type: 'photo', at: [1080, 130], w: 460, tilt: 3,
          src: 'img/volcano.jpg', caption: 'Al pie del volcán de Conchagua' },
        { id: 'p-never', type: 'stamp', at: [500, 360], w: 520, tilt: -9, text: 'Nunca construida', accent: 'red' }
      ],
      beats: [
        { say: 'Pero hay **tres problemas** grandes.',
          fr: 'Mais il y a trois gros problèmes.',
          rail: 'e3', show: ['p-title'], cam: { x: 700, y: 520, z: 1.12, r: 0 } },
        { say: '**Primero**, la gente no usa el bitcoin. Según una **encuesta** de enero de 2025, el **91,8 %** de los salvadoreños no usó el bitcoin en todo el año anterior.',
          fr: 'Premièrement, les gens n\'utilisent pas le bitcoin. Selon un sondage de janvier 2025, 91,8 % des Salvadoriens n\'ont pas utilisé le bitcoin durant toute l\'année précédente.',
          show: ['p-donut'], cam: { x: 520, y: 520, z: 1.12, r: -1 } },
        { say: '**Segundo**, la promesa de las **remesas** falla: entre enero y abril de 2026, los envíos con criptomonedas son solo el **0,7 %** del dinero recibido del extranjero.',
          fr: 'Deuxièmement, la promesse des remesas échoue : entre janvier et avril 2026, les envois en cryptomonnaies ne représentent que 0,7 % de l\'argent reçu de l\'étranger.',
          show: ['p-split'], cam: { x: 820, y: 520, z: 1.12, r: 0 } },
        { say: '**Tercero**, el bitcoin es muy **volátil**: su precio **sube y baja** todo el tiempo. Es un riesgo para la economía.',
          fr: 'Troisièmement, le bitcoin est très volatil : son prix monte et descend tout le temps. C\'est un risque pour l\'économie.',
          show: ['p-spark'], cam: { x: 1300, y: 520, z: 1.12, r: 1 } },
        { say: 'Por eso el **FMI**, el Fondo Monetario Internacional, está **muy preocupado**.',
          fr: 'C\'est pourquoi le FMI (Fonds monétaire international) est très inquiet.',
          show: ['p-imf'], cam: { x: 1000, y: 540, z: 1, r: 0 } },
        { say: 'Ah, y una cosa más: ¿se acuerdan de **« Bitcoin City »**, la ciudad del **volcán**?…',
          fr: 'Ah, et une dernière chose : vous vous souvenez de « Bitcoin City », la ville du volcan ?…',
          dim: ['p-title', 'p-donut', 'p-split', 'p-spark', 'p-imf'],
          show: ['p-city', 'p-volcano'], cam: { x: 900, y: 520, z: 1.06, r: -1 } },
        { say: '…y claro, **nunca se construyó**.',
          fr: '…et évidemment, elle n\'a jamais été construite.',
          show: ['p-never'], cam: { x: 820, y: 520, z: 1.06, r: 1.5 } }
      ]
    },

    // ───────────────────────────────── 4. EL GIRO
    {
      id: 'giro', kind: 'event', label: '2025 · El giro', event: 'e4',
      anchor: [9600, 0], minutes: 1.4,
      tips: '*préstamo* = prêt. *deja de ser* = « cesse d\'être ». *quedarse en silencio* = rester silencieux.',
      elements: [
        { id: 'g-loan', type: 'stat', at: [140, 80], w: 440, 
          value: 1400, prefix: '$', suffix: ' M', label: 'préstamo del FMI', sub: 'acuerdo de diciembre de 2024', accent: 'blue' },
        { id: 'g-cond', type: 'quote', at: [140, 270], w: 440, 
          text: 'Reducir los riesgos del bitcoin.', source: 'La condición del FMI' },
        { id: 'g-asamblea', type: 'photo', at: [620, 80], w: 460, tilt: -1.5, 
          src: 'img/asamblea.jpg', caption: 'Asamblea Legislativa de El Salvador' },
        { id: 'g-vote', type: 'vote', at: [640, 420], w: 380, yes: 55, no: 2, label: 'votos · 29 de enero de 2025' },
        { id: 'g-compare', type: 'compare', at: [1140, 80], w: 600, 
          before: { label: '2021 – 2025', text: 'Bitcoin obligatorio para todos los negocios' },
          after: { label: 'Desde 2025', text: 'Bitcoin voluntario. Impuestos: solo en dólares' } },
        { id: 'g-vol', type: 'stamp', at: [1440, 385], w: 320, tilt: -6, text: 'Voluntario', accent: 'orange' },
        { id: 'g-dollar', type: 'card', at: [1140, 480], w: 560, tilt: 1.5, imgH: 90, 
          eyebrow: 'Moneda oficial', title: 'Solo el dólar', img: 'img/dollar.jpg', accent: 'green' },
        { id: 'g-social', type: 'social', at: [150, 500], w: 420, tilt: -2, 
          name: 'Nayib Bukele', handle: '@nayibbukele', avatar: 'img/bukele.jpg',
          text: '…', meta: 'Sobre la reforma: silencio en redes sociales' }
      ],
      beats: [
        { say: 'A finales de 2024, El Salvador **necesita dinero**. El FMI acepta prestarle **1.400 millones de dólares**.',
          fr: 'Fin 2024, le Salvador a besoin d\'argent. Le FMI accepte de lui prêter 1,4 milliard de dollars.',
          rail: 'e4', show: ['g-loan'], cam: { x: 500, y: 520, z: 1.12, r: -1 } },
        { say: 'Pero pone una **condición**: « reducir los riesgos del bitcoin ».',
          fr: 'Mais il pose une condition : « réduire les risques du bitcoin ».',
          show: ['g-cond'] },
        { say: 'Entonces, el **29 de enero de 2025**, el Parlamento **cambia la ley** (55 votos a favor, 2 en contra).',
          fr: 'Alors, le 29 janvier 2025, le Parlement change la loi (55 votes pour, 2 contre).',
          show: ['g-asamblea', 'g-vote'], cam: { x: 900, y: 540, z: 1.05, r: 0 } },
        { say: 'El bitcoin **deja de ser moneda de curso legal**. Ahora, los negocios **no están obligados** a aceptarlo: es **voluntario**.',
          fr: 'Le bitcoin cesse d\'être monnaie légale. Maintenant, les commerces ne sont plus obligés de l\'accepter : c\'est volontaire.',
          show: ['g-compare', 'g-vol'], cam: { x: 1450, y: 520, z: 1.12, r: 1 } },
        { say: 'El **dólar** vuelve a ser la **única moneda oficial**.',
          fr: 'Le dollar redevient la seule monnaie officielle.',
          show: ['g-dollar'], cam: { x: 1450, y: 540, z: 1.08, r: 0 } },
        { say: 'Un detalle curioso: Bukele, que siempre defendía el bitcoin en las redes sociales, esta vez prefiere **quedarse en silencio**.',
          fr: 'Un détail curieux : Bukele, qui défendait toujours le bitcoin sur les réseaux sociaux, cette fois préfère rester silencieux.',
          show: ['g-social'], cam: { x: 560, y: 540, z: 1.08, r: -1.5 } }
      ]
    },

    // ───────────────────────────────── 5. HOY
    {
      id: 'hoy', kind: 'event', label: 'Noviembre 2026 · Hoy', event: 'e5',
      anchor: [12000, 0], minutes: 1.1,
      tips: '*sigue siendo* = « reste ». *a manos privadas* = aux mains du privé. *expectativas* = attentes. Clic 4 : ton amusé (« bon… en vrai ils n\'ont pas tout lâché »). *dinero público* = argent public.',
      elements: [
        { id: 'h-article', type: 'article', at: [140, 80], w: 600, tilt: -1,
          outlet: 'Genbeta', date: '10 nov 2026',
          headline: 'Qué pasó con el experimento de Bukele de convertir a El Salvador en el "país del bitcoin"',
          url: 'genbeta.com' },
        { id: 'h-phone', type: 'phone', at: [790, 90], w: 250, tilt: 3,
          app: 'Chivo Wallet', balance: '—', note: 'Ahora en manos privadas', state: 'off' },
        { id: 'h-low', type: 'chip', at: [140, 400], w: 420, tone: 'neg', text: 'Uso diario: muy bajo' },
        { id: 'h-quote', type: 'quote', at: [140, 480], w: 600,
          text: 'El bitcoin no ha tenido la adopción masiva que esperábamos.',
          source: 'Nayib Bukele, entrevista con TIME (agosto de 2024)', img: 'img/bukele.jpg' },
        { id: 'h-reserve', type: 'stat', at: [1100, 90], w: 460,
          value: 7825, prefix: '≈ ', suffix: ' ₿', label: 'bitcoins del Estado (nov 2026)', sub: 'unos 540 millones de dólares', accent: 'orange' },
        { id: 'h-imf', type: 'card', at: [1100, 290], w: 460, tilt: 1.5, imgH: 110,
          eyebrow: 'FMI · 1 de octubre de 2026', title: 'No más dinero público',
          body: 'Nuevo pago del préstamo (138 M$), pero prohibido comprar bitcoins con dinero público.', img: 'img/imf.jpg', accent: 'blue' }
      ],
      beats: [
        { say: '¿Y hoy, en **noviembre de 2026**? Esta es la parte más reciente, la de **mi artículo**.',
          fr: 'Et aujourd\'hui, en novembre 2026 ? C\'est la partie la plus récente, celle de mon article.',
          rail: 'e5', show: ['h-article'], cam: { x: 520, y: 520, z: 1.12, r: -1 } },
        { say: 'El uso diario entre la gente **sigue siendo muy bajo**. La aplicación Chivo Wallet pasó casi toda a **manos privadas**.',
          fr: 'L\'usage quotidien chez les gens reste très faible. L\'application Chivo Wallet est passée presque entièrement à des mains privées.',
          show: ['h-phone', 'h-low'], cam: { x: 700, y: 520, z: 1.08, r: 0 } },
        { say: 'Y el propio Bukele **lo admite**: « el bitcoin **no ha tenido la adopción masiva** que esperábamos ».',
          fr: 'Et Bukele lui-même l\'admet : « le bitcoin n\'a pas eu l\'adoption massive que nous espérions ».',
          show: ['h-quote'], cam: { x: 560, y: 560, z: 1.08, r: -1 } },
        { say: 'Pero en realidad, el gobierno **no abandona** el bitcoin: hoy tiene unos **7.800 bitcoins** en reserva, más o menos **540 millones de dólares**.',
          fr: 'Mais en réalité, le gouvernement n\'abandonne pas le bitcoin : aujourd\'hui il a environ 7 800 bitcoins en réserve, à peu près 540 millions de dollars.',
          show: ['h-reserve'], cam: { x: 1250, y: 520, z: 1.12, r: 1 } },
        { say: 'Por eso, el **1 de octubre de 2026**, el FMI es muy claro: **no más dinero público** para comprar bitcoins.',
          fr: 'C\'est pourquoi, le 1er octobre 2026, le FMI est très clair : plus d\'argent public pour acheter des bitcoins.',
          show: ['h-imf'], cam: { x: 1250, y: 540, z: 1.08, r: 0 } }
      ]
    },

    // ───────────────────────────────── DEBATE
    {
      id: 'debate', kind: 'debate', label: 'Debate', event: null,
      anchor: [14400, -1300], minutes: 1.0,
      tips: 'Laisse 20–30 s par question. Pour faire lever la main : « **Levanten la mano** ». Pour donner la parole : « **¿Qué piensas tú?** ».',
      elements: [
        { id: 'd-title', type: 'title', at: [160, 120], w: 900, eyebrow: 'Ahora, ustedes', text: 'Debate' },
        { id: 'd-q1', type: 'question', at: [160, 380], w: 760, tilt: -1,
          n: 1, text: '¿Ya han invertido en criptomonedas?', hint: 'Levanten la mano ✋' },
        { id: 'd-q2', type: 'question', at: [1000, 420], w: 760, tilt: 1.5,
          n: 2, text: '¿Creen que una criptomoneda puede reemplazar una moneda clásica?', hint: 'como el euro o el dólar' }
      ],
      beats: [
        { say: 'Ahora, un pequeño **debate** con ustedes.',
          fr: 'Maintenant, un petit débat avec vous.',
          show: ['d-title'], cam: { x: 760, y: 420, z: 1.1, r: 0 } },
        { say: 'Primera pregunta: **¿ya han invertido en criptomonedas?** Levanten la mano.',
          fr: 'Première question : avez-vous déjà investi en cryptomonnaies ? Levez la main.',
          show: ['d-q1'], cam: { x: 700, y: 500, z: 1.1, r: -1 } },
        { say: 'Segunda pregunta: **¿creen que una criptomoneda puede reemplazar una moneda clásica**, como el euro o el dólar? ¿Por qué?',
          fr: 'Deuxième question : pensez-vous qu\'une cryptomonnaie peut remplacer une monnaie classique, comme l\'euro ou le dollar ? Pourquoi ?',
          show: ['d-q2'], cam: { x: 960, y: 520, z: 1, r: 0 } }
      ]
    },

    // ───────────────────────────────── OUTRO + FUENTES
    {
      id: 'outro', kind: 'outro', label: 'Conclusión y fuentes', event: null,
      anchor: [16800, 0], minutes: 0.9,
      tips: '*fracaso* = échec. *arriesgada* = risquée. *atreverse* = oser.',
      elements: [
        { id: 'o-title', type: 'title', at: [140, 70], w: 1150, eyebrow: 'Para terminar', text: 'Un experimento único' },
        { id: 'o-risk', type: 'chip', at: [140, 380], w: 620, tone: 'neg', text: 'Valiente, pero muy arriesgado' },
        { id: 'o-vol', type: 'chip', at: [140, 450], w: 620, tone: 'neg', text: 'Demasiado volátil para una economía frágil' },
        { id: 'o-dollar', type: 'chip', at: [140, 520], w: 620, tone: 'pos', text: 'La gente prefiere el dólar: estable y simple' },
        { id: 'o-fail', type: 'stamp', at: [820, 390], w: 380, tilt: -8, text: 'Fracaso', accent: 'red' },
        { id: 'o-innov', type: 'card', at: [800, 560], w: 460, tilt: 1.5, 
          eyebrow: 'Pero…', title: 'Un país pequeño puede atreverse a innovar', accent: 'blue' },
        { id: 'o-sources', type: 'sources', at: [1340, 70], w: 520, 
          items: [
            { outlet: 'Genbeta', date: '10/11/2026', title: 'Qué pasó con el experimento de Bukele… (artículo principal)', url: 'genbeta.com' },
            { outlet: 'France 24', date: '31/01/2025', title: 'El Salvador retira el bitcoin como moneda de curso legal ante presiones del FMI', url: 'france24.com' },
            { outlet: 'EFE', date: '04/09/2026', title: 'El Salvador cumple 5 años de adopción del bitcóin', url: 'efe.com' },
            { outlet: 'FMI', date: '01/10/2026', title: 'El Directorio del FMI concluye la 2.ª y 3.ª revisión del acuerdo con El Salvador', url: 'imf.org' }
          ],
          credits: '' }
      ],
      beats: [
        { say: 'Para terminar: el caso de El Salvador es un **experimento único** en el mundo.',
          fr: 'Pour terminer : le cas du Salvador est une expérience unique au monde.',
          show: ['o-title'], cam: { x: 700, y: 330, z: 1.15, r: 0 } },
        { say: 'En mi opinión, la idea era **valiente** pero muy **arriesgada**. El bitcoin es **demasiado volátil** para un país con una **economía frágil**.',
          fr: 'À mon avis, l\'idée était courageuse mais très risquée. Le bitcoin est trop volatil pour un pays à l\'économie fragile.',
          show: ['o-risk', 'o-vol'] },
        { say: 'La gente prefiere el **dólar**, porque es **estable** y más simple.',
          fr: 'Les gens préfèrent le dollar, parce qu\'il est stable et plus simple.',
          show: ['o-dollar'] },
        { say: 'Es, en gran parte, un **fracaso**: pocas personas lo usan y Bitcoin City no existe.',
          fr: 'C\'est, en grande partie, un échec : peu de gens l\'utilisent et Bitcoin City n\'existe pas.',
          show: ['o-fail'], cam: { x: 700, y: 450, z: 1.1, r: -1 } },
        { say: 'Pero El Salvador demuestra que un país pequeño puede **atreverse a innovar**.',
          fr: 'Mais le Salvador montre qu\'un petit pays peut oser innover.',
          show: ['o-innov'] },
        { say: 'Muchas **gracias** por su atención. ¿Tienen **preguntas**?',
          fr: 'Merci beaucoup pour votre attention. Avez-vous des questions ?',
          show: ['o-sources'], cam: { x: 960, y: 540, z: 1, r: 0 } }
      ]
    },

    // ───────────────────────────────── KAHOOT
    {
      id: 'kahoot', kind: 'kahoot', label: '¡Kahoot!', event: null,
      anchor: [19200, 0], minutes: 0.2,
      tips: 'Lance le Kahoot sur l\'autre onglet (quiz : **kahoot/kahoot_el_salvador.xlsx**). « **Saquen sus móviles** » = sortez vos portables.\n\n' +
        '**Réponses :** 1. 7 sept 2021 · 2. 30 dólares · 3. ciudad nunca construida · 4. ~65.000 $ · ' +
        '5. el dólar · 6. la educación',
      elements: [
        { id: 'k-main', type: 'kahoot', at: [0, 0], w: 1920,
          text: '¡Ahora, Kahoot!', sub: 'Para hacer las cosas de manera original.' }
      ],
      beats: [
        { say: 'Y ahora… ¡**Kahoot**! Saquen sus **móviles**.',
          fr: 'Et maintenant… Kahoot ! Sortez vos portables.',
          show: ['k-main'], cam: { x: 960, y: 540, z: 1, r: 0 } }
      ]
    }
  ]
};
