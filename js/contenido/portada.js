/* PORTADA · imagen principal y renders destacados */

DATA.hero = {
  ...S("Logo del videojuego Pal’ Chito", "assets/logos/pal-chito-videojuego.png", "4/3", "Logo del videojuego"),
  clase: "logo"
};

// Imagen junto al texto de "Una tradición que inspira un taller"
DATA.tradicionImg = S("Parachico de Chiapa de Corzo", "assets/referencias/Parachicos.jpeg", "4/5", "Parachico de Chiapa de Corzo");

// Imagen junto al texto de "La experiencia en Unity"
DATA.unityImg = S("Vista general del videojuego", "assets/unity/Vista general.jpg", "16/9", "Vista general del videojuego");

DATA.destacadas = [
  S("Render: Patio del taller",            "assets/unity/Patio.png",   "4/3"),
  S("Render: Pasillo del taller",                 "assets/unity/Lampara.png",      "4/3"),
  S("Render: Patio exterior",           "assets/unity/Patio arbol.png", "4/3"),
  S("Render: Interior del taller",        "assets/unity/Pared2.png",       "4/3"),
  S("Render: Pabellón",                   "assets/unity/Pabellon.png",     "4/3"),
  S("Render: Mesa de trabajo",            "assets/unity/Mesa arte.png",    "4/3"),
  
];
