/**
 * ============================================================================
 * ARCHIVO DE CONFIGURACIÓN CENTRAL - "NUESTRO WRAPPED: 5 MESES"
 * ============================================================================
 * ¡Hola! Este es el ÚNICO archivo que necesitas editar para personalizar toda
 * tu aplicación web (textos, nombres, fechas, estadísticas, fotos y música).
 *
 * REGLAS RÁPIDAS PARA EDITAR SIN ERRORES:
 * 1. Cambia únicamente lo que está dentro de las comillas ("...") o los números.
 * 2. No borres las comas (,) al final de cada línea ni las llaves ({ }).
 * 3. Si quieres escribir comillas dentro de un texto, usa comillas simples (')
 *    o comillas angulares (« ») para no romper el código.
 * 4. Guarda tus fotos y canción dentro de la carpeta "assets/" y asegúrate de
 *    que los nombres coincidan exactamente (respetando mayúsculas y minúsculas).
 * ============================================================================
 */

window.WRAPPED_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. AJUSTES GENERALES DE NAVEGACIÓN Y MÚSICA
  // --------------------------------------------------------------------------
  configuracion: {
    // Tiempo (en milisegundos) que dura cada pantalla antes de avanzar sola.
    // 8000 = 8 segundos. Puedes subirlo a 10000 (10s) si la carta es más larga.
    duracionSlideMs: 8500,

    // true = avanza automáticamente entre pantallas (como Instagram Stories).
    // false = solo avanza cuando la persona toca la pantalla o desliza.
    // Nota: La portada (Slide 1) y la sorpresa (Slide 7) siempre esperan el clic.
    autoAvance: true,

    // Efectos motion graphics de Nuestra Primera Navidad Juntos
    nieveActiva: true,
    lucesNavidadActivas: true,
  },

  musica: {
    // Ruta del archivo de audio en la carpeta assets/.
    // Coloca tu canción en MP3 dentro de "assets/" con el nombre "cancion.mp3"
    // o cambia aquí la ruta si le pones otro nombre (ej. "assets/nuestra-cancion.mp3").
    ruta: "assets/cancion.mp3",

    // Volumen inicial de la música (de 0.0 = silencio a 1.0 = máximo).
    volumen: 0.50,
  },

  // --------------------------------------------------------------------------
  // 2. DATOS DE LA PAREJA (Aparece discreto en la barra superior)
  // --------------------------------------------------------------------------
  pareja: {
    nombres: "Tú & Yo",
    fechaInicio: "24 de Junio",
    fechaCorte: "Primera Navidad",
    // Códigos numéricos cortos que flanquean el diseño editorial
    codigoInicio: "06",
    codigoFin: "12",
  },

  // --------------------------------------------------------------------------
  // 3. PANTALLA 1: PORTADA DE BIENVENIDA (EDICIÓN PRIMERA NAVIDAD)
  // --------------------------------------------------------------------------
  slide1_portada: {
    etiqueta: "24 JUN — DICIEMBRE • NUESTRA PRIMERA NAVIDAD JUNTOS",
    titulo: "Nuestra Primera: Navidad Juntos",
    subtitulo:
      "De aquel 24 de junio a vivir nuestra primera Navidad juntos: entre luces, risas y abrazos, mi regalo más bonito de este año eres tú.",
    textoBoton: "Abrir nuestra Navidad",
  },

  // --------------------------------------------------------------------------
  // 4. PANTALLA 2: CONTADOR DEL TIEMPO
  // --------------------------------------------------------------------------
  slide2_tiempo: {
    encabezado: "Todo este tiempo juntos",
    contadores: [
      {
        valor: 5,
        etiqueta: "Meses",
        sufijo: "",
        separadorMiles: false,
      },
      {
        valor: 153,
        etiqueta: "Días",
        sufijo: "",
        separadorMiles: false,
      },
      {
        valor: 3672,
        etiqueta: "Horas juntos",
        sufijo: "",
        separadorMiles: true, // Muestra 3.672 en lugar de 3672
      },
    ],
    fraseDivertida:
      "...y todavía nos soportamos (de hecho lys, cada día te amo más.).",
  },

  // --------------------------------------------------------------------------
  // 5. PANTALLA 3: TOP 3 MOMENTOS FAVORITOS (Tarjetas estilo Polaroid)
  // --------------------------------------------------------------------------
  // Puedes reemplazar foto1.jpg, foto2.jpg y foto3.jpg en la carpeta assets/.
  // Tip: Las tarjetas recortan suavemente la foto (object-fit: cover) para que
  // ninguna imagen se estire ni se deforme, sea vertical u horizontal.
  slide3_momentos: {
    titulo: "Top 3 Momentos Favoritos",
    subtitulo: "Instantes que viven gratis en mi memoria",
    // true = aplica un filtro blanco y negro editorial elegante a las 3 fotos.
    // false = muestra las fotos con sus colores originales.
    fotosBlancoYNegro: true,
    momentos: [
      {
        foto: "assets/foto1.png",
        fecha: "24 de Junio",
        titulo: "El día que empezó nuestra historia",
      },
      {
        foto: "assets/foto2.png",
        fecha: "Agosto",
        titulo: "Risas infinitas y nuestra cita favorita",
      },
      {
        foto: "assets/foto3.png",
        fecha: "Noviembre",
        titulo: "Confirmando que contigo todo es mejor",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. PANTALLA 4: ESTADÍSTICAS Y CHISTES INTERNOS
  // --------------------------------------------------------------------------
  slide4_estadisticas: {
    titulo: "Estadísticas & Chistes Internos",
    subtitulo: "Datos 100% científicos y verificados",

    // Dato numérico principal con animación de conteo rápido
    contadorDestacado: {
      etiqueta: "Veces que preguntamos «¿POR QUEEEEEEEEeeeeeee?»",
      valor: 847,
      nota: "Y siempre terminamos recordando lo mismo JAJAJA",
    },

    // Barras de progreso animadas (puedes editar textos y porcentajes de 0 a 100)
    barras: [
      {
        etiqueta: "Nivel de paciencia",
        porcentaje: 100,
        valorTexto: "100%",
        detalle: "Incluso cuando te hago molestar todo el día",
      },
      {
        etiqueta: "Probabilidad de que sueñes cosas que no hice ni haré",
        porcentaje: 92,
        valorTexto: "92%",
        detalle: "Evidencia completamente irrefutable",
      },
    ],

    // Tarjeta especial de chiste interno (cambia "[Tu Nombre]" por el nombre real)
    dormidoPrimero: {
      etiqueta: "Quien es la persona mas toxica de la relación?",
      nombre: "Lysmar",
      detalle: "Me preguntas quien me escribe cuando hablo con Wilfran",
    },
  },

  // --------------------------------------------------------------------------
  // 7. PANTALLA 5: NUESTRA BANDA SONORA (Estilo reproductor de Spotify)
  // --------------------------------------------------------------------------
  slide5_bandaSonora: {
    encabezado: "Nuestra Canción",
    // Foto cuadrada recomendada (1:1), aunque también se adapta sola sin deformarse
    caratula: "assets/portada-cancion.jpg",
    cancion: "For Lys",
    artista: "Camilo",
    duracionActual: "1:24",
    duracionTotal: "3:45",
    porcentajeProgreso: 42,
    porQueEsNuestra:
      "Y cada que te veo Siento que un milagro se dibuja y no lo creo Es como si el mismo Dios quisiera Que yo te quiera",
  },

  // --------------------------------------------------------------------------
  // 8. PANTALLA 6: EL MENSAJE SINCERO (PRIMERA NAVIDAD JUNTOS)
  // --------------------------------------------------------------------------
  slide6_mensaje: {
    encabezado: "Nuestra primera Navidad juntos",
    saludo: "Mi amor,",
    parrafos: [
      "Llegar a nuestra primera Navidad juntos después de todo lo que hemos vivido desde aquel 24 de junio se siente como el regalo más bonito de mi año.",
      "Gracias por tu risa, por tu paciencia, por cada abrazo que reinicia el mundo y por hacer que esta época brille distinto solo porque estás a mi lado.",
      "Que esta primera Navidad sea apenas el comienzo de todos los diciembres, metas y sueños que vamos a construir juntos.",
    ],
    despedida: "Feliz primera Navidad juntos. Gracias por elegirme cada día.",
    firma: "Con todo mi amor ❤️🎄",
  },

  // --------------------------------------------------------------------------
  // 9. PANTALLA 7: LA SORPRESA FINAL (SISTEMA DE CUPONES SECRETOS)
  // --------------------------------------------------------------------------
  // Aquí configuras los códigos que tú guardarás en secreto y le irás dando.
  // - habilitado: true (permite canjearlo) | false (aún bloqueado para el futuro).
  // - yaDesbloqueado: true (aparece marcado como ya ganado anteriormente).
  // - destacadoNuevo: true (resalta en dorado navideño que ya está habilitado).
  slide7_sorpresa: {
    preTitulo: "Bajo nuestro árbol de Navidad...",
    titulo: "Tus regalos: Primera Navidad",
    subtitulo:
      "¡El segundo cupón especial de Navidad ya está habilitado! Escribe tu nuevo código secreto para descubrir qué viviremos juntos:",
    placeholderInput: "Escribe tu código navideño...",
    textoBoton: "Desbloquear regalo",
    mensajeError:
      "Ese código aún no está bajo el árbol, mi amor. Pídeme tu código secreto de Navidad 🎄❤️",
    mensajeAunNoHabilitado:
      "Este cupón sigue envuelto para una próxima ocasión especial 🎁",

    cupones: [
      {
        // CUPÓN 1: Juego (ya entregado anteriormente, sigue accesible)
        codigo: "CITA24",
        etiquetaLista: "Cupón I",
        habilitado: true,
        yaDesbloqueado: true,
        destacadoNuevo: false,
        tituloGanado: "¡Felicidades! Has ganado una entrada para ir a ver el juego de",
        descripcion:
          "Este cupón es una salida juntos al juego que ya compramos las entradas, solo faltaba que tu me dijeras : si o no.",
        notaPie: "Espero tu respuesta • Sin fecha de vencimiento",
      },
      {
        // CUPÓN 2: HABILITADO PARA NAVIDAD — Conversación sobre nuestro futuro
        codigo: "FUTURO27",
        etiquetaLista: "Cupón II • Navidad",
        habilitado: true,
        yaDesbloqueado: false,
        destacadoNuevo: true,
        tituloGanado:
          "¡Felicidades! Has desbloqueado: Nuestra Cita de Futuro y Sueños",
        descripcion:
          "En nuestra primera Navidad juntos, este cupón es una invitación para sentarnos con calma, abrazarnos y hacernos preguntas sinceras sobre el futuro: qué queremos para nuestra relación, para nosotros mismos, nuestras metas y todos los sueños que queremos cumplir en lo personal y como pareja.",
        preguntasGuia: [
          "✦ Nuestras metas y sueños personales para este nuevo año",
          "♥ Qué queremos construir, cuidar y crecer en nuestra relación",
          "🎄 Los planes, viajes y sueños que queremos lograr juntos como pareja",
        ],
        notaPie: "Nuestra Primera Navidad Juntos • Soñando nuestro futuro ❤️",
      },
      {
        // CUPÓN 3: Reservado para habilitar más adelante
        codigo: "DESEO5M",
        etiquetaLista: "Cupón III • Próximamente",
        habilitado: false,
        yaDesbloqueado: false,
        destacadoNuevo: false,
        tituloGanado: "¡Felicidades! Has ganado una tarde de antojos y mimos",
        descripcion:
          "Este cupón es un comodín para consentirte: vale por tu antojo favorito + sesión de pelis (tú eliges qué ver sin que yo me queje) y muchos mimos.",
        notaPie: "Canjeable en cualquier momento que quieras que te consienta",
      },
    ],
  },
};
