// ACÁ SE CARGA TODO. Para sumar algo: copiá un bloque { ... }, pegalo abajo y cambiá los datos.
// estado: "disponible", "reservado" o "vendido"
// fotos: van en sitio/fotos/<carpeta>/ y se muestran en este orden
window.VENTA = {
  // whatsapp: 549 + característica + número, sin signos ni espacios
  contactos: [
    { nombre: "Mariano", whatsapp: "5493816129812" },
    { nombre: "Sosó", whatsapp: "5493813531734" }
  ],
  zona: "Barrio Sur",   // no pongas la dirección exacta

  articulos: [
    {
      carpeta: "bafle-kl12",
      titulo: "Bafle activo dBTechnologies KL12",
      categoria: "Audio",
      precio: 1099999,
      condicion: "Usado, excelente estado",
      descripcion: "Bafle potenciado de 12 pulgadas con Bluetooth. Viene con funda y trípode Samson de regalo.",
      detalles: [
        "800 W de potencia pico",
        "3 canales: micrófono o línea, línea y Bluetooth",
        "Entradas XLR y plug",
        "Respuesta de 52 Hz a 18 kHz",
        "El trípode es regulable y soporta hasta 25 kg",
        "Detalle solo estético: tiene una hendidura en la malla metálica"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "luces-fiesta",
      titulo: "Combo de luces para fiesta",
      categoria: "Luces",
      precio: 210000,
      condicion: "Usadas, excelente estado",
      descripcion: "Cuatro equipos para armar la pista en casa o en un evento. Se venden juntos.",
      detalles: [
        "1 cabezal móvil spider, doble barra LED RGBW",
        "1 cabezal móvil de 7 LED RGB, audiorrítmico y DMX",
        "2 láser rojo y verde audiorrítmicos"
      ],
      fotos: ["1.jpg", "video.mp4", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "monitores-lexsen",
      titulo: "Monitores activos Lexsen M5, el par",
      categoria: "Audio",
      precio: 210000,
      condicion: "Usados, excelente estado",
      descripcion: "Monitores de estudio de 5 pulgadas más tweeter, con Bluetooth. Van con caja, manual y cables.",
      detalles: [],
      fotos: ["1.jpg", "2.jpg", "3.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "consola-apogee",
      titulo: "Consola mixer Apogee Alive 4 USB",
      categoria: "Audio",
      precio: 110000,
      condicion: "Usada, como nueva",
      descripcion: "Mixer compacto de 4 canales con Bluetooth, reproductor USB y efectos. Va con caja y fuente.",
      detalles: [
        "2 entradas de micrófono o instrumento con phantom de 48 V",
        "1 entrada estéreo (canales 3 y 4)",
        "Salidas XLR y salida de auriculares"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "qposket-tanjiro-nezuko",
      titulo: "Q Posket Tanjiro y Nezuko Kamado",
      categoria: "Coleccionables",
      precio: 70000,
      condicion: "Nuevos, impecables",
      descripcion: "Las dos figuras de Demon Slayer, cada una con su base.",
      detalles: [],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "xiaomi-band-11",
      titulo: "Xiaomi Smart Band 11 Active",
      categoria: "Tecnología",
      precio: 65000,
      condicion: "Nueva",
      descripcion: "Pulsera inteligente negra, en su caja, con manual y cable de carga.",
      detalles: [],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
      estado: "disponible"
    }
  ]
};
