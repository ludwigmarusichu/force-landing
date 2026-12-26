// Borrador: edita aquí todos los textos de la página.
export const CONTENT = {
  friend: 'Gianmarko',
  sender: 'Ludwig',

  music: {
    // Archivo en public/
    src: 'fates-sound-cut.mp3',
  },

  gate: {
    prelude: 'Hace mucho tiempo, en una galaxia muy, muy lejana…',
    button: 'Entrar',
    hint: 'Sube el volumen',
  },

  crawl: {
    title: 'El equilibrio del código',
    paragraphs: [
      'Son tiempos turbulentos en la Galaxia. La Orden del Código a Mano, guardiana del lado luminoso, escribe cada línea con paciencia y una fe inquebrantable en la documentación, convencida de que todo problema puede resolverse con lógica y las antiguas buenas prácticas.',
      'Pero desde las profundidades de las corporaciones avanza una fuerza desconocida: el lado oscuro, la programación asistida por IA. Es rápida, poderosa y seductora para todo aquel que la prueba; basta un prompt para invocar miles de líneas de código y generar una arquitectura completa, aunque nadie sepa qué hace por detrás.',
      'En medio de esta guerra de paradigmas surge una antigua profecía: un elegido capaz de comprender ambas fuerzas y restaurar el equilibrio del código en la Galaxia. Su nombre es GIANMARKO, un desarrollador de talento excepcional, cuyo dominio del código y curiosidad por las nuevas tecnologías podrían cambiar el destino de toda la Orden.',
      'Sin embargo, su camino estará lleno de tentaciones. Los Product Owners, maestros del alcance infinito, y los altos gerentes, guardianes de los presupuestos y las fechas imposibles de cumplir, conspiran para desviarlo de su propósito con promesas irresistibles.',
      'Gianmarko deberá resistir las reuniones que comienzan con una pregunta y terminan con tres nuevas iniciativas, arquitecturas sin sentido hechas por los más terribles maestros del caos, las revisiones de código que parecen no tener final y los despliegues que desafían las leyes de la estabilidad universal. Mientras tanto, los bugs escapan de los entornos de prueba y se manifiestan en producción, especialmente después de haber anunciado que todo estaba listo.',
      'En su interior, el elegido también siente la atracción de ambos caminos. El lado luminoso le recuerda que cada línea debe comprenderse, justificarse y probarse; el lado oscuro le susurra que puede generar una solución completa antes de que termine la siguiente reunión, aunque después tenga que preguntarle a la propia IA qué fue lo que acaba de desplegar.',
      'Pero Gianmarko descubrirá que el verdadero equilibrio no consiste en rechazar una fuerza ni entregarse por completo a la otra. Consiste en saber cuándo confiar en su propio criterio, cuándo apoyarse en nuevas herramientas y, sobre todo, recordar que detrás de cada sistema hay personas que merecen algo más que código funcionando.',
      'Y cuando las fuerzas del caos amenacen con consumirlo, aparecerán sus amistades: compañeros de batalla que, entre bromas, consejos y un buen cigarro, lo mantendrán en el camino. Porque incluso en la galaxia más oscura, y sin importar cuán oscuro se vuelva el repositorio, nunca ha perdido aquello que lo hace especial, su amabilidad, que seguirá siendo su mayor fuente de luz. Esta es una historia de código, amistad y equilibrio………',
    ],
    skip: 'Saltar introducción',
  },

  episodes: [
    {
      number: 'I',
      title: 'El encuentro',
      image: '02.png',
      alt: 'Selfie de dos amigos con túnicas en un evento de Star Wars',
      text: 'Ninguna profecía lo anunció. Simplemente apareció un buen tipo en el camino, y desde entonces la galaxia fue un poco menos hostil.',
    },
    {
      number: 'II',
      title: 'La prueba',
      image: '01.png',
      alt: 'Dos amigos programando en una computadora de los años 80',
      imageLeft: true,
      text: 'Llegaron las batallas: días pesados, planes torcidos y malas noticias. Ahí se conoce a un aliado, y tú no te fuiste.',
    },
    {
      number: 'III',
      title: 'La elección',
      image: '03.png',
      alt: 'Dos amigos brindando con ceviche en una cantina galáctica',
      text: 'Todos tenemos un lado oscuro. La diferencia está en lo que uno elige hacer, y tú, una y otra vez, eliges ser amable.',
    },
  ],

  duality: {
    title: 'El equilibrio de la Fuerza',
    compare: {
      light: { src: '4.png', label: 'Luz', alt: 'Gianmarko como maestro del lado luminoso' },
      dark: { src: '5.png', label: 'Oscuro', alt: 'Gianmarko en el lado oscuro' },
      hint: 'Desliza para cambiar de lado',
    },
    dark: {
      title: 'Tu lado oscuro',
      text: 'El sarcasmo afilado, el mal humor de ciertas mañanas y esa mirada de Sith cuando algo no sale como querías.',
    },
    light: {
      title: 'Tu luz',
      text: 'La amabilidad que aparece sin pedirla: escuchas, ayudas y te quedas. Esa luz pesa mucho más que cualquier sombra.',
    },
  },

  farewell: {
    title: 'Gracias, Gianmarko',
    text: 'Gracias por tu amistad. Con lado oscuro y todo, no te cambiaría ni por el mejor de los maestros. Que la Fuerza te acompañe, siempre.',
  },

  modal: {
    prompt: 'Ingresa tu nombre (B1)',
    submit: 'Confirmar',
    granted: 'Identidad confirmada.',
    wrong: 'La Fuerza no reconoce ese nombre.',
    failed: 'No se pudo abrir el holocrón. Inténtalo otra vez.',
    close: 'Cerrar',
  },

  download: {
    intro: 'Ahora, una última misión que tendrás que aceptar:',
    button: 'Abrir el holocrón',
    save: 'Descargar misión',
    // Archivo cifrado; se genera con scripts/cifrar-entradas.mjs
    href: 'downloads/entradas.enc',
    fileName: 'sinfonia_de_la_fuerza_entradas.pdf',
  },
};
