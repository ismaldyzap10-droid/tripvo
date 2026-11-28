const INITIAL_DATA = {
  guias: [
    {
      id: 1,
      nombre: "Carlos Méndez",
      especialidad: "Aventura y Montaña",
      experiencia: "8 años",
      idiomas: "Español, Inglés",
      telefono: "809-555-0141",
      correo: "carlos.guia@tripvo.do",
      calificacion: 4.9,
      disponible: true,
      imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces,top&w=600&h=600&q=80",
      bio: "Guía certificado en rescate vertical, rafting en ríos y senderismo de alta montaña."
    },
    {
      id: 2,
      nombre: "Valeria Gómez",
      especialidad: "Playa y Ecoturismo Marino",
      experiencia: "6 años",
      idiomas: "Español, Inglés, Francés",
      telefono: "809-555-0142",
      correo: "valeria.guia@tripvo.do",
      calificacion: 5.0,
      disponible: true,
      imagen: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&crop=faces,top&w=600&h=600&q=80",
      bio: "Bióloga marina y guía especializada en arrecifes, snorkel, cayos y parques costeros."
    },
    {
      id: 3,
      nombre: "Luis Rosario",
      especialidad: "Ecoturismo y Cultura Local",
      experiencia: "10 años",
      idiomas: "Español, Inglés",
      telefono: "809-555-0143",
      correo: "luis.guia@tripvo.do",
      calificacion: 4.8,
      disponible: true,
      imagen: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces,top&w=600&h=600&q=80",
      bio: "Especialista en las Dunas de Baní, rutas del sur profundo, salinas y cultura regional."
    },
    {
      id: 4,
      nombre: "Camila Ortiz",
      especialidad: "Naturaleza y Cascadas",
      experiencia: "5 años",
      idiomas: "Español, Inglés, Italiano",
      telefono: "809-555-0144",
      correo: "camila.guia@tripvo.do",
      calificacion: 4.9,
      disponible: true,
      imagen: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=faces,top&w=600&h=600&q=80",
      bio: "Experta en cascadas tropicales de Samaná, lagunas subterráneas y fotografía de naturaleza."
    }
  ],
  excursiones: [
    {
      id: 1,
      titulo: "Isla Saona Paradisíaca",
      destino: "La Romana",
      categoria: "Playa",
      precio: 65,
      precioPrivado: 110,
      guiaAsignadoId: 2,
      duracion: "10 horas",
      dificultad: "Baja",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-05", etiqueta: "Sáb 5 Dic 2026", cupoMaximo: 25, cuposDisponibles: 14 },
        { fecha: "2026-12-12", etiqueta: "Sáb 12 Dic 2026", cupoMaximo: 25, cuposDisponibles: 19 }
      ],
      imagen: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
      descripcion: "Navegación en catamarán, piscina natural con estrellas de mar y almuerzo típico frente al mar Caribe.",
      ruta: "Salida Bayahíbe -> Piscina Natural -> Playa Mano Juan -> Regreso en lancha rápida."
    },
    {
      id: 2,
      titulo: "27 Charcos de Damajagua",
      destino: "Puerto Plata",
      categoria: "Aventura",
      precio: 55,
      precioPrivado: 95,
      guiaAsignadoId: 1,
      duracion: "6 horas",
      dificultad: "Media-Alta",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-06", etiqueta: "Dom 6 Dic 2026", cupoMaximo: 20, cuposDisponibles: 9 },
        { fecha: "2026-12-13", etiqueta: "Dom 13 Dic 2026", cupoMaximo: 20, cuposDisponibles: 16 }
      ],
      imagen: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      descripcion: "Senderismo en bosque tropical y saltos naturales por cascadas cristalinas con equipo certificado.",
      ruta: "Centro de visitantes -> Sendero ecológico -> 12 o 27 saltos -> Almuerzo criollo."
    },
    {
      id: 3,
      titulo: "Bahía de las Águilas Virgen",
      destino: "Pedernales",
      categoria: "Playa",
      precio: 85,
      precioPrivado: 135,
      guiaAsignadoId: 2,
      duracion: "12 horas",
      dificultad: "Baja",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-08", etiqueta: "Mar 8 Dic 2026", cupoMaximo: 18, cuposDisponibles: 11 },
        { fecha: "2026-12-19", etiqueta: "Sáb 19 Dic 2026", cupoMaximo: 18, cuposDisponibles: 15 }
      ],
      imagen: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
      descripcion: "Aguas turquesas y arena blanca intacta dentro del Parque Nacional Jaragua.",
      ruta: "Cabo Rojo -> Bote hacia Bahía de las Águilas -> Tiempo libre y snorkel -> Retorno."
    },
    {
      id: 4,
      titulo: "Salto El Limón a Caballo",
      destino: "Samaná",
      categoria: "Naturaleza",
      precio: 50,
      precioPrivado: 88,
      guiaAsignadoId: 4,
      duracion: "5 horas",
      dificultad: "Media",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-05", etiqueta: "Sáb 5 Dic 2026", cupoMaximo: 22, cuposDisponibles: 12 },
        { fecha: "2026-12-12", etiqueta: "Sáb 12 Dic 2026", cupoMaximo: 22, cuposDisponibles: 18 }
      ],
      imagen: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
      descripcion: "Recorrido entre plantaciones de cacao y café hasta una cascada de 40 metros de altura.",
      ruta: "Rancho El Limón -> Sendero montañoso -> Cascada El Limón -> Degustación local."
    },
    {
      id: 5,
      titulo: "Cayo Arena y Manglares",
      destino: "Punta Rucia",
      categoria: "Playa",
      precio: 60,
      precioPrivado: 100,
      guiaAsignadoId: 2,
      duracion: "7 horas",
      dificultad: "Baja",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-07", etiqueta: "Lun 7 Dic 2026", cupoMaximo: 20, cuposDisponibles: 13 },
        { fecha: "2026-12-14", etiqueta: "Lun 14 Dic 2026", cupoMaximo: 20, cuposDisponibles: 17 }
      ],
      imagen: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
      descripcion: "Banco de arena en medio del océano ideal para snorkel entre arrecifes de coral.",
      ruta: "Playa Punta Rucia -> Cayo Arena -> Bosque de Manglares Monte Cristi."
    },
    {
      id: 6,
      titulo: "Ascenso Pico Duarte Express",
      destino: "Jarabacoa",
      categoria: "Montaña",
      precio: 140,
      precioPrivado: 210,
      guiaAsignadoId: 1,
      duracion: "2 días",
      dificultad: "Alta",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-11", etiqueta: "Vie 11 Dic 2026", cupoMaximo: 12, cuposDisponibles: 6 },
        { fecha: "2026-12-26", etiqueta: "Sáb 26 Dic 2026", cupoMaximo: 12, cuposDisponibles: 10 }
      ],
      imagen: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      descripcion: "Conquista el punto más alto del Caribe acompañado de guías de alta montaña y mulas de carga.",
      ruta: "La Ciénaga -> Compartición -> Valle de Lilís -> Cima Pico Duarte (3,098 m)."
    },
    {
      id: 7,
      titulo: "Dunas de Baní y Salinas",
      destino: "Baní, Peravia",
      categoria: "Ecoturismo",
      precio: 40,
      precioPrivado: 75,
      guiaAsignadoId: 3,
      duracion: "5 horas",
      dificultad: "Baja",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-06", etiqueta: "Dom 6 Dic 2026", cupoMaximo: 25, cuposDisponibles: 15 },
        { fecha: "2026-12-13", etiqueta: "Dom 13 Dic 2026", cupoMaximo: 25, cuposDisponibles: 21 }
      ],
      imagen: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80",
      descripcion: "Recorrido por las dunas más grandes del Caribe, las minas de sal y playa Salinas.",
      ruta: "Mirador de las Dunas -> Minas de Sal -> Baño en Playa Salinas."
    },
    {
      id: 8,
      titulo: "Hoyo Azul y Scape Park",
      destino: "Punta Cana",
      categoria: "Aventura",
      precio: 95,
      precioPrivado: 150,
      guiaAsignadoId: 1,
      duracion: "6 horas",
      dificultad: "Baja",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-09", etiqueta: "Mié 9 Dic 2026", cupoMaximo: 24, cuposDisponibles: 12 },
        { fecha: "2026-12-16", etiqueta: "Mié 16 Dic 2026", cupoMaximo: 24, cuposDisponibles: 18 }
      ],
      imagen: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80",
      descripcion: "Cenote de aguas azul intenso al pie de un farallón calizo y circuitos de tirolesa.",
      ruta: "Cap Cana -> Sendero ecológico -> Cenote Hoyo Azul -> Tirolesas."
    },
    {
      id: 9,
      titulo: "Laguna Dudú y Cabo Francés",
      destino: "Cabrera",
      categoria: "Naturaleza",
      precio: 55,
      precioPrivado: 92,
      guiaAsignadoId: 4,
      duracion: "7 horas",
      dificultad: "Media",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-10", etiqueta: "Jue 10 Dic 2026", cupoMaximo: 20, cuposDisponibles: 11 },
        { fecha: "2026-12-17", etiqueta: "Jue 17 Dic 2026", cupoMaximo: 20, cuposDisponibles: 16 }
      ],
      imagen: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
      descripcion: "Dos lagunas de agua dulce conectadas por cuevas subacuáticas y tirolesa directa al agua.",
      ruta: "Laguna Dudú -> Cueva Taína -> Playa Diamante -> Faro Cabo Francés."
    },
    {
      id: 10,
      titulo: "Rafting Río Yaque del Norte",
      destino: "Jarabacoa",
      categoria: "Aventura",
      precio: 65,
      precioPrivado: 108,
      guiaAsignadoId: 1,
      duracion: "4 horas",
      dificultad: "Media-Alta",
      turistasBase: 0,
      fechasFijas: [
        { fecha: "2026-12-12", etiqueta: "Sáb 12 Dic 2026", cupoMaximo: 16, cuposDisponibles: 8 },
        { fecha: "2026-12-20", etiqueta: "Dom 20 Dic 2026", cupoMaximo: 16, cuposDisponibles: 14 }
      ],
      imagen: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80",
      descripcion: "Descenso en balsa por rápidos emocionantes en el río más largo del Caribe.",
      ruta: "Base Jarabacoa -> Charla de seguridad -> Descenso de rápidos -> Almuerzo."
    }
  ],
  productos: [
    // BEBIDAS Y REFRESCOS (5 artículos)
    { id: 101, nombre: "Refrescos", categoria: "Bebidas y Refrescos", precio: 3, stock: 60, vendidosBase: 0, imagen: "https://i0.wp.com/ensegundos.do/wp-content/uploads/2011/10/Refrescos.png", descripcion: "Refrescos bien fríos en lata y botella para refrescarte durante el recorrido." },
    { id: 103, nombre: "Vaso Térmico Inoxidable Tripvo 20 oz", categoria: "Bebidas y Refrescos", precio: 22, stock: 30, vendidosBase: 0, imagen: "https://ss-cnt-001c.esmsv.com/r/content/host1/0025ce377c555f48947bdc3ebde46d18//img/products/ChatGPTImage16abr2026100722p.webp", descripcion: "Vaso térmico de acero inoxidable de doble pared para mantener tus bebidas frías o calientes." },
    { id: 104, nombre: "Vaso Térmico Tumbler con Sorbete", categoria: "Bebidas y Refrescos", precio: 20, stock: 28, vendidosBase: 0, imagen: "https://emigrouprd.com/cdn/shop/files/0016900_permasub-sublimation-stainless-steel-skinny-tumbler-16oz-white_1280x.jpg?v=1746561387", descripcion: "Vaso térmico tumbler con sorbete reutilizable para refrescos, jugos y agua helada." },
    { id: 105, nombre: "Agua Mineral Purificada Botella", categoria: "Bebidas y Refrescos", precio: 2, stock: 80, vendidosBase: 0, imagen: "https://m.media-amazon.com/images/I/81d8Ej4tDAL._AC_UF894,1000_QL80_.jpg", descripcion: "Botella de agua mineral purificada fría para mantenerte hidratado en playa, montaña y ruta." },

    // SNACKS Y CHEETOS (5 artículos)
    { id: 106, nombre: "Cheetos Crujientes con Sabor a Queso", categoria: "Snacks", precio: 3, stock: 65, vendidosBase: 0, imagen: "https://www.cheetos.com/sites/cheetos.com/files//2025-03/Cheetos%20Simply%20Category%20to%20update%20March%202025.png", descripcion: "Cheetos crujientes con sabor a queso, el snack perfecto para compartir en la gira." },
    { id: 107, nombre: "Papas Fritas y Crujientes", categoria: "Snacks", precio: 3, stock: 55, vendidosBase: 0, imagen: "https://images.ctfassets.net/trvmqu12jq2l/2IOUOL3CukVFGv7wTWrhfN/88259dcabcb1cd1c0d17de346dbb1bc7/CxBlog-DD-PotatoChips-LEAD.jpg?fm=jpg&q=60&w=1200", descripcion: "Papas fritas y crujientes en empaque práctico para el camino o la playa." },
    { id: 108, nombre: "Tostones", categoria: "Snacks", precio: 4, stock: 48, vendidosBase: 0, imagen: "https://donvillasnacks.com/wp-content/uploads/2021/05/feat-empaque-platanitos2.png", descripcion: "Tostones crujientes al estilo dominicano listos para disfrutar en la excursión." },
    { id: 109, nombre: "Maní Tostado Salado de Viaje", categoria: "Snacks", precio: 3, stock: 50, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=800&q=80", descripcion: "Maní tostado crujiente ideal para picar entre paradas." },
    { id: 110, nombre: "Barras Energéticas de Avena y Frutos Secos", categoria: "Snacks", precio: 4, stock: 45, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80", descripcion: "Barras energéticas para recargar fuerzas en caminatas y aventuras." },

    // ARTÍCULOS DOMINICANOS (5 artículos)
    { id: 111, nombre: "Pulsera Artesanal de Larimar", categoria: "Artículos Dominicanos", precio: 28, stock: 20, vendidosBase: 0, imagen: "https://i.etsystatic.com/50552391/c/810/810/63/516/il/c7b3dc/8013553323/il_340x270.8013553323_ocz2.jpg", descripcion: "Pulsera artesanal elaborada con Larimar auténtico de la República Dominicana." },
    { id: 112, nombre: "Chocolate Artesanal de Cacao Dominicano", categoria: "Artículos Dominicanos", precio: 12, stock: 35, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80", descripcion: "Chocolate artesanal elaborado con cacao dominicano de alta calidad." },
    { id: 113, nombre: "Dulce de Coco Leche Criollo", categoria: "Artículos Dominicanos", precio: 9, stock: 40, vendidosBase: 0, imagen: "https://dominicanagourmet.com/wp-content/uploads/2017/03/hungaro02.jpg", descripcion: "Dulce de coco y leche criollo tradicional dominicano." },
    { id: 114, nombre: "Sombrero de Cana Tejido a Mano", categoria: "Artículos Dominicanos", precio: 18, stock: 24, vendidosBase: 0, imagen: "https://i.pinimg.com/736x/3f/47/60/3f4760e63632fbfaacfedf20b9fab7c3.jpg", descripcion: "Sombrero de cana tejido a mano para protegerte del sol en el Caribe." },
    { id: 115, nombre: "Imán y Llavero Artesanal Tortuga Caribeña", categoria: "Artículos Dominicanos", precio: 8, stock: 50, vendidosBase: 0, imagen: "https://image.made-in-china.com/202f0j00qeovLjBRngcz/Custom-Shaped-Double-Sided-Printing-Mexico-Souvenir-Cancun-Epoxy-Personalized-Acrylic-Turtle-Keychain.webp", descripcion: "Recuerdo artesanal con diseño de tortuga caribeña." },

    // PLAYA (5 artículos)
    { id: 116, nombre: "Protector Solar Biodegradable", categoria: "Playa", precio: 18, stock: 30, vendidosBase: 0, imagen: "https://thaderpharma.com/blog/wp-content/uploads/protectores-solares-biodegradables.jpg", descripcion: "Protector solar biodegradable resistente al agua para días de playa y sol." },
    { id: 117, nombre: "Kit de Snorkel Panorámico", categoria: "Playa", precio: 35, stock: 15, vendidosBase: 0, imagen: "https://ae-pic-a1.aliexpress-media.com/kf/S0315f331e9504284a4c87b12f2b8c9f9D.png_480x480.png", descripcion: "Kit de snorkel panorámico para observar peces y arrecifes con claridad." },
    { id: 118, nombre: "Toalla de Microfibra Secado Rápido", categoria: "Playa", precio: 16, stock: 28, vendidosBase: 0, imagen: "https://toallas-personalizadas.es/wp-content/uploads/2022/04/pareo-toalla-bambu-01.jpg", descripcion: "Toalla de microfibra de secado rápido, ligera y fácil de llevar a la playa." },
    { id: 119, nombre: "Pareo Tropical de Playa", categoria: "Playa", precio: 17, stock: 25, vendidosBase: 0, imagen: "https://ae-pic-a1.aliexpress-media.com/kf/S68066d25485b4a87abcc4f7e1b07926cW.jpg", descripcion: "Pareo tropical de playa fresco y cómodo para el sol y la arena." },
    { id: 120, nombre: "Sandalias Antideslizantes", categoria: "Playa", precio: 14, stock: 32, vendidosBase: 0, imagen: "https://image.made-in-china.com/202f0j00ZMsbyJgFKjcL/Sandals-Non-Slip-Indoor-Bathroom-EVA-Shoes-Soft-Foams-Slide-Slippers.webp", descripcion: "Sandalias antideslizantes cómodas para playa, piscina y zonas húmedas." },

    // AVENTURA (5 artículos — incluye Pelotas de Playa y Neveras Portátiles para la Bebida)
    { id: 121, nombre: "Mochila Impermeable", categoria: "Aventura", precio: 28, stock: 22, vendidosBase: 0, imagen: "https://eikenshop.com/cdn/shop/articles/waterproof-backpack_4f8dfbca-94ba-4c2d-b471-c9455a667c0d.jpg?v=1743439133", descripcion: "Mochila impermeable para proteger tus pertenencias en excursiones de agua y aventura." },
    { id: 122, nombre: "Calzado Acuático Antideslizante", categoria: "Aventura", precio: 24, stock: 18, vendidosBase: 0, imagen: "https://m.media-amazon.com/images/I/81p2zYGheEL._AC_UY900_.jpg", descripcion: "Calzado acuático antideslizante ideal para ríos, charcos y rocas." },
    { id: 123, nombre: "Pelotas de Playa", categoria: "Aventura", precio: 12, stock: 35, vendidosBase: 0, imagen: "https://i.etsystatic.com/20614589/r/il/26747b/8132494107/il_570xN.8132494107_6pl2.jpg", descripcion: "Pelotas de playa ligeras y coloridas para juegos y diversión en grupo." },
    { id: 124, nombre: "Neveras Portátiles para la Bebida", categoria: "Aventura", precio: 38, stock: 20, vendidosBase: 0, imagen: "https://estra.vtexassets.com/arquivos/ids/188349/4-1051455.jpg.jpg?v=639086031944330000", descripcion: "Neveras portátiles para mantener tus bebidas, refrescos y agua bien fríos toda la excursión." },
    { id: 125, nombre: "Poncho Impermeable", categoria: "Aventura", precio: 11, stock: 40, vendidosBase: 0, imagen: "https://cdn11.bigcommerce.com/s-y8kxysgkbz/images/stencil/original/products/3731/19747/2432_item-in-use-1__77043.1710965629.jpg?c=2", descripcion: "Poncho impermeable plegable para protegerte en lluvias repentinas o cascadas." },

    // ACCESORIOS (5 artículos)
    { id: 126, nombre: "Funda Acuática", categoria: "Accesorios", precio: 10, stock: 45, vendidosBase: 0, imagen: "https://monsterlaptops.com.do/wp-content/uploads/3forroaguaafy78.jpg", descripcion: "Funda acuática protectora para llevar tu celular seguro en el agua." },
    { id: 127, nombre: "Gafas de Sol Polarizadas UV400", categoria: "Accesorios", precio: 27, stock: 22, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", descripcion: "Gafas de sol polarizadas con protección UV para días soleados." },
    { id: 128, nombre: "Botiquín Compacto", categoria: "Accesorios", precio: 15, stock: 30, vendidosBase: 0, imagen: "https://m.media-amazon.com/images/I/71amFBgjBZL._AC_UF1000,1000_QL80_.jpg", descripcion: "Botiquín compacto práctico con insumos básicos para excursiones y paseos." },
    { id: 129, nombre: "Gorra Deportiva", categoria: "Accesorios", precio: 16, stock: 28, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80", descripcion: "Gorra deportiva fresca y cómoda para excursiones al aire libre." },
    { id: 130, nombre: "Batería Portátil Power Bank 10,000 mAh", categoria: "Accesorios", precio: 29, stock: 20, vendidosBase: 0, imagen: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", descripcion: "Batería portátil para cargar tu celular durante todo el paseo." }
  ]
};

function getDB() {
  const versionKey = 'tripvo_db_v13';
  if (!localStorage.getItem(versionKey)) {
    const db = {
      ...INITIAL_DATA,
      usuarios: [
        { id: 1, nombre: "Admin Tripvo", email: "admin@tripvo.com", password: "123", telefono: "809-555-0100", rol: "admin" }
      ],
      reservas: [],
      pedidos: [],
      mensajesContacto: []
    };
    localStorage.setItem(versionKey, JSON.stringify(db));
  }
  return JSON.parse(localStorage.getItem(versionKey));
}

function saveDB(db) {
  localStorage.setItem('tripvo_db_v13', JSON.stringify(db));
}
