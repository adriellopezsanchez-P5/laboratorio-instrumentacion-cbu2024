/* A1 · Bóveda del MCCEMS — 25 tarjetas (una por pregunta del cuestionario oficial A1, 1 punto c/u)
   Explicaciones basadas en: SEP-SEMS-COSFAC (2025). Marco Curricular Común de la Educación Media Superior.
   Modelo Educativo 2025; presentaciones del Curso de instrumentación CBU 2024 (Día 1 y Día 2).
   Formato: ex = explicación (HTML), q = pregunta, op = opciones (la PRIMERA es la correcta; se barajan), fb = retroalimentación. */

const BLOQUES = [
  { id: 'b1', n: 'Fundamentos normativos', code: 'NORM', ico: '⚖️', c: '#38BDF8' },
  { id: 'b2', n: 'Currículum y planeación', code: 'CURR', ico: '🧩', c: '#8B5CF6' },
  { id: 'b3', n: 'Metodologías activas', code: 'METO', ico: '🚀', c: '#F59E0B' },
  { id: 'b4', n: 'Evaluación del aprendizaje', code: 'EVAL', ico: '📊', c: '#34D399' },
  { id: 'b5', n: 'Currículum ampliado', code: 'AMPL', ico: '🌱', c: '#FB7185' }
];

const TARJETAS = [
  /* ---------- NORM ---------- */
  { id: 1, b: 'b1', t: 'El artículo 3.º constitucional',
    ex: `<p>El artículo 3.º de la Constitución establece que <b>toda persona tiene derecho a la educación</b> y que el Estado la impartirá y garantizará desde la inicial hasta la superior.</p>
         <p>La educación que imparte el Estado, además de <b>obligatoria</b>, será <b>universal, inclusiva, pública, gratuita y laica</b>.</p>
         <p>💡 El Modelo 2025 retoma este principio: la educación como <b>derecho y bien común</b>, no como mercancía.</p>`,
    q: 'De acuerdo con el artículo 3.º constitucional, ¿cuál es una característica de la educación que imparte el Estado?',
    op: ['Es obligatoria, universal, inclusiva, pública, gratuita y laica.', 'Es opcional, selectiva, privada y confesional.', 'Es exclusivamente técnica y orientada al empleo.', 'Es homogénea y desvinculada de los contextos sociales.'],
    fb: 'Obligatoria, universal, inclusiva, pública, gratuita y laica: los seis rasgos del artículo 3.º.' },

  { id: 2, b: 'b1', t: 'Agenda 2030 · Objetivo 4',
    ex: `<p>La Agenda 2030 de la ONU tiene 17 Objetivos de Desarrollo Sostenible. El <b>Objetivo 4 (Educación de calidad)</b> plantea <b>garantizar una educación inclusiva y equitativa de calidad</b> y <b>promover oportunidades de aprendizaje permanente para todos</b>.</p>
         <p>💡 Coincide con el enfoque del MCCEMS: inclusión, equidad y aprendizaje a lo largo de la vida.</p>`,
    q: '¿Qué plantea el Objetivo 4 de la Agenda 2030?',
    op: ['Garantizar una educación inclusiva y equitativa de calidad y promover oportunidades de aprendizaje permanente para todos.', 'Incrementar únicamente la matrícula universitaria.', 'Priorizar la formación laboral sobre cualquier otro aprendizaje.', 'Unificar los planes de estudio sin considerar la diversidad cultural.'],
    fb: 'ODS 4: educación inclusiva, equitativa, de calidad y aprendizaje permanente.' },

  { id: 3, b: 'b1', t: 'La función del MCCEMS',
    ex: `<p>El MCCEMS <b>regula, orienta y norma</b> la EMS. Es el <b>referente de los aprendizajes necesarios, comunes y diversos</b> que integran la oferta educativa de las distintas instituciones.</p>
         <p>Asegura la homologación del Currículum fundamental y, al mismo tiempo, permite <b>diversificar contenidos</b> según los contextos regionales y locales. <b>No sustituye la autonomía didáctica</b> del docente.</p>`,
    q: '¿Qué función cumple el MCCEMS en la Educación Media Superior?',
    op: ['Servir como referente de aprendizajes mínimos, comunes y diversos para articular la oferta educativa.', 'Establecer un único modelo de gestión administrativa para todos los planteles.', 'Eliminar la diversidad de contenidos entre los subsistemas.', 'Sustituir la autonomía didáctica del personal docente.'],
    fb: 'Es un referente común que articula la oferta educativa respetando la diversidad.' },

  { id: 4, b: 'b1', t: 'El propósito del MCCEMS',
    ex: `<p>El Modelo 2025 del MCCEMS <b>contribuye a la formación integral</b> de adolescencias, juventudes y personas adultas mediante el Currículum fundamental y el Currículum ampliado.</p>
         <p>Busca que el estudiantado <b>aplique sus saberes en distintos contextos</b>: personal, familiar, académico, comunitario, social y laboral.</p>
         <p>💡 No se trata de uniformar la enseñanza ni de enfocarse solo en exámenes estandarizados.</p>`,
    q: '¿Cuál es el propósito principal del MCCEMS?',
    op: ['Contribuir a la formación integral del estudiantado y favorecer la aplicación de saberes en distintos contextos.', 'Incrementar el número de asignaturas por semestre.', 'Uniformar las estrategias de enseñanza en todos los grupos.', 'Priorizar exclusivamente los resultados de exámenes estandarizados.'],
    fb: 'Formación integral y aplicación de saberes en contextos reales.' },

  { id: 5, b: 'b1', t: 'El acuerdo que creó el MCCEMS',
    ex: `<p>La ruta normativa del MCCEMS en cuatro acuerdos secretariales:</p>
         <p>📜 <b>17/08/22</b> → <b>establece y regula inicialmente</b> el MCCEMS.<br>📜 <b>09/08/23</b> y <b>09/05/24</b> → lo actualizan y regulan.<br>📜 <b>21/08/25</b> → establece el <b>Modelo 2025</b> y abroga los acuerdos 09/08/23 y 09/05/24.</p>
         <p>💡 Truco: el primer acuerdo es del año <b>22</b>, el del Modelo 2025 es del <b>25</b>.</p>`,
    q: '¿Qué acuerdo estableció y reguló inicialmente el MCCEMS?',
    op: ['Acuerdo 17/08/22.', 'Acuerdo 09/08/23.', 'Acuerdo 09/05/24.', 'Acuerdo 21/08/25.'],
    fb: 'El 17/08/22 fue el acuerdo de origen del MCCEMS.' },

  { id: 6, b: 'b1', t: 'El acuerdo del Modelo 2025',
    ex: `<p>El <b>Acuerdo 21/08/25</b> establece el <b>Marco Curricular Común de la EMS, Modelo 2025</b>, y <b>abroga</b> (deja sin efecto) los acuerdos <b>09/08/23</b> y <b>09/05/24</b>.</p>
         <p>Es el mismo acuerdo que contiene el <b>artículo 63</b> sobre la evaluación formativa.</p>
         <p>💡 17/08/22 = origen · 21/08/25 = Modelo 2025.</p>`,
    q: '¿Qué acuerdo estableció el Modelo 2025 y abrogó los acuerdos 09/08/23 y 09/05/24?',
    op: ['Acuerdo 21/08/25.', 'Acuerdo 17/08/22.', 'Acuerdo 09/05/24.', 'Acuerdo 09/08/23.'],
    fb: 'El 21/08/25 es el acuerdo vigente del Modelo 2025.' },

  { id: 7, b: 'b1', t: 'Los recursos sociocognitivos',
    ex: `<p>En el MCCEMS, los <b>recursos sociocognitivos</b> se identificaron como el centro del currículum porque atraviesan todos los aprendizajes: <b>Comunicación (Lengua y Comunicación), Pensamiento matemático, Conciencia histórica y Cultura digital</b>.</p>
         <p>En el Modelo 2025 se <b>eliminó la distinción</b> entre áreas de conocimiento y recursos sociocognitivos: hoy todas son <b>asignaturas</b> del Currículum fundamental.</p>`,
    q: '¿Cuál de los siguientes conjuntos corresponde a los recursos sociocognitivos que el documento identifica como centro del MCCEMS?',
    op: ['Comunicación, pensamiento matemático, conciencia histórica y cultura digital.', 'Educación física, artes, orientación y tutoría.', 'Contabilidad, administración, derecho y economía.', 'Química, biología, física y geografía.'],
    fb: 'Comunicación, pensamiento matemático, conciencia histórica y cultura digital.' },

  /* ---------- CURR ---------- */
  { id: 8, b: 'b2', t: 'De UAC a asignatura',
    ex: `<p>En la actualización 2025, el término <b>Unidad de Aprendizaje Curricular (UAC)</b> cambió a <b>asignatura</b>, porque en la práctica así las seguían nombrando los docentes.</p>
         <p>Otros cambios del mismo tipo: <i>metas de aprendizaje</i> → <b>meta educativa</b> (una por asignatura); <i>progresiones</i> → <b>propósitos formativos</b> (máximo ocho por semestre); categorías y conceptos → <b>contenidos formativos</b>.</p>`,
    q: 'En la actualización del Modelo 2025, ¿qué término sustituyó a “Unidad de Aprendizaje Curricular (UAC)”?',
    op: ['Asignatura.', 'Progresión.', 'Meta de aprendizaje.', 'Componente laboral.'],
    fb: 'UAC → asignatura.' },

  { id: 9, b: 'b2', t: 'La planeación didáctica',
    ex: `<p>La <b>planeación didáctica (PD)</b> es el documento de programación pedagógica que organiza las <b>actividades de apertura, desarrollo y cierre</b>, junto con <b>propuestas de productos e instrumentos de evaluación</b>.</p>
         <p>Es un proceso de <b>reflexión y toma de decisiones</b> del docente a partir del contexto de su grupo (autonomía didáctica).</p>
         <p>💡 Otros documentos de programación pedagógica: programa de estudio, guía de estudio independiente y e-book.</p>`,
    q: '¿Qué documento de programación pedagógica integra actividades de apertura, desarrollo y cierre, así como propuestas de productos e instrumentos de evaluación?',
    op: ['La planeación didáctica.', 'El perfil de egreso.', 'El reglamento escolar.', 'El calendario de evaluaciones.'],
    fb: 'La PD organiza los tres momentos, los productos y los instrumentos.' },

  { id: 10, b: 'b2', t: '¿Qué es la transversalidad?',
    ex: `<p>La <b>transversalidad</b> es una estrategia para acceder al conocimiento complejo mediante el <b>cruce de los propósitos y contenidos formativos de distintas asignaturas</b>, para que los aprendizajes se <b>interconecten</b> de manera significativa.</p>
         <p>Rompe con la visión de cada asignatura como pieza aislada de un rompecabezas. No es repetir contenidos ni sustituir asignaturas.</p>`,
    q: '¿Cómo se concibe la transversalidad?',
    op: ['Como el cruce de propósitos y contenidos formativos de distintas asignaturas para interconectar aprendizajes.', 'Como la repetición de los mismos contenidos en todas las asignaturas.', 'Como la sustitución de las asignaturas por proyectos independientes.', 'Como una actividad extracurricular sin relación con el currículo.'],
    fb: 'Cruce de propósitos y contenidos para interconectar aprendizajes.' },

  { id: 11, b: 'b2', t: 'Intenciones de la transversalidad',
    ex: `<p>Las <b>intenciones formativas de la transversalidad</b> son cinco:</p>
         <p>1️⃣ Emplear los aprendizajes logrados en el aula, la escuela y la comunidad.<br>2️⃣ Aprender aspectos disciplinares y socioemocionales.<br>3️⃣ <b>Analizar y, en la medida de lo posible, solucionar problemáticas de la vida.</b><br>4️⃣ Transformar entornos locales, regionales y nacionales.<br>5️⃣ Favorecer la formación integral y la participación de todos los actores.</p>`,
    q: '¿Cuál es una intención formativa de la transversalidad?',
    op: ['Analizar y, en la medida de lo posible, solucionar problemáticas de la vida.', 'Evitar que el alumnado aplique conocimientos fuera del aula.', 'Separar los saberes disciplinares para profundizar en cada asignatura.', 'Reducir la participación de la comunidad educativa.'],
    fb: 'La transversalidad lleva el aprendizaje a los problemas de la vida.' },

  /* ---------- METO ---------- */
  { id: 12, b: 'b3', t: 'El docente en las metodologías activas',
    ex: `<p>En las <b>metodologías activas</b> el estudiantado participa de forma dinámica en la construcción de su conocimiento y deja de ser receptor pasivo.</p>
         <p>El docente actúa como <b>guía, facilitador y mediador del aprendizaje</b>: diseña experiencias que favorecen la participación, la autonomía y el pensamiento crítico.</p>`,
    q: 'En las metodologías activas, ¿qué papel desempeña principalmente el docente?',
    op: ['Actuar como guía, facilitador y mediador del aprendizaje.', 'Transmitir información para que el estudiante la memorice.', 'Limitar la participación para mantener el control del grupo.', 'Asignar actividades individuales sin interacción.'],
    fb: 'Guía, facilitador y mediador.' },

  { id: 13, b: 'b3', t: 'Aprendizaje basado en problemas',
    ex: `<p>En el <b>aprendizaje basado en problemas (ABP)</b> el grupo aprende los contenidos <b>al resolver una situación problemática real</b> o realista.</p>
         <p>Ruta típica: se presenta el problema → el grupo identifica lo que sabe y lo que necesita saber → investiga → propone y argumenta soluciones → reflexiona sobre lo aprendido.</p>
         <p>💡 El problema llega <b>antes</b> que la teoría: es el motor del aprendizaje.</p>`,
    q: '¿Cuál de las siguientes situaciones ejemplifica el aprendizaje basado en problemas?',
    op: ['El grupo aprende contenidos mediante la resolución de una situación problemática real.', 'El docente expone el tema y el grupo copia definiciones.', 'El alumnado memoriza una lista de conceptos sin aplicarlos.', 'El grupo reproduce un ejercicio resuelto sin analizarlo.'],
    fb: 'En el ABP, el problema real es el punto de partida.' },

  { id: 14, b: 'b3', t: 'El aula invertida',
    ex: `<p>En el <b>aula invertida</b> se “invierte” el orden tradicional: los <b>contenidos teóricos se revisan fuera del aula</b> (videos, lecturas, podcasts) y el <b>tiempo presencial se dedica a actividades prácticas</b>, resolución de dudas y trabajo colaborativo con acompañamiento docente.</p>
         <p>💡 La clase se convierte en un taller, no en una exposición.</p>`,
    q: '¿Qué caracteriza la metodología del aula invertida?',
    op: ['Los contenidos teóricos se revisan fuera del aula y el tiempo presencial se dedica a actividades prácticas.', 'El docente desarrolla toda la teoría durante la clase y elimina el trabajo autónomo.', 'El alumnado trabaja exclusivamente con exámenes al inicio de cada sesión.', 'Las actividades se realizan sin orientación ni acompañamiento docente.'],
    fb: 'Teoría en casa, práctica en clase.' },

  /* ---------- EVAL ---------- */
  { id: 15, b: 'b4', t: 'Artículo 63 · evaluación formativa',
    ex: `<p>Según el <b>artículo 63 del Acuerdo 21/08/25</b>, la evaluación formativa es una herramienta de apoyo al trabajo en el aula cuya <b>función principal es la retroalimentación de la enseñanza y el aprendizaje</b>.</p>
         <p>Tiene un <b>doble destinatario</b>: la comunidad docente (ajusta su planeación) y la comunidad estudiantil (recibe retroalimentaciones puntuales para acercarse al propósito formativo).</p>`,
    q: 'De acuerdo con el artículo 63 del Acuerdo 21/08/25, ¿cuál es la función principal de la evaluación formativa?',
    op: ['Retroalimentar la enseñanza y el aprendizaje, con la comunidad docente y estudiantil como destinatarias.', 'Asignar una calificación definitiva al finalizar el semestre.', 'Comparar públicamente el rendimiento de los grupos.', 'Determinar únicamente quién acredita la asignatura.'],
    fb: 'Retroalimentar a docentes y estudiantes.' },

  { id: 16, b: 'b4', t: 'La evaluación diagnóstica',
    ex: `<p>Al inicio del semestre, la <b>evaluación diagnóstica</b> permite al docente <b>reconocer los conocimientos, saberes, capacidades y procesos previos</b> del estudiantado.</p>
         <p>Ese punto de partida <b>orienta la planeación didáctica</b>: ayuda a adaptar propósitos y contenidos formativos a las necesidades del grupo. No sirve para calificar.</p>`,
    q: '¿Qué permite realizar la evaluación diagnóstica al inicio del semestre?',
    op: ['Reconocer conocimientos, saberes, capacidades y procesos previos para orientar la planeación.', 'Establecer la calificación final de cada estudiante.', 'Verificar solamente el cumplimiento de tareas.', 'Reemplazar la planeación didáctica por un examen.'],
    fb: 'Diagnosticar para planear mejor.' },

  { id: 17, b: 'b4', t: 'Componentes de la evaluación formativa',
    ex: `<p>Los <b>cuatro componentes esenciales</b> de la evaluación formativa son:</p>
         <p>1️⃣ <b>Identificar el vacío</b> entre el aprendizaje actual y el propósito o meta deseada.<br>2️⃣ <b>Retroalimentación.</b><br>3️⃣ <b>Participación del estudiantado.</b><br>4️⃣ <b>Grado de avance</b> en el aprendizaje.</p>
         <p>💡 No incluye notas sin criterios, pruebas únicas finales ni comparaciones entre estudiantes.</p>`,
    q: '¿Cuál de los siguientes elementos forma parte de los cuatro componentes esenciales de la evaluación formativa?',
    op: ['Identificar el vacío entre el aprendizaje y el propósito o meta deseada.', 'Asignar una nota sin comunicar criterios.', 'Aplicar una prueba única al finalizar el semestre.', 'Comparar el desempeño del estudiante con el de sus compañeros.'],
    fb: 'Identificar el vacío es el primer componente.' },

  { id: 18, b: 'b4', t: 'Rúbrica vs. lista de cotejo',
    ex: `<p><b>✅ Lista de cotejo:</b> verifica la <b>presencia o ausencia</b> de indicadores (escala dicotómica: sí / no).</p>
         <p><b>📊 Rúbrica:</b> matriz que <b>describe distintos niveles de desempeño</b> (excelente, satisfactorio, básico…) <b>asociados con indicadores</b> o criterios.</p>
         <p>💡 Ejemplo del curso: la A2 se evalúa con rúbrica y la A3 con lista de cotejo.</p>`,
    q: '¿Qué distingue a una rúbrica de una lista de cotejo?',
    op: ['La rúbrica describe distintos niveles de desempeño asociados con indicadores.', 'La rúbrica solo registra si una actividad se entregó.', 'La rúbrica se utiliza exclusivamente para evaluar conocimientos memorísticos.', 'La rúbrica no requiere criterios ni descriptores.'],
    fb: 'Rúbrica = niveles de desempeño; lista de cotejo = sí/no.' },

  { id: 19, b: 'b4', t: 'La evaluación en el reglamento UAEMéx',
    ex: `<p>De acuerdo con el <b>artículo 172 del Reglamento de la Educación Media Superior de la UAEMéx</b>, la evaluación ordinaria se realiza mediante <b>dos evaluaciones parciales</b> y, en su caso, <b>una evaluación final</b>.</p>
         <p>💡 En el CBU 2024 se <b>reincorporó la evaluación final</b> (artículo 176 Ter del mismo reglamento).</p>`,
    q: 'Según el artículo 172 del Reglamento de la Educación Media Superior de la UAEMéx, ¿cómo se realiza la evaluación ordinaria?',
    op: ['Mediante dos evaluaciones parciales y, en su caso, una evaluación final.', 'Mediante una sola evaluación final obligatoria.', 'Mediante evaluaciones semanales que sustituyen los parciales.', 'Mediante un portafolio único al terminar el ciclo.'],
    fb: 'Dos parciales y, en su caso, una final.' },

  /* ---------- AMPL ---------- */
  { id: 20, b: 'b5', t: 'Transición entre niveles educativos',
    ex: `<p>Es un eje del Currículum ampliado que reconoce los cambios de nivel como momentos clave en la vida del estudiantado.</p>
         <p>Busca <b>acompañar los cambios personales y educativos</b> mediante estrategias que conecten la Educación Básica, Media Superior y Superior, para favorecer <b>trayectorias continuas e integrales</b> y la permanencia.</p>`,
    q: '¿Qué busca el eje de transición entre niveles educativos del Currículum Ampliado?',
    op: ['Acompañar los cambios personales y educativos para favorecer trayectorias continuas e integrales.', 'Separar las trayectorias de Educación Básica, Media Superior y Superior.', 'Concentrar el acompañamiento únicamente en el último semestre.', 'Homologar las experiencias personales de todo el estudiantado.'],
    fb: 'Acompañar para dar continuidad a la trayectoria.' },

  { id: 21, b: 'b5', t: 'Los tres ejes del Currículum ampliado',
    ex: `<p>El <b>Currículum ampliado (Acompañamiento de las trayectorias estudiantiles)</b> se guía por <b>tres ejes de formación</b>:</p>
         <p>🔁 <b>Transición entre niveles educativos</b><br>🏘️ <b>Programa Aula, Escuela y Comunidad (PAEC)</b><br>💗 <b>Formación socioemocional</b></p>
         <p>💡 Comunicación, pensamiento matemático y cultura digital son asignaturas del Currículum <i>fundamental</i>.</p>`,
    q: '¿Cuáles son los tres ejes de formación que guían el Currículum Ampliado?',
    op: ['Transición entre niveles educativos, PAEC y formación socioemocional.', 'Evaluación diagnóstica, evaluación sumativa y acreditación.', 'Comunicación, pensamiento matemático y cultura digital.', 'Planeación didáctica, tutoría y gestión escolar.'],
    fb: 'Transición, PAEC y formación socioemocional.' },

  { id: 22, b: 'b5', t: 'Propósito de la Formación Socioemocional',
    ex: `<p>La <b>Formación Socioemocional</b> busca <b>fortalecer capacidades para una vida digna y plena</b>: pensamiento crítico, <b>autorreflexión</b>, <b>expresión emocional</b>, participación ciudadana y <b>toma de decisiones éticas</b>.</p>
         <p>Comprende las emociones como expresión de la vida colectiva, con mirada crítica, inclusiva, de género e intercultural.</p>`,
    q: '¿Cuál es uno de los propósitos de la Formación Socioemocional?',
    op: ['Fortalecer capacidades para una vida digna y plena, como la autorreflexión, la expresión emocional y la toma de decisiones éticas.', 'Desarrollar exclusivamente habilidades para el empleo.', 'Reemplazar los contenidos disciplinares por actividades recreativas.', 'Evaluar el comportamiento mediante una calificación única.'],
    fb: 'Capacidades para una vida digna y plena.' },

  { id: 23, b: 'b5', t: 'Ámbitos de la Formación Socioemocional',
    ex: `<p>Los <b>cinco ámbitos</b> de la Formación Socioemocional son espacios donde el estudiantado realiza acciones y proyectos cotidianos:</p>
         <p>🤝 Práctica y colaboración ciudadana<br>🩺 Educación para la salud<br>⚽ Actividades físicas y deportivas<br>💜 <b>Educación integral en sexualidad y género</b><br>🎨 Actividades artísticas y culturales</p>
         <p>💡 Pensamiento matemático, conciencia histórica y comunicación son asignaturas, no ámbitos.</p>`,
    q: '¿Cuál de las siguientes opciones corresponde a un ámbito de la Formación Socioemocional del Currículum Ampliado?',
    op: ['Educación Integral en Sexualidad y Género.', 'Pensamiento matemático aplicado.', 'Conciencia histórica.', 'Comunicación y lectura.'],
    fb: 'Educación integral en sexualidad y género es uno de los cinco ámbitos.' },

  { id: 24, b: 'b5', t: 'La función del PAEC',
    ex: `<p>El <b>Programa Aula, Escuela y Comunidad (PAEC)</b> sitúa al estudiantado como protagonista de proyectos comunitarios.</p>
         <p>Su propósito: <b>integrar y transversalizar los conocimientos de las asignaturas y los ámbitos socioemocionales</b> para <b>analizar problemáticas</b> del entorno y <b>proponer alternativas</b> de solución o apoyo.</p>
         <p>💡 “No se trata de resolver grandes problemas, sino de generar sentido, comunidad y aprendizajes tangibles: el proceso es el aprendizaje”.</p>`,
    q: '¿Qué función cumple el PAEC dentro del Currículum Ampliado?',
    op: ['Integrar y transversalizar conocimientos de asignaturas y ámbitos socioemocionales para analizar problemáticas y proponer alternativas.', 'Organizar exclusivamente eventos culturales fuera del plantel.', 'Reemplazar los programas de asignatura por actividades comunitarias.', 'Desarrollar proyectos sin relación con las necesidades del entorno.'],
    fb: 'Integrar y transversalizar para analizar y proponer.' },

  { id: 25, b: 'b5', t: 'El docente en el PAEC',
    ex: `<p>Cada actor tiene una función en el PAEC:</p>
         <p>🎒 <b>Comunidad estudiantil:</b> formula temas, situaciones o problemáticas a partir de sus intereses.<br>👩‍🏫 <b>Comunidad docente:</b> <b>acompaña al estudiantado para que formule preguntas, genere alternativas de solución y aplique los conocimientos</b> de su trayectoria.<br>🏫 <b>Comunidad directiva:</b> registra el proyecto en la plataforma de Responsabilidad Social y hace posible su implementación.</p>`,
    q: 'En el PAEC, ¿cuál es la función principal de la comunidad docente?',
    op: ['Acompañar al estudiantado para formular preguntas, generar alternativas de solución y aplicar los conocimientos adquiridos.', 'Elegir unilateralmente las problemáticas y ejecutar todas las actividades.', 'Limitar la participación estudiantil a la difusión de resultados.', 'Autorizar únicamente los recursos económicos del proyecto.'],
    fb: 'El docente acompaña; el estudiantado protagoniza.' }
];

/* ---------- Minijuegos ---------- */
const MEMO = [
  ['Acuerdo 17/08/22', 'Establece y regula inicialmente el MCCEMS'],
  ['Acuerdo 21/08/25', 'Establece el Modelo 2025'],
  ['Artículo 63', 'Función de la evaluación formativa'],
  ['ODS 4', 'Educación inclusiva, equitativa y de calidad'],
  ['Transversalidad', 'Cruce de propósitos y contenidos'],
  ['PAEC', 'Proyectos comunitarios con sentido social'],
  ['Lista de cotejo', 'Presencia o ausencia de indicadores'],
  ['Rúbrica', 'Niveles de desempeño por criterio'],
  ['Evaluación diagnóstica', 'Saberes previos al inicio del semestre'],
  ['Aula invertida', 'Teoría fuera del aula, práctica en clase'],
  ['ABP', 'Aprender resolviendo un problema real'],
  ['Asignatura', 'Término que sustituyó a la UAC']
];

const CLASIFICA = [
  { titulo: '¿En qué momento de la secuencia va?', cajas: ['🚪 Apertura', '🔧 Desarrollo', '🏁 Cierre'],
    items: [['Recuperar saberes previos del grupo', 0], ['Plantear una pregunta detonadora', 0], ['Aplicar una evaluación diagnóstica', 0], ['Partir de una problemática vivida por el estudiantado', 0],
      ['Analizar casos en equipo con acompañamiento', 1], ['Evaluación formativa permanente', 1], ['Construir avances del producto', 1], ['Apoyar a quien necesita fortalecer la comprensión', 1],
      ['Retroalimentar el producto final', 2], ['Reflexionar sobre las dificultades enfrentadas', 2], ['Valorar el logro de los propósitos formativos', 2], ['Reconocer nuevas capacidades adquiridas', 2]] },
  { titulo: '¿Currículum fundamental o ampliado?', cajas: ['📘 Fundamental', '🌱 Ampliado'],
    items: [['Pensamiento Matemático', 0], ['Lengua y Comunicación', 0], ['Cultura Digital', 0], ['Conciencia Histórica', 0], ['Inglés', 0], ['Ciencias Sociales', 0],
      ['PAEC', 1], ['Formación Socioemocional', 1], ['Transición entre niveles educativos', 1], ['Educación para la salud', 1], ['Actividades artísticas y culturales', 1], ['Práctica y colaboración ciudadana', 1]] },
  { titulo: '¿Qué acuerdo es?', cajas: ['📜 17/08/22', '📜 21/08/25'],
    items: [['Origen del MCCEMS', 0], ['Primer acuerdo que lo regula', 0], ['Acuerdo de 2022', 0],
      ['Modelo Educativo 2025', 1], ['Abroga los acuerdos 09/08/23 y 09/05/24', 1], ['Contiene el artículo 63 sobre evaluación formativa', 1]] }
];
