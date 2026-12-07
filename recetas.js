/* ==========================================================================
   DATOS DEL RECETARIO DE DELIA BOUBY MORALES
   --------------------------------------------------------------------------
   - "tituloIndice": nombre corto para que el índice sea limpio y sin saturar.
   - "titulo": título completo dentro de la hoja de receta.
   - "pendiente: true": reserva la hoja mientras la abuelita dicta la receta.
   ========================================================================== */

const CONFIG_ABUELITA = {
  marca: "Mamá Delia",
  titulo: "El Recetario de Delia Bouby Morales",
  pieFoto: "Delia Bouby Morales",
  dedicatoria: [
    "Nacida en Parcoy, entre las montañas de Pataz, Delia Bouby Morales conserva y comparte con orgullo el valor de cocinar sano y aliviar con lo que da la tierra.",
    "Este libro reúne sus guisos de casa, los platos típicos de su pueblo, sus molientes tibios y sus remedios de hierbas naturales para distintas dolencias; preparados sencillos hechos con paciencia, experiencia y cariño para cuidar a la familia."
  ],
  piePagina:
    "Delia Bouby Morales · Distrito de Parcoy, provincia de Pataz, región La Libertad (6 de marzo de 1941)",
  fotoPrincipal: "assets/abuelita.jpg",
  fotoRespaldo: "assets/abuelita-placeholder.svg",
  fotoRecetaRespaldo: "assets/receta-placeholder.svg",
  // Opcional: coloque aquí la grabación de "Unas palabras de Delia" (ej. "assets/audios/palabras-delia.mp3")
  audioPalabras: "assets/audios/demo-delia.wav"
};

const CATEGORIAS = [
  { id: "comida", nombre: "Comida de Casa" },
  { id: "tipicos", nombre: "Platos Típicos de su Tierra" },
  { id: "molientes", nombre: "Molientes y Bebidas" },
  { id: "medicinales", nombre: "Remedios y Cocina Sana (A – Z)" }
];

/* --------------------------------------------------------------------------
   RECETAS REALES DE DELIA BOUBY MORALES
   -------------------------------------------------------------------------- */
const RECETAS = [
  // I. COMIDA DE CASA
  {
    id: "guiso-de-pollo",
    categoria: "comida",
    tituloIndice: "Guiso de Pollo",
    titulo: "Guiso de Pollo",
    imagen: "assets/recetas/guiso-de-pollo.jpg",
    resumen: "Guiso casero de pollo suave con papas y verduras.",
    tiempo: "50 minutos",
    porciones: "5 platos",
    origen: "Cocina diaria",
    notaAbuela:
      "Hay que dorar primero el pollo despacito para que suelte su gusto y no quede desabrido.",
    audioNota: "assets/audios/demo-delia.wav",
    // Opcional: historia personal de la receta (aparece como "recuerdo" en cursiva)
    recuerdo:
      "Esta receta me la enseñó mi prima Nancy, en Trujillo, cuando yo tenía 30 años. (texto demo)",
    // Opcional: video de la receta. Puede ser un enlace de YouTube (no listado) o un archivo en assets/videos/
    video: "assets/videos/guiso-de-pollo.mp4",
    ingredientes: [
      "6 presas de pollo bien lavado",
      "2 cebollas rojas picadas y 2 tomates pelados",
      "2 dientes de ajo molidos",
      "1 zanahoria cortada en rodajas y 1 taza de arvejita verde",
      "4 papas amarillas o blancas",
      "1 hojita de laurel, sal y aceite al gusto"
    ],
    pasos: [
      "Echar sal al pollo y ponerlo a dorar un poco en una olla con aceite.",
      "Ahí mismo echar la cebolla, el ajo y el tomate picado y mover hasta que se deshaga.",
      "Regresar las presas de pollo a la olla, echar un poquito de agua tibia y la hojita de laurel.",
      "Agregar la zanahoria, la arvejita y las papas, tapar la olla y dejar cocer a fuego bajo hasta que todo esté suavecito."
    ]
  },

  // II. PLATOS TÍPICOS DE SU TIERRA
  {
    id: "humitas-de-parcoy",
    categoria: "tipicos",
    tituloIndice: "Humitas de Parcoy",
    titulo: "Humitas de Parcoy",
    imagen: "assets/recetas/humitas-de-parcoy.jpg",
    resumen: "Bollitos suaves de choclo tierno molido con queso fresco, envueltos en panca.",
    tiempo: "1 hora 15 minutos",
    porciones: "8 humitas",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "El choclo tiene que estar tiernito y lechoso; las pancas más anchas se guardan para envolver bonito.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "8 choclos tiernos y lechosos desgranados",
      "200 gramos de queso fresco serrano en tiritas",
      "3 cucharadas de mantequilla derretida",
      "1 cebollita roja picada bien menuda",
      "1 diente de ajo molido",
      "1 cucharadita de anís en grano",
      "1 ramita de hierbabuena picada fina",
      "1/2 taza de leche fresca tibia",
      "1 huevo batido (si gusta más suavidad)",
      "Sal al gusto",
      "1 pizca de azúcar rubia",
      "Pancas anchas de choclo bien lavadas"
    ],
    pasos: [
      "Moler o licuar el choclo desgranado con la leche tibia hasta lograr una masa suave y pareja.",
      "Mezclar la masa con la mantequilla, el aderezo de cebolla y ajo, el anís, el huevo, la hierbabuena y la sal.",
      "Poner dos pancas cruzadas, echar dos cucharadas de masa con una tira de queso al centro, envolver y cocer al vapor 40 minutos."
    ]
  },
  {
    id: "tamales-de-parcoy",
    categoria: "tipicos",
    tituloIndice: "Tamales de Parcoy",
    titulo: "Tamales de Parcoy",
    imagen: "assets/recetas/tamales-de-parcoy.jpg",
    resumen: "Tamales tradicionales de maíz mote molido rellenos con carne aderezada.",
    tiempo: "1 hora 30 minutos",
    porciones: "10 tamales",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "La masa hay que moverla sin soltar la cuchara hasta que se despegue de la olla.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "1/2 kilo de maíz mote pelado y molido",
      "300 gramos de carne de chancho o pollo sancochada",
      "2 cucharadas de ají panca molido, cebolla y ajo",
      "Hojas limpias para envolver y pabilo"
    ],
    pasos: [
      "Poner a hervir la carne en agua con un poquito de sal hasta que quede bien suave; guardar el caldo.",
      "Desmenuzar o cortar la carne en presas medianas y reservar.",
      "En una olla aparte, freír despacito la cebolla picada y el ajo hasta que queden suaves.",
      "Agregar el ají panca molido y mover unos minutos para que tome buen color sin quemarse.",
      "Echar el caldo tibio de la carne sobre el aderezo y dejar que rompa un hervor suave.",
      "Ir echando el maíz mote molido poco a poco, sin soltar la cuchara de palo, para que no se formen grumos.",
      "Seguir moviendo a fuego bajo hasta que la masa espese y se despegue sola del fondo de la olla.",
      "Extender una porción de masa tibia sobre la hoja limpia, colocar la carne al centro y cerrar bien amarrando con pabilo.",
      "Acomodar los tamales en una olla con corontas en el fondo y cocer al vapor bien tapados durante 45 minutos."
    ]
  },
  {
    id: "chiclayo",
    categoria: "tipicos",
    tituloIndice: "Chiclayo",
    titulo: "Chiclayo",
    imagen: "assets/recetas/chiclayo.jpg",
    resumen: "Guiso suave de calabaza serrana tierna con queso fresco y hierbabuena.",
    tiempo: "45 minutos",
    porciones: "6 platos",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "No hay que echarle mucha agua porque el chiclayo tierno suelta solo su jugo en la olla.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "1 kilo de chiclayo tierno picado en cuadritos",
      "150 gramos de queso fresco desmenuzado",
      "1 ramita de hierbabuena y sal al gusto"
    ],
    pasos: [
      "Poner el chiclayo en una olla tapada a fuego bajo hasta que sude y esté blandito.",
      "Echar el queso fresco desmenuzado y la hierbabuena.",
      "Mover con cuidado un minuto más y servir calentito."
    ]
  },

  // IV. REMEDIOS Y COCINA SANA (A – Z)
  {
    id: "artritis-naranja-apio-kion",
    categoria: "medicinales",
    tituloIndice: "Artritis",
    titulo: "Artritis — Extracto de naranja, apio y kión",
    imagen: "assets/recetas/artritis.jpg",
    resumen: "Jugo natural de naranja o mandarina licuado con apio y kión.",
    para: "Artritis",
    cuandoTomar: "Antes del almuerzo",
    tiempo: "10 minutos",
    notaAbuela:
      "Lavar muy bien las cañitas de apio, licuar todo junto y colar antes de tomar.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "Jugo de 3 naranjas o mandarinas",
      "2 cañitas de apio bien lavadas y cortadas",
      "1 centímetro de kión (jengibre)",
      "1/4 de taza de agua"
    ],
    pasos: [
      "Sacar el jugo de 3 naranjas o mandarinas y echarlo a la licuadora.",
      "Agregar las 2 cañitas de apio bien lavadas y cortadas junto con 1 centímetro de kión.",
      "Añadir 1/4 de taza de agua y licuar bien.",
      "Colar el preparado y tomar antes del almuerzo."
    ]
  },
  {
    id: "asma-sabila-y-miel",
    categoria: "medicinales",
    tituloIndice: "Asma",
    titulo: "Asma — Preparado tibio de sábila y miel",
    imagen: "assets/recetas/asma.jpg",
    resumen: "Bebida tibia de sábila hervida con miel de abeja.",
    para: "Asma",
    cuandoTomar: "En ayunas y antes de acostarse",
    tiempo: "10 minutos",
    notaAbuela:
      "Usar miel de la sólida y no olvidar retirar bien los costados con espinas de la sábila.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "1 penca de sábila (solo el cristalino interior)",
      "1 cucharada de miel de abeja de la sólida",
      "Agua limpia para hervir"
    ],
    pasos: [
      "Poner a hervir el agua y lavar bien la sábila.",
      "Cortar los costados de las espinas, sacar una cáscara y triturar el cristalino de la sábila.",
      "Echar el cristalino en una ollita junto con 1 cucharada de miel de la sólida y poner a hervir por 3 minutos.",
      "Colar y tomar en ayunas y antes de acostarse."
    ]
  },
  {
    id: "diabetes-caldo-pollo-verduras",
    categoria: "medicinales",
    tituloIndice: "Diabetes",
    titulo: "Diabetes — Caldo verde nutritivo de pollo y verduras",
    imagen: "assets/recetas/diabetes.jpg",
    resumen: "Caldo nutritivo de pollo con verduras verdes y choclo licuado.",
    para: "Diabetes",
    cuandoTomar: "En el almuerzo o cena ligera",
    tiempo: "35 minutos",
    notaAbuela:
      "Se saca un poco del mismo caldo de la olla para licuar el choclo con la espinaca.",
    audioNota: "assets/audios/demo-delia.wav",
    ingredientes: [
      "Pollo (presa al gusto)",
      "1/2 litro de agua",
      "Brócoli, arveja verde, habita verde y vainitas",
      "1/2 choclo",
      "3 hojas de espinaca",
      "1/2 taza de agua (o caldo de la misma olla)"
    ],
    pasos: [
      "Poner a hervir el pollo en medio litro de agua.",
      "Agregar el brócoli, la arveja verde, la habita verde y las vainitas.",
      "Sacar un poco de caldo de la olla y licuar en ese caldo el medio choclo con las 3 hojas de espinaca (y media taza de agua si hace falta).",
      "Incorporar el licuado a la olla y terminar de cocer (por confirmar el cierre exacto con la abuelita)."
    ]
  }
];
