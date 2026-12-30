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
      carpeta: "camara-6k",
      titulo: "Cámara deportiva 6K con doble pantalla",
      categoria: "Tecnología",
      precio: 300000,
      condicion: "Usada, excelentes condiciones",
      descripcion: "Cámara de acción con wifi y estabilizador de imagen. Tiene una pantalla atrás y otra adelante, para verte mientras filmás.",
      detalles: [
        "Video 6K a 30 fps y 4K a 60 fps",
        "Estabilización electrónica (EIS)",
        "Wifi",
        "Entrada USB-C, salida de video y ranura para tarjeta de memoria",
        "Va con caja y todos los accesorios de las fotos",
        "No incluye tarjeta de memoria"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "mesa-dj",
      titulo: "Mesa para DJ con 2 bandejas",
      categoria: "Audio",
      precio: 220000,
      condicion: "Usada, excelentes condiciones",
      descripcion: "Mesa de metal con dos bandejas para notebook o monitores y altura regulable. Va completa, con los elásticos de cada bandeja.",
      detalles: [
        "Tabla de 1 m de largo x 40 cm de ancho, con borde de 8 cm",
        "7 alturas para regular",
        "Incluye las 2 bandejas y sus elásticos",
        "Tiene stickers de nuestro negocio, es solo estético"
      ],
      fotos: ["1.jpg", "4.jpg", "5.jpg", "3.jpg", "2.jpg"],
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
      carpeta: "bolso-twt-grv6",
      titulo: "Bolso TWT Bags para DDJ-GRV6, DDJ-FLX6 y DDJ-1000",
      categoria: "Audio",
      precio: 200000,
      condicion: "Usado, excelentes condiciones",
      descripcion: "Bolso para controlador DJ con interior acolchado y bolsillo grande para la notebook. Lo usamos con una DDJ-GRV6 y entra perfecto. También es apto para la DDJ-FLX6 de Pioneer.",
      detalles: [
        "Interior con espuma de protección",
        "Compartimento aparte para notebook",
        "Manijas y correa para el hombro",
        "No incluye el controlador"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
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
      carpeta: "auriculares-jbl-tune-500",
      titulo: "Auriculares JBL Tune 500",
      categoria: "Audio",
      precio: 90000,
      condicion: "Usados, excelente estado",
      descripcion: "Auriculares con cable y micrófono. Tienen almohadillas nuevas y van con las originales en la caja.",
      detalles: ["Almohadillas nuevas ya colocadas", "Incluye las almohadillas originales", "Plegables, en su caja"],
      fotos: ["2.jpg", "1.jpg", "3.jpg", "4.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "gazebo-3x3",
      titulo: "Gazebo impermeable 3x3 blanco",
      categoria: "Exterior",
      precio: 89999,
      condicion: "Nuevo, sin uso",
      descripcion: "Gazebo blanco impermeable de 3 x 3 metros para patio, jardín o eventos.",
      detalles: ["Solo se abrió para revisar que esté completo", "3 m de ancho, 3 m de largo y 3 m de alto", "Tela de rafia", "Armazón de acero", "Imágenes ilustrativas"],
      fotos: ["2.jpg", "3.jpg", "1.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "tripode-venetian",
      titulo: "Trípode para bafle Venetian SP-19A",
      categoria: "Audio",
      precio: 79999,
      condicion: "Usado, en perfectas condiciones",
      descripcion: "Pie de aluminio para bafle, regulable hasta 2 metros. Liviano para llevar a eventos.",
      detalles: ["Soporta hasta 80 kg", "Altura regulable, máximo 2 m", "Pesa 2,1 kg"],
      fotos: ["1.jpg", "2.jpg"],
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
    },
    {
      carpeta: "mesa-notebook",
      titulo: "Mesa plegable para notebook con cooler",
      categoria: "Tecnología",
      precio: 60000,
      condicion: "Usada, excelentes condiciones",
      descripcion: "Mesa para usar la notebook en la cama, el sillón o el escritorio. Tiene cooler y apoyo para el mouse.",
      detalles: [
        "2 ventiladores para refrigerar la notebook",
        "Patas articuladas para regular la altura y la inclinación",
        "Apoyo para el mouse desmontable",
        "2 topes para que la notebook no se deslice"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "mesa-camping",
      titulo: "Mesa plegable de aluminio para camping",
      categoria: "Exterior",
      precio: 50000,
      condicion: "Usada, excelentes condiciones",
      descripcion: "Mesa gris ultraliviana para camping, jardín o balcón. Se desarma y entra en su bolso.",
      detalles: [
        "Marca Klatter, modelo 60C04F",
        "Tapa de aluminio enrollable y patas plegables",
        "Va con bolso de transporte y caja"
      ],
      fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
      estado: "disponible"
    },
    {
      carpeta: "caloventor",
      titulo: "Caloventor Star Trak STC122, 2000 W",
      categoria: "Hogar",
      precio: 20000,
      condicion: "Usado, funciona, con un detalle en el plástico",
      descripcion: "Caloventor blanco con 2 velocidades y termostato. Funciona, pero tiene una parte del plástico derretida por el uso.",
      detalles: [
        "2000 W, 2 velocidades y termostato regulable",
        "Se puede usar vertical u horizontal",
        "El plástico está derretido al costado de la rejilla, se ve en la segunda foto",
        "Recomendamos hacerlo revisar por un técnico antes de usarlo"
      ],
      fotos: ["1.jpg", "3.jpg", "2.jpg"],
      estado: "disponible"
    }
  ]
};
