/* A1 · Bóveda del MCCEMS — contenido de las tarjetas de estudio
   Fuente: SEP-SEMS-COSFAC (2025). Marco Curricular Común de la Educación Media Superior. Modelo Educativo 2025,
   y presentaciones del Curso de instrumentación CBU 2024 (Día 1 y Día 2).
   Para editar: cada tarjeta tiene explicación (ex), pregunta (q), opciones (op, la primera es la correcta; se barajan al mostrar)
   y retroalimentación (fb). */

const BLOQUES = [
  { id: 'b1', n: 'Fundamentos del MCCEMS', ico: '🏛️', c: '#0F766E', cl: '#E6F4F1' },
  { id: 'b2', n: 'Elementos curriculares', ico: '🧩', c: '#1D4ED8', cl: '#E8EFFC' },
  { id: 'b3', n: 'Planeación y metodologías', ico: '🗺️', c: '#B45309', cl: '#FCF1E3' },
  { id: 'b4', n: 'Evaluación formativa', ico: '📏', c: '#7C3AED', cl: '#F1EBFD' },
  { id: 'b5', n: 'Currículum ampliado', ico: '🌱', c: '#BE185D', cl: '#FCE7F1' }
];

const TARJETAS = [
  /* ---------- B1 · Fundamentos ---------- */
  { id: 1, b: 'b1', t: '¿Qué es el MCCEMS?',
    ex: `<p>El <b>Marco Curricular Común de la Educación Media Superior (MCCEMS)</b> es <b>la propuesta educativa que regula, orienta y norma</b> la impartición de la EMS (artículo 5).</p>
         <p>Tiene dos propósitos: <b>1)</b> contribuir a la formación integral de adolescencias, juventudes y personas adultas mediante el <b>Currículum fundamental</b>, el <b>Currículum ampliado</b> y el Currículum laboral; y <b>2)</b> establecer una <b>base académica común</b> que permita la portabilidad, revalidación y equivalencia de estudios.</p>
         <p>💡 El Modelo 2025 reconoce a cada estudiante como <b>protagonista de su proceso formativo</b>.</p>`,
    q: 'De acuerdo con el artículo 5, el MCCEMS es…',
    op: ['La propuesta educativa que regula, orienta y norma la impartición de la EMS', 'Un programa de asignatura obligatorio, idéntico para todos los planteles', 'El reglamento interno de evaluación de cada institución', 'Un catálogo de actividades didácticas listas para el aula'],
    fb: 'El MCCEMS es el marco que regula, orienta y norma la EMS; los programas y las planeaciones se construyen a partir de él.' },

  { id: 2, b: 'b1', t: 'La portabilidad de estudios',
    ex: `<p>Gracias a la base común, el Modelo 2025 busca la <b>portabilidad</b>: la capacidad institucional de garantizar el <b>reconocimiento pleno, equitativo y oportuno</b> de los aprendizajes del estudiantado.</p>
         <p>Se apoya en reconocer todas las trayectorias como legítimas y permite el <b>tránsito libre entre planteles</b> del Sistema Educativo Nacional mediante <b>simplificación administrativa, equivalencia y revalidación</b>.</p>
         <p>💡 Pensemos en un estudiante que se muda de ciudad a mitad del bachillerato: la portabilidad evita que “pierda” lo que ya aprendió.</p>`,
    q: 'En el Modelo 2025, la portabilidad de estudios se refiere a…',
    op: ['Reconocer los aprendizajes para que el estudiantado transite entre planteles mediante equivalencia y revalidación', 'Llevar todo el material didáctico en formato digital', 'Que cualquier docente pueda impartir cualquier asignatura', 'Que el estudiantado elija libremente sus asignaturas cada semestre'],
    fb: 'La portabilidad garantiza que las trayectorias se reconozcan al cambiar de plantel o servicio educativo.' },

  { id: 3, b: 'b1', t: 'Un modelo que nace de un diagnóstico',
    ex: `<p>La actualización 2025 surgió de un <b>diagnóstico realizado entre noviembre de 2024 y abril de 2025</b>, organizado en cinco fases: mapeo documental, encuestas a directivos, docentes y estudiantes, cuestionarios a autoridades estatales, mesas de trabajo y <b>Jornadas Nacionales</b> en los planteles.</p>
         <p>Entre los hallazgos: complejidad de las progresiones, persistencia de la evaluación tradicional, dificultades para la transversalidad y <b>ausencia de experiencias sistemáticas de Formación Socioemocional</b>.</p>
         <p>💡 Por eso los cambios buscan elementos curriculares <b>claros, simplificados y aplicables</b>.</p>`,
    q: '¿Qué dio origen a los cambios del Modelo Educativo 2025?',
    op: ['Un diagnóstico participativo con encuestas, mesas de trabajo y Jornadas Nacionales con docentes', 'Los resultados de una prueba internacional aplicada al estudiantado', 'La decisión aislada de cada universidad autónoma', 'La recomendación de un único organismo internacional'],
    fb: 'El modelo se actualizó escuchando a la comunidad educativa: directivos, docentes, estudiantes y autoridades.' },

  { id: 4, b: 'b1', t: 'El perfil de egreso',
    ex: `<p>El <b>perfil de egreso</b> es el <b>horizonte formativo global</b> que se logra a lo largo de toda la trayectoria estudiantil.</p>
         <p>Cambio clave: la noción de <i>aprendizaje de trayectoria</i> se sustituyó por el perfil de egreso, que <b>ya no se presenta fragmentado en metas</b>, sino en <b>nueve características</b> que reflejan la integralidad de los saberes de la EMS (actitud reflexiva, ciudadanía, bienestar, ciudadanía digital, salud integral, expresión, uso del conocimiento, valor estético…).</p>
         <p>💡 Tu asignatura aporta al perfil <b>de manera integral</b>, no de forma directa ni aislada.</p>`,
    q: 'En el Modelo 2025, el perfil de egreso…',
    op: ['Se expresa en nueve características que reflejan la integralidad de los saberes de la EMS', 'Se divide en varias metas de aprendizaje por semestre', 'Lo define cada plantel de acuerdo con su contexto', 'Contempla únicamente conocimientos disciplinares'],
    fb: 'Son nueve características compartidas por todo el Bachillerato Nacional.' },

  /* ---------- B2 · Elementos curriculares ---------- */
  { id: 5, b: 'b2', t: 'De UAC a asignatura',
    ex: `<p>El concepto de <b>Unidad de Aprendizaje Curricular (UAC)</b> cambió a <b>asignatura</b>, porque en la práctica muchos docentes seguían nombrándolas así.</p>
         <p>Además, <b>se eliminó la distinción</b> entre <i>áreas de conocimiento</i> y <i>recursos sociocognitivos</i>: todas son asignaturas que aportan al <b>Currículum fundamental</b>.</p>
         <p>💡 Una asignatura agrupa saberes de distintas disciplinas para favorecer la formación integral.</p>`,
    q: '¿Qué cambió en el Modelo 2025 respecto a las UAC?',
    op: ['Se denominan asignaturas y desaparece la distinción entre áreas de conocimiento y recursos sociocognitivos', 'Se convirtieron en módulos optativos que elige cada estudiante', 'Se dividieron en áreas de conocimiento y recursos socioemocionales', 'Se mantuvieron igual, solo cambió su número de horas'],
    fb: 'UAC → asignatura, y todas forman parte por igual del Currículum fundamental.' },

  { id: 6, b: 'b2', t: 'La meta educativa',
    ex: `<p>Antes había varias <i>metas de aprendizaje</i> por semestre. Ahora se denominan <b>metas educativas</b> y se consolidan en <b>una sola por asignatura</b>, que expresa su <b>identidad</b>.</p>
         <p>Las metas educativas son logros que el estudiantado alcanza <b>a una escala menor</b> que el perfil de egreso: dentro de una asignatura específica.</p>
         <p>💡 En tu secuencia (A2) deberás transcribir la meta educativa y explicar cómo tus actividades contribuyen a ella.</p>`,
    q: '¿Cuántas metas educativas tiene cada asignatura en el Modelo 2025?',
    op: ['Una sola, que expresa la identidad de la asignatura', 'Una por cada propósito formativo', 'Tres, una por cada periodo de evaluación', 'Ninguna, porque se sustituyeron por el perfil de egreso'],
    fb: 'Una meta educativa por asignatura: el “para qué” de la asignatura.' },

  { id: 7, b: 'b2', t: 'El propósito formativo',
    ex: `<p>La <i>progresión de aprendizaje</i> cambió a <b>propósito formativo</b>, porque no todas las asignaturas presentan una secuencia gradual.</p>
         <p>Los propósitos formativos son los <b>alcances educativos</b>: describen los aprendizajes que se espera alcanzar. Se limitaron a <b>un máximo de ocho por semestre</b> para priorizar un aprendizaje profundo, reflexivo y crítico.</p>
         <p>💡 Solo Pensamiento Matemático, Ciencias Naturales, Experimentales y Tecnología e Inglés conservan una noción de escalonamiento.</p>`,
    q: 'Las antiguas progresiones de aprendizaje ahora se llaman…',
    op: ['Propósitos formativos, con un máximo de ocho por semestre', 'Contenidos formativos, sin límite por semestre', 'Metas educativas, una por cada tema', 'Aprendizajes de trayectoria, organizados por parcial'],
    fb: 'Progresión → propósito formativo (máximo ocho por semestre).' },

  { id: 8, b: 'b2', t: 'Los contenidos formativos',
    ex: `<p>Las <i>categorías, subcategorías, conceptos centrales y conceptos transversales</i> se agruparon bajo una sola denominación: <b>contenidos formativos</b>.</p>
         <p>Comprenden un <b>conjunto de capacidades, saberes y procesos</b> significativos, contextualizados y relacionados, que se vinculan con los <b>intereses, necesidades y realidades del estudiantado</b>.</p>
         <p>💡 Relación: perfil de egreso → meta educativa → propósitos formativos → contenidos formativos.</p>`,
    q: '¿Qué agrupan ahora los contenidos formativos?',
    op: ['Las antiguas categorías, subcategorías, conceptos centrales y conceptos transversales', 'Las metas educativas de todos los semestres', 'Los instrumentos de evaluación de cada asignatura', 'Las actividades de inicio, desarrollo y cierre'],
    fb: 'Los contenidos formativos simplifican cuatro elementos del modelo anterior.' },

  /* ---------- B3 · Planeación y metodologías ---------- */
  { id: 9, b: 'b3', t: 'La transversalidad',
    ex: `<p>La <b>transversalidad</b> es una estrategia para acceder al <b>conocimiento complejo</b> mediante el <b>cruce de los propósitos y contenidos formativos</b> de todas las asignaturas, para que los aprendizajes se interconecten de manera significativa.</p>
         <p>Se sustenta en dos pilares: es una <b>estrategia de enseñanza</b> (entrelaza temas comunes) y un <b>factor estructurador del currículum</b> (saberes integrados y contextualizados).</p>
         <p>💡 No es un ejercicio abstracto: surge de problemáticas de la vida cotidiana.</p>`,
    q: 'En el Modelo 2025, la transversalidad se concibe como…',
    op: ['Una estrategia para acceder al conocimiento complejo cruzando propósitos y contenidos formativos de las asignaturas', 'Un tema adicional que se imparte al final del semestre', 'La repetición de los mismos contenidos en todas las asignaturas', 'Una actividad exclusiva del área de orientación educativa'],
    fb: 'Transversalidad = cruce de propósitos y contenidos para comprender fenómenos complejos.' },

  { id: 10, b: 'b3', t: 'La planeación didáctica',
    ex: `<p>La planeación didáctica es un <b>proceso de reflexión y toma de decisiones</b> sobre las estrategias, técnicas y recursos didácticos que guiarán la enseñanza y el aprendizaje.</p>
         <p>Permite <b>analizar el contexto del grupo</b>, articular propósitos y contenidos formativos, promover la transversalidad y el pensamiento crítico. Más allá del formato que se use, está determinada por las <b>decisiones pedagógicas de cada docente</b> (autonomía didáctica).</p>
         <p>💡 Cuando el propósito formativo está bien definido, los ajustes a la planeación no son pérdida de rumbo, sino oportunidades.</p>`,
    q: 'Según el Modelo 2025, la planeación didáctica es, ante todo…',
    op: ['Un proceso de reflexión y toma de decisiones del docente que parte del contexto de su grupo', 'Un formato institucional que se llena igual en todos los planteles', 'La lista ordenada de los temas del programa', 'Un requisito administrativo que se entrega al inicio del semestre'],
    fb: 'La PD expresa la autonomía didáctica: decisiones pedagógicas situadas en el grupo.' },

  { id: 11, b: 'b3', t: 'Los tres momentos de una secuencia',
    ex: `<p><b>🚪 Apertura (inicio):</b> despertar el interés; partir de problemáticas de las vivencias del estudiantado, <b>recuperar saberes previos</b> y hacer una <b>evaluación diagnóstica</b>.</p>
         <p><b>🔧 Desarrollo:</b> construir y apropiarse del aprendizaje con procesos cognitivos, reflexivos y críticos; <b>evaluación formativa permanente</b> y apoyo oportuno.</p>
         <p><b>🏁 Cierre:</b> reflexionar sobre los desafíos, <b>retroalimentar</b>, reconocer nuevas capacidades y valorar el logro de los propósitos y la meta educativa.</p>`,
    q: 'Recuperar conocimientos previos y realizar una evaluación diagnóstica corresponde al momento de…',
    op: ['Apertura o inicio', 'Desarrollo', 'Cierre', 'Evaluación sumativa final'],
    fb: 'La apertura conecta con lo que el grupo ya sabe y vive.' },

  { id: 12, b: 'b3', t: 'Metodologías activas',
    ex: `<p>Son enfoques en los que el estudiantado <b>participa de manera dinámica</b> en la construcción de su conocimiento y deja de ser receptor pasivo. Ejemplos: aprendizaje basado en problemas, proyectos, retos, indagación y aula invertida.</p>
         <p>El docente actúa como <b>guía, facilitador y mediador</b>: diseña experiencias que favorecen la participación, la autonomía y el pensamiento crítico.</p>
         <p>💡 Desarrollan pensamiento crítico, creatividad, comunicación, trabajo en equipo, resolución de problemas, autonomía y competencias digitales.</p>`,
    q: 'En las metodologías activas, el papel del docente es…',
    op: ['Guía, facilitador y mediador que diseña experiencias de participación y autonomía', 'Transmisor principal de la información que el grupo debe memorizar', 'Observador que no interviene en el proceso', 'Evaluador que solo revisa el producto final'],
    fb: 'El estudiante es el centro; el docente diseña y acompaña la experiencia.' },

  /* ---------- B4 · Evaluación ---------- */
  { id: 13, b: 'b4', t: 'La evaluación formativa',
    ex: `<p>Artículo 63: la evaluación formativa es una <b>herramienta de apoyo</b> al trabajo en el aula. Su <b>función principal es la retroalimentación</b> de la enseñanza y el aprendizaje.</p>
         <p>Tiene un <b>doble destinatario</b>: la comunidad docente (que ajusta su planeación con la información obtenida) y la comunidad estudiantil (que recibe retroalimentaciones puntuales para acercarse al propósito formativo).</p>
         <p>💡 Se realiza de manera constante, en situaciones formales e informales: observación, conversaciones, entrevistas.</p>`,
    q: '¿Cuál es la función principal de la evaluación formativa según el artículo 63?',
    op: ['La retroalimentación de la enseñanza y el aprendizaje, con docentes y estudiantes como destinatarios', 'Asignar la calificación final del semestre', 'Comparar el desempeño entre planteles', 'Seleccionar a quienes acreditan la asignatura'],
    fb: 'Retroalimentar a ambos: al docente para ajustar y al estudiante para avanzar.' },

  { id: 14, b: 'b4', t: 'La evaluación diagnóstica',
    ex: `<p>Permite al docente <b>aproximarse a los conocimientos, saberes, capacidades y procesos previos</b> del estudiantado <b>al inicio del semestre</b>.</p>
         <p>Es un punto de partida que <b>orienta las decisiones</b>: ayuda a <b>adaptar los propósitos y contenidos formativos</b> a los contextos y necesidades del grupo durante la planeación didáctica.</p>
         <p>💡 No es un examen para calificar: es información para planear mejor.</p>`,
    q: 'La evaluación diagnóstica sirve principalmente para…',
    op: ['Adaptar los propósitos y contenidos formativos a las necesidades del grupo', 'Obtener la primera calificación parcial', 'Clasificar al grupo en estudiantes buenos y malos', 'Sustituir la evaluación final del curso'],
    fb: 'Diagnosticar para planear: es el punto de partida de la planeación.' },

  { id: 15, b: 'b4', t: 'Componentes de la evaluación formativa',
    ex: `<p>La evaluación formativa tiene <b>cuatro componentes esenciales</b>:</p>
         <p>1️⃣ <b>Identifica el vacío</b> (la distancia entre dónde está y a dónde debe llegar)<br>2️⃣ <b>Retroalimentación</b><br>3️⃣ <b>Participación del estudiantado</b><br>4️⃣ <b>Grado de avance</b> en el aprendizaje</p>
         <p>💡 La retroalimentación puede ser individual o grupal; ambas tienen beneficios, sobre todo en grupos numerosos.</p>`,
    q: '¿Cuál de los siguientes NO es uno de los cuatro componentes de la evaluación formativa?',
    op: ['Asignar una calificación numérica final', 'Identificar el vacío', 'Participación del estudiantado', 'Grado de avance en el aprendizaje'],
    fb: 'La calificación numérica es propia de la evaluación sumativa.' },

  { id: 16, b: 'b4', t: 'Instrumentos de evaluación',
    ex: `<p><b>✅ Lista de cotejo:</b> valora la <b>presencia o ausencia</b> de indicadores (escala dicotómica, casilla de verificación).</p>
         <p><b>📊 Rúbrica:</b> matriz que describe <b>niveles de desempeño</b> para cada criterio o indicador.</p>
         <p><b>📁 Portafolio:</b> colección consciente de evidencias para valorar y reflexionar los aprendizajes. <b>📝 Examen objetivo</b> y <b>🛠️ proyecto</b> completan el repertorio.</p>
         <p>💡 Los instrumentos pueden ser cuantitativos o cualitativos, y se adaptan a la creatividad docente.</p>`,
    q: 'El instrumento que describe niveles de desempeño para cada criterio en una matriz es…',
    op: ['La rúbrica', 'La lista de cotejo', 'El portafolio de evidencias', 'El examen objetivo'],
    fb: 'La rúbrica gradúa niveles; la lista de cotejo solo verifica sí/no.' },

  /* ---------- B5 · Currículum ampliado ---------- */
  { id: 17, b: 'b5', t: 'El Currículum ampliado',
    ex: `<p>El <b>Currículum ampliado (Acompañamiento de las trayectorias estudiantiles)</b> establece las líneas de acción para acompañar al estudiantado con un compromiso hacia el cuidado, el bienestar común, los derechos humanos, la interculturalidad y la perspectiva de género, para favorecer la <b>permanencia</b>.</p>
         <p>Se guía por <b>tres ejes de formación</b>: <b>Transición entre niveles educativos</b>, <b>Programa Aula, Escuela y Comunidad (PAEC)</b> y <b>Formación Socioemocional</b>.</p>`,
    q: '¿Cuáles son los ejes de formación del Currículum ampliado?',
    op: ['Transición entre niveles educativos, PAEC y Formación Socioemocional', 'Lengua, Matemáticas y Ciencias', 'Tutoría, Orientación vocacional y Servicio social', 'Planeación, Evaluación y Retroalimentación'],
    fb: 'Tres ejes que acompañan la trayectoria del estudiantado.' },

  { id: 18, b: 'b5', t: 'El PAEC',
    ex: `<p>El <b>Programa Aula, Escuela y Comunidad</b> sitúa al estudiantado como <b>protagonista de proyectos comunitarios</b> con sentido social, socioemocional y educativo. Integra y transversaliza saberes de las asignaturas y ámbitos socioemocionales para analizar problemáticas del entorno y proponer alternativas.</p>
         <p>Idea clave: <b>no se trata de resolver grandes problemas, sino de generar sentido, comunidad y aprendizajes tangibles: el proceso es el aprendizaje</b>.</p>
         <p>💡 El docente acompaña para que el estudiantado formule preguntas y genere alternativas.</p>`,
    q: 'Para el PAEC, lo más importante es…',
    op: ['El proceso: generar sentido, comunidad y aprendizajes tangibles a partir de problemáticas cercanas', 'Resolver por completo un gran problema nacional', 'Que el docente elija el problema y diseñe la solución', 'Entregar un producto con la mejor presentación visual'],
    fb: 'En el PAEC, el proceso es el aprendizaje.' },

  { id: 19, b: 'b5', t: 'Ámbitos de la Formación Socioemocional',
    ex: `<p>Los ámbitos son espacios donde el estudiantado realiza acciones, actividades y proyectos cotidianos para <b>conocerse, tomar decisiones responsables y construir vínculos</b>. Son <b>cinco</b>:</p>
         <p>🤝 Práctica y colaboración ciudadana<br>🩺 Educación para la salud<br>⚽ Actividades físicas y deportivas<br>💜 Educación integral en sexualidad y género<br>🎨 Actividades artísticas y culturales</p>`,
    q: '¿Cuál de los siguientes NO es un ámbito de la Formación Socioemocional?',
    op: ['Educación financiera y emprendimiento', 'Práctica y colaboración ciudadana', 'Educación integral en sexualidad y género', 'Actividades artísticas y culturales'],
    fb: 'Los cinco ámbitos son: ciudadanía, salud, actividad física, sexualidad y género, y arte y cultura.' },

  { id: 20, b: 'b5', t: 'Las emociones en el Modelo 2025',
    ex: `<p>La Formación Socioemocional busca fortalecer capacidades para una <b>vida digna y plena</b>: pensamiento crítico, autorreflexión, expresión emocional, participación ciudadana y toma de decisiones éticas.</p>
         <p>Propone comprender <b>las emociones como una expresión de la vida colectiva</b>, desde una mirada <b>crítica, inclusiva, con perspectiva de género e intercultural</b>.</p>
         <p>💡 Es transversal: puede integrarse con los propósitos formativos de cualquier asignatura.</p>`,
    q: 'Desde el Modelo 2025, las emociones se comprenden como…',
    op: ['Una expresión de la vida colectiva, vista con mirada crítica, inclusiva, de género e intercultural', 'Un asunto privado que no corresponde a la escuela', 'Reacciones que deben controlarse mediante reglas de conducta', 'Un contenido exclusivo de la asignatura de Psicología'],
    fb: 'Lo emocional también es colectivo: se vive en comunidad.' }
];

/* ---------- Minijuegos para recuperar vidas ---------- */
const MEMO = [
  ['Meta educativa', 'Expresa la identidad de la asignatura'],
  ['Propósito formativo', 'Alcance educativo: lo que se espera aprender'],
  ['Contenido formativo', 'Capacidades, saberes y procesos ligados al estudiantado'],
  ['Perfil de egreso', 'Nueve características del horizonte formativo'],
  ['Transversalidad', 'Cruce de propósitos y contenidos entre asignaturas'],
  ['PAEC', 'Proyectos comunitarios con sentido social'],
  ['Lista de cotejo', 'Presencia o ausencia de indicadores'],
  ['Rúbrica', 'Niveles de desempeño por criterio'],
  ['Evaluación diagnóstica', 'Saberes previos al inicio del semestre'],
  ['Portafolio', 'Colección consciente de evidencias'],
  ['Portabilidad', 'Reconocer estudios al cambiar de plantel'],
  ['Currículum ampliado', 'Acompañamiento de las trayectorias estudiantiles']
];

const CLASIFICA = [
  { titulo: '¿En qué momento de la secuencia va?', cajas: ['🚪 Inicio', '🔧 Desarrollo', '🏁 Cierre'],
    items: [
      ['Recuperar saberes previos del grupo', 0], ['Plantear una pregunta detonadora', 0], ['Aplicar una evaluación diagnóstica', 0], ['Partir de una problemática vivida por el estudiantado', 0],
      ['Analizar casos en equipo con acompañamiento docente', 1], ['Evaluación formativa permanente', 1], ['Construir avances del producto', 1], ['Apoyar a quien necesita fortalecer la comprensión', 1],
      ['Retroalimentar el producto final', 2], ['Reflexionar sobre las dificultades enfrentadas', 2], ['Valorar el logro de los propósitos formativos', 2], ['Reconocer las nuevas capacidades adquiridas', 2]
    ] },
  { titulo: '¿Qué instrumento de evaluación es?', cajas: ['✅ Lista de cotejo', '📊 Rúbrica', '📁 Portafolio'],
    items: [
      ['Casillas Sí / No por indicador', 0], ['Escala dicotómica', 0], ['Verifica si el producto incluye cada elemento', 0], ['Valora presencia o ausencia de conductas', 0],
      ['Matriz con niveles Excelente – Insuficiente', 1], ['Describe cada nivel de desempeño', 1], ['Criterios en filas y niveles en columnas', 1], ['Gradúa la calidad de cada criterio', 1],
      ['Colección consciente de trabajos', 2], ['Muestra el avance a lo largo del curso', 2], ['Incluye reflexión sobre las evidencias', 2], ['Reúne evidencias de todo un programa', 2]
    ] },
  { titulo: '¿Currículum fundamental o ampliado?', cajas: ['📘 Fundamental', '🌱 Ampliado'],
    items: [
      ['Pensamiento Matemático', 0], ['Lengua y Comunicación', 0], ['Cultura Digital', 0], ['Conciencia Histórica', 0], ['Inglés', 0], ['Ciencias Sociales', 0],
      ['PAEC', 1], ['Formación Socioemocional', 1], ['Transición entre niveles educativos', 1], ['Educación para la salud', 1], ['Actividades artísticas y culturales', 1], ['Práctica y colaboración ciudadana', 1]
    ] }
];
