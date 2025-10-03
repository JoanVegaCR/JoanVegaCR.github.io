// ==================== VARIABLES GLOBALES ====================
let currentSection = 'inicio';
let currentLevel = 0;
let userAnswers = {};
let quizChecked = false;

// ==================== BANCO DE PREGUNTAS ====================

// NIVEL 1: BÁSICO (15 preguntas: 5+5+5)
const questionsLevel1 = [
    // MATEMÁTICAS NIVEL 1 (5 preguntas)
    {
        id: 1, 
        section: 'mate', 
        q: '¿Cuál es el siguiente número en la secuencia: 5, 10, 15, 20, __?', 
        opts: ['23', '25', '30', '35'], 
        correct: 1, 
        exp: 'Patrón de suma constante: se suma 5 cada vez. 20 + 5 = 25'
    },
    {
        id: 2, 
        section: 'mate', 
        q: 'Calcula: 2/4 + 1/4', 
        opts: ['1/4', '3/4', '2/8', '3/8'], 
        correct: 1, 
        exp: 'Mismo denominador: sumas solo los numeradores. 2+1=3, denominador se mantiene en 4. Respuesta: 3/4'
    },
    {
        id: 3, 
        section: 'mate', 
        q: 'Resuelve: 48 ÷ 6', 
        opts: ['6', '7', '8', '9'], 
        correct: 2, 
        exp: 'Preguntamos: ¿Cuántas veces cabe 6 en 48? 6 × 8 = 48, por lo tanto 48 ÷ 6 = 8'
    },
    {
        id: 4, 
        section: 'mate', 
        q: '¿Qué número sigue en el patrón multiplicativo: 2, 4, 8, 16, __?', 
        opts: ['20', '24', '32', '40'], 
        correct: 2, 
        exp: 'Patrón multiplicativo: se multiplica por 2 cada vez. 16 × 2 = 32'
    },
    {
        id: 5, 
        section: 'mate', 
        q: 'Un gráfico de barras sirve principalmente para:', 
        opts: ['Mostrar cambios en el tiempo', 'Comparar cantidades entre categorías', 'Mostrar porcentajes de un todo', 'Hacer predicciones'], 
        correct: 1, 
        exp: 'Los gráficos de barras son ideales para comparar cantidades de diferentes categorías de forma visual'
    },
    
    // LECTURA NIVEL 1 (5 preguntas) - CON TEXTOS
    {
        id: 6, 
        section: 'lectura',
        text: 'La mariposa monarca es conocida por su increíble viaje migratorio. Cada año, millones de estas mariposas viajan más de 4,000 kilómetros desde Canadá y Estados Unidos hasta los bosques de México, donde pasan el invierno. Este viaje es único en el mundo de los insectos, ya que ninguna otra especie de mariposa realiza una migración tan larga. Las mariposas monarca utilizan el sol y el campo magnético terrestre para orientarse durante su viaje. Lamentablemente, la población de mariposas monarca ha disminuido un 80% en las últimas dos décadas debido a la pérdida de su hábitat y al uso de pesticidas.',
        q: '¿Cuál es la idea principal del texto?', 
        opts: ['Las mariposas monarca son bonitas', 'Las mariposas monarca realizan una migración única y están en peligro', 'Los pesticidas son malos para las mariposas', 'Canadá está muy lejos de México'], 
        correct: 1, 
        exp: 'La idea principal combina la migración única con el peligro de disminución poblacional'
    },
    {
        id: 7, 
        section: 'lectura',
        text: 'La mariposa monarca es conocida por su increíble viaje migratorio. Cada año, millones de estas mariposas viajan más de 4,000 kilómetros desde Canadá y Estados Unidos hasta los bosques de México, donde pasan el invierno. Este viaje es único en el mundo de los insectos, ya que ninguna otra especie de mariposa realiza una migración tan larga. Las mariposas monarca utilizan el sol y el campo magnético terrestre para orientarse durante su viaje. Lamentablemente, la población de mariposas monarca ha disminuido un 80% en las últimas dos décadas debido a la pérdida de su hábitat y al uso de pesticidas.',
        q: 'Según el texto, ¿qué usan las mariposas para orientarse?', 
        opts: ['El viento y las estrellas', 'El sol y el campo magnético', 'Los olores y los sonidos', 'Las montañas y los ríos'], 
        correct: 1, 
        exp: 'El texto menciona explícitamente que usan "el sol y el campo magnético terrestre"'
    },
    {
        id: 8, 
        section: 'lectura',
        text: 'La mariposa monarca es conocida por su increíble viaje migratorio. Cada año, millones de estas mariposas viajan más de 4,000 kilómetros desde Canadá y Estados Unidos hasta los bosques de México, donde pasan el invierno. Este viaje es único en el mundo de los insectos, ya que ninguna otra especie de mariposa realiza una migración tan larga. Las mariposas monarca utilizan el sol y el campo magnético terrestre para orientarse durante su viaje. Lamentablemente, la población de mariposas monarca ha disminuido un 80% en las últimas dos décadas debido a la pérdida de su hábitat y al uso de pesticidas.',
        q: '"Sus ojos eran dos soles brillantes" es un ejemplo de:', 
        opts: ['Símil', 'Metáfora', 'Hipérbole', 'Personificación'], 
        correct: 1, 
        exp: 'Es metáfora porque identifica directamente (son = es) sin usar palabras comparativas como "como"'
    },
    {
        id: 9, 
        section: 'lectura',
        text: 'La mariposa monarca es conocida por su increíble viaje migratorio. Cada año, millones de estas mariposas viajan más de 4,000 kilómetros desde Canadá y Estados Unidos hasta los bosques de México, donde pasan el invierno. Este viaje es único en el mundo de los insectos, ya que ninguna otra especie de mariposa realiza una migración tan larga. Las mariposas monarca utilizan el sol y el campo magnético terrestre para orientarse durante su viaje. Lamentablemente, la población de mariposas monarca ha disminuido un 80% en las últimas dos décadas debido a la pérdida de su hábitat y al uso de pesticidas.',
        q: '¿Qué se puede inferir sobre el futuro de las mariposas monarca?', 
        opts: ['Van a aumentar en número', 'Podrían desaparecer si no se toman medidas', 'Se mudarán a otros países', 'Cambiarán de color'], 
        correct: 1, 
        exp: 'La disminución del 80% sugiere que podrían desaparecer si no se protegen'
    },
    {
        id: 10, 
        section: 'lectura',
        text: 'La mariposa monarca es conocida por su increíble viaje migratorio. Cada año, millones de estas mariposas viajan más de 4,000 kilómetros desde Canadá y Estados Unidos hasta los bosques de México, donde pasan el invierno. Este viaje es único en el mundo de los insectos, ya que ninguna otra especie de mariposa realiza una migración tan larga. Las mariposas monarca utilizan el sol y el campo magnético terrestre para orientarse durante su viaje. Lamentablemente, la población de mariposas monarca ha disminuido un 80% en las últimas dos décadas debido a la pérdida de su hábitat y al uso de pesticidas.',
        q: '"Rápido como un rayo" es un ejemplo de:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 1, 
        exp: 'Es símil porque usa la palabra "como" para establecer una comparación explícita'
    },
    
    // ACTITUDES NIVEL 1 (5 preguntas)
    {
        id: 11, 
        section: 'actitudes', 
        q: 'Si olvidas tu tarea en casa, lo más responsable es:', 
        opts: ['Mentir al profesor diciendo que la hiciste', 'Culpar a tu hermano por esconderla', 'Asumir el error honestamente y pedir disculpas', 'No decir nada y esperar que no se note'], 
        correct: 2, 
        exp: 'La responsabilidad implica asumir los propios errores con honestidad y buscar soluciones constructivas'
    },
    {
        id: 12, 
        section: 'actitudes', 
        q: 'En un trabajo grupal, si un compañero tiene una idea diferente a la tuya:', 
        opts: ['Ignoras su idea porque la tuya es mejor', 'Escuchas con atención y buscas llegar a un acuerdo', 'Impones tu idea porque eres más inteligente', 'Te quejas con otros del grupo'], 
        correct: 1, 
        exp: 'El trabajo en equipo efectivo requiere escucha activa, respeto por las ideas de otros y capacidad de colaboración'
    },
    {
        id: 13, 
        section: 'actitudes', 
        q: 'Si sacas una mala nota en un examen, la actitud más resiliente es:', 
        opts: ['Culpar al profesor por hacer preguntas difíciles', 'Revisar tus errores, aprender de ellos y prepararte mejor', 'Rendirte porque no eres bueno en esa materia', 'No te importa porque es solo una nota'], 
        correct: 1, 
        exp: 'La resiliencia implica aprender de los fracasos, adaptarse y seguir esforzándose con una actitud positiva'
    },
    {
        id: 14, 
        section: 'actitudes', 
        q: 'La motivación más fuerte y duradera para estudiar es:', 
        opts: ['Evitar castigos de tus padres', 'Genuino interés por aprender y crecer', 'Sacar buenas notas para presumir', 'Agradar a tus profesores'], 
        correct: 1, 
        exp: 'La motivación intrínseca (aprender por interés personal) es más fuerte y sostenible que las recompensas externas'
    },
    {
        id: 15, 
        section: 'actitudes', 
        q: 'Respetar a un compañero que piensa diferente significa:', 
        opts: ['Estar siempre de acuerdo con él', 'Valorar su opinión aunque no la compartas', 'Evitar hablarle para no discutir', 'Imitar todo lo que hace'], 
        correct: 1, 
        exp: 'El respeto genuino implica valorar a otros aunque tengan opiniones diferentes a las nuestras'
    }
];

// NIVEL 2: INTERMEDIO (30 preguntas: 10+10+10)
const questionsLevel2 = [
    // MATEMÁTICAS NIVEL 2 (10 preguntas)
    {
        id: 16, 
        section: 'mate', 
        q: '¿Cuál es el siguiente número: 3, 9, 27, 81, __?', 
        opts: ['162', '243', '324', '405'], 
        correct: 1, 
        exp: 'Patrón multiplicativo por 3: 3×3=9, 9×3=27, 27×3=81, 81×3=243'
    },
    {
        id: 17, 
        section: 'mate', 
        q: 'Calcula: 3/5 + 2/10', 
        opts: ['5/15', '8/10', '5/10', '1'], 
        correct: 1, 
        exp: 'MCM(5,10)=10. Convertimos: 3/5=6/10. Sumamos: 6/10+2/10=8/10=4/5'
    },
    {
        id: 18, 
        section: 'mate', 
        q: 'Resuelve: 144 ÷ 12', 
        opts: ['11', '12', '13', '14'], 
        correct: 1, 
        exp: '¿Cuántas veces cabe 12 en 144? 12 × 12 = 144, por lo tanto 144 ÷ 12 = 12'
    },
    {
        id: 19, 
        section: 'mate', 
        q: 'Calcula: 2/3 × 3/4', 
        opts: ['5/7', '6/12', '1/2', '2/3'], 
        correct: 2, 
        exp: 'Multiplicamos numeradores y denominadores: (2×3)/(3×4)=6/12. Simplificando: 6/12=1/2'
    },
    {
        id: 20, 
        section: 'mate', 
        q: '¿Qué número sigue en el patrón: 100, 90, 80, 70, __?', 
        opts: ['65', '60', '55', '50'], 
        correct: 1, 
        exp: 'Patrón de resta constante: se resta 10 cada vez. 70 - 10 = 60'
    },
    {
        id: 21, 
        section: 'mate', 
        q: 'Calcula: 3.5 + 2.75', 
        opts: ['5.25', '6.25', '6.50', '5.50'], 
        correct: 1, 
        exp: 'Alineamos decimales: 3.50 + 2.75 = 6.25'
    },
    {
        id: 22, 
        section: 'mate', 
        q: 'En un patrón geométrico, cada figura tiene 2 lados más que la anterior. Si la 3ª figura tiene 8 lados, ¿cuántos tiene la 5ª?', 
        opts: ['10', '12', '14', '16'], 
        correct: 1, 
        exp: 'Patrón +2: 3ª=8, 4ª=10, 5ª=12 lados'
    },
    {
        id: 23, 
        section: 'mate', 
        q: 'María tiene 240 colones y gasta 3/8 de ese dinero. ¿Cuánto le queda?', 
        opts: ['90 colones', '120 colones', '150 colones', '180 colones'], 
        correct: 2, 
        exp: 'Gasta: 240 × 3/8 = 90. Le queda: 240 - 90 = 150 colones'
    },
    {
        id: 24, 
        section: 'mate', 
        q: 'Calcula: 3/4 ÷ 1/2', 
        opts: ['3/8', '3/2', '1/2', '4/3'], 
        correct: 1, 
        exp: 'Invertimos la segunda y multiplicamos: 3/4 × 2/1 = 6/4 = 3/2'
    },
    {
        id: 25, 
        section: 'mate', 
        q: 'Un gráfico circular muestra que el 40% del presupuesto es para salarios. Si el presupuesto total es 500,000 colones, ¿cuánto se destina a salarios?', 
        opts: ['150,000', '200,000', '250,000', '300,000'], 
        correct: 1, 
        exp: '40% de 500,000 = 0.40 × 500,000 = 200,000 colones'
    },
    
    // LECTURA NIVEL 2 (10 preguntas) - CON TEXTOS
    {
        id: 26, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: '¿Cuál es la idea principal del texto?', 
        opts: ['La IA va a reemplazar a todos los médicos', 'La IA está transformando la medicina pero como herramienta complementaria', 'Los radiólogos ya no son necesarios', 'Los medicamentos son muy caros'], 
        correct: 1, 
        exp: 'El texto presenta los beneficios de la IA pero aclara que será una herramienta complementaria'
    },
    {
        id: 27, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: '"Te esperé mil años" es un ejemplo de:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 2, 
        exp: 'Es hipérbole: una exageración intencionada para enfatizar que esperó mucho tiempo'
    },
    {
        id: 28, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Inferir en un texto significa:', 
        opts: ['Leer muy rápido', 'Deducir información no explícita usando pistas', 'Memorizar todo', 'Copiar exactamente lo que dice'], 
        correct: 1, 
        exp: 'Inferir es deducir o concluir información que no está escrita explícitamente, usando pistas del texto y conocimientos previos'
    },
    {
        id: 29, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Según el texto, ¿qué ventaja tiene la IA en el diagnóstico médico?', 
        opts: ['Es más barata que los médicos', 'Puede analizar más rápido y detectar patrones que los humanos podrían pasar por alto', 'No necesita entrenamiento', 'Funciona sin electricidad'], 
        correct: 1, 
        exp: 'El texto menciona que puede "analizar miles de imágenes en minutos" y detectar "patrones que el ojo humano podría pasar por alto"'
    },
    {
        id: 30, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Lee: "Ana tomó su abrigo grueso y bufanda antes de salir. El termómetro marcaba 5°C." ¿Qué podemos inferir?', 
        opts: ['Es verano', 'Hace mucho calor', 'Hace frío', 'Va a llover'], 
        correct: 2, 
        exp: 'Inferencia basada en pistas: abrigo grueso, bufanda y temperatura de 5°C indican que hace frío'
    },
    {
        id: 31, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Las ideas secundarias en un texto sirven para:', 
        opts: ['Confundir al lector', 'Apoyar y desarrollar la idea principal', 'Cambiar completamente de tema', 'Decorar el texto'], 
        correct: 1, 
        exp: 'Las ideas secundarias apoyan, ejemplifican y desarrollan la idea principal del texto'
    },
    {
        id: 32, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: '"La ciudad nunca duerme" es un ejemplo de:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 3, 
        exp: 'Personificación: se da a la ciudad (no humana) la capacidad humana de dormir'
    },
    {
        id: 33, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Para entender una palabra desconocida en un texto, lo más efectivo es:', 
        opts: ['Ignorarla y seguir leyendo', 'Usar las pistas del contexto', 'Inventar un significado', 'Saltarse todo el párrafo'], 
        correct: 1, 
        exp: 'El contexto (palabras y frases cercanas) proporciona pistas valiosas para deducir el significado de palabras desconocidas'
    },
    {
        id: 34, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: 'Lee: "Los científicos alertan que el 90% de los glaciares se han reducido. Las temperaturas aumentaron 2°C en 20 años. Especies migran hacia los polos." ¿Qué conclusión lógica extraes?', 
        opts: ['Los glaciares crecen', 'Hay evidencia de cambio climático', 'Las temperaturas bajan', 'No hay cambios'], 
        correct: 1, 
        exp: 'Conclusión lógica basada en múltiples evidencias convergentes: reducción de glaciares, aumento de temperatura, migración de especies'
    },
    {
        id: 35, 
        section: 'lectura',
        text: 'La inteligencia artificial está transformando radicalmente el campo médico. Los sistemas de IA pueden analizar miles de imágenes médicas en minutos, detectando patrones que el ojo humano podría pasar por alto. Por ejemplo, en el diagnóstico temprano de cáncer, los algoritmos han demostrado una precisión del 94%, superando en algunos casos a los radiólogos experimentados. Además, la IA está revolucionando el descubrimiento de medicamentos al predecir cómo interactuarán diferentes compuestos químicos, reduciendo el tiempo y costo de la investigación. Sin embargo, los expertos advierten que la IA no reemplazará completamente a los médicos, sino que se convertirá en una herramienta complementaria que les permitirá centrarse en el aspecto humano de la atención médica: la empatía y el juicio ético.',
        q: '"Este libro pesa una tonelada" es:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 2, 
        exp: 'Hipérbole: exageración para enfatizar que el libro es muy pesado (obviamente no pesa literalmente 1000 kg)'
    },
    
    // ACTITUDES NIVEL 2 (10 preguntas)
    {
        id: 36, 
        section: 'actitudes', 
        q: 'Un estudiante verdaderamente responsable:', 
        opts: ['Hace tareas solo cuando hay tiempo', 'Organiza su tiempo y cumple compromisos', 'Culpa a otros cuando falla', 'Estudia solo un día antes'], 
        correct: 1, 
        exp: 'La responsabilidad genuina incluye planificación, organización del tiempo y cumplimiento consistente de compromisos'
    },
    {
        id: 37, 
        section: 'actitudes', 
        q: 'Para que un equipo funcione bien es fundamental:', 
        opts: ['Que una persona haga todo', 'Escuchar activamente a todos los miembros', 'Trabajar individualmente sin comunicarse', 'Criticar constantemente a los demás'], 
        correct: 1, 
        exp: 'La escucha activa, comunicación efectiva y respeto mutuo son pilares del trabajo en equipo exitoso'
    },
    {
        id: 38, 
        section: 'actitudes', 
        q: 'Una persona resiliente ante un fracaso académico:', 
        opts: ['Se rinde inmediatamente', 'Analiza errores, aprende y sigue intentando', 'Culpa exclusivamente a factores externos', 'Evita volver a intentarlo'], 
        correct: 1, 
        exp: 'La resiliencia implica capacidad de recuperación, aprendizaje de errores y persistencia con actitud constructiva'
    },
    {
        id: 39, 
        section: 'actitudes', 
        q: 'La motivación más efectiva a largo plazo para estudiar proviene de:', 
        opts: ['Miedo al castigo', 'Curiosidad genuina y deseo de crecimiento personal', 'Presión social constante', 'Recompensas materiales'], 
        correct: 1, 
        exp: 'La motivación intrínseca (interés genuino, curiosidad) es más sostenible y efectiva que las motivaciones externas'
    },
    {
        id: 40, 
        section: 'actitudes', 
        q: 'Respetar las normas escolares es importante porque:', 
        opts: ['Es innecesario si nadie te ve', 'Facilita la convivencia y el aprendizaje de todos', 'Solo importa para evitar sanciones', 'Es opcional según tu criterio'], 
        correct: 1, 
        exp: 'Las normas establecen un marco de convivencia que beneficia a toda la comunidad educativa'
    },
    {
        id: 41, 
        section: 'actitudes', 
        q: 'Si un compañero no cumple su parte en un trabajo grupal, lo correcto es:', 
        opts: ['Hacer todo su trabajo sin decir nada', 'Hablar con él directamente y buscar soluciones', 'Acusarlo inmediatamente con el profesor', 'Quejarte con otros compañeros'], 
        correct: 1, 
        exp: 'La comunicación directa, respetuosa y orientada a soluciones es el primer paso ante conflictos en equipos'
    },
    {
        id: 42, 
        section: 'actitudes', 
        q: 'Demostrar compromiso con tus estudios implica:', 
        opts: ['Estudiar solo días antes de exámenes', 'Esfuerzo constante y dedicación regular', 'Hacer lo mínimo requerido', 'Copiar de otros para avanzar'], 
        correct: 1, 
        exp: 'El compromiso genuino se refleja en esfuerzo sostenido, dedicación regular y búsqueda constante de mejora'
    },
    {
        id: 43, 
        section: 'actitudes', 
        q: 'Ante una crítica constructiva de un profesor, la mejor reacción es:', 
        opts: ['Enojarse y defenderse', 'Agradecer, reflexionar y aplicar la retroalimentación', 'Ignorarla completamente', 'Justificarte sin escuchar'], 
        correct: 1, 
        exp: 'Las críticas constructivas son oportunidades de crecimiento; la apertura a la retroalimentación es señal de madurez'
    },
    {
        id: 44, 
        section: 'actitudes', 
        q: 'Colaborar efectivamente con otros significa:', 
        opts: ['Hacer todo el trabajo tú solo', 'Compartir responsabilidades y trabajar juntos hacia metas comunes', 'Delegar todo a los demás', 'Competir constantemente'], 
        correct: 1, 
        exp: 'La colaboración genuina implica interdependencia, reparto equitativo de responsabilidades y orientación a objetivos compartidos'
    },
    {
        id: 45, 
        section: 'actitudes', 
        q: 'La puntualidad es importante porque:', 
        opts: ['No tiene relevancia real', 'Demuestra respeto por el tiempo de otros y profesionalismo', 'Solo importa en trabajos formales', 'Es imposible de lograr siempre'], 
        correct: 1, 
        exp: 'La puntualidad refleja respeto, responsabilidad y profesionalismo, valores esenciales en cualquier ámbito'
    }
];

// NIVEL 3: AVANZADO (60 preguntas: 20+20+20)
const questionsLevel3 = [
    // Incluye todas las preguntas anteriores
    ...questionsLevel1,
    ...questionsLevel2,
    
    // MATEMÁTICAS NIVEL 3 adicionales (15 preguntas más)
    {
        id: 46, 
        section: 'mate', 
        q: 'Resuelve usando división larga: 234 ÷ 18', 
        opts: ['12', '13', '14', '15'], 
        correct: 1, 
        exp: '18 cabe en 234 exactamente 13 veces: 18×13=234'
    },
    {
        id: 47, 
        section: 'mate', 
        q: 'Calcula: 7/8 × 4/7', 
        opts: ['1/2', '28/56', '4/8', '1/4'], 
        correct: 0, 
        exp: '(7×4)/(8×7)=28/56. Simplificando: 28÷28=1, 56÷28=2. Resultado: 1/2'
    },
    {
        id: 48, 
        section: 'mate', 
        q: 'Identifica el patrón (Fibonacci): 2, 3, 5, 8, 13, __?', 
        opts: ['18', '19', '20', '21'], 
        correct: 3, 
        exp: 'Patrón Fibonacci: cada número es la suma de los dos anteriores. 8+13=21'
    },
    {
        id: 49, 
        section: 'mate', 
        q: 'Calcula: 4.5 × 3.2', 
        opts: ['14.2', '14.4', '14.8', '15.0'], 
        correct: 1, 
        exp: 'Multiplicamos como enteros: 45×32=1440. Contamos 2 decimales: 14.40 = 14.4'
    },
    {
        id: 50, 
        section: 'mate', 
        q: 'Un rectángulo tiene perímetro de 36 cm. Si su largo es 12 cm, ¿cuál es su ancho?', 
        opts: ['6 cm', '8 cm', '10 cm', '12 cm'], 
        correct: 0, 
        exp: 'Perímetro = 2(largo+ancho). 36 = 2(12+ancho). 18 = 12+ancho. Ancho = 6 cm'
    },
    {
        id: 51, 
        section: 'mate', 
        q: 'Calcula: 5/6 ÷ 2/3', 
        opts: ['5/4', '10/18', '5/9', '15/12'], 
        correct: 0, 
        exp: 'Invertimos y multiplicamos: 5/6 × 3/2 = 15/12 = 5/4'
    },
    {
        id: 52, 
        section: 'mate', 
        q: 'En una tabla, 3 productos cuestan: A=150, B=200, C=175. ¿Cuál es el promedio?', 
        opts: ['165', '175', '180', '185'], 
        correct: 1, 
        exp: 'Promedio = (150+200+175)÷3 = 525÷3 = 175'
    },
    {
        id: 53, 
        section: 'mate', 
        q: 'Un patrón simbólico: A, C, E, G, __. ¿Qué letra sigue?', 
        opts: ['H', 'I', 'J', 'K'], 
        correct: 1, 
        exp: 'Patrón: letras salteadas (se salta una letra cada vez). Después de G viene I'
    },
    {
        id: 54, 
        section: 'mate', 
        q: 'Si 3x + 7 = 22, ¿cuánto vale x?', 
        opts: ['4', '5', '6', '7'], 
        correct: 1, 
        exp: '3x = 22-7 = 15. x = 15÷3 = 5'
    },
    {
        id: 55, 
        section: 'mate', 
        q: 'Calcula: 8.4 ÷ 2.1', 
        opts: ['3', '4', '5', '6'], 
        correct: 1, 
        exp: 'Movemos decimales: 84 ÷ 21 = 4'
    },
    {
        id: 56, 
        section: 'mate', 
        q: 'En un gráfico de líneas, si la línea sube constantemente, esto indica:', 
        opts: ['Disminución', 'No hay cambios', 'Aumento progresivo', 'Datos incorrectos'], 
        correct: 2, 
        exp: 'Una línea ascendente indica aumento o crecimiento en los valores a lo largo del tiempo'
    },
    {
        id: 57, 
        section: 'mate', 
        q: 'Pedro compra 4 cuadernos a 850 colones cada uno. Paga con un billete de 5000. ¿Cuánto recibe de vuelto?', 
        opts: ['1500', '1600', '1700', '1800'], 
        correct: 2, 
        exp: 'Gasto: 4×850=3400. Vuelto: 5000-3400=1600 colones'
    },
    {
        id: 58, 
        section: 'mate', 
        q: 'Calcula: 2 3/4 + 1 1/2 (fracciones mixtas)', 
        opts: ['3 1/4', '4 1/4', '3 3/4', '4 3/4'], 
        correct: 1, 
        exp: 'Convertimos: 11/4 + 3/2 = 11/4 + 6/4 = 17/4 = 4 1/4'
    },
    {
        id: 59, 
        section: 'mate', 
        q: '¿Cuál es el siguiente en la secuencia: 1, 1, 2, 3, 5, 8, __?', 
        opts: ['11', '12', '13', '14'], 
        correct: 2, 
        exp: 'Fibonacci: 5+8=13'
    },
    {
        id: 60, 
        section: 'mate', 
        q: 'Un círculo en un gráfico representa el 25% del total. Si el total es 800, ¿cuánto representa ese segmento?', 
        opts: ['150', '200', '250', '300'], 
        correct: 1, 
        exp: '25% de 800 = 0.25 × 800 = 200'
    },
    
    // LECTURA NIVEL 3 adicionales (15 preguntas más) - CON TEXTOS
    {
        id: 61, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: '¿Cuál es la diferencia principal entre la economía lineal y la circular según el texto?', 
        opts: ['La economía lineal es más cara', 'La economía circular mantiene materiales en uso mientras la lineal los desecha', 'La economía lineal solo usa recursos naturales', 'La economía circular es más nueva'], 
        correct: 1, 
        exp: 'El texto contrasta explícitamente: la lineal "desecha" mientras la circular "mantiene materiales en uso"'
    },
    {
        id: 62, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: '"Lloró ríos de lágrimas" es un ejemplo de:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 2, 
        exp: 'Hipérbole: exageración poética para enfatizar que lloró mucho (no literalmente ríos)'
    },
    {
        id: 63, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Lee: "El científico era meticuloso en su trabajo; revisaba cada dato tres veces y documentaba todo con extrema precisión." ¿Qué significa "meticuloso"?', 
        opts: ['Rápido', 'Descuidado', 'Muy cuidadoso y detallista', 'Confundido'], 
        correct: 2, 
        exp: 'Por contexto: revisar tres veces, extrema precisión = muy cuidadoso y detallista'
    },
    {
        id: 64, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Un texto argumentativo se diferencia de uno informativo porque:', 
        opts: ['Presenta solo datos objetivos', 'Defiende una opinión con razones', 'Cuenta una historia', 'Describe paisajes'], 
        correct: 1, 
        exp: 'El texto argumentativo defiende una tesis (opinión) con argumentos; el informativo solo presenta hechos objetivos'
    },
    {
        id: 65, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Lee: "Las ventas cayeron 40%. Los empleados fueron despedidos. La empresa cerró." ¿Qué conclusión lógica se extrae?', 
        opts: ['La empresa tuvo éxito', 'Hubo crisis económica en la empresa', 'Contrataron más personal', 'Todo mejoró'], 
        correct: 1, 
        exp: 'Múltiples evidencias negativas (caída ventas, despidos, cierre) apuntan a crisis económica'
    },
    {
        id: 66, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: '"El tiempo vuela cuando te diviertes" contiene:', 
        opts: ['Metáfora y personificación', 'Solo símil', 'Solo hipérbole', 'Ninguna figura'], 
        correct: 0, 
        exp: 'Metáfora (tiempo=pájaro) y personificación (tiempo con capacidad de volar)'
    },
    {
        id: 67, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Para emitir un juicio crítico fundamentado sobre un texto debes:', 
        opts: ['Dar tu opinión sin leerlo', 'Analizar argumentos y evaluar con razones', 'Copiarlo textualmente', 'Solo decir si te gustó'], 
        correct: 1, 
        exp: 'Un juicio crítico requiere análisis profundo, evaluación de argumentos y fundamentación lógica'
    },
    {
        id: 68, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Lee: "Aunque llovía intensamente, salió sin paraguas y llegó completamente empapado." ¿Qué puedes inferir?', 
        opts: ['Planeó mojarse', 'Olvidó o no tenía paraguas', 'No llovió realmente', 'Llevaba impermeable'], 
        correct: 1, 
        exp: 'Inferencia lógica: si salió sin paraguas bajo lluvia intensa y llegó empapado, probablemente olvidó o no tenía uno'
    },
    {
        id: 69, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'El propósito comunicativo de un texto narrativo literario es principalmente:', 
        opts: ['Convencer al lector', 'Enseñar matemáticas', 'Crear una experiencia estética y emocional', 'Vender productos'], 
        correct: 2, 
        exp: 'Los textos narrativos literarios buscan crear experiencias estéticas, emocionales y de entretenimiento'
    },
    {
        id: 70, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: '"Sus palabras fueron dagas en mi corazón" es:', 
        opts: ['Símil', 'Metáfora', 'Hipérbole', 'Personificación'], 
        correct: 1, 
        exp: 'Metáfora: identifica directamente palabras con dagas (no usa "como")'
    },
    {
        id: 71, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Lee: "A pesar de la adversidad que enfrentó, Juan nunca se rindió. Las dificultades solo fortalecieron su determinación." ¿Qué significa "adversidad"?', 
        opts: ['Suerte', 'Dificultades y obstáculos', 'Éxito', 'Tranquilidad'], 
        correct: 1, 
        exp: 'Contexto: "dificultades" en la siguiente oración es sinónimo que ayuda a deducir el significado'
    },
    {
        id: 72, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Un texto que dice "Deberíamos prohibir los plásticos porque contaminan" es principalmente:', 
        opts: ['Narrativo', 'Informativo', 'Argumentativo', 'Descriptivo'], 
        correct: 2, 
        exp: 'Uso de "deberíamos" (propuesta) + "porque" (argumento) = texto argumentativo'
    },
    {
        id: 73, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Para identificar la idea principal de un párrafo, debes preguntarte:', 
        opts: ['¿Cuántas palabras tiene?', '¿De qué trata principalmente?', '¿Quién lo escribió?', '¿Cuándo fue escrito?'], 
        correct: 1, 
        exp: 'La pregunta clave es: ¿De qué trata principalmente? o ¿Cuál es el mensaje central?'
    },
    {
        id: 74, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: '"Las estrellas bailaban en el cielo nocturno" es:', 
        opts: ['Metáfora', 'Símil', 'Hipérbole', 'Personificación'], 
        correct: 3, 
        exp: 'Personificación: da cualidad humana (bailar) a elementos no humanos (estrellas)'
    },
    {
        id: 75, 
        section: 'lectura',
        text: 'El concepto de "economía circular" representa un cambio fundamental en nuestra forma de producir y consumir. A diferencia del modelo lineal tradicional (extraer-producir-usar-desechar), la economía circular busca mantener los materiales en uso durante el mayor tiempo posible, minimizando residuos y maximizando el valor de los recursos. Este enfoque se basa en tres principios: diseñar productos sin residuos, mantener materiales en uso mediante reparación y reutilización, y regenerar sistemas naturales. Empresas innovadoras ya están implementando modelos de negocio basados en estos principios: desde ropa hecha con plástico reciclado hasta servicios que alquilan productos en lugar de venderlos. Los expertos sostienen que la transición hacia una economía circular no solo es ambientalmente necesaria, sino que también representa una oportunidad económica estimada en 4.5 billones de dólares para 2030.',
        q: 'Lee: "El estudio muestra que 95% de los encuestados prefiere A sobre B. Los datos fueron recolectados en 2024 con metodología X." Este texto es:', 
        opts: ['Narrativo', 'Informativo', 'Argumentativo', 'Poético'], 
        correct: 1, 
        exp: 'Presenta datos objetivos, estadísticas y metodología sin opiniones = texto informativo'
    },
    
    // ACTITUDES NIVEL 3 adicionales (15 preguntas más)
    {
        id: 76, 
        section: 'actitudes', 
        q: 'Un líder efectivo en un equipo de trabajo debe:', 
        opts: ['Imponer sus ideas sin consultar', 'Facilitar la colaboración y coordinar esfuerzos', 'Hacer todo el trabajo solo', 'Delegar todo sin supervisar'], 
        correct: 1, 
        exp: 'El liderazgo efectivo implica facilitar, coordinar y empoderar al equipo, no imponer o controlar'
    },
    {
        id: 77, 
        section: 'actitudes', 
        q: 'Cuando cometes un error en un proyecto grupal, lo más responsable es:', 
        opts: ['Ocultarlo y esperar que nadie lo note', 'Informar al equipo, disculparte y buscar solución', 'Culpar a otro compañero', 'Abandonar el proyecto'], 
        correct: 1, 
        exp: 'La responsabilidad madura implica transparencia, reconocimiento del error y actitud proactiva hacia soluciones'
    },
    {
        id: 78, 
        section: 'actitudes', 
        q: 'La resiliencia académica se demuestra principalmente cuando:', 
        opts: ['Nunca fallas en nada', 'Te recuperas de fracasos y sigues aprendiendo', 'Abandonas ante la primera dificultad', 'Solo intentas cosas fáciles'], 
        correct: 1, 
        exp: 'La resiliencia no es evitar fracasos, sino la capacidad de recuperación, aprendizaje y persistencia'
    },
    {
        id: 79, 
        section: 'actitudes', 
        q: 'Si un compañero tiene dificultades para entender un tema que tú dominas, deberías:', 
        opts: ['Ignorarlo porque no es tu problema', 'Ofrecerte a ayudarlo si es posible', 'Burlarte de sus dificultades', 'Hacer su trabajo por él'], 
        correct: 1, 
        exp: 'La solidaridad académica fortalece la comunidad de aprendizaje y beneficia a todos'
    },
    {
        id: 80, 
        section: 'actitudes', 
        q: 'El compromiso académico a largo plazo requiere principalmente:', 
        opts: ['Motivación externa constante', 'Disciplina y hábitos sostenibles', 'Solo talento natural', 'Estudiar intensamente un día al año'], 
        correct: 1, 
        exp: 'El éxito sostenido se basa en disciplina, hábitos consistentes y sistemas de trabajo efectivos'
    },
    {
        id: 81, 
        section: 'actitudes', 
        q: 'Ante un desacuerdo con un compañero en un proyecto, lo más constructivo es:', 
        opts: ['Imponer tu punto sin escuchar', 'Dialogar con respeto y buscar consenso', 'Terminar la amistad', 'Quejarte con el profesor'], 
        correct: 1, 
        exp: 'Los conflictos constructivos se resuelven mediante diálogo respetuoso, escucha y búsqueda de puntos en común'
    },
    {
        id: 82, 
        section: 'actitudes', 
        q: 'La integridad académica significa:', 
        opts: ['Copiar cuando nadie te ve', 'Hacer tu propio trabajo con honestidad', 'Compartir respuestas de exámenes', 'Plagiar textos de internet'], 
        correct: 1, 
        exp: 'La integridad académica es hacer trabajo propio, honesto y ético, independientemente de la supervisión'
    },
    {
        id: 83, 
        section: 'actitudes', 
        q: 'Cuando recibes retroalimentación negativa, la actitud más madura es:', 
        opts: ['Enojarte con quien la dio', 'Reflexionar objetivamente y mejorar', 'Sentirte personalmente atacado', 'Ignorarla completamente'], 
        correct: 1, 
        exp: 'La madurez implica separar el ego del aprendizaje y usar la retroalimentación para crecer'
    },
    {
        id: 84, 
        section: 'actitudes', 
        q: 'La empatía en el contexto escolar significa:', 
        opts: ['Estar de acuerdo con todos', 'Comprender perspectivas y sentimientos de otros', 'Dejar que otros hagan lo que quieran', 'Sentir lástima por los demás'], 
        correct: 1, 
        exp: 'La empatía es la capacidad de comprender y considerar las perspectivas y emociones de otros'
    },
    {
        id: 85, 
        section: 'actitudes', 
        q: 'Para desarrollar autonomía en el aprendizaje es importante:', 
        opts: ['Depender siempre del profesor', 'Tomar iniciativa y gestionar tu propio aprendizaje', 'Esperar que otros te digan qué hacer', 'Estudiar solo lo que piden'], 
        correct: 1, 
        exp: 'La autonomía implica proactividad, autorregulación y capacidad de dirigir el propio proceso de aprendizaje'
    },
    {
        id: 86, 
        section: 'actitudes', 
        q: 'La perseverancia académica se caracteriza por:', 
        opts: ['Rendirse ante obstáculos', 'Mantener esfuerzo constante a pesar de dificultades', 'Solo intentar una vez', 'Buscar siempre el camino más fácil'], 
        correct: 1, 
        exp: 'La perseverancia es mantener el esfuerzo y la determinación frente a desafíos y contratiempos'
    },
    {
        id: 87, 
        section: 'actitudes', 
        q: 'Cuando tienes múltiples tareas y poco tiempo, lo más efectivo es:', 
        opts: ['Entrar en pánico y no hacer nada', 'Priorizar, planificar y ejecutar sistemáticamente', 'Hacer todo al azar', 'Copiar de internet'], 
        correct: 1, 
        exp: 'La gestión efectiva del tiempo requiere priorización, planificación y ejecución organizada'
    },
    {
        id: 88, 
        section: 'actitudes', 
        q: 'El respeto a la diversidad en el aula significa:', 
        opts: ['Solo juntarse con similares', 'Valorar y aprender de las diferencias', 'Tolerar a regañadientes', 'Ignorar las diferencias'], 
        correct: 1, 
        exp: 'El respeto genuino a la diversidad implica valoración activa y apertura al aprendizaje intercultural'
    },
    {
        id: 89, 
        section: 'actitudes', 
        q: 'Una comunicación asertiva en el contexto académico implica:', 
        opts: ['Ser agresivo para que te escuchen', 'Expresar ideas con claridad y respeto', 'Callarte siempre tus opiniones', 'Hablar sin considerar a otros'], 
        correct: 1, 
        exp: 'La asertividad es expresar pensamientos y necesidades con claridad, respeto y confianza'
    },
    {
        id: 90, 
        section: 'actitudes', 
        q: 'El sentido de pertenencia a tu institución educativa se fortalece cuando:', 
        opts: ['Criticas constantemente la escuela', 'Participas activamente y cuidas tu entorno', 'Te mantienes aislado', 'Solo asistes por obligación'], 
        correct: 1, 
        exp: 'El sentido de pertenencia se construye mediante participación activa, compromiso y cuidado de la comunidad'
    }
];

// ==================== FUNCIONES DE NAVEGACIÓN ====================

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(section).classList.add('active');
    currentSection = section;
    updateProgress();
    scrollToTop();
}

function updateProgress() {
    const sections = ['inicio', 'matematicas', 'lectura', 'actitudes', 'test'];
    const index = sections.indexOf(currentSection);
    const progress = ((index + 1) / sections.length) * 100;
    const progressBar = document.getElementById('progress');
    progressBar.style.width = progress + '%';
    progressBar.textContent = Math.round(progress) + '%';
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== FUNCIONES DEL CUESTIONARIO ====================

function selectLevel(level) {
    currentLevel = level;
    userAnswers = {};
    quizChecked = false;
    
    // Actualizar botones de nivel
    document.querySelectorAll('.level-btn').forEach(btn => btn.classList.remove('active'));
    event.target.closest('.level-btn').classList.add('active');
    
    // Seleccionar preguntas según nivel
    let questions;
    if (level === 1) {
        questions = questionsLevel1;
    } else if (level === 2) {
        questions = questionsLevel2;
    } else {
        questions = questionsLevel3;
    }
    
    loadQuiz(questions);
    document.getElementById('scoreDisplay').textContent = 'Responde todas las preguntas antes de verificar';
    document.getElementById('quizButtons').style.display = 'block';
}

function loadQuiz(questions) {
    const container = document.getElementById('quizContent');
    container.innerHTML = '';
    
    questions.forEach((q, index) => {
        // Determinar etiqueta de sección
        let sectionLabel = '';
        if (q.section === 'mate') sectionLabel = 'Matemáticas';
        else if (q.section === 'lectura') sectionLabel = 'Lectura';
        else sectionLabel = 'Actitudes';
        
        // Crear elemento de pregunta
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        
        // Si es una pregunta de lectura y tiene texto, mostrarlo primero
        let textHTML = '';
        if (q.section === 'lectura' && q.text) {
            textHTML = `
                <div class="reading-passage">
                    <div class="passage-header">TEXTO PARA LA PREGUNTA ${index + 1}:</div>
                    <div class="passage-content">${q.text}</div>
                </div>
            `;
        }
        
        questionDiv.innerHTML = `
            ${textHTML}
            <div class="question-header">Pregunta ${index + 1} (${sectionLabel})</div>
            <p><strong>${q.q}</strong></p>
            <div class="options" id="options-${q.id}">
                ${q.opts.map((opt, i) => `
                    <div class="option" onclick="selectAnswer(${q.id}, ${i})">
                        ${String.fromCharCode(97 + i)}) ${opt}
                    </div>
                `).join('')}
            </div>
            <div class="explanation" id="explanation-${q.id}">
                <strong>Explicación:</strong> ${q.exp}
            </div>
        `;
        container.appendChild(questionDiv);
    });
}

function selectAnswer(questionId, optionIndex) {
    if (quizChecked) return; // No permitir cambios después de verificar
    
    userAnswers[questionId] = optionIndex;
    
    // Actualizar visualización
    const optionsDiv = document.getElementById(`options-${questionId}`);
    const options = optionsDiv.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === optionIndex) {
            opt.classList.add('selected');
        }
    });
}

function checkAllAnswers() {
    if (quizChecked) return; // Evitar verificar múltiples veces
    
    // Obtener preguntas del nivel actual
    let questions;
    if (currentLevel === 1) {
        questions = questionsLevel1;
    } else if (currentLevel === 2) {
        questions = questionsLevel2;
    } else {
        questions = questionsLevel3;
    }
    
    // Verificar que todas estén respondidas
    if (Object.keys(userAnswers).length < questions.length) {
        alert('⚠️ Por favor responde TODAS las preguntas antes de verificar.');
        return;
    }
    
    quizChecked = true;
    let correct = 0;
    
    // Evaluar cada pregunta
    questions.forEach(q => {
        const optionsDiv = document.getElementById(`options-${q.id}`);
        const options = optionsDiv.querySelectorAll('.option');
        const explanationDiv = document.getElementById(`explanation-${q.id}`);
        
        // Deshabilitar opciones y mostrar resultados
        options.forEach((opt, i) => {
            opt.style.pointerEvents = 'none'; // Deshabilitar clics
            opt.classList.remove('selected');
            
            // Marcar respuesta correcta
            if (i === q.correct) {
                opt.classList.add('correct');
            }
            
            // Marcar respuesta incorrecta del usuario
            if (userAnswers[q.id] === i && i !== q.correct) {
                opt.classList.add('incorrect');
            }
        });
        
        // Mostrar explicación
        explanationDiv.classList.add('show');
        
        // Contar aciertos
        if (userAnswers[q.id] === q.correct) {
            correct++;
        }
    });
    
    // Calcular y mostrar puntuación
    const percentage = Math.round((correct / questions.length) * 100);
    let message = '';
    
    if (percentage >= 90) {
        message = `🎉 ¡EXCELENTE! ${correct}/${questions.length} correctas (${percentage}%)`;
    } else if (percentage >= 70) {
        message = `👏 ¡MUY BIEN! ${correct}/${questions.length} correctas (${percentage}%)`;
    } else if (percentage >= 50) {
        message = `👍 BIEN - ${correct}/${questions.length} correctas (${percentage}%) - Sigue practicando`;
    } else {
        message = `📚 ${correct}/${questions.length} correctas (${percentage}%) - Repasa los temas y vuelve a intentar`;
    }
    
    document.getElementById('scoreDisplay').textContent = message;
    scrollToTop();
}

function resetQuiz() {
    if (currentLevel === 0) {
        alert('Primero selecciona un nivel de práctica');
        return;
    }
    
    userAnswers = {};
    quizChecked = false;
    
    // Obtener preguntas del nivel actual
    let questions;
    if (currentLevel === 1) {
        questions = questionsLevel1;
    } else if (currentLevel === 2) {
        questions = questionsLevel2;
    } else {
        questions = questionsLevel3;
    }
    
    // Resetear cada pregunta
    questions.forEach(q => {
        const optionsDiv = document.getElementById(`options-${q.id}`);
        const options = optionsDiv.querySelectorAll('.option');
        const explanationDiv = document.getElementById(`explanation-${q.id}`);
        
        // Rehabilitar opciones y limpiar clases
        options.forEach(opt => {
            opt.style.pointerEvents = 'auto';
            opt.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Ocultar explicación
        explanationDiv.classList.remove('show');
    });
    
    document.getElementById('scoreDisplay').textContent = 'Responde todas las preguntas antes de verificar';
    scrollToTop();
}

// ==================== INICIALIZACIÓN ====================

// Inicializar barra de progreso al cargar
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});