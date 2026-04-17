const phases = [
  {
    id: 'escena',
    number: '01',
    title: 'La Escena',
    question: '¿Dónde y para quién construyes tu comunidad virtual de aprendizaje?',
    debateQuestion: '¿Cuánto cambia una buena decisión de diseño cuando el contexto es rural, intermitente o masivo?',
    provocativeQuestion: '¿Tu contexto facilita la comunidad o exige diseñarla con más cuidado y creatividad?',
    concept: 'Desde una mirada de mediación pedagógica, el contexto no es un dato periférico: condiciona el vínculo, la accesibilidad, el ritmo y el tipo de presencia docente que será posible sostener. Diseñar una CVA implica leer condiciones materiales, tiempos reales y cultura institucional.',
    caseText: 'Caso: una comunidad de formación docente continua con conectividad intermitente logra sostener intercambio profundo porque prioriza asincronía, consignas multimodales y síntesis semanales; cuando intenta migrar a una lógica de encuentros sincrónicos permanentes, cae la participación.',
    enableLimit: 'Esta decisión habilita anticipar ritmos, soportes y formas de acceso. También limita ciertas ambiciones si no existe conectividad estable, tiempo docente suficiente o cultura de participación previa.',
    debate: [
      { title: 'Mirada A: partir de lo ideal', text: 'Conviene imaginar primero la mejor comunidad posible y luego ajustar. Esto da horizonte y evita caer en diseños demasiado defensivos.' },
      { title: 'Mirada B: partir de lo real', text: 'El contexto debe ordenar el diseño desde el inicio. Ignorar condiciones reales produce pseudo-comunidades que dependen de recursos que no existen.' }
    ],
    choices: [
      { id: 'posgrado-pequeno', title: 'Posgrado con grupo pequeño', desc: 'Trayecto intensivo con 20-30 participantes, lectura profunda y debate sostenido.', tags: ['Alta interacción', 'Seguimiento posible'], strength: 'favorece mediación cercana y retroalimentación cuidada', risk: 'puede depender demasiado de la presencia docente', tension: 'profundidad vs sostenibilidad', recommendation: 'distribuir síntesis y co-moderación para no concentrar todo en la docencia' },
      { id: 'grado-mediano', title: 'Grado con grupo mediano', desc: 'Curso universitario de 40-80 estudiantes con ritmos desiguales y necesidades de estructura.', tags: ['Escalable', 'Heterogéneo'], strength: 'permite combinar estructura y participación multimodal', risk: 'silencios y desigualdad de voz', tension: 'organización vs flexibilidad', recommendation: 'crear pequeños núcleos de intercambio y consignas de baja barrera de entrada' },
      { id: 'fdc-rural', title: 'Formación docente en contexto rural / intermitente', desc: 'Conectividad desigual, tiempos acotados y necesidad de asincronía robusta.', tags: ['Accesibilidad', 'Contexto crítico'], strength: 'obliga a diseñar con criterio de inclusión real', risk: 'sobrecargar herramientas o pedir presencia imposible', tension: 'riqueza del ecosistema vs simplicidad', recommendation: 'priorizar pocos espacios claros, recursos livianos y trayectos asincrónicos significativos' },
      { id: 'comunidad-profesional', title: 'Comunidad profesional distribuida', desc: 'Red de colegas sin cursada formal, con alta autonomía y compromiso variable.', tags: ['Red', 'Autonomía'], strength: 'favorece circulación horizontal y producción compartida', risk: 'dispersión y baja continuidad', tension: 'apertura vs cohesión', recommendation: 'crear rituales de participación, memoria compartida y objetivos breves por ciclo' }
    ],
    compare: [
      { title: 'Grupo pequeño', bullets: ['Más feedback situado', 'Mayor posibilidad de diálogo profundo', 'Riesgo de sobredocencia'] },
      { title: 'Grupo mediano', bullets: ['Escalabilidad razonable', 'Necesita estructura clara', 'Requiere diversidad de formatos'] },
      { title: 'Contexto intermitente', bullets: ['La asincronía es central', 'Cada recurso debe justificar su peso técnico', 'Accesibilidad no negociable'] }
    ]
  },
  {
    id: 'proposito', number: '02', title: 'El Propósito', question: '¿Qué cambio quieres que suceda en esta comunidad?', debateQuestion: '¿Puede una misma CVA priorizar pertenencia, pensamiento crítico y producción colectiva sin diluirse?', provocativeQuestion: '¿Quieres una comunidad que acompañe, una que conecte o una que transforme?', concept: 'Litwin y Prieto Castillo permiten distinguir entre informar, mediar y producir sentido compartido. Una comunidad virtual no se define por la plataforma sino por la transformación que habilita.', caseText: 'Caso: una comunidad con excelentes materiales y poca interacción mejora el acceso, pero no logra construir pertenencia ni coautoría. Al redefinir su propósito hacia la producción colectiva, cambian las consignas y emerge otra calidad de intercambio.', enableLimit: 'Jerarquizar propósitos ayuda a ordenar decisiones de ecosistema, tiempos, evaluación y participación. También obliga a renunciar a promesas imposibles si todo se prioriza por igual.', debate: [
      { title: 'Mirada A: propósito amplio', text: 'Una CVA puede acompañar, conectar y transformar si organiza bien sus tiempos y niveles de profundidad.' },
      { title: 'Mirada B: propósito focalizado', text: 'Sin un centro claro, la comunidad se vuelve difusa. Conviene priorizar un cambio principal y dos secundarios.' }
    ],
    choices: [
      { id: 'acompanamiento', title: 'Acompañamiento y retroalimentación', desc: 'Sostener trayectorias, orientar procesos y evitar el aislamiento.', tags: ['Cuidado', 'Seguimiento'], strength: 'fortalece la presencia pedagógica y el vínculo', risk: 'puede quedar en dependencia del docente', tension: 'cercanía vs autonomía', recommendation: 'complementar con pares, autoevaluación y síntesis colaborativas' },
      { id: 'pertenencia', title: 'Comunicación y pertenencia', desc: 'Construir identidad, continuidad y sentido de estar con otros/as.', tags: ['Vínculo', 'Comunidad'], strength: 'crea base afectiva y social para aprender con otros', risk: 'quedarse en socialización sin profundidad cognitiva', tension: 'encuentro vs productividad', recommendation: 'ligar interacción social a tareas de lectura, debate y producción' },
      { id: 'colaboracion', title: 'Colaboración y co-construcción', desc: 'Producir saberes, recursos o decisiones compartidas.', tags: ['Coautoría', 'Interaprendizaje'], strength: 'activa participación legítima y construcción colectiva', risk: 'forzar colaboración sin condiciones reales', tension: 'colectivo vs tiempos individuales', recommendation: 'graduar la complejidad y ofrecer roles claros para trabajar con otros' },
      { id: 'critico', title: 'Pensamiento crítico y autonomía', desc: 'Promover lectura situada, argumentación y toma de decisiones.', tags: ['Reflexión', 'Autonomía'], strength: 'convierte la comunidad en espacio de problematización', risk: 'desalentar participación si todo es demasiado exigente', tension: 'profundidad vs accesibilidad', recommendation: 'alternar consignas breves, ejemplos concretos y espacios de síntesis' }
    ],
    compare: [
      { title: 'Informar', bullets: ['Distribuye materiales', 'Favorece acceso', 'No garantiza comunidad'] },
      { title: 'Comunicar', bullets: ['Sostiene presencia', 'Genera pertenencia', 'Necesita continuidad'] },
      { title: 'Construir colectivamente', bullets: ['Exige mediación fina', 'Demanda consignas potentes', 'Produce aprendizaje con otros'] }
    ]
  },
  {
    id: 'ecosistema', number: '03', title: 'El Ecosistema', question: '¿Qué herramientas necesitas y cómo se articulan entre sí para sostener la comunidad?', debateQuestion: '¿Conviene una plataforma única para reducir fricción o un ecosistema distribuido para ampliar posibilidades?', provocativeQuestion: '¿Tu ecosistema amplía posibilidades o dispersa a las personas entre demasiados espacios?', concept: 'Salinas invita a pensar entornos flexibles y articulados. La clave no es sumar herramientas, sino asignar funciones claras y evitar fragmentar la experiencia de estudiantes y docentes.', caseText: 'Caso: una comunidad usa Moodle para organizar, Telegram para alertas, Meet para instancias sincrónicas y un mural colaborativo para memoria. Funciona porque cada capa tiene una función explícita y comunicada; cuando agrega más apps sin criterio, aumenta la dispersión.', enableLimit: 'Un ecosistema bien diseñado habilita complementariedad, continuidad y memoria compartida. Pero limita la improvisación: cada nueva herramienta debe justificar para qué entra y qué problema resuelve.', debate: [
      { title: 'Mirada A: simpleza', text: 'Menos herramientas generan menos barreras y mejor orientación. Lo central es la coherencia.' },
      { title: 'Mirada B: riqueza', text: 'Distintos propósitos requieren distintos entornos. Una sola plataforma rara vez resuelve comunicación, producción y visibilidad.' }
    ],
    choices: [
      { id: 'moodle-core', title: 'Moodle + capas complementarias mínimas', desc: 'Plataforma base sólida, foro/recursos centralizados y una capa extra para comunicación ágil.', tags: ['Orden', 'Escalabilidad'], strength: 'organiza trayecto y seguimiento con claridad', risk: 'rigidez si no se diversifican modos de expresión', tension: 'estructura vs flexibilidad', recommendation: 'sumar una única capa de interacción ágil y un espacio de producción compartida' },
      { id: 'classroom-meet', title: 'Classroom + Meet + Drive', desc: 'Ecosistema conocido, liviano y útil para trabajo colaborativo documental.', tags: ['Familiaridad', 'Practicidad'], strength: 'reduce curva de aprendizaje y favorece coedición', risk: 'baja potencia comunitaria si se usa solo como entrega de tareas', tension: 'uso cómodo vs mediación profunda', recommendation: 'incorporar rituales de intercambio y espacios de memoria colectiva' },
      { id: 'discord-notion', title: 'Discord / Telegram + Notion / Wiki', desc: 'Modelo distribuido con fuerte circulación y memoria visible.', tags: ['Red', 'Memoria'], strength: 'habilita comunidad viva y participación situada', risk: 'dispersión y exclusión por sobrecarga de canales', tension: 'fluidez vs claridad', recommendation: 'limitar canales, publicar mapa del ecosistema y acordar usos precisos' },
      { id: 'canvas-zoom-miro', title: 'Canvas / Zoom / Miro / Padlet', desc: 'Ecosistema de alto potencial expresivo y colaborativo.', tags: ['Creatividad', 'Multimodalidad'], strength: 'amplía formatos de trabajo y construcción visual compartida', risk: 'altas exigencias técnicas y fragmentación', tension: 'riqueza vs accesibilidad', recommendation: 'reservar las herramientas intensivas para momentos estratégicos y opcionales' }
    ],
    compare: [
      { title: 'Plataforma base', bullets: ['Ordena el trayecto', 'Hace visible la secuencia', 'Necesita mediación para no volverse repositorio'] },
      { title: 'Comunicación ágil', bullets: ['Sostiene presencia', 'Puede invadir tiempos personales', 'Requiere normas claras'] },
      { title: 'Memoria compartida', bullets: ['Da continuidad', 'Hace visible la producción colectiva', 'Necesita curaduría'] }
    ]
  },
  {
    id: 'participacion', number: '04', title: 'La Participación', question: '¿Qué tipo de participación quieres habilitar y cómo harás para que todas las personas puedan formar parte de manera significativa?', debateQuestion: '¿La participación obligatoria garantiza compromiso o solo produce intervenciones superficiales?', provocativeQuestion: '¿Estás pidiendo participación o realmente estás diseñando condiciones para que ocurra?', concept: 'Participar no es solo intervenir. Una CVA necesita condiciones de acceso, sentido, tiempo, consignas y legitimidad para que la participación se vuelva construcción compartida y no cumplimiento formal.', caseText: 'Caso: en una comunidad universitaria, el foro obligatorio genera respuestas mínimas. Cuando la propuesta cambia a microdebates con roles rotativos, ejemplos y síntesis colectivas, sube la profundidad del intercambio.', enableLimit: 'Diseñar participación habilita diversidad de voces, cuidado de tiempos y distintos modos de presencia. También limita formatos únicos y exige revisar barreras invisibles.', debate: [
      { title: 'Mirada A: participación pautada', text: 'Definir mínimos y tiempos visibles ayuda a sostener presencia y compromiso.' },
      { title: 'Mirada B: participación emergente', text: 'La comunidad madura cuando no todo está impuesto. Hace falta espacio para apropiaciones y ritmos distintos.' }
    ],
    choices: [
      { id: 'activa-flexible', title: 'Participación activa con flexibilidad', desc: 'Instancias esperadas de intercambio, pero con diversidad de tiempos y formatos.', tags: ['Inclusión', 'Flexibilidad'], strength: 'equilibra presencia esperada y respeto por trayectorias heterogéneas', risk: 'quedar ambigua si no se explica bien qué cuenta como participar', tension: 'claridad vs apertura', recommendation: 'explicitar ejemplos válidos y ofrecer formatos alternativos' },
      { id: 'colaborativa-roles', title: 'Participación colaborativa con roles rotativos', desc: 'Lectores/as críticos, sintetizadores/as, curadores/as o moderadores/as temporales.', tags: ['Coautoría', 'Rotación'], strength: 'distribuye voz y responsabilidad', risk: 'fatiga o desigualdad si no se acompaña', tension: 'agencia vs carga', recommendation: 'rotar tareas breves, anticipadas y con apoyos' },
      { id: 'asincronica-profunda', title: 'Asincronía profunda', desc: 'Debates con más tiempo, lectura situada y respuestas elaboradas.', tags: ['Profundidad', 'Acceso'], strength: 'favorece reflexión y participación de quienes no pueden estar siempre en vivo', risk: 'sensación de baja presencia si no hay hilado docente', tension: 'tiempo largo vs sensación de comunidad', recommendation: 'sumar cierres semanales, voces docentes y memoria visible' },
      { id: 'multimodal', title: 'Participación multimodal y de baja barrera', desc: 'Texto, audio, imagen, mapa, síntesis breve o comentario expandido.', tags: ['DUA', 'Expresión'], strength: 'amplía accesibilidad y formas de expresión', risk: 'dificultar evaluación si no hay criterios claros', tension: 'diversidad vs comparabilidad', recommendation: 'usar rúbricas breves centradas en el sentido, no en el formato' }
    ],
    compare: [
      { title: 'Superficial', bullets: ['Cumple con el pedido', 'No siempre construye sentido', 'Difícilmente genera comunidad'] },
      { title: 'Significativa', bullets: ['Tiene propósito claro', 'Dialoga con otros aportes', 'Produce transformación'] },
      { title: 'Inclusiva', bullets: ['Ofrece formatos múltiples', 'Cuida tiempos reales', 'Reduce barreras de entrada'] }
    ]
  },
  {
    id: 'roles', number: '05', title: 'Los Roles', question: '¿Quién hace qué en esta comunidad y cómo se distribuye la responsabilidad de sostenerla?', debateQuestion: '¿Hasta dónde conviene abrir protagonismo estudiantil sin desdibujar la responsabilidad docente?', provocativeQuestion: '¿Tu comunidad depende únicamente del docente o puede empezar a sostenerse también desde el colectivo?', concept: 'La mediación no equivale a control total. Una CVA sostenible define responsabilidades, distribuye agencia y reconoce al colectivo como actor de cuidado, síntesis y construcción de sentido.', caseText: 'Caso: una comunidad sostenida solo por el docente funciona al comienzo, pero se agota. Al incorporar referentes rotativos y tareas de curaduría entre pares, la comunidad gana continuidad y disminuye la sobrecarga.', enableLimit: 'Clarificar roles habilita sostenibilidad, agencia y mejor cuidado del intercambio. También limita la improvisación y obliga a hacer explícitas responsabilidades antes invisibles.', debate: [
      { title: 'Mirada A: docente central', text: 'La calidad pedagógica requiere una presencia fuerte del docente para orientar, sintetizar y corregir desvíos.' },
      { title: 'Mirada B: agencia distribuida', text: 'La comunidad madura cuando docentes y estudiantes comparten ciertas responsabilidades de cuidado, síntesis y acompañamiento.' }
    ],
    choices: [
      { id: 'docente-directivo', title: 'Docente directivo y altamente presente', desc: 'Conduce intercambios, pauta participación y sintetiza regularmente.', tags: ['Control', 'Claridad'], strength: 'da estructura y seguridad inicial', risk: 'sobrecarga y pasividad estudiantil', tension: 'orientación vs autonomía', recommendation: 'usar esta modalidad solo como arranque o en contextos muy frágiles' },
      { id: 'docente-facilitador', title: 'Docente facilitador de autonomía', desc: 'Diseña marcos, interviene estratégicamente y habilita agencia progresiva.', tags: ['Mediación', 'Autonomía'], strength: 'favorece participación legítima y crecimiento del colectivo', risk: 'sentirse ausente si no comunica su presencia', tension: 'presencia sutil vs percepción de acompañamiento', recommendation: 'hacer visibles síntesis, hitos y gestos de cuidado docente' },
      { id: 'roles-rotativos', title: 'Roles rotativos entre estudiantes', desc: 'Moderación, curaduría, memoria compartida o bienvenida.', tags: ['Distribución', 'Protagonismo'], strength: 'expande el sentido de pertenencia y corresponsabilidad', risk: 'desigualdad si no hay preparación o reconocimiento', tension: 'apertura vs consistencia', recommendation: 'ofrecer guías breves y rotaciones livianas' },
      { id: 'co-moderadores', title: 'Co-moderadores o referentes', desc: 'Apoyo al seguimiento, recepción de dudas y dinamización de intercambios.', tags: ['Escalabilidad', 'Acompañamiento'], strength: 'mejora sostenibilidad en grupos medianos o grandes', risk: 'confusión de autoridad o criterios', tension: 'pluralidad vs coherencia', recommendation: 'definir funciones, límites y criterios compartidos' }
    ],
    compare: [
      { title: 'Docente central', bullets: ['Aporta claridad', 'Ordena el inicio', 'Puede agotar el diseño'] },
      { title: 'Agencia distribuida', bullets: ['Construye comunidad', 'Necesita andamiaje', 'Favorece sostenibilidad'] },
      { title: 'Co-moderación', bullets: ['Escala el acompañamiento', 'Requiere coordinación', 'Mejora continuidad'] }
    ]
  },
  {
    id: 'normas', number: '06', title: 'Las Normas', question: '¿Qué reglas de convivencia necesita esta comunidad para ser un espacio seguro, respetuoso, habitable y pedagógicamente fértil?', debateQuestion: '¿Las normas deben estar cerradas desde el inicio o construirse progresivamente con la comunidad?', provocativeQuestion: '¿Tus normas organizan la vida compartida o solo aparecen cuando algo sale mal?', concept: 'Las normas son parte de la mediación. No solo regulan conflictos: crean condiciones de hospitalidad, cuidado de la palabra, ciudadanía digital y justicia en la participación.', caseText: 'Caso: en una comunidad sin acuerdos explícitos, algunas voces monopolizan el debate y otras se silencian. Cuando se establecen pautas de escucha, tiempos de respuesta, cuidado del desacuerdo y mediación gradual, mejora la habitabilidad del espacio.', enableLimit: 'Normas claras habilitan seguridad, previsibilidad y cuidado. Pero si son solo punitivas, pueden inhibir la participación y empobrecer el vínculo.', debate: [
      { title: 'Mirada A: marco firme desde el inicio', text: 'La comunidad necesita un encuadre claro para prevenir exclusión, violencia o ambigüedad.' },
      { title: 'Mirada B: co-construcción progresiva', text: 'Las normas ganan legitimidad cuando parte de ellas se discuten y revisan con el colectivo.' }
    ],
    choices: [
      { id: 'restaurativas', title: 'Normas con enfoque restaurativo', desc: 'Prioriza educación, diálogo, reparación y escalamiento gradual.', tags: ['Cuidado', 'Justicia'], strength: 'protege sin reprimir y fortalece ciudadanía digital', risk: 'ambigüedad si no se explicitan consecuencias', tension: 'cuidado vs firmeza', recommendation: 'combinar lenguaje formativo con niveles de intervención claros' },
      { id: 'claras-graduales', title: 'Normas claras con consecuencias graduales', desc: 'Recordatorio, mediación y formalización si persiste el problema.', tags: ['Previsibilidad', 'Gradualidad'], strength: 'vuelve comprensible el sistema para todos/as', risk: 'derivar en burocracia si se recarga de protocolos', tension: 'transparencia vs rigidez', recommendation: 'mantener pocas normas bien explicadas y ejemplificadas' },
      { id: 'co-construidas', title: 'Acuerdos co-construidos por la comunidad', desc: 'Parte del encuadre se debate y revisa en la experiencia.', tags: ['Legitimidad', 'Participación'], strength: 'aumenta apropiación y corresponsabilidad', risk: 'vacíos de cuidado si se difiere demasiado', tension: 'apertura vs protección inmediata', recommendation: 'partir de un mínimo no negociable y abrir revisiones posteriores' },
      { id: 'ciudadania-digital', title: 'Normas centradas en ciudadanía digital', desc: 'Privacidad, comunicación no violenta, accesibilidad, diversidad y trazabilidad.', tags: ['Ética', 'Inclusión'], strength: 'vincula convivencia con formación integral', risk: 'quedar en declaración si no se practica', tension: 'principios vs procedimientos', recommendation: 'traducir principios en ejemplos concretos y protocolos simples' }
    ],
    compare: [
      { title: 'Recordatorio educativo', bullets: ['Sirve para microdesvíos', 'Protege la relación', 'Necesita consistencia'] },
      { title: 'Mediación', bullets: ['Interviene en tensiones reales', 'Requiere escucha y tiempo', 'Puede restaurar vínculo'] },
      { title: 'Consecuencia formal', bullets: ['Da marco de justicia', 'Debe ser excepcional', 'Necesita transparencia'] }
    ]
  },
  {
    id: 'evaluacion', number: '07', title: 'La Evaluación', question: '¿Cómo sabrás si tu comunidad virtual de aprendizaje realmente está produciendo aprendizaje y comunidad?', debateQuestion: '¿Qué vale más: medir cantidad de intervenciones o calidad de la construcción colectiva?', provocativeQuestion: '¿Estás midiendo presencia, participación o transformación?', concept: 'Evaluar una CVA implica mirar procesos y resultados: profundidad, colaboración, pertenencia, accesibilidad, sostenibilidad y producción compartida. No alcanza con contar accesos o entregas.', caseText: 'Caso: una comunidad muestra alta participación en números, pero bajo diálogo real. Al incorporar rúbricas cualitativas y metarreflexiones, descubre que la transformación estaba ocurriendo en pocos espacios de alta densidad pedagógica.', enableLimit: 'Elegir indicadores y métodos habilita ajustes informados y mejora continua. También obliga a distinguir entre actividad visible y aprendizaje significativo.', debate: [
      { title: 'Mirada A: datos cuantitativos', text: 'Los registros de acceso y participación ayudan a detectar continuidad, presencia y abandono.' },
      { title: 'Mirada B: lectura cualitativa', text: 'La calidad del aprendizaje comunitario se ve en la profundidad de las interacciones, la producción y la reflexión compartida.' }
    ],
    choices: [
      { id: 'formativa-cualitativa', title: 'Evaluación formativa y cualitativa', desc: 'Rúbricas, autoevaluación, metarreflexión y lectura de procesos.', tags: ['Proceso', 'Calidad'], strength: 'captura mejor la complejidad del aprendizaje comunitario', risk: 'demanda tiempo de lectura y criterios claros', tension: 'riqueza interpretativa vs carga docente', recommendation: 'usar pocos indicadores potentes y momentos de corte' },
      { id: 'mixta', title: 'Plan mixto: analíticas + evaluación cualitativa', desc: 'Combina trazas de participación con lectura de profundidad.', tags: ['Equilibrio', 'Triangulación'], strength: 'aporta realismo y evidencia múltiple', risk: 'sobrecargar si todo se mide', tension: 'amplitud vs foco', recommendation: 'triangular solo indicadores estratégicos' },
      { id: 'pares-auto', title: 'Autoevaluación y evaluación entre pares', desc: 'La comunidad aprende a valorar procesos, aportes y responsabilidades.', tags: ['Metacognición', 'Co-responsabilidad'], strength: 'fortalece autonomía y mirada crítica', risk: 'sesgos o superficialidad si no hay andamiaje', tension: 'voz propia vs consistencia', recommendation: 'ofrecer preguntas guía y criterios sencillos' },
      { id: 'sumativa-final', title: 'Cierre sumativo con producto colectivo', desc: 'Una producción final integradora como evidencia de comunidad y aprendizaje.', tags: ['Síntesis', 'Resultado'], strength: 'visibiliza logro conjunto y memoria', risk: 'ocultar procesos desiguales o tensiones no resueltas', tension: 'producto final vs trayectoria', recommendation: 'acompañarlo con instancias formativas durante el recorrido' }
    ],
    compare: [
      { title: 'Actividad', bullets: ['Mide presencia visible', 'No siempre muestra aprendizaje', 'Es útil pero insuficiente'] },
      { title: 'Aprendizaje', bullets: ['Exige lectura interpretativa', 'Se ve en la transformación', 'Necesita criterios compartidos'] },
      { title: 'Comunidad', bullets: ['Incluye pertenencia y cuidado', 'Mira calidad de vínculos', 'Evalúa sostenibilidad'] }
    ]
  }
];

const state = { choices: {}, reflections: {}, communityName: '', communityPurpose: '' };

const phaseNav = document.getElementById('phaseNav');
const phaseContainer = document.getElementById('phaseContainer');
const template = document.getElementById('phaseTemplate');
const modal = document.getElementById('compareModal');
const modalContent = document.getElementById('modalContent');

function renderNav() {
  phaseNav.innerHTML = '';
  phases.forEach(phase => {
    const btn = document.createElement('button');
    btn.className = 'phase-link';
    btn.innerHTML = `<strong>${phase.number}. ${phase.title}</strong><small>${phase.question}</small>`;
    btn.addEventListener('click', () => document.querySelector(`[data-phase-id="${phase.id}"]`).scrollIntoView({behavior:'smooth', block:'start'}));
    phaseNav.appendChild(btn);
  });
}

function makeChoiceCard(choice, phase) {
  const card = document.createElement('article');
  card.className = 'choice-card';
  card.dataset.choiceId = choice.id;
  card.innerHTML = `
    <h4>${choice.title}</h4>
    <p>${choice.desc}</p>
    <div class="choice-meta">${choice.tags.map(t => `<span>${t}</span>`).join('')}</div>
  `;
  card.addEventListener('click', () => selectChoice(phase.id, choice.id));
  return card;
}

function renderPhases() {
  phaseContainer.innerHTML = '';
  phases.forEach(phase => {
    const clone = template.content.cloneNode(true);
    const section = clone.querySelector('.phase-card');
    section.dataset.phaseId = phase.id;
    clone.querySelector('.phase-number').textContent = phase.number;
    clone.querySelector('.phase-title').textContent = phase.title;
    clone.querySelector('.phase-question').textContent = phase.question;
    clone.querySelector('.debate-question').textContent = phase.debateQuestion;
    clone.querySelector('.provocative-question').textContent = phase.provocativeQuestion;
    clone.querySelector('.case-text').textContent = phase.caseText;
    clone.querySelector('.conceptual-text').textContent = phase.concept;
    clone.querySelector('.enable-limit').textContent = phase.enableLimit;
    const choiceList = clone.querySelector('.choice-list');
    phase.choices.forEach(choice => choiceList.appendChild(makeChoiceCard(choice, phase)));
    const debateGrid = clone.querySelector('.debate-grid');
    phase.debate.forEach(item => {
      const col = document.createElement('div');
      col.className = 'debate-col';
      col.innerHTML = `<h4>${item.title}</h4><p>${item.text}</p>`;
      debateGrid.appendChild(col);
    });
    clone.querySelector('.compare-btn').addEventListener('click', () => openCompare(phase));
    const reflection = clone.querySelector('.reflection-input');
    reflection.value = state.reflections[phase.id] || '';
    reflection.addEventListener('input', e => {
      state.reflections[phase.id] = e.target.value;
      updateSummary();
    });
    phaseContainer.appendChild(clone);
  });
  updateAllFeedback();
}

function selectChoice(phaseId, choiceId) {
  state.choices[phaseId] = choiceId;
  document.querySelectorAll(`[data-phase-id="${phaseId}"] .choice-card`).forEach(card => {
    card.classList.toggle('selected', card.dataset.choiceId === choiceId);
  });
  updateAllFeedback();
}

function openCompare(phase) {
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modalContent.innerHTML = `
    <span class="eyebrow">Comparación lado a lado</span>
    <h2>${phase.title}</h2>
    <p style="color:var(--text-soft); margin-top:0; margin-bottom:18px;">Contrasta rápidamente enfoques, ventajas y cuidados de implementación.</p>
    <div class="compare-grid">
      ${phase.compare.map(card => `
        <article class="compare-card">
          <h4>${card.title}</h4>
          <ul>${card.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        </article>
      `).join('')}
    </div>
  `;
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function getSelectedChoice(phase) {
  const selectedId = state.choices[phase.id];
  return phase.choices.find(c => c.id === selectedId);
}

function updateAllFeedback() {
  phases.forEach(phase => {
    const section = document.querySelector(`[data-phase-id="${phase.id}"]`);
    if (!section) return;
    const feedbackBox = section.querySelector('.feedback-box');
    const choice = getSelectedChoice(phase);
    if (!choice) {
      feedbackBox.innerHTML = '<p><strong>Sin selección todavía.</strong> Elige una alternativa para ver una lectura pedagógica breve.</p>';
    } else {
      feedbackBox.innerHTML = `
        <p><strong>Fortalece:</strong> ${choice.strength}.</p>
        <p><strong>Tensión:</strong> ${choice.tension}.</p>
        <p><strong>Riesgo:</strong> ${choice.risk}.</p>
        <p><strong>A cuidar:</strong> ${choice.recommendation}.</p>
      `;
    }
  });
  updateNavState();
  updateProgress();
  updateSummary();
}

function updateNavState() {
  phases.forEach(phase => {
    const idx = phases.findIndex(p => p.id === phase.id);
    const btn = phaseNav.children[idx];
    if (!btn) return;
    btn.classList.toggle('active', !!state.choices[phase.id]);
  });
}

function updateProgress() {
  const count = Object.keys(state.choices).length;
  document.getElementById('progressText').textContent = `${count}/7`;
  document.getElementById('progressBar').style.width = `${(count/7)*100}%`;
}

function aggregate() {
  const selected = phases.map(phase => ({ phase, choice: getSelectedChoice(phase) })).filter(x => x.choice);
  const strengths = selected.map(x => capitalize(x.choice.strength));
  const risks = selected.map(x => capitalize(x.choice.risk));
  const tensions = selected.map(x => capitalize(x.choice.tension));
  const recommendations = selected.map(x => capitalize(x.choice.recommendation));
  let score = 0;
  selected.forEach(({choice}) => {
    if (choice.tags.includes('Accesibilidad') || choice.tags.includes('Inclusión') || choice.tags.includes('DUA')) score += 2;
    if (choice.tags.includes('Coautoría') || choice.tags.includes('Interaprendizaje') || choice.tags.includes('Rotación')) score += 2;
    if (choice.tags.includes('Escalabilidad') || choice.tags.includes('Escalabilidad')) score += 1;
    if (choice.tags.includes('Creatividad') || choice.tags.includes('Multimodalidad')) score += 1;
  });
  const complexity = score >= 9 ? 'Alta' : score >= 5 ? 'Media' : 'Inicial';
  const complexityText = complexity === 'Alta'
    ? 'El diseño combina varias capas, diversidad de participación y lectura compleja de procesos. Requiere coordinación, normas claras y una estrategia de implementación gradual.'
    : complexity === 'Media'
    ? 'El diseño muestra una arquitectura equilibrada y viable. Necesita explicitar funciones, sostener presencia pedagógica y asegurar accesibilidad.'
    : 'El diseño es claro y abordable para comenzar. Conviene fortalecer progresivamente la dimensión comunitaria, la distribución de roles y la evaluación cualitativa.';
  const alerts = [];
  const ecosistema = state.choices['ecosistema'];
  const escena = state.choices['escena'];
  const participacion = state.choices['participacion'];
  const roles = state.choices['roles'];
  if (escena === 'fdc-rural' && ecosistema === 'canvas-zoom-miro') alerts.push('Hay una tensión fuerte entre conectividad intermitente y ecosistema de alta exigencia técnica.');
  if (roles === 'docente-directivo' && participacion === 'colaborativa-roles') alerts.push('La agencia estudiantil podría verse limitada si el docente conserva demasiado control operativo.');
  if (ecosistema === 'discord-notion' && escena === 'grado-mediano') alerts.push('En grupos medianos o grandes, un ecosistema distribuido necesita mapa de navegación y normas muy visibles para evitar dispersión.');
  if (state.choices['normas'] === 'co-construidas' && !state.choices['roles']) alerts.push('Si las normas se co-construyen, conviene definir quién modera y cómo se cuida el proceso desde el inicio.');
  if (state.choices['evaluacion'] === 'sumativa-final') alerts.push('Un cierre sumativo por sí solo puede invisibilizar trayectorias, cuidados y calidad de las interacciones.');
  return { strengths, risks, tensions, recommendations, complexity, complexityText, alerts };
}

function updateSummary() {
  const agg = aggregate();
  fillList('strengthsList', agg.strengths);
  fillList('risksList', agg.risks);
  fillList('tensionsList', agg.tensions);
  fillList('recommendationsList', agg.recommendations);
  const globalAlerts = document.getElementById('globalAlerts');
  globalAlerts.innerHTML = agg.alerts.length ? agg.alerts.map(a => `<li>${a}</li>`).join('') : '<li>No hay alertas críticas por ahora. Sigue revisando coherencia entre fases.</li>';
  document.getElementById('complexityBadge').textContent = agg.complexity;
  document.getElementById('complexityText').textContent = agg.complexityText;
  const radarGrid = document.getElementById('radarGrid');
  radarGrid.innerHTML = buildRadar();
  document.getElementById('decisionSummary').innerHTML = phases.map(phase => {
    const choice = getSelectedChoice(phase);
    const note = state.reflections[phase.id] || 'Sin notas registradas todavía.';
    return `<div class="decision-box"><h4>${phase.number}. ${phase.title}</h4><p><strong>Decisión:</strong> ${choice ? choice.title : 'Aún no definida'}</p><p><strong>Clave de cuidado:</strong> ${choice ? choice.recommendation : 'Completa la fase para ver la clave de cuidado.'}</p><p><strong>Reflexión:</strong> ${escapeHtml(note)}</p></div>`;
  }).join('');
  renderChecklist();
}

function buildRadar() {
  const dimensions = [
    { label: 'Social', value: state.choices['participacion'] || state.choices['normas'] ? 'Activa' : 'En definición' },
    { label: 'Pedagógica', value: state.choices['proposito'] || state.choices['evaluacion'] ? 'Con foco' : 'Pendiente' },
    { label: 'Tecnológica', value: state.choices['ecosistema'] ? 'Configurada' : 'Pendiente' },
    { label: 'Sostenibilidad', value: state.choices['roles'] ? 'Atendida' : 'Pendiente' }
  ];
  return dimensions.map(d => `<div class="radar-item"><strong>${d.label}</strong><span>${d.value}</span></div>`).join('');
}

function renderChecklist() {
  const checks = [
    'Existe una plataforma o espacio base claramente identificado.',
    'Las herramientas complementarias tienen una función explícita.',
    'La participación admite tiempos y formatos diversos.',
    'Las normas contemplan cuidado, inclusión y ciudadanía digital.',
    'Los roles no sobrecargan exclusivamente al docente.',
    'La evaluación mira procesos, interacciones y resultados.',
    'Hay una estrategia para sostener memoria compartida.',
    'Se previeron barreras de acceso, conectividad y comprensión.'
  ];
  document.getElementById('checklistGrid').innerHTML = checks.map((text, i) => `
    <label class="check-item"><input type="checkbox" ${Object.keys(state.choices).length > i/2 ? 'checked' : ''}><span>${text}</span></label>
  `).join('');
}

function fillList(id, arr) {
  const el = document.getElementById(id);
  el.innerHTML = arr.length ? arr.map(item => `<li>${item}</li>`).join('') : '<li>Completa fases para ver esta síntesis.</li>';
}

function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function escapeHtml(str) { return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

function downloadSummary() {
  const agg = aggregate();
  state.communityName = document.getElementById('communityName').value.trim();
  state.communityPurpose = document.getElementById('communityPurpose').value.trim();
  const content = `
FICHA DE DISEÑO TECNOPEDAGÓGICO | COMUNIDAD VIRTUAL DE APRENDIZAJE

Nombre posible de la comunidad: ${state.communityName || 'Sin definir'}
Propósito sintético: ${state.communityPurpose || 'Sin definir'}

DECISIONES POR FASE
${phases.map(phase => {
  const choice = getSelectedChoice(phase);
  const reflection = state.reflections[phase.id] || 'Sin reflexión registrada.';
  return `${phase.number}. ${phase.title}\n- Decisión: ${choice ? choice.title : 'Sin definir'}\n- Justificación orientativa: ${choice ? choice.recommendation : 'Completar fase'}\n- Riesgo pedagógico: ${choice ? choice.risk : 'Completar fase'}\n- Reflexión: ${reflection}\n`;
}).join('\n')}

FORTALEZAS
- ${agg.strengths.join('\n- ') || 'Sin datos'}

RIESGOS DETECTADOS
- ${agg.risks.join('\n- ') || 'Sin datos'}

TENSIONES PEDAGÓGICAS
- ${agg.tensions.join('\n- ') || 'Sin datos'}

RECOMENDACIONES DE MEJORA
- ${agg.recommendations.join('\n- ') || 'Sin datos'}

COMPLEJIDAD ESTIMADA: ${agg.complexity}
${agg.complexityText}

ALERTAS ACTIVAS
- ${agg.alerts.join('\n- ') || 'No se detectan alertas críticas por ahora.'}

BIBLIOGRAFÍA BREVE
- Litwin, Edith: mediación pedagógica y sentido didáctico de las propuestas.
- Prieto Castillo, Daniel: interaprendizaje, comunicación educativa y producción compartida de sentido.
- Salinas, Jesús: entornos virtuales, flexibilidad y comunidades de aprendizaje.
  `.trim();
  const blob = new Blob([content], {type:'text/plain;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ficha-cva-disenada.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

function resetAll() {
  state.choices = {};
  state.reflections = {};
  document.getElementById('communityName').value = '';
  document.getElementById('communityPurpose').value = '';
  renderPhases();
}

document.getElementById('downloadSummaryBtn').addEventListener('click', downloadSummary);
document.getElementById('printSummaryBtn').addEventListener('click', () => window.print());
document.getElementById('printSummaryTop').addEventListener('click', () => window.print());
document.getElementById('goSummaryTop').addEventListener('click', () => document.getElementById('summarySection').scrollIntoView({behavior:'smooth'}));
document.getElementById('resetBtn').addEventListener('click', resetAll);
document.getElementById('communityName').addEventListener('input', e => state.communityName = e.target.value);
document.getElementById('communityPurpose').addEventListener('input', e => state.communityPurpose = e.target.value);
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.querySelectorAll('[data-close="modal"]').forEach(el => el.addEventListener('click', closeModal));
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

renderNav();
renderPhases();
updateSummary();
