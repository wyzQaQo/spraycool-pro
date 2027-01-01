"use client";

import { useLocale } from "next-intl";

/**
 * Supporting copy for the product hub pages and the contact page.
 *
 * Those routes measured 89-115 words in every locale: a heading, one sentence
 * and a product grid. A page that short gives a crawler nothing to segment into
 * passages and nothing to answer a question with, so it competes only for its
 * own title. Each entry adds a heading, a lead paragraph and five definition
 * items — roughly 200 words — which clears the floor without padding the page
 * with copy a buyer would skip.
 *
 * Client-side so it can be dropped into the existing client page components;
 * client components are still server-rendered, so the copy is in the initial
 * HTML rather than behind hydration.
 */

interface Guide {
  title: string;
  body: string;
  items: { term: string; detail: string }[];
}

const GUIDES: Record<string, Record<string, Guide>> = {
  "control-systems": {
    en: {
      title: "Choosing a Controller",
      body: "The controller decides how much water the system uses and how much of the time it is doing something useful. Four questions separate the options, and the cheapest unit is rarely the cheapest system.",
      items: [
        {
          term: "Scheduled or weather-driven",
          detail: "A timer runs regardless of conditions; a weather-driven controller reads temperature and humidity and skips cycles that would do nothing. In a variable climate the second pays for itself in water alone.",
        },
        {
          term: "Zone count and independence",
          detail: "A terrace and a loading dock rarely want the same schedule. Count the zones you actually need to control separately before comparing prices, because zone count drives the unit cost more than any other spec.",
        },
        {
          term: "Connectivity you can actually use",
          detail: "Cloud monitoring is only worth paying for if someone looks at it. Ask whether alarms reach a phone, and whether the controller keeps running its schedule when the connection drops.",
        },
        {
          term: "Sensor inputs",
          detail: "Wind, rain and temperature inputs let the system protect itself. An anemometer that stops the pump in high wind is cheaper than replacing nozzles after a storm.",
        },
        {
          term: "What to specify",
          detail: "Zone count, supply voltage, IP rating, alarm delivery and the fallback behaviour on network loss. Those five lines in a specification prevent most of the integration problems we see.",
        },
      ],
    },
    es: {
      title: "Cómo elegir un controlador",
      body: "El controlador decide cuánta agua consume el sistema y qué parte del tiempo está haciendo algo útil. Cuatro preguntas separan las opciones, y el equipo más barato rara vez es el sistema más barato.",
      items: [
        {
          term: "Programado o por clima",
          detail: "Un temporizador funciona sin mirar las condiciones; un controlador meteorológico lee temperatura y humedad y omite ciclos inútiles. En climas variables se amortiza solo con el agua.",
        },
        {
          term: "Número de zonas e independencia",
          detail: "Una terraza y un muelle de carga rara vez quieren el mismo horario. Cuente las zonas que necesita controlar por separado antes de comparar precios.",
        },
        {
          term: "Conectividad realmente utilizable",
          detail: "El monitoreo en la nube solo vale la pena si alguien lo mira. Pregunte si las alarmas llegan al móvil y si el controlador mantiene su programa al caer la conexión.",
        },
        {
          term: "Entradas de sensores",
          detail: "Las entradas de viento, lluvia y temperatura permiten que el sistema se proteja. Un anemómetro que detiene la bomba con viento fuerte cuesta menos que reponer boquillas tras una tormenta.",
        },
        {
          term: "Qué especificar",
          detail: "Número de zonas, tensión de alimentación, grado IP, entrega de alarmas y comportamiento ante pérdida de red. Esas cinco líneas evitan la mayoría de los problemas de integración.",
        },
      ],
    },
    fr: {
      title: "Choisir un contrôleur",
      body: "Le contrôleur décide de la consommation d'eau du système et de la part du temps où il sert réellement à quelque chose. Quatre questions séparent les options, et l'unité la moins chère est rarement le système le moins cher.",
      items: [
        {
          term: "Programmé ou piloté par la météo",
          detail: "Une minuterie tourne sans regarder les conditions ; un contrôleur météo lit température et humidité et saute les cycles inutiles. En climat variable, il s'amortit sur l'eau seule.",
        },
        {
          term: "Nombre de zones et indépendance",
          detail: "Une terrasse et un quai de chargement ne veulent rarement le même horaire. Comptez les zones à piloter séparément avant de comparer les prix : c'est ce qui pèse le plus.",
        },
        {
          term: "Connectivité réellement utilisable",
          detail: "La supervision cloud ne vaut que si quelqu'un la consulte. Demandez si les alarmes arrivent sur un téléphone et si le contrôleur garde son programme en cas de coupure réseau.",
        },
        {
          term: "Entrées capteurs",
          detail: "Vent, pluie et température permettent au système de se protéger. Un anémomètre qui arrête la pompe par grand vent coûte moins cher que des buses à remplacer après la tempête.",
        },
        {
          term: "Ce qu'il faut spécifier",
          detail: "Nombre de zones, tension d'alimentation, indice IP, remontée des alarmes et comportement en perte de réseau. Ces cinq lignes évitent la plupart des problèmes d'intégration.",
        },
      ],
    },
    ar: {
      title: "اختيار وحدة التحكم",
      body: "وحدة التحكم تحدد كمية الماء التي يستهلكها النظام ومقدار الوقت الذي يعمل فيه فعليًا. أربعة أسئلة تفصل بين الخيارات، وأرخص وحدة ليست غالبًا أرخص نظام.",
      items: [
        {
          term: "مجدولة أم مرتبطة بالطقس",
          detail: "المؤقّت يعمل دون النظر إلى الظروف، أما وحدة التحكم الجوية فتقرأ الحرارة والرطوبة وتتخطى الدورات غير المفيدة. في المناخ المتغيّر تسدّد كلفتها من توفير الماء وحده.",
        },
        {
          term: "عدد المناطق واستقلالها",
          detail: "التراس ورصيف التحميل لا يريدان الجدول نفسه عادة. احسب المناطق التي تحتاج التحكم بها بشكل مستقل قبل مقارنة الأسعار، فعدد المناطق يرفع الكلفة أكثر من أي مواصفة.",
        },
        {
          term: "اتصال يمكن استخدامه فعلًا",
          detail: "المراقبة السحابية لا تستحق الدفع إن لم ينظر إليها أحد. اسأل إن كانت الإنذارات تصل إلى الهاتف، وهل تحتفظ الوحدة ببرنامجها عند انقطاع الاتصال.",
        },
        {
          term: "مدخلات الحساسات",
          detail: "مدخلات الرياح والمطر والحرارة تتيح للنظام حماية نفسه. مقياس رياح يوقف المضخة عند الريح القوية أرخص من استبدال الفوهات بعد عاصفة.",
        },
        {
          term: "ما يجب تحديده",
          detail: "عدد المناطق وجهد التغذية ودرجة IP وتسليم الإنذارات وسلوك الوحدة عند فقدان الشبكة. هذه البنود الخمسة تمنع معظم مشكلات التكامل.",
        },
      ],
    },
  },

  "pump-stations": {
    en: {
      title: "Specifying a Pump Station",
      body: "The pump is the part of the system that decides whether the nozzles perform as specified. Three numbers define it, and they interact — changing one usually moves the other two.",
      items: [
        {
          term: "Pressure at the nozzle, not at the pump",
          detail: "Friction loss through pipe and fittings eats pressure between the pump and the last nozzle. A 150-bar unit on a long run may deliver far less than 150 bar where it matters, which changes the droplet size.",
        },
        {
          term: "Flow rate and nozzle count",
          detail: "Each nozzle consumes a fixed flow at a given pressure. Multiply by the count to get the minimum pump flow, then add margin for fouling and for future zones rather than running the pump at its limit.",
        },
        {
          term: "Duty cycle and heat",
          detail: "A pump rated for intermittent use will not survive a twelve-hour cooling day in a hot enclosure. Continuous duty and adequate ventilation are worth more than a higher peak pressure.",
        },
        {
          term: "Water quality and filtration",
          detail: "Hard water scales the ceramic orifice, and scale changes the spray pattern before it blocks it. Specify the filtration stage against the actual water analysis, not against a generic recommendation.",
        },
        {
          term: "Service access",
          detail: "Seals and valves are consumables. A station installed where a technician cannot reach the manifold will be serviced late, and late service is what turns a rebuild into a replacement.",
        },
      ],
    },
    es: {
      title: "Especificar una estación de bombeo",
      body: "La bomba decide si las boquillas rinden según lo especificado. Tres cifras la definen y están relacionadas: cambiar una suele mover las otras dos.",
      items: [
        {
          term: "Presión en la boquilla, no en la bomba",
          detail: "La pérdida por fricción en tubería y accesorios consume presión entre la bomba y la última boquilla. Una unidad de 150 bar en un recorrido largo puede entregar mucho menos donde importa.",
        },
        {
          term: "Caudal y número de boquillas",
          detail: "Cada boquilla consume un caudal fijo a una presión dada. Multiplique por el número para obtener el caudal mínimo y añada margen para incrustación y futuras zonas.",
        },
        {
          term: "Régimen de trabajo y calor",
          detail: "Una bomba nominal para uso intermitente no sobrevive a doce horas de refrigeración en un armario caliente. El servicio continuo y la ventilación valen más que una presión punta mayor.",
        },
        {
          term: "Calidad del agua y filtración",
          detail: "El agua dura incrusta el orificio cerámico y altera el abanico antes de obstruirlo. Especifique la etapa de filtración según el análisis real del agua.",
        },
        {
          term: "Acceso de mantenimiento",
          detail: "Juntas y válvulas son consumibles. Una estación donde el técnico no alcanza el colector se mantiene tarde, y el mantenimiento tardío convierte una reparación en un reemplazo.",
        },
      ],
    },
    fr: {
      title: "Spécifier une station de pompage",
      body: "La pompe décide si les buses donnent ce qui a été spécifié. Trois chiffres la définissent et ils interagissent : changer l'un déplace généralement les deux autres.",
      items: [
        {
          term: "Pression à la buse, pas à la pompe",
          detail: "Les pertes de charge dans les tuyaux et raccords consomment la pression entre la pompe et la dernière buse. Une unité 150 bars sur un long réseau peut délivrer bien moins là où ça compte.",
        },
        {
          term: "Débit et nombre de buses",
          detail: "Chaque buse consomme un débit fixe à une pression donnée. Multipliez par le nombre pour obtenir le débit minimal, puis ajoutez une marge pour l'entartrage et les zones futures.",
        },
        {
          term: "Cycle de service et chaleur",
          detail: "Une pompe prévue pour l'intermittent ne survit pas à douze heures de refroidissement dans une armoire chaude. Le service continu et la ventilation valent mieux qu'une pression de pointe plus élevée.",
        },
        {
          term: "Qualité d'eau et filtration",
          detail: "L'eau dure entartre l'orifice céramique et déforme le jet avant de le boucher. Spécifiez l'étage de filtration d'après l'analyse réelle de l'eau.",
        },
        {
          term: "Accès de maintenance",
          detail: "Joints et vannes sont des consommables. Une station où le technicien n'atteint pas le collecteur est entretenue en retard, et le retard transforme une réparation en remplacement.",
        },
      ],
    },
    ar: {
      title: "تحديد مواصفات محطة الضخ",
      body: "المضخة هي ما يحدد أداء الفوهات وفق المواصفة. ثلاثة أرقام تعرّفها وهي مترابطة، فتغيير أحدها يحرّك الآخرين عادة.",
      items: [
        {
          term: "الضغط عند الفوهة لا عند المضخة",
          detail: "فقد الاحتكاك في الأنابيب والوصلات يستهلك الضغط بين المضخة وآخر فوهة. وحدة 150 بار على مسار طويل قد تعطي أقل بكثير حيث يهم الأمر، وهذا يغيّر حجم القطرة.",
        },
        {
          term: "معدل التدفق وعدد الفوهات",
          detail: "كل فوهة تستهلك تدفقًا ثابتًا عند ضغط معيّن. اضرب في العدد للحصول على الحد الأدنى ثم أضف هامشًا للترسّبات والمناطق المستقبلية.",
        },
        {
          term: "دورة التشغيل والحرارة",
          detail: "المضخة المصممة للعمل المتقطع لا تصمد أمام يوم تبريد من اثنتي عشرة ساعة داخل حاوية ساخنة. التشغيل المستمر والتهوية أهم من ضغط ذروة أعلى.",
        },
        {
          term: "جودة الماء والترشيح",
          detail: "الماء العسر يترسّب في الفتحة الخزفية ويغيّر شكل الرش قبل أن يسدّها. حدّد مرحلة الترشيح وفق تحليل الماء الفعلي لا وفق توصية عامة.",
        },
        {
          term: "منفذ الصيانة",
          detail: "الحشوات والصمامات مواد استهلاكية. المحطة التي لا يصل فيها الفني إلى المشعب تُصان متأخرًا، والتأخر يحوّل الإصلاح إلى استبدال.",
        },
      ],
    },
  },

  "nozzles-accessories": {
    en: {
      title: "Choosing Nozzles",
      body: "Nozzle choice decides droplet size, and droplet size decides everything a misting system is judged on: cooling, dust suppression, and whether guests get wet.",
      items: [
        {
          term: "Droplet size drives the outcome",
          detail: "Around 10-15 microns evaporates in the air and cools without wetting. Above roughly 30 microns the droplets land, which is what you want for dust suppression and not for guest comfort.",
        },
        {
          term: "Ceramic versus stainless orifice",
          detail: "Ceramic resists abrasion and holds its pattern far longer in hard water. Stainless is tougher against impact and cheaper to replace. The right answer depends on water quality more than on budget.",
        },
        {
          term: "Spacing and overlap",
          detail: "Nozzles are spaced so their cones overlap at the target height. Spacing them on a floor plan without checking the cone geometry produces dry bands that no amount of pressure fixes.",
        },
        {
          term: "Anti-drip and anti-scale",
          detail: "A drip valve stops the line draining onto the floor when the pump stops. Scale protection matters wherever the water is hard, and it is far cheaper than replacing orifices on a schedule.",
        },
        {
          term: "Filtration is part of the nozzle",
          detail: "A 10-micron orifice and a 50-micron filter is a blocked nozzle waiting to happen. Specify the last filtration stage as a fraction of the orifice size, and check it is actually installed.",
        },
      ],
    },
    es: {
      title: "Cómo elegir boquillas",
      body: "La boquilla decide el tamaño de gota, y el tamaño de gota decide todo aquello por lo que se juzga un sistema de nebulización: enfriamiento, supresión de polvo y si los clientes se mojan.",
      items: [
        {
          term: "El tamaño de gota manda",
          detail: "Entre 10 y 15 micras se evapora en el aire y enfría sin mojar. Por encima de unas 30 micras las gotas caen, lo que se busca para polvo y no para confort.",
        },
        {
          term: "Orificio cerámico o de acero",
          detail: "La cerámica resiste la abrasión y mantiene el patrón mucho más tiempo con agua dura. El acero aguanta mejor los impactos y es más barato de reponer. La calidad del agua decide.",
        },
        {
          term: "Separación y solape",
          detail: "Las boquillas se separan para que sus conos se solapen a la altura objetivo. Separarlas sobre un plano sin comprobar la geometría del cono produce franjas secas que ninguna presión corrige.",
        },
        {
          term: "Antigoteo y antical",
          detail: "Una válvula antigoteo evita que la línea vacíe sobre el suelo al parar la bomba. La protección antical importa con agua dura y cuesta mucho menos que reponer orificios.",
        },
        {
          term: "La filtración es parte de la boquilla",
          detail: "Un orificio de 10 micras con un filtro de 50 es una obstrucción esperando. Especifique la última etapa de filtración como fracción del orificio y compruebe que se instala.",
        },
      ],
    },
    fr: {
      title: "Choisir les buses",
      body: "La buse décide de la taille des gouttes, et la taille des gouttes décide de tout ce sur quoi un système de brumisation est jugé : refroidissement, abattage des poussières, et mouillage des clients.",
      items: [
        {
          term: "La taille des gouttes commande le résultat",
          detail: "Autour de 10 à 15 microns, l'eau s'évapore en l'air et refroidit sans mouiller. Au-delà de 30 microns environ, les gouttes retombent : utile pour la poussière, pas pour le confort.",
        },
        {
          term: "Orifice céramique ou inox",
          detail: "La céramique résiste à l'abrasion et garde son jet bien plus longtemps en eau dure. L'inox encaisse mieux les chocs et coûte moins cher à remplacer. L'eau tranche.",
        },
        {
          term: "Espacement et recouvrement",
          detail: "Les buses sont espacées pour que leurs cônes se recouvrent à la hauteur visée. Les placer sur un plan sans vérifier la géométrie du cône crée des bandes sèches qu'aucune pression ne corrige.",
        },
        {
          term: "Anti-goutte et antitartre",
          detail: "Un clapet anti-goutte empêche la ligne de se vider au sol à l'arrêt de la pompe. L'antitartre compte en eau dure et coûte bien moins que des orifices à remplacer.",
        },
        {
          term: "La filtration fait partie de la buse",
          detail: "Un orifice de 10 microns avec un filtre de 50, c'est un bouchon programmé. Spécifiez le dernier étage de filtration en fraction de l'orifice, et vérifiez qu'il est monté.",
        },
      ],
    },
    ar: {
      title: "اختيار الفوهات",
      body: "الفوهة تحدد حجم القطرة، وحجم القطرة يحدد كل ما يُحكم به على نظام الرذاذ: التبريد وكبح الغبار وما إذا كان الزوار سيبتلّون.",
      items: [
        {
          term: "حجم القطرة يقود النتيجة",
          detail: "بين 10 و15 ميكرون يتبخر في الهواء ويبرّد دون بلل. فوق نحو 30 ميكرون تسقط القطرات، وهذا مطلوب لكبح الغبار لا لراحة الزوار.",
        },
        {
          term: "فتحة خزفية أم فولاذية",
          detail: "الخزف يقاوم التآكل ويحفظ شكل الرش مدة أطول في الماء العسر. الفولاذ يتحمل الصدمات وأرخص استبدالًا. جودة الماء هي ما يقرر.",
        },
        {
          term: "التباعد والتراكب",
          detail: "تُباعد الفوهات ليتداخل مخروطها عند الارتفاع المستهدف. توزيعها على مخطط دون التحقق من هندسة المخروط يُنتج شرائط جافة لا يصلحها أي ضغط.",
        },
        {
          term: "منع التنقيط ومنع الترسّب",
          detail: "صمام منع التنقيط يمنع تفريغ الخط على الأرض عند توقف المضخة. الحماية من الترسّب مهمة في الماء العسر وأرخص بكثير من استبدال الفتحات.",
        },
        {
          term: "الترشيح جزء من الفوهة",
          detail: "فتحة 10 ميكرون مع مرشّح 50 ميكرون تعني انسدادًا مؤكدًا. حدّد مرحلة الترشيح الأخيرة كجزء من حجم الفتحة وتأكد من تركيبها.",
        },
      ],
    },
  },

  "water-treatment": {
    en: {
      title: "Why Water Treatment Pays",
      body: "Misting systems fail on water chemistry more often than on hardware. Treatment is the cheapest component in the system and the one that decides how long the rest of it lasts.",
      items: [
        {
          term: "Scale is the first failure mode",
          detail: "Calcium and magnesium precipitate at the nozzle as water evaporates. The orifice does not block suddenly; the pattern widens and the cooling output falls for weeks before anyone notices.",
        },
        {
          term: "Softening versus reverse osmosis",
          detail: "A softener exchanges calcium for sodium and stops scale, but leaves the dissolved solids in the water. RO removes them, which matters where the mist lands on glass, cars or stainless.",
        },
        {
          term: "Filtration stages",
          detail: "Sediment, carbon and a final fine stage do different jobs. Carbon removes chlorine and organics that would otherwise be aerosolised; the final stage protects the orifice.",
        },
        {
          term: "Biological control",
          detail: "A warm reservoir is an incubator. Standing water needs circulation, biocide or both, and a system that is drained seasonally needs a documented start-up procedure.",
        },
        {
          term: "What to test first",
          detail: "Hardness, total dissolved solids, iron and chlorine. Four numbers from a lab report tell you which treatment stage you actually need, and which you can skip.",
        },
      ],
    },
    es: {
      title: "Por qué conviene tratar el agua",
      body: "Los sistemas de nebulización fallan más por la química del agua que por la máquina. El tratamiento es el componente más barato y el que decide cuánto duran los demás.",
      items: [
        {
          term: "La incrustación es el primer fallo",
          detail: "El calcio y el magnesio precipitan en la boquilla al evaporarse el agua. El orificio no se obstruye de golpe: el abanico se abre y el rendimiento cae durante semanas antes de notarse.",
        },
        {
          term: "Descalcificación o osmosis inversa",
          detail: "Un descalcificador cambia calcio por sodio y detiene la incrustación, pero deja los sólidos disueltos. La osmosis los elimina, lo que importa cuando la niebla cae sobre vidrio, coches o acero.",
        },
        {
          term: "Etapas de filtración",
          detail: "Sedimentos, carbón y una etapa final fina hacen trabajos distintos. El carbón retira cloro y materia orgánica que se aerosolizaría; la etapa final protege el orificio.",
        },
        {
          term: "Control biológico",
          detail: "Un depósito templado es una incubadora. El agua estancada necesita circulación, biocida o ambos, y un sistema vaciado por temporada necesita un procedimiento de arranque documentado.",
        },
        {
          term: "Qué analizar primero",
          detail: "Dureza, sólidos disueltos totales, hierro y cloro. Cuatro cifras de un laboratorio indican qué etapa de tratamiento hace falta y cuál se puede omitir.",
        },
      ],
    },
    fr: {
      title: "Pourquoi traiter l'eau",
      body: "Les systèmes de brumisation échouent plus souvent à cause de la chimie de l'eau que du matériel. Le traitement est l'élément le moins cher et celui qui décide de la durée de vie du reste.",
      items: [
        {
          term: "Le tartre est le premier mode de panne",
          detail: "Calcium et magnésium précipitent à la buse quand l'eau s'évapore. L'orifice ne se bouche pas d'un coup : le jet s'élargit et le rendement baisse pendant des semaines avant qu'on le remarque.",
        },
        {
          term: "Adoucisseur ou osmose inverse",
          detail: "Un adoucisseur échange le calcium contre du sodium et arrête le tartre, mais laisse les solides dissous. L'osmose les retire, ce qui compte quand le brouillard tombe sur du verre, des voitures ou de l'inox.",
        },
        {
          term: "Étages de filtration",
          detail: "Sédiments, charbon et un étage final fin font des travaux différents. Le charbon retire le chlore et les organiques qui seraient aérosolisés ; l'étage final protège l'orifice.",
        },
        {
          term: "Maîtrise biologique",
          detail: "Un réservoir tiède est un incubateur. L'eau stagnante demande circulation, biocide ou les deux, et un système vidangé en saison demande une procédure de remise en route documentée.",
        },
        {
          term: "Ce qu'il faut analyser d'abord",
          detail: "Dureté, solides dissous totaux, fer et chlore. Quatre chiffres de laboratoire indiquent quel étage de traitement est nécessaire et lequel peut être évité.",
        },
      ],
    },
    ar: {
      title: "لماذا تعالج الماء",
      body: "تتعطل أنظمة الرذاذ بسبب كيمياء الماء أكثر من العتاد. المعالجة أرخص مكوّن في النظام وهي التي تحدد عمر الباقي.",
      items: [
        {
          term: "الترسّب أول أسباب العطل",
          detail: "يترسّب الكالسيوم والمغنيسيوم عند الفوهة مع تبخر الماء. الفتحة لا تُسدّ فجأة، بل يتسع شكل الرش وينخفض التبريد أسابيع قبل أن يلاحظ أحد.",
        },
        {
          term: "التيسير أم التناضح العكسي",
          detail: "الميسّر يستبدل الكالسيوم بالصوديوم ويوقف الترسّب لكنه يترك الأملاح الذائبة. التناضح العكسي يزيلها، وهذا يهم حين يلامس الرذاذ الزجاج أو السيارات أو الفولاذ.",
        },
        {
          term: "مراحل الترشيح",
          detail: "الرواسب والكربون ومرحلة نهائية دقيقة تؤدي وظائف مختلفة. الكربون يزيل الكلور والمواد العضوية التي قد تتطاير، والمرحلة الأخيرة تحمي الفتحة.",
        },
        {
          term: "التحكم البيولوجي",
          detail: "الخزان الدافئ حاضنة. الماء الراكد يحتاج تدويرًا أو مبيدًا أو كليهما، والنظام الذي يُفرَّغ موسميًا يحتاج إجراء تشغيل موثقًا.",
        },
        {
          term: "ما يُفحص أولًا",
          detail: "العسرة والأملاح الذائبة الكلية والحديد والكلور. أربعة أرقام من تقرير مختبر تحدد أي مرحلة معالجة تحتاجها وأيها يمكن تجاوزه.",
        },
      ],
    },
  },

  "mosquito-systems": {
    en: {
      title: "How Misting Mosquito Control Works",
      body: "The system does not repel mosquitoes; it interrupts their breeding and resting cycle at very low dose, which is why the schedule matters as much as the hardware.",
      items: [
        {
          term: "Dose, not fog",
          detail: "The active ingredient is delivered at a fraction of the rate used in fogging. It is enough to affect insects resting in foliage and not enough to be noticeable to people on the terrace.",
        },
        {
          term: "Timing follows the insect",
          detail: "Most biting species are active at dawn and dusk. Short cycles timed to those windows use a fraction of the chemical of a continuous run and work better, because the residue is fresh when the insects arrive.",
        },
        {
          term: "Where the nozzles go",
          detail: "Nozzles are aimed at the undersides of foliage and at shaded resting sites, not across open space. A system that mists the air is treating the wrong surface.",
        },
        {
          term: "Water source and breeding",
          detail: "The system removes adults from the property, but standing water still breeds them. Draining or treating the site's own water features is part of the design, not an optional extra.",
        },
        {
          term: "Regulatory status",
          detail: "Permitted actives and application rates differ by country and sometimes by municipality. Confirm the local registration before specifying a chemical, because it constrains the whole design.",
        },
      ],
    },
    es: {
      title: "Cómo funciona el control de mosquitos por nebulización",
      body: "El sistema no repele mosquitos: interrumpe su ciclo de cría y reposo con dosis muy bajas, y por eso el calendario importa tanto como el equipo.",
      items: [
        {
          term: "Dosis, no niebla",
          detail: "El principio activo se aplica a una fracción de la tasa usada en nebulización masiva. Basta para afectar a los insectos que reposan en la vegetación y no se nota en la terraza.",
        },
        {
          term: "El horario sigue al insecto",
          detail: "La mayoría de las especies que pican están activas al amanecer y al anochecer. Ciclos cortos en esas ventanas usan una fracción del producto y funcionan mejor.",
        },
        {
          term: "Dónde van las boquillas",
          detail: "Las boquillas apuntan al envés del follaje y a los refugios sombreados, no al espacio abierto. Un sistema que nebuliza el aire está tratando la superficie equivocada.",
        },
        {
          term: "Agua y criaderos",
          detail: "El sistema retira adultos, pero el agua estancada sigue criando. Drenar o tratar las láminas de agua de la propia finca forma parte del diseño, no es un extra.",
        },
        {
          term: "Situación regulatoria",
          detail: "Los principios activos y las dosis permitidas varían por país y a veces por municipio. Confirme el registro local antes de especificar el producto: condiciona todo el diseño.",
        },
      ],
    },
    fr: {
      title: "Comment fonctionne la lutte anti-moustiques par brumisation",
      body: "Le système ne repousse pas les moustiques : il interrompt leur cycle de reproduction et de repos à très faible dose, et c'est pourquoi le calendrier compte autant que le matériel.",
      items: [
        {
          term: "Une dose, pas un brouillard",
          detail: "La matière active est diffusée à une fraction du débit utilisé en nébulisation. Assez pour atteindre les insectes au repos dans le feuillage, pas assez pour être perceptible en terrasse.",
        },
        {
          term: "Le timing suit l'insecte",
          detail: "La plupart des espèces piqueuses sont actives à l'aube et au crépuscule. Des cycles courts sur ces fenêtres consomment une fraction du produit et marchent mieux.",
        },
        {
          term: "Où vont les buses",
          detail: "Les buses visent le dessous du feuillage et les abris ombragés, pas l'espace ouvert. Un système qui brumise l'air traite la mauvaise surface.",
        },
        {
          term: "Eau et gîtes larvaires",
          detail: "Le système retire les adultes, mais l'eau stagnante continue de les produire. Drainer ou traiter les points d'eau du site fait partie de la conception, ce n'est pas une option.",
        },
        {
          term: "Statut réglementaire",
          detail: "Les matières actives autorisées et les doses varient selon le pays et parfois la commune. Vérifiez l'homologation locale avant de spécifier : elle contraint tout le projet.",
        },
      ],
    },
    ar: {
      title: "كيف يعمل مكافحة البعوض بالرذاذ",
      body: "النظام لا يطرد البعوض، بل يقطع دورة تكاثره واستراحته بجرعة منخفضة جدًا، ولهذا فإن الجدول الزمني لا يقل أهمية عن العتاد.",
      items: [
        {
          term: "جرعة لا ضباب",
          detail: "تُطلق المادة الفعالة بجزء صغير من المعدل المستخدم في التضبيب. يكفي للتأثير في الحشرات المستريحة في الأوراق ولا يُلاحظ على التراس.",
        },
        {
          term: "التوقيت يتبع الحشرة",
          detail: "معظم الأنواع اللاسعة تنشط عند الفجر والغروب. الدورات القصيرة في هذين الوقتين تستهلك جزءًا صغيرًا من المادة وتعمل أفضل.",
        },
        {
          term: "أين توضع الفوهات",
          detail: "تُوجَّه الفوهات إلى أسفل الأوراق وإلى مواقع الاستراحة المظللة لا إلى الفضاء المفتوح. النظام الذي يرشّ الهواء يعالج السطح الخطأ.",
        },
        {
          term: "الماء ومواقع التكاثر",
          detail: "النظام يزيل الحشرات البالغة، لكن الماء الراكد يظل يولّدها. تصريف أو معالجة المسطحات المائية في الموقع جزء من التصميم لا إضافة اختيارية.",
        },
        {
          term: "الوضع التنظيمي",
          detail: "تختلف المواد الفعالة المسموحة والمعدلات بين الدول وأحيانًا بين البلديات. تحقق من التسجيل المحلي قبل تحديد المادة لأنه يقيّد التصميم كله.",
        },
      ],
    },
  },

  "complete-systems": {
    en: {
      title: "What a Complete System Includes",
      body: "A complete system is specified as one package so the pump, nozzles, filtration and controller are matched to each other. Buying the parts separately usually costs more in the end.",
      items: [
        {
          term: "Sized to the space, not to a catalogue",
          detail: "Coverage depends on nozzle height, wind exposure and how much of the area actually needs cooling. Two sites of the same area can need very different systems.",
        },
        {
          term: "Balanced against the water supply",
          detail: "The pump's flow and pressure have to be supportable by the site's supply and drainage. A system that outruns its water supply runs dry and destroys its own pump.",
        },
        {
          term: "Controls included",
          detail: "A package without a controller is a package that will be run by hand and left on. Weather-based scheduling is the difference between a system that saves money and one that does not.",
        },
        {
          term: "Installation scope",
          detail: "Confirm what is supplied and what the site provides: pipework, mounting structure, electrical supply and drainage. Most disputes at commissioning are about this line of the quote.",
        },
        {
          term: "Commissioning and handover",
          detail: "Pressure at the furthest nozzle, flow verification and a walkthrough of the controller should all be documented at handover, not discovered in the first hot week.",
        },
      ],
    },
    es: {
      title: "Qué incluye un sistema completo",
      body: "Un sistema completo se especifica como un paquete para que bomba, boquillas, filtración y controlador encajen entre sí. Comprar las piezas por separado suele salir más caro.",
      items: [
        {
          term: "Dimensionado al espacio, no al catálogo",
          detail: "La cobertura depende de la altura de boquilla, la exposición al viento y de qué parte del área necesita realmente enfriarse. Dos sitios iguales pueden necesitar sistemas distintos.",
        },
        {
          term: "Equilibrado con el suministro de agua",
          detail: "El caudal y la presión de la bomba deben ser sostenibles por el suministro y el drenaje del sitio. Un sistema que supera su suministro se queda en seco y destruye su propia bomba.",
        },
        {
          term: "Control incluido",
          detail: "Un paquete sin controlador es un paquete que se manejará a mano y se quedará encendido. La programación por clima separa un sistema que ahorra de uno que no.",
        },
        {
          term: "Alcance de instalación",
          detail: "Confirme qué se suministra y qué aporta la obra: tubería, estructura de montaje, alimentación eléctrica y drenaje. Casi todas las disputas en la puesta en marcha son sobre esta línea.",
        },
        {
          term: "Puesta en marcha y entrega",
          detail: "Presión en la boquilla más lejana, verificación de caudal y una explicación del controlador deberían documentarse en la entrega, no descubrirse en la primera semana de calor.",
        },
      ],
    },
    fr: {
      title: "Ce que comprend un système complet",
      body: "Un système complet se spécifie comme un ensemble pour que pompe, buses, filtration et contrôleur soient accordés. Acheter les pièces séparément coûte généralement plus cher au final.",
      items: [
        {
          term: "Dimensionné pour l'espace, pas pour un catalogue",
          detail: "La couverture dépend de la hauteur des buses, de l'exposition au vent et de la part de la surface qui a réellement besoin d'être refroidie. Deux sites de même surface peuvent différer.",
        },
        {
          term: "Équilibré avec l'alimentation en eau",
          detail: "Le débit et la pression de la pompe doivent être supportables par l'alimentation et l'évacuation du site. Un système qui dépasse sa ressource tourne à sec et détruit sa pompe.",
        },
        {
          term: "Régulation incluse",
          detail: "Un ensemble sans contrôleur sera piloté à la main et laissé allumé. La programmation météo fait la différence entre un système qui économise et un qui ne le fait pas.",
        },
        {
          term: "Périmètre d'installation",
          detail: "Confirmez ce qui est fourni et ce que le site apporte : tuyauterie, structure de fixation, alimentation électrique et évacuation. La plupart des litiges à la mise en service portent sur cette ligne.",
        },
        {
          term: "Mise en service et réception",
          detail: "Pression à la buse la plus éloignée, vérification du débit et prise en main du contrôleur doivent être documentées à la réception, pas découvertes la première semaine de chaleur.",
        },
      ],
    },
    ar: {
      title: "ماذا يشمل النظام الكامل",
      body: "يُحدَّد النظام الكامل كحزمة واحدة لتتوافق المضخة والفوهات والترشيح ووحدة التحكم مع بعضها. شراء القطع منفصلة يكلف أكثر في النهاية عادة.",
      items: [
        {
          term: "بمقاس المساحة لا الكتالوج",
          detail: "تعتمد التغطية على ارتفاع الفوهة والتعرّض للرياح وعلى أي جزء من المساحة يحتاج التبريد فعلًا. موقعان بالمساحة نفسها قد يحتاجان نظامين مختلفين.",
        },
        {
          term: "متوازن مع مصدر الماء",
          detail: "يجب أن يتحمل مصدر الماء والصرف في الموقع تدفق المضخة وضغطها. النظام الذي يتجاوز مصدره يجف ويدمّر مضخته.",
        },
        {
          term: "التحكم ضمن الحزمة",
          detail: "حزمة بلا وحدة تحكم ستُشغَّل يدويًا وتُترك تعمل. الجدولة المرتبطة بالطقس هي الفرق بين نظام يوفّر وآخر لا يوفّر.",
        },
        {
          term: "نطاق التركيب",
          detail: "أكّد ما يُورَّد وما يوفره الموقع: الأنابيب وهيكل التثبيت والتغذية الكهربائية والصرف. معظم الخلافات عند التشغيل تدور حول هذا البند.",
        },
        {
          term: "التشغيل والتسليم",
          detail: "الضغط عند أبعد فوهة والتحقق من التدفق وشرح وحدة التحكم يجب توثيقها عند التسليم لا اكتشافها في أول أسبوع حار.",
        },
      ],
    },
  },

  factory: {
    en: {
      title: "How an Order Moves Through the Plant",
      body: "The sequence is the same for a single pump unit or a multi-zone project, which is why a mixed order can ship on one date.",
      items: [
        { term: "Drawing release", detail: "Approved drawings go to the floor with a material schedule. Nothing is machined before sign-off, because a change at this point is free and a change after is not." },
        { term: "Machining and fabrication", detail: "Pump manifolds, brackets and enclosures are cut and welded against the schedule. Stainless parts are segregated from mild steel through the whole route to prevent contamination." },
        { term: "Assembly and pressure test", detail: "Every unit is assembled, then run at rated pressure before it leaves the line. A pump that leaks at test never reaches a crate, which is cheaper than finding it on site." },
        { term: "Run-in and electrical test", detail: "Continuous run-in under load catches seal and control faults that a short pressure test cannot. Electrical safety is verified against the destination market's standard, not a single global one." },
        { term: "Crating and documentation", detail: "Packed with the test record, wiring diagram and manual for the configured unit. Consumables are listed so the first service does not wait on a parts enquiry." },
      ],
    },
    es: {
      title: "Cómo avanza un pedido por la planta",
      body: "La secuencia es la misma para una sola bomba o un proyecto multizona, y por eso un pedido mixto puede salir en una sola fecha.",
      items: [
        { term: "Liberación de planos", detail: "Los planos aprobados pasan a planta con lista de materiales. Nada se mecaniza antes de la firma, porque cambiar aquí es gratis y después no." },
        { term: "Mecanizado y fabricación", detail: "Colectores, soportes y armarios se cortan y sueldan según la lista. Las piezas de acero inoxidable se separan del acero al carbono en todo el recorrido." },
        { term: "Montaje y prueba de presión", detail: "Cada unidad se monta y se prueba a presión nominal antes de salir de línea. Una bomba que fuga en la prueba nunca llega a la caja." },
        { term: "Rodaje y prueba eléctrica", detail: "El rodaje continuo bajo carga detecta fallos de sellado y control que una prueba corta no ve. La seguridad eléctrica se verifica según la norma del mercado de destino." },
        { term: "Embalaje y documentación", detail: "Se embala con el registro de pruebas, el esquema eléctrico y el manual de la unidad configurada, y se listan los consumibles." },
      ],
    },
    fr: {
      title: "Le parcours d'une commande dans l'usine",
      body: "La séquence est la même pour une pompe seule ou un projet multizone, et c'est pourquoi une commande mixte peut partir à une seule date.",
      items: [
        { term: "Diffusion des plans", detail: "Les plans approuvés partent en atelier avec une nomenclature. Rien n'est usiné avant signature : un changement à ce stade est gratuit, après il ne l'est plus." },
        { term: "Usinage et fabrication", detail: "Collecteurs, supports et coffrets sont découpés et soudés selon la nomenclature. Les pièces inox sont séparées de l'acier ordinaire sur tout le parcours." },
        { term: "Assemblage et essai de pression", detail: "Chaque unité est assemblée puis éprouvée à la pression nominale avant de quitter la ligne. Une pompe qui fuit à l'essai n'arrive jamais en caisse." },
        { term: "Rodage et essai électrique", detail: "Un rodage continu en charge révèle les défauts d'étanchéité et de régulation qu'un essai court ne voit pas. La sécurité électrique suit la norme du marché de destination." },
        { term: "Emballage et documentation", detail: "Expédié avec le relevé d'essai, le schéma de câblage et la notice de l'unité configurée, et la liste des consommables." },
      ],
    },
    ar: {
      title: "كيف ينتقل الطلب عبر المصنع",
      body: "التسلسل واحد لمضخة واحدة أو لمشروع متعدد المناطق، ولهذا يمكن شحن طلب مختلط في تاريخ واحد.",
      items: [
        { term: "إصدار المخططات", detail: "تنتقل المخططات المعتمدة إلى الأرضية مع جدول مواد. لا يُشغَّل شيء قبل التوقيع، فالتغيير هنا مجاني وبعده ليس كذلك." },
        { term: "التشغيل والتصنيع", detail: "تُقطع المشعبات والحوامل والحاويات وتُلحم وفق الجدول. تُفصل قطع الفولاذ المقاوم للصدأ عن الفولاذ العادي في المسار كله." },
        { term: "التجميع واختبار الضغط", detail: "تُجمَّع كل وحدة ثم تُختبر عند الضغط المقنن قبل مغادرة الخط. المضخة التي تسرّب في الاختبار لا تصل إلى الصندوق." },
        { term: "التشغيل التجريبي والاختبار الكهربائي", detail: "التشغيل المستمر تحت الحمل يكشف عيوب الحشوات والتحكم التي لا يكشفها اختبار قصير. تُتحقق السلامة الكهربائية وفق معيار سوق الوجهة." },
        { term: "التغليف والوثائق", detail: "تُعبَّأ مع سجل الاختبار ومخطط الأسلاك ودليل الوحدة المهيّأة، وتُدرج المواد الاستهلاكية." },
      ],
    },
  },

  applications: {
    en: {
      title: "Choosing the Right Application Design",
      body: "The same hardware serves very different purposes depending on how it is configured. These four questions separate a cooling scheme from a dust scheme before any equipment is chosen.",
      items: [
        { term: "What the air has to do", detail: "Cool people, suppress dust, raise humidity or keep insects away. Each wants a different droplet size, and droplet size is set by nozzle and pressure, not by the pump alone." },
        { term: "Whether surfaces may get wet", detail: "A restaurant terrace and a livestock shed tolerate very different amounts of moisture. This single answer decides the nozzle class more often than the climate does." },
        { term: "Open or enclosed space", detail: "An open yard loses mist to wind; a covered area keeps it and can become over-humid. Air movement is part of the design, not an afterthought." },
        { term: "Duty cycle", detail: "Eight hours on a terrace and twenty-four hours in an industrial shed are different pumps and different service intervals. Specify the hours, not just the flow." },
        { term: "Who operates it", detail: "A system run by facilities staff needs a controller and clear alarms. One run by a seasonal team needs a simpler interface and fewer settings to get wrong." },
      ],
    },
    es: {
      title: "Elegir el diseño de aplicación correcto",
      body: "El mismo equipo sirve para fines muy distintos según cómo se configure. Estas cuatro preguntas separan un esquema de enfriamiento de uno de supresión de polvo antes de elegir nada.",
      items: [
        { term: "Qué debe hacer el aire", detail: "Enfriar personas, suprimir polvo, elevar la humedad o alejar insectos. Cada objetivo pide un tamaño de gota distinto, y eso lo fijan boquilla y presión." },
        { term: "Si las superficies pueden mojarse", detail: "Una terraza de restaurante y una nave ganadera toleran niveles de humedad muy distintos. Esta respuesta decide la clase de boquilla más que el clima." },
        { term: "Espacio abierto o cerrado", detail: "Un patio abierto pierde la niebla por el viento; una zona cubierta la retiene y puede volverse demasiado húmeda. El movimiento de aire es parte del diseño." },
        { term: "Régimen de trabajo", detail: "Ocho horas en una terraza y veinticuatro en una nave industrial son bombas y mantenimientos distintos. Especifique las horas, no solo el caudal." },
        { term: "Quién lo opera", detail: "Un sistema manejado por mantenimiento necesita controlador y alarmas claras. Uno manejado por personal de temporada necesita una interfaz más simple." },
      ],
    },
    fr: {
      title: "Choisir la bonne conception d'application",
      body: "Le même matériel sert des objectifs très différents selon sa configuration. Ces quatre questions séparent un projet de refroidissement d'un projet d'abattage des poussières.",
      items: [
        { term: "Ce que l'air doit faire", detail: "Rafraîchir des personnes, abattre la poussière, monter l'humidité ou éloigner les insectes. Chaque objectif veut une taille de goutte différente, fixée par la buse et la pression." },
        { term: "Si les surfaces peuvent être mouillées", detail: "Une terrasse de restaurant et un bâtiment d'élevage tolèrent des niveaux d'humidité très différents. Cette réponse décide de la classe de buse plus que le climat." },
        { term: "Espace ouvert ou fermé", detail: "Une cour ouverte perd la brume au vent ; une zone couverte la garde et peut devenir trop humide. Le mouvement d'air fait partie de la conception." },
        { term: "Cycle de service", detail: "Huit heures en terrasse et vingt-quatre dans un bâtiment industriel, ce sont d'autres pompes et d'autres intervalles. Spécifiez les heures, pas seulement le débit." },
        { term: "Qui l'exploite", detail: "Un système piloté par la maintenance demande un contrôleur et des alarmes claires. Un système saisonnier demande une interface plus simple." },
      ],
    },
    ar: {
      title: "اختيار تصميم التطبيق المناسب",
      body: "العتاد نفسه يخدم أغراضًا مختلفة جدًا حسب تهيئته. أربعة أسئلة تفصل نظام التبريد عن نظام كبح الغبار قبل اختيار أي معدات.",
      items: [
        { term: "ما المطلوب من الهواء", detail: "تبريد الأشخاص أو كبح الغبار أو رفع الرطوبة أو إبعاد الحشرات. كل هدف يطلب حجم قطرة مختلفًا، ويحدده الفوهة والضغط لا المضخة وحدها." },
        { term: "هل يجوز بلل الأسطح", detail: "تراس مطعم وعنبر مواشٍ يتحملان رطوبة مختلفة جدًا. هذه الإجابة تحدد فئة الفوهة أكثر من المناخ." },
        { term: "مساحة مفتوحة أم مغلقة", detail: "الساحة المفتوحة تفقد الرذاذ بالريح، والمغلقة تحتفظ به وقد تزيد الرطوبة. حركة الهواء جزء من التصميم لا فكرة لاحقة." },
        { term: "دورة التشغيل", detail: "ثماني ساعات على تراس وأربع وعشرون في عنبر صناعي تعني مضخات وفترات صيانة مختلفة. حدّد الساعات لا التدفق فقط." },
        { term: "من يشغّله", detail: "نظام يديره فريق صيانة يحتاج وحدة تحكم وإنذارات واضحة. ونظام يديره فريق موسمي يحتاج واجهة أبسط وإعدادات أقل." },
      ],
    },
  },

  problems: {
    en: {
      title: "Matching a Fix to the Problem",
      body: "Most outdoor comfort complaints have a specific physical cause, and the fix follows from it. Treating the symptom usually means buying the wrong system.",
      items: [
        { term: "Heat that builds after midday", detail: "Surfaces store heat and release it in the afternoon, so air temperature keeps rising after peak sun. Misting works here because it acts on the air, not on the surface." },
        { term: "Dust that will not settle", detail: "Fine dust is held up by air movement. Water at 30-50 microns knocks it down; the 10-micron mist used for cooling will not, which is why dust and cooling systems are specified differently." },
        { term: "Humidity that is already high", detail: "Evaporative cooling stops working once the air is near saturation. In a humid climate the honest answer may be fans and shade rather than mist, and we will say so." },
        { term: "Insects at dusk", detail: "This is a dosing problem, not a cooling one. Nozzles aimed at foliage and resting sites, on a dawn/dusk schedule, work; nozzles aimed across open space do not." },
        { term: "Wet floors and slippery surfaces", detail: "Almost always a droplet-size or spacing error rather than too much water. Correcting the nozzle and the height fixes it without reducing the cooling output." },
      ],
    },
    es: {
      title: "Ajustar la solución al problema",
      body: "Casi todas las quejas de confort exterior tienen una causa física concreta, y la solución se deduce de ella. Tratar el síntoma suele significar comprar el sistema equivocado.",
      items: [
        { term: "Calor que aumenta después del mediodía", detail: "Las superficies acumulan calor y lo liberan por la tarde, así que la temperatura sigue subiendo tras el pico solar. La nebulización actúa sobre el aire, no sobre la superficie." },
        { term: "Polvo que no se posa", detail: "El polvo fino lo sostiene el movimiento del aire. El agua a 30-50 micras lo abate; la niebla de 10 micras para enfriar no, por eso se especifican distinto." },
        { term: "Humedad ya elevada", detail: "El enfriamiento evaporativo deja de funcionar cerca de la saturación. En clima húmedo la respuesta honesta pueden ser ventiladores y sombra, y lo diremos." },
        { term: "Insectos al anochecer", detail: "Es un problema de dosificación, no de frío. Boquillas dirigidas al follaje y a los refugios, con horario de amanecer y anochecer, funcionan; las que riegan el aire abierto no." },
        { term: "Suelos mojados y resbaladizos", detail: "Casi siempre es un error de tamaño de gota o de separación, no exceso de agua. Corregir boquilla y altura lo resuelve sin reducir el enfriamiento." },
      ],
    },
    fr: {
      title: "Adapter la solution au problème",
      body: "La plupart des plaintes de confort extérieur ont une cause physique précise, et la solution en découle. Traiter le symptôme revient souvent à acheter le mauvais système.",
      items: [
        { term: "Chaleur qui monte après midi", detail: "Les surfaces stockent la chaleur et la restituent l'après-midi : la température continue de monter après le pic solaire. La brumisation agit sur l'air, pas sur la surface." },
        { term: "Poussière qui ne retombe pas", detail: "La poussière fine est portée par le mouvement d'air. Une eau à 30-50 microns la fait tomber ; la brume à 10 microns du refroidissement non, d'où deux conceptions distinctes." },
        { term: "Humidité déjà élevée", detail: "Le refroidissement évaporatif s'arrête près de la saturation. En climat humide, la réponse honnête est parfois ventilateurs et ombre, et nous le dirons." },
        { term: "Insectes au crépuscule", detail: "C'est un problème de dosage, pas de froid. Des buses visant le feuillage et les abris, sur un cycle aube/crépuscule, fonctionnent ; celles qui brumisent l'air non." },
        { term: "Sols mouillés et glissants", detail: "Presque toujours une erreur de taille de goutte ou d'espacement, pas un excès d'eau. Corriger la buse et la hauteur règle le problème sans réduire le refroidissement." },
      ],
    },
    ar: {
      title: "مطابقة الحل مع المشكلة",
      body: "لمعظم شكاوى الراحة الخارجية سبب فيزيائي محدد، والحل يُشتق منه. معالجة العَرَض غالبًا تعني شراء النظام الخطأ.",
      items: [
        { term: "حرارة تتراكم بعد الظهر", detail: "تخزن الأسطح الحرارة وتطلقها بعد الظهر، فتواصل حرارة الهواء ارتفاعها بعد ذروة الشمس. الرذاذ يعمل هنا لأنه يؤثر في الهواء لا السطح." },
        { term: "غبار لا يستقر", detail: "الغبار الناعم تحمله حركة الهواء. الماء عند 30-50 ميكرون يُسقطه، ورذاذ 10 ميكرون المخصص للتبريد لا يفعل، ولهذا يُحدَّدان بشكل مختلف." },
        { term: "رطوبة مرتفعة أصلًا", detail: "يتوقف التبريد التبخيري قرب التشبع. في المناخ الرطب قد تكون الإجابة الصادقة مراوح وظلًا لا رذاذًا، وسنقول ذلك." },
        { term: "حشرات عند الغسق", detail: "المسألة جرعة لا تبريد. فوهات موجهة إلى الأوراق ومواقع الاستراحة بجدول فجر/غسق تعمل، أما التي ترشّ الفضاء المفتوح فلا." },
        { term: "أرضيات مبتلة وزَلِقة", detail: "غالبًا خطأ في حجم القطرة أو التباعد لا ماء زائد. تصحيح الفوهة والارتفاع يحل المشكلة دون تقليل التبريد." },
      ],
    },
  },

  quality: {
    en: {
      title: "What Quality Control Actually Checks",
      body: "A quality page is only credible if it names the tests. These are the five that run on every production batch, and what each one is capable of catching.",
      items: [
        { term: "Pressure and leak test", detail: "Every pump is run at rated pressure before packing. Catches seal defects, weld porosity and assembly errors that would otherwise appear in the first week of use." },
        { term: "Flow verification", detail: "Nozzles are sampled for flow rate at a set pressure. A nozzle outside tolerance changes the spray pattern and the cooling output across the whole zone it serves." },
        { term: "Continuous run-in", detail: "Units run under load for an extended period. This is the test that catches intermittent control faults, which a short bench check passes and a customer does not." },
        { term: "Material verification", detail: "Incoming stainless is checked for grade, and polymer parts for composition. Substitution is the most common cause of premature corrosion in this category." },
        { term: "Packaging and documentation audit", detail: "The unit, the test record and the manual are checked against the order line. Most commissioning disputes are documentation disputes, and this is where they are prevented." },
      ],
    },
    es: {
      title: "Qué comprueba realmente el control de calidad",
      body: "Una página de calidad solo es creíble si nombra los ensayos. Estos son los cinco que se aplican a cada lote, y qué puede detectar cada uno.",
      items: [
        { term: "Prueba de presión y fugas", detail: "Cada bomba se prueba a presión nominal antes del embalaje. Detecta defectos de sellado, porosidad en soldadura y errores de montaje que aparecerían en la primera semana." },
        { term: "Verificación de caudal", detail: "Se muestrean boquillas a presión fija. Una boquilla fuera de tolerancia cambia el abanico y el rendimiento de toda la zona que alimenta." },
        { term: "Rodaje continuo", detail: "Las unidades funcionan bajo carga durante un periodo prolongado. Es el ensayo que detecta fallos intermitentes de control que una prueba corta no ve." },
        { term: "Verificación de materiales", detail: "Se comprueba la calidad del acero inoxidable entrante y la composición de las piezas poliméricas. La sustitución es la causa más común de corrosión prematura." },
        { term: "Auditoría de embalaje y documentación", detail: "Se contrastan unidad, registro de pruebas y manual contra la línea del pedido. Casi todas las disputas de puesta en marcha son documentales." },
      ],
    },
    fr: {
      title: "Ce que le contrôle qualité vérifie réellement",
      body: "Une page qualité n'est crédible que si elle nomme les essais. Voici les cinq appliqués à chaque lot, et ce que chacun peut détecter.",
      items: [
        { term: "Essai de pression et d'étanchéité", detail: "Chaque pompe est éprouvée à la pression nominale avant emballage. Cela détecte les défauts de joint, la porosité de soudure et les erreurs de montage." },
        { term: "Vérification du débit", detail: "Les buses sont échantillonnées à pression fixe. Une buse hors tolérance change le jet et le rendement de toute la zone qu'elle alimente." },
        { term: "Rodage continu", detail: "Les unités tournent en charge pendant une période prolongée. C'est l'essai qui révèle les défauts de régulation intermittents qu'un contrôle court laisse passer." },
        { term: "Vérification des matériaux", detail: "La nuance de l'inox entrant et la composition des pièces polymères sont contrôlées. La substitution est la première cause de corrosion prématurée." },
        { term: "Audit emballage et documentation", detail: "L'unité, le relevé d'essai et la notice sont confrontés à la ligne de commande. La plupart des litiges de mise en service sont documentaires." },
      ],
    },
    ar: {
      title: "ما يفحصه ضبط الجودة فعليًا",
      body: "صفحة الجودة لا تكون مقنعة إلا إذا ذكرت الاختبارات. هذه خمسة تُطبَّق على كل دفعة وما يستطيع كل منها كشفه.",
      items: [
        { term: "اختبار الضغط والتسرب", detail: "تُختبر كل مضخة عند الضغط المقنن قبل التغليف. يكشف عيوب الحشوات ومسامية اللحام وأخطاء التجميع التي كانت ستظهر في الأسبوع الأول." },
        { term: "التحقق من التدفق", detail: "تُؤخذ عينات فوهات عند ضغط ثابت. الفوهة الخارجة عن التفاوت تغيّر شكل الرش وأداء المنطقة كلها التي تخدمها." },
        { term: "التشغيل المستمر", detail: "تعمل الوحدات تحت الحمل مدة ممتدة. هذا الاختبار يكشف أعطال التحكم المتقطعة التي يمرّرها فحص قصير." },
        { term: "التحقق من المواد", detail: "تُفحص درجة الفولاذ المقاوم للصدأ الوارد وتركيب القطع البوليمرية. الاستبدال هو أكثر أسباب التآكل المبكر شيوعًا." },
        { term: "تدقيق التغليف والوثائق", detail: "تُطابق الوحدة وسجل الاختبار والدليل مع بند الطلب. معظم خلافات التشغيل خلافات وثائقية، وهنا تُمنع." },
      ],
    },
  },

  certificates: {
    en: {
      title: "Reading a Certificate",
      body: "A certificate is only useful if it names the batch, the standard and the test house. These are the four things to check before accepting one.",
      items: [
        { term: "Which batch it covers", detail: "A generic product certificate says nothing about the units in your crate. Ask for the batch number on the certificate to match the label on the shipment." },
        { term: "The standard, not the claim", detail: "A standard number can be checked against the test house's report. A marketing claim such as 'food-grade' or 'industrial-grade' cannot, and usually should not be relied on." },
        { term: "Who issued it", detail: "Third-party laboratories carry more weight with inspectors than in-house reports. Both are legitimate, but only one is independent, and specifications often require the second." },
        { term: "What it does not cover", detail: "Certificates cover components, not installed assemblies. Local authorities sometimes require the assembly rating, which is assessed on site and cannot be supplied in advance." },
        { term: "Validity and re-testing", detail: "Certificates have issue dates and sometimes expiry. Confirm the certificate post-dates the material batch you are buying, not just the product launch." },
      ],
    },
    es: {
      title: "Cómo leer un certificado",
      body: "Un certificado solo sirve si nombra el lote, la norma y el laboratorio. Estas son las cuatro cosas que comprobar antes de aceptarlo.",
      items: [
        { term: "Qué lote cubre", detail: "Un certificado genérico de producto no dice nada de las unidades de su caja. Pida que el número de lote del certificado coincida con la etiqueta del envío." },
        { term: "La norma, no la afirmación", detail: "Un número de norma se puede contrastar con el informe del laboratorio. Una afirmación comercial como «grado alimentario» no, y no conviene fiarse de ella." },
        { term: "Quién lo emitió", detail: "Los laboratorios externos pesan más ante un inspector que los informes internos. Ambos son legítimos, pero solo uno es independiente." },
        { term: "Qué no cubre", detail: "Los certificados cubren componentes, no conjuntos instalados. Las autoridades locales a veces exigen la clasificación del conjunto, que se evalúa en obra." },
        { term: "Vigencia y reensayo", detail: "Los certificados llevan fecha de emisión y a veces de caducidad. Confirme que el certificado es posterior al lote de material que compra." },
      ],
    },
    fr: {
      title: "Lire un certificat",
      body: "Un certificat n'est utile que s'il nomme le lot, la norme et le laboratoire. Voici les quatre points à vérifier avant de l'accepter.",
      items: [
        { term: "Quel lot il couvre", detail: "Un certificat générique de produit ne dit rien des unités de votre caisse. Demandez que le numéro de lot du certificat corresponde à l'étiquette de l'expédition." },
        { term: "La norme, pas l'allégation", detail: "Un numéro de norme se vérifie auprès du rapport du laboratoire. Une allégation commerciale comme « qualité alimentaire » ne se vérifie pas." },
        { term: "Qui l'a délivré", detail: "Un laboratoire tiers pèse davantage auprès d'un inspecteur qu'un rapport interne. Les deux sont légitimes, un seul est indépendant." },
        { term: "Ce qu'il ne couvre pas", detail: "Les certificats couvrent des composants, pas des ensembles installés. Les autorités demandent parfois la classification de l'ensemble, évaluée sur site." },
        { term: "Validité et ré-essais", detail: "Les certificats portent une date d'émission et parfois d'expiration. Vérifiez qu'il est postérieur au lot de matière acheté." },
      ],
    },
    ar: {
      title: "قراءة الشهادة",
      body: "الشهادة لا تنفع إلا إذا ذكرت الدفعة والمعيار والمختبر. هذه أربعة أمور يجب التحقق منها قبل قبولها.",
      items: [
        { term: "أي دفعة تغطي", detail: "الشهادة العامة للمنتج لا تقول شيئًا عن الوحدات في صندوقك. اطلب أن يطابق رقم الدفعة على الشهادة الملصق على الشحنة." },
        { term: "المعيار لا الادعاء", detail: "رقم المعيار يمكن التحقق منه في تقرير المختبر. أما ادعاء تسويقي مثل «درجة غذائية» فلا يمكن، ولا يُعتمد عليه عادة." },
        { term: "من أصدرها", detail: "المختبرات الخارجية أثقل وزنًا عند المفتش من التقارير الداخلية. كلاهما مشروع لكن واحدًا فقط مستقل." },
        { term: "ما لا تغطيه", detail: "تغطي الشهادات المكوّنات لا المنظومات المركّبة. تطلب السلطات أحيانًا تصنيف المنظومة ويُقيَّم في الموقع." },
        { term: "الصلاحية وإعادة الاختبار", detail: "للشهادات تاريخ إصدار وأحيانًا انتهاء. تأكد أن تاريخها لاحق لدفعة المادة التي تشتريها." },
      ],
    },
  },

  contact: {
    en: {
      title: "What to Send With Your Enquiry",
      body: "A complete brief produces a firm proposal in one round rather than three. These six items are what our engineers need to size a system accurately.",
      items: [
        {
          term: "Area and layout",
          detail: "Square metres, a sketch or a site plan. Height of the mounting points matters as much as the floor area, because it sets the nozzle spacing and the throw.",
        },
        {
          term: "Climate and wind exposure",
          detail: "Coastal, desert or temperate, and whether the space is sheltered. Wind moves the mist, so an exposed terrace needs a different design from a courtyard.",
        },
        {
          term: "The goal, in order",
          detail: "Cooling, dust suppression, mosquito control or humidity. Most sites want two of these, and the priorities decide the droplet size and the nozzle selection.",
        },
        {
          term: "Water and power available",
          detail: "Supply pressure, flow rate and the electrical supply at the plant location. These constrain the pump more than the area does, and they are the most common surprise.",
        },
        {
          term: "Timeline and destination",
          detail: "Required-on-site date and delivery address. On engineered systems the lead time is real, and freight method follows from the date rather than from preference.",
        },
        {
          term: "Anything already specified",
          detail: "If a consultant has already fixed the pump model, the pipe material or a voltage, say so in the first message. Working to an existing specification is faster than proposing one and having it rejected later.",
        },
      ],
    },
    es: {
      title: "Qué enviar con su consulta",
      body: "Un brief completo produce una propuesta en firme en una sola ronda en lugar de tres. Estos seis datos son los que necesitan nuestros ingenieros para dimensionar el sistema.",
      items: [
        {
          term: "Superficie y distribución",
          detail: "Metros cuadrados, un croquis o un plano. La altura de los puntos de fijación importa tanto como la superficie, porque fija la separación y el alcance.",
        },
        {
          term: "Clima y exposición al viento",
          detail: "Costero, desértico o templado, y si el espacio está protegido. El viento desplaza la niebla, así que una terraza expuesta pide otro diseño que un patio.",
        },
        {
          term: "El objetivo, por orden",
          detail: "Enfriamiento, supresión de polvo, control de mosquitos o humedad. La mayoría de los sitios quieren dos, y las prioridades deciden el tamaño de gota y la boquilla.",
        },
        {
          term: "Agua y electricidad disponibles",
          detail: "Presión de suministro, caudal y alimentación eléctrica en el punto de instalación. Condicionan más la bomba que la superficie y son la sorpresa más habitual.",
        },
        {
          term: "Plazo y destino",
          detail: "Fecha requerida en obra y dirección de entrega. En sistemas de ingeniería el plazo es real, y el medio de transporte se deduce de la fecha.",
        },
        {
          term: "Lo que ya está especificado",
          detail: "Si un consultor ya fijó el modelo de bomba, el material de tubería o una tensión, dígalo en el primer mensaje. Trabajar sobre una especificación existente es más rápido que proponer una y que la rechacen después.",
        },
      ],
    },
    fr: {
      title: "Ce qu'il faut joindre à votre demande",
      body: "Un brief complet donne une proposition ferme en un seul tour plutôt qu'en trois. Ces six éléments sont ce dont nos ingénieurs ont besoin pour dimensionner le système.",
      items: [
        {
          term: "Surface et implantation",
          detail: "Mètres carrés, croquis ou plan. La hauteur des points de fixation compte autant que la surface, car elle fixe l'espacement et la portée des buses.",
        },
        {
          term: "Climat et exposition au vent",
          detail: "Littoral, désertique ou tempéré, et si l'espace est abrité. Le vent déplace la brume : une terrasse exposée demande un autre dessin qu'une cour.",
        },
        {
          term: "L'objectif, par ordre",
          detail: "Refroidissement, abattage des poussières, lutte anti-moustiques ou humidité. La plupart des sites en veulent deux, et les priorités décident de la taille des gouttes.",
        },
        {
          term: "Eau et électricité disponibles",
          detail: "Pression d'alimentation, débit et alimentation électrique au point d'installation. Ils contraignent la pompe plus que la surface, et sont la surprise la plus fréquente.",
        },
        {
          term: "Délai et destination",
          detail: "Date requise sur site et adresse de livraison. Sur des systèmes d'ingénierie le délai est réel, et le mode de fret découle de la date.",
        },
        {
          term: "Ce qui est déjà spécifié",
          detail: "Si un bureau d'études a déjà fixé le modèle de pompe, le matériau des tuyaux ou une tension, dites-le dès le premier message. Partir d'une spécification existante est plus rapide que d'en proposer une et de la voir refusée.",
        },
      ],
    },
    ar: {
      title: "ما ترسله مع استفسارك",
      body: "الملف الكامل يُنتج عرضًا نهائيًا في جولة واحدة بدل ثلاث. هذه العناصر الستة ما يحتاجه مهندسونا لتحديد حجم النظام بدقة.",
      items: [
        {
          term: "المساحة والتوزيع",
          detail: "الأمتار المربعة أو رسم أو مخطط موقع. ارتفاع نقاط التثبيت لا يقل أهمية عن المساحة لأنه يحدد تباعد الفوهات ومداها.",
        },
        {
          term: "المناخ والتعرّض للرياح",
          detail: "ساحلي أو صحراوي أو معتدل، وهل المساحة محمية. الريح تحرّك الرذاذ، فالتراس المكشوف يحتاج تصميمًا مختلفًا عن الفناء.",
        },
        {
          term: "الهدف بالترتيب",
          detail: "تبريد أو كبح غبار أو مكافحة بعوض أو رطوبة. معظم المواقع تريد اثنين، والأولويات تحدد حجم القطرة واختيار الفوهة.",
        },
        {
          term: "الماء والكهرباء المتاحان",
          detail: "ضغط التغذية والتدفق والتغذية الكهربائية عند نقطة التركيب. هذه تقيّد المضخة أكثر من المساحة، وهي المفاجأة الأكثر شيوعًا.",
        },
        {
          term: "الجدول والوجهة",
          detail: "التاريخ المطلوب في الموقع وعنوان التسليم. في الأنظمة الهندسية مدة التسليم حقيقية، وطريقة الشحن تُشتق من التاريخ.",
        },
        {
          term: "ما هو محدد مسبقًا",
          detail: "إذا كان استشاري المشروع قد حدد طراز المضخة أو مادة الأنابيب أو الجهد الكهربائي، فاذكر ذلك في الرسالة الأولى. العمل على مواصفة قائمة أسرع من اقتراح واحدة ثم رفضها لاحقًا.",
        },
      ],
    },
  },

  "datacenter-precooling": {
    en: {
      title: "Engineering Checklist for Data Center Adiabatic Pre-Cooling",
      body: "Air-cooled chillers lose up to 25% of cooling capacity and spike compressor kW during 40–50°C heatwaves. High-pressure adiabatic fogging solves peak head-pressure derating when five parameters are engineered correctly from day one.",
      items: [
        {
          term: "Water conductivity below 15 µS/cm",
          detail: "Municipal tap water leaves calcium scale on aluminum micro-channel condenser fins. Specify a dedicated RO demineralization skid with an inline conductivity divert interlock (< 10 ppm TDS).",
        },
        {
          term: "5–10 micron dry-evaporation standoff",
          detail: "At 70–100 bar with 0.10–0.15 mm ruby orifices, droplets evaporate within 400–600 mm upwind of the coil face so zero liquid water reaches the condenser fins.",
        },
        {
          term: "Zero dry-mode static pressure drop",
          detail: "Unlike cellulose evaporative pads that impose 35–80 Pa of year-round fan power penalty, open 316L nozzle manifolds leave airflow completely unobstructed outside summer peak hours.",
        },
        {
          term: "Psychrometric staging & BMS telemetry",
          detail: "Modulate nozzle banks in 25/50/75/100% steps against real-time dry-bulb and wet-bulb temperature, reporting status, pressure, and conductivity to DCIM via BACnet IP or Modbus TCP.",
        },
        {
          term: "Hygiene & ASHRAE 188 line management",
          detail: "Use closed permeate tanks, 254 nm UV-C disinfection, and automatic high-pressure drain solenoids so lines depressurize and purge immediately on shutdown with zero standing water.",
        },
      ],
    },
    ar: {
      title: "قائمة التحقق الهندسية للتبريد التبخيري المسبق لمراكز البيانات",
      body: "تفقد المبردات المبردة بالهواء ما يصل إلى 25% من سعتها ويرتفع استهلاك الضواغط في موجات الحر فوق 40 درجة مئوية. يحل الرذاذ الأديباتي عالي الضغط هذه المشكلة عند ضبط خمسة معايير هندسية بدقة.",
      items: [
        {
          term: "توصيل كهربائي للماء أقل من 15 µS/cm",
          detail: "تترك مياه البلدية ترسبات كلسية على زعانف المكثف المصنوعة من الألمنيوم. استخدم وحدة تناضح عكسي RO مع صمام تحويل فوري لضمان أملاح ذائبة أقل من 10 ppm.",
        },
        {
          term: "تبخر جاف بقطيرات 5–10 ميكرون",
          detail: "عند ضغط 70–100 بار وفوهات ياقوتية 0.10–0.15 مم تتبخر القطيرات بالكامل على مسافة 400–600 مم قبل ملف المكثف دون بلل الزعانف.",
        },
        {
          term: "هبوط ضغط هوائي صفري شتاءً",
          detail: "بخلاف الوسائد الورقية التي تضيف 35–80 باسكال مقاومة دائمة على المراوح طوال العام، تترك مشعبات 316L المفتوحة مسار الهواء حراً تماماً عند الإيقاف.",
        },
        {
          term: "تدرج سيكرومتري وتكامل مع BMS",
          detail: "تحكم بمراحل الفوهات (25/50/75/100%) حسب الحرارة الجافة والرطبة مع إرسال بيانات الضغط والتوصيل إلى DCIM عبر BACnet IP وModbus TCP.",
        },
        {
          term: "التعقيم وإدارة المياه وفق ASHRAE 188",
          detail: "اعتماد خزانات مغلقة وتعقيم UV-C 254 nm وصمامات تصريف آلي لتفريغ الخطوط فور التوقف ومنع ركود المياه.",
        },
      ],
    },
    es: {
      title: "Lista de Verificación para Pre-Enfriamiento Adiabático en Data Centers",
      body: "Los chillers enfriados por aire pierden hasta un 25 % de capacidad en olas de calor de 40–50 °C. La nebulización adiabática de alta presión elimina los disparos por alta presión cuando se especifican cinco parámetros clave.",
      items: [
        {
          term: "Conductividad inferior a 15 µS/cm",
          detail: "El agua municipal deposita cal en las aletas microcanal de aluminio. Especifique un skid de ósmosis RO con sensor de conductividad y válvula de desvío automática (< 10 ppm TDS).",
        },
        {
          term: "Evaporación seca de 5–10 micras",
          detail: "A 70–100 bar con orificios de rubí de 0.10–0.15 mm, las gotas se evaporan en 400–600 mm antes del condensador sin mojar las aletas.",
        },
        {
          term: "Cero pérdida de carga en modo seco",
          detail: "Frente a los paneles de celulosa (35–80 Pa todo el año), los colectores abiertos 316L no penalizan el consumo de los ventiladores en invierno.",
        },
        {
          term: "Etapas psicrométricas e integración BMS",
          detail: "Module los bancos de boquillas en pasos del 25/50/75/100 % según bulbo seco y húmedo, con telemetría BACnet IP y Modbus TCP hacia el DCIM.",
        },
        {
          term: "Higiene y purga conforme a ASHRAE 188",
          detail: "Combine depósito tampón cerrado, desinfección UV-C de 254 nm y electroválvulas de drenaje automático para evitar agua estancada.",
        },
      ],
    },
    fr: {
      title: "Points Clés d’Ingénierie pour le Pré-Refroidissement Adiabatique Data Center",
      body: "Les chillers à air perdent jusqu’à 25\u202f% de capacité lors des canicules à 40–50 °C. La brumisation haute pression sécurise la puissance frigorifique lorsque cinq paramètres clés sont maîtrisés.",
      items: [
        {
          term: "Conductivité d’eau inférieure à 15 µS/cm",
          detail: "L’eau de ville entartre les condenseurs micro-canaux en aluminium. Prévoyez un skid d’osmose inverse RO avec dérivation automatique sur sonde de conductivité (< 10 ppm TDS).",
        },
        {
          term: "Évaporation sèche 5–10 microns avant batterie",
          detail: "Entre 70 et 100 bar avec buses rubis 0,10–0,15 mm, le brouillard s’évapore dans les 400–600 mm en amont sans mouiller les ailettes.",
        },
        {
          term: "Zéro perte de charge aéraulique à sec",
          detail: "Contrairement aux médias cellulose (35–80 Pa toute l’année), les rampes inox 316L ouvertes n’imposent aucune surconsommation aux ventilateurs en hiver.",
        },
        {
          term: "Étagement psychrométrique et GTB / DCIM",
          detail: "Pilotez les rampes par paliers de 25/50/75/100\u202f% selon bulbe sec et bulbe humide avec remontée BACnet IP et Modbus TCP.",
        },
        {
          term: "Hygiène et purge selon ASHRAE 188",
          detail: "Associez cuve fermée, stérilisation UV-C 254 nm et électrovannes de vidange automatique afin d’éliminer toute eau stagnante.",
        },
      ],
    },
    pt: {
      title: "Checklist de Engenharia para Pré-Resfriamento Adiabático em Data Centers",
      body: "Chillers a ar perdem até 25% da capacidade em ondas de calor de 40–50 °C. A nebulização adiabática de alta pressão evita desarmes de alta pressão quando cinco critérios são corretamente especificados.",
      items: [
        {
          term: "Condutividade da água abaixo de 15 µS/cm",
          detail: "Água municipal gera incrustação calcária nas aletas microcanal de alumínio. Especifique osmose reversa RO com válvula de desvio por condutividade (< 10 ppm TDS).",
        },
        {
          term: "Evaporação seca de 5–10 mícrons",
          detail: "Entre 70 e 100 bar com bicos de rubi de 0,10–0,15 mm, as gotículas evaporam em 400–600 mm antes do condensador sem molhar as serpentinas.",
        },
        {
          term: "Zero perda de carga no modo seco",
          detail: "Ao contrário de painéis evaporativos de celulose (35–80 Pa o ano inteiro), coletores abertos 316L não penalizam os ventiladores no inverno.",
        },
        {
          term: "Estagiamento psicrométrico e BMS/DCIM",
          detail: "Module as rampas em degraus de 25/50/75/100% conforme bulbo seco e úmido, integrando alertas via BACnet IP e Modbus TCP.",
        },
        {
          term: "Higiene e purga alinhadas à ASHRAE 188",
          detail: "Utilize reservatório fechado, desinfecção UV-C 254 nm e solenoides de drenagem automática para eliminar água parada nas linhas.",
        },
      ],
    },
  },
};

/** Renders the supporting section for a route, or nothing if it has no guide. */
export default function RouteGuide({ route }: { route: keyof typeof GUIDES | string }) {
  const locale = useLocale();
  const guide = GUIDES[route]?.[locale] ?? GUIDES[route]?.en;
  if (!guide) return null;

  return (
    <section className="pb-20 bg-deep-950 section-auto-vis">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-white mb-4">{guide.title}</h2>
          <p className="text-gray-400 leading-relaxed mb-8">{guide.body}</p>
          <dl className="grid md:grid-cols-2 gap-5">
            {guide.items.map((item) => (
              <div key={item.term} className="glass-card-strong card-cq rounded-2xl p-6">
                <dt className="text-white font-semibold mb-2">{item.term}</dt>
                <dd className="text-gray-400 text-sm leading-relaxed">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
