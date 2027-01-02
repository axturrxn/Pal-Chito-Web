/* PORTADA · imagen principal y renders destacados */

DATA.hero = {
  ...S("Logo del videojuego Pal’ Chito", "assets/logos/pal-chito-videojuego.png", "4/3", "Logo del videojuego"),
  clase: "logo"
};

// Imagen junto al texto de "Una tradición que inspira un taller"
DATA.tradicionImg = S("Parachico de Chiapa de Corzo", "assets/referencias/Parachicos.jpeg", "4/5", "Parachico de Chiapa de Corzo");

// Imagen junto al texto de "La experiencia en Unity"
DATA.unityImg = S("Vista general del videojuego", "assets/unity/promo/portada.jpg", "16/9", "Vista general del videojuego");

DATA.destacadas = [
  S("La máscara del Parachico", "assets/unity/promo/mascara.jpg", "4/3"),
  S("El patio del taller", "assets/unity/promo/patio.jpg", "4/3"),
  S("La Casa Taller", "assets/unity/promo/portada.jpg", "4/3"),
  S("La Pila de Chiapa de Corzo", "assets/unity/promo/la-pila.jpg", "4/3"),
  S("Corredor de arcos", "assets/unity/promo/corredor-arcos.jpg", "4/3"),
  S("Mesa de arte", "assets/unity/promo/mesa-arte.jpg", "4/3")
];
