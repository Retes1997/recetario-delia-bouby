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
  fotoRecetaRespaldo: "assets/receta-placeholder.svg"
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
    resumen: "Pollo cocido despacio en su jugo con papa amarilla, zanahoria y arvejita verde.",
    tiempo: "50 minutos",
    porciones: "5 platos",
    origen: "Cocina diaria",
    notaAbuela:
      "Hay que dorar primero el pollo despacito para que suelte su gusto y no quede desabrido.",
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
    resumen: "Choclo tierno molido con queso fresco, envuelto en su propia panca y cocido al vapor.",
    tiempo: "1 hora 15 minutos",
    porciones: "8 humitas",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "El choclo tiene que estar tiernito y lechoso; las pancas más anchas se guardan para envolver bonito.",
    ingredientes: [
      "6 choclos tiernos desgranados",
      "150 gramos de queso fresco en tiritas",
      "2 cucharadas de mantequilla",
      "1 cebollita picada bien menuda (si gusta)",
      "Sal al gusto",
      "Pancas de choclo bien lavadas"
    ],
    pasos: [
      "Moler o licuar el choclo desgranado con casi nada de agua para que no quede aguado.",
      "Echar la mantequilla y la sal a la masa y mezclar bien con la mano o cuchara de palo.",
      "Poner dos pancas cruzadas, echar dos cucharadas de masa, meter una tirita de queso al medio y envolver bien cerrado.",
      "Acomodar las corontas en el fondo de la olla con un poco de agua, poner encima las humitas, tapar y dejar cocer al vapor unos 40 minutos."
    ]
  },
  {
    id: "tamales-de-parcoy",
    categoria: "tipicos",
    tituloIndice: "Tamales de Parcoy",
    titulo: "Tamales de Parcoy",
    imagen: "assets/recetas/tamales-de-parcoy.jpg",
    resumen: "Tamales de maíz mote molido con su aderezo colorado y presa suave al centro.",
    tiempo: "1 hora 30 minutos",
    porciones: "10 tamales",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "La masa hay que moverla sin soltar la cuchara hasta que se despegue de la olla.",
    ingredientes: [
      "1/2 kilo de maíz mote pelado y molido",
      "300 gramos de carne de chancho o pollo sancochada",
      "2 cucharadas de ají panca molido",
      "1 cebolla, ajo y el caldo donde hirvió la carne",
      "Hojas limpias para envolver y pabilo para amarrar"
    ],
    pasos: [
      "Hacer un aderezo con la cebolla, el ajo y el ají panca y echarle el caldo de la carne.",
      "Echar poco a poco el maíz molido sin dejar de mover para que no se haga grumos ni se pegue.",
      "Cuando la masa esté cocida y espesa, poner una porción sobre la hoja limpia, meter su presa de carne y amarrar con pabilo.",
      "Poner a cocer al vapor en olla bien tapada unos 45 minutos."
    ]
  },
  {
    id: "chiclayo",
    categoria: "tipicos",
    tituloIndice: "Chiclayo",
    titulo: "Chiclayo",
    imagen: "assets/recetas/chiclayo.jpg",
    resumen: "Chiclayo tierno picado y cocido suave en su propio juguito con queso fresco y hierbabuena.",
    tiempo: "45 minutos",
    porciones: "6 platos",
    origen: "Parcoy, Pataz, La Libertad",
    notaAbuela:
      "No hay que echarle mucha agua porque el chiclayo tierno suelta solo su jugo en la olla.",
    ingredientes: [
      "1 kilo de chiclayo tierno pelado y picado en cuadritos",
      "1 cebolla picada y 2 dientes de ajo",
      "150 gramos de queso fresco desmenuzado",
      "1/2 taza de leche fresca o evaporada",
      "1 ramita de hierbabuena o huacatay, sal y aceite"
    ],
    pasos: [
      "Freír despacito la cebolla y el ajo en una olla con un poquito de aceite.",
      "Echar el chiclayo picado con su sal, tapar y dejar que sude a fuego lento unos 20 minutos hasta que esté blandito.",
      "Echar la leche, el queso fresco desmenuzado y la ramita de hierba para que dé aroma.",
      "Mover con cuidado un par de minutos más y servir calentito."
    ]
  },

  // IV. REMEDIOS Y COCINA SANA (A – Z)
  {
    id: "artritis-naranja-apio-kion",
    categoria: "medicinales",
    tituloIndice: "Artritis",
    titulo: "Artritis — Extracto de naranja, apio y kión",
    imagen: "assets/recetas/artritis.jpg",
    resumen: "Preparado natural fresco con jugo de cítricos, cañitas de apio y kión.",
    para: "Artritis",
    cuandoTomar: "Antes del almuerzo",
    tiempo: "10 minutos",
    notaAbuela:
      "Lavar muy bien las cañitas de apio, licuar todo junto y colar antes de tomar.",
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
    resumen: "Cocimiento suave del cristalino de la sábila con miel de abeja sólida.",
    para: "Asma",
    cuandoTomar: "En ayunas y antes de acostarse",
    tiempo: "10 minutos",
    notaAbuela:
      "Usar miel de la sólida y no olvidar retirar bien los costados con espinas de la sábila.",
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
    resumen: "Caldo ligero de pollo con brócoli, arveja, habita verde, vainitas, choclo y espinaca.",
    para: "Diabetes",
    cuandoTomar: "En el almuerzo o cena ligera",
    tiempo: "35 minutos",
    notaAbuela:
      "Se saca un poco del mismo caldo de la olla para licuar el choclo con la espinaca.",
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
