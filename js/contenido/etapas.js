/* ETAPAS DEL PROCESO
   estado: "por-definir" | "en-desarrollo" | "completado" */

DATA.etapas = [
  {
    id: "investigacion",
    t: "Investigación y referencias",
    txt: "Referencias visuales y culturales sobre talleres artesanales y máscaras de Parachico.",
    estado: "completado",
    imgs: [ 
      S("Referencia: máscara", "assets/referencias/Mascara.jpg", "4/3"), 
      S("Referencia: mesa", "assets/referencias/Mesa.jpg", "4/3"),
      S("Referencia: silla y mueble", "assets/referencias/Silla y mueble.jpg", "4/3") 
    ]
  },
  {
    id: "bocetos",
    t: "Conceptualización y bocetos",
    txt: "Primeras ideas del taller, su distribución y su atmósfera.",
    estado: "completado",
    imgs: [ 
      S("Idea de mueble", "assets/bocetos/Idea mueble.jpeg", "4/3"), 
      S("Idea de máscara", "assets/bocetos/Idea mascara.jpeg", "4/3"),
      S("Boceto del taller", "assets/bocetos/Taller.jpeg", "4/3"),
      S("Boceto de mueble", "assets/bocetos/Mueble3.jpeg", "4/3"),
      S("Boceto de mueble", "assets/bocetos/Mueble2.jpeg", "4/3"),
    ]
  },
  {
    id: "ortograficas",
    t: "Boceto principal de vistas ortográficas",
    txt: "Vistas de frente, lateral y superior para guiar el modelado.",
    estado: "completado",
    imgs: [ 
      S("Vistas ortográficas del taller", "assets/ortograficas/Taller vistas.jpg", "4/3") 
    ]
  },
  {
    id: "modelado",
    t: "Modelado de assets en 3D",
    txt: "Máscara, mobiliario, herramientas y elementos decorativos.",
    estado: "en-desarrollo",
    imgs: [ 
      S("Mesa de trabajo modelada", "assets/unity/Mesa arte.png", "4/3"),
      S("Puerta modelada", "assets/unity/Puerta.png", "4/3"),
      S("Pabellón modelado", "assets/unity/Pabellon.png", "4/3") 
    ]
  },
  {
    id: "texturas",
    t: "Materiales y texturizado",
    txt: "Materiales y texturas de cada pieza.",
    estado: "completado",
    imgs: [ 
      S("Textura de suelo de bosque", "assets/texturas/forrest_ground_01_diff_4k.jpg", "4/3"),
      S("Textura de ladrillo rojo", "assets/texturas/red_brick_pavers_diff_4k.jpg", "4/3"),
      S("Textura de muro amarillo", "assets/texturas/yellow_stone_wall_diff_4k.jpg", "4/3"),
      S("Texturas aplicadas en el modelo", "assets/unity/Pared1.png", "4/3") 
      ]
  },
  {
    id: "entorno",
    t: "Construcción del entorno",
    txt: "Interior de cuatro paredes y patio exterior.",
    estado: "en-desarrollo",
    imgs: [ S("Avance del entorno", "assets/unity/UNIITY1.png", "4/3") ]
  },
  {
    id: "unity",
    t: "Integración en Unity",
    txt: "Importación de assets, iluminación y armado de la escena.",
    estado: "en-desarrollo",
    imgs: [ S("Captura de la escena en Unity", "assets/unity/UNITY", "4/3") ]
  },
  {
    id: "pruebas",
    t: "Implementación y pruebas",
    txt: "Interacción, recolección de materiales, ensamblaje de la máscara y pruebas.",
    estado: "en-desarrollo",
    imgs: [ S("Video de pruebas", "assets/videos/Pal Chito Demo Com.mp4", "16/9") ]
  }
];
