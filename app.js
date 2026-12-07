/* ==========================================================================
   LÓGICA DEL RECETARIO DE DELIA BOUBY MORALES
   Libro continuo en hojas A4 fijas con paginación automática
   ========================================================================== */

(function () {
  "use strict";

  const CLAVE_TAMANO = "mamadelia_tamano_texto";
  const anuncioEstado = document.getElementById("anuncio-estado");

  // Header: Menú hamburguesa
  const btnMenuHamburguesa = document.getElementById("btn-menu-hamburguesa");
  const menuDesplegable = document.getElementById("menu-desplegable");
  const btnTextoNormal = document.getElementById("btn-texto-normal");
  const btnTextoGrande = document.getElementById("btn-texto-grande");

  // Portada, Índice y Footer
  const fotoAbuelita = document.getElementById("foto-abuelita");
  const pieFotoAbuelita = document.getElementById("pie-foto-abuelita");
  const nombrePrincipalPortada = document.getElementById("nombre-principal-portada");
  const dedicatoriaPortada = document.getElementById("dedicatoria-portada");
  const contenedorAudioPalabras = document.getElementById("audio-palabras-delia");
  const listaCategorias = document.getElementById("lista-categorias");
  const contenedorHojasRecetas = document.getElementById("contenedor-hojas-recetas");
  const textoPiePagina = document.getElementById("texto-pie-pagina");

  // Control global para que solo suene un audio a la vez
  let reproductorActivo = null;

  // Lista ordenada alfabéticamente (A - Z)
  const libroOrdenado = [...RECETAS].sort((a, b) => {
    const tituloA = a.tituloIndice || a.titulo;
    const tituloB = b.tituloIndice || b.titulo;
    return tituloA.localeCompare(tituloB, "es", { sensitivity: "base" });
  });

  function anunciar(mensaje) {
    anuncioEstado.textContent = "";
    window.setTimeout(() => {
      anuncioEstado.textContent = mensaje;
    }, 50);
  }

  function obtenerLetraInicial(texto) {
    return String(texto || "")
      .trim()
      .charAt(0)
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /* ------------------------------------------------------------------------
     Menú Hamburguesa y Tamaño de Texto
     ------------------------------------------------------------------------ */
  function abrirCerrarMenu(abrir) {
    const estado = typeof abrir === "boolean" ? abrir : menuDesplegable.hidden;
    menuDesplegable.hidden = !estado;
    btnMenuHamburguesa.setAttribute("aria-expanded", String(estado));
  }

  function aplicarTamanoTexto(tamano, anunciarCambio) {
    const esGrande = tamano === "large";
    document.body.dataset.textSize = esGrande ? "large" : "normal";
    btnTextoNormal.setAttribute("aria-pressed", String(!esGrande));
    btnTextoGrande.setAttribute("aria-pressed", String(esGrande));

    try {
      localStorage.setItem(CLAVE_TAMANO, esGrande ? "large" : "normal");
    } catch (_) {
      // Ignorar si el almacenamiento local está bloqueado
    }

    if (anunciarCambio) {
      renderizarLibroPaginado();
      anunciar(esGrande ? "Tamaño de letra cambiado a texto grande." : "Tamaño de letra cambiado a texto normal.");
    }
  }

  function inicializarMenuYTamano() {
    let guardado = "normal";
    try {
      guardado = localStorage.getItem(CLAVE_TAMANO) || "normal";
    } catch (_) {
      guardado = "normal";
    }
    aplicarTamanoTexto(guardado, false);

    btnMenuHamburguesa.addEventListener("click", (e) => {
      e.stopPropagation();
      abrirCerrarMenu();
    });

    btnTextoNormal.addEventListener("click", () => {
      aplicarTamanoTexto("normal", true);
      abrirCerrarMenu(false);
    });

    btnTextoGrande.addEventListener("click", () => {
      aplicarTamanoTexto("large", true);
      abrirCerrarMenu(false);
    });

    document.addEventListener("click", (e) => {
      if (!menuDesplegable.hidden && !menuDesplegable.contains(e.target) && !btnMenuHamburguesa.contains(e.target)) {
        abrirCerrarMenu(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuDesplegable.hidden) {
        abrirCerrarMenu(false);
        btnMenuHamburguesa.focus();
      }
    });
  }

  function formatearTiempo(segundos) {
    if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
    const mins = Math.floor(segundos / 60);
    const segs = Math.floor(segundos % 60);
    return `${mins}:${String(segs).padStart(2, "0")}`;
  }

  function crearReproductorAudio(rutaAudio, etiquetaAria) {
    const caja = document.createElement("div");
    caja.className = "reproductor-delia";

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn-audio-delia";
    boton.setAttribute("aria-label", etiquetaAria || "Escuchar a Delia");

    const icono = document.createElement("span");
    icono.className = "icono-audio";
    icono.setAttribute("aria-hidden", "true");
    icono.textContent = "▶";

    const textoBtn = document.createElement("span");
    textoBtn.textContent = "Escuchar a Delia";

    boton.append(icono, textoBtn);

    const estado = document.createElement("span");
    estado.className = "estado-audio-delia";

    const barraContenedor = document.createElement("div");
    barraContenedor.className = "barra-progreso-audio";
    barraContenedor.hidden = true;

    const barraRelleno = document.createElement("div");
    barraRelleno.className = "barra-progreso-relleno";
    barraContenedor.appendChild(barraRelleno);

    caja.append(boton, estado, barraContenedor);

    let audio = null;

    const restablecerBoton = () => {
      icono.textContent = "▶";
      textoBtn.textContent = "Escuchar a Delia";
      boton.setAttribute("aria-pressed", "false");
    };

    const pausarEste = () => {
      if (audio && !audio.paused) {
        audio.pause();
      }
      restablecerBoton();
    };

    boton.addEventListener("click", () => {
      if (!rutaAudio) {
        estado.textContent = "Grabación pendiente por agregar";
        return;
      }

      if (!audio) {
        audio = new Audio(rutaAudio);
        audio.preload = "metadata";

        audio.addEventListener("loadedmetadata", () => {
          barraContenedor.hidden = false;
          estado.textContent = `0:00 / ${formatearTiempo(audio.duration)}`;
        });

        audio.addEventListener("timeupdate", () => {
          if (audio.duration) {
            const pct = Math.min(100, (audio.currentTime / audio.duration) * 100);
            barraRelleno.style.width = `${pct}%`;
            estado.textContent = `${formatearTiempo(audio.currentTime)} / ${formatearTiempo(audio.duration)}`;
          }
        });

        audio.addEventListener("ended", () => {
          barraRelleno.style.width = "0%";
          restablecerBoton();
          if (reproductorActivo === pausarEste) {
            reproductorActivo = null;
          }
        });

        audio.addEventListener("error", () => {
          estado.textContent = "Grabación no encontrada todavía";
          restablecerBoton();
        });
      }

      if (audio.paused) {
        if (reproductorActivo && reproductorActivo !== pausarEste) {
          reproductorActivo();
        }
        reproductorActivo = pausarEste;
        audio.play().then(() => {
          icono.textContent = "⏸";
          textoBtn.textContent = "Pausar";
          boton.setAttribute("aria-pressed", "true");
          barraContenedor.hidden = false;
        }).catch(() => {
          estado.textContent = "No se pudo reproducir el audio";
        });
      } else {
        pausarEste();
      }
    });

    return caja;
  }

  /* ------------------------------------------------------------------------
     Portada Interior
     ------------------------------------------------------------------------ */
  function inicializarPortada() {
    if (nombrePrincipalPortada) {
      nombrePrincipalPortada.textContent = CONFIG_ABUELITA.pieFoto;
    }
    pieFotoAbuelita.textContent = CONFIG_ABUELITA.pieFoto;
    dedicatoriaPortada.innerHTML = "";
    const parrafos = Array.isArray(CONFIG_ABUELITA.dedicatoria)
      ? CONFIG_ABUELITA.dedicatoria
      : [CONFIG_ABUELITA.dedicatoria];
    parrafos.forEach((texto) => {
      const p = document.createElement("p");
      p.textContent = texto;
      dedicatoriaPortada.appendChild(p);
    });
    textoPiePagina.textContent = CONFIG_ABUELITA.piePagina;
    document.title = CONFIG_ABUELITA.titulo;

    fotoAbuelita.addEventListener("error", () => {
      if (fotoAbuelita.dataset.usandoRespaldo !== "true") {
        fotoAbuelita.dataset.usandoRespaldo = "true";
        fotoAbuelita.src = CONFIG_ABUELITA.fotoRespaldo;
      }
    });
    fotoAbuelita.src = CONFIG_ABUELITA.fotoPrincipal;

    if (contenedorAudioPalabras) {
      contenedorAudioPalabras.innerHTML = "";
      contenedorAudioPalabras.appendChild(
        crearReproductorAudio(CONFIG_ABUELITA.audioPalabras, "Escuchar las palabras de Delia")
      );
    }
  }

  /* ------------------------------------------------------------------------
     Índice Alfabético (A - Z) con número real de hoja
     ------------------------------------------------------------------------ */
  function crearFilaIndice(receta, numeroPagina) {
    const li = document.createElement("li");

    const enlace = document.createElement("a");
    enlace.href = `#receta-${receta.id}`;
    enlace.className = "link-plato-indice";

    const nombre = document.createElement("span");
    nombre.className = "titulo-plato-indice";
    nombre.textContent = receta.tituloIndice || receta.titulo;

    const puntos = document.createElement("span");
    puntos.className = "puntos-indice";
    puntos.setAttribute("aria-hidden", "true");

    const pagina = document.createElement("span");
    pagina.className = "pagina-plato-indice";
    pagina.textContent = `Pág. ${String(numeroPagina).padStart(2, "0")}`;

    enlace.append(nombre, puntos, pagina);
    li.appendChild(enlace);
    return li;
  }

  function renderizarIndice(mapaPaginasInicio) {
    listaCategorias.innerHTML = "";

    const gruposPorLetra = new Map();
    libroOrdenado.forEach((receta) => {
      const letra = obtenerLetraInicial(receta.tituloIndice || receta.titulo);
      if (!gruposPorLetra.has(letra)) {
        gruposPorLetra.set(letra, []);
      }
      gruposPorLetra.get(letra).push(receta);
    });

    gruposPorLetra.forEach((recetasLetra, letra) => {
      const grupo = document.createElement("section");
      grupo.className = "capitulo-indice";
      grupo.setAttribute("aria-labelledby", `letra-titulo-${letra}`);

      const cabecera = document.createElement("div");
      cabecera.className = "cabecera-capitulo";

      const titulo = document.createElement("h3");
      titulo.id = `letra-titulo-${letra}`;
      titulo.className = "nombre-categoria";
      titulo.textContent = letra;

      cabecera.appendChild(titulo);

      const ul = document.createElement("ul");
      ul.className = "lista-platos-indice";
      recetasLetra.forEach((receta) => {
        const numPag = mapaPaginasInicio.get(receta.id) || 1;
        ul.appendChild(crearFilaIndice(receta, numPag));
      });

      grupo.append(cabecera, ul);
      listaCategorias.appendChild(grupo);
    });
  }

  /* ------------------------------------------------------------------------
     Paginación Automática en Hojas A4 Idénticas
     ------------------------------------------------------------------------ */
  function crearDatoRapido(etiqueta, valor) {
    const div = document.createElement("div");
    div.className = "dato-rapido";
    const dt = document.createElement("dt");
    dt.textContent = etiqueta;
    const dd = document.createElement("dd");
    dd.textContent = valor;
    div.append(dt, dd);
    return div;
  }

  function crearHojaA4(idHtml, tituloLabel) {
    const articulo = document.createElement("article");
    if (idHtml) articulo.id = idHtml;
    articulo.className = "tarjeta-porcelana hoja-a4 hoja-receta";
    if (tituloLabel) articulo.setAttribute("aria-label", tituloLabel);

    const pieHoja = document.createElement("footer");
    pieHoja.className = "pie-pagina-hoja";

    const numSpan = document.createElement("span");
    numSpan.className = "num-pie-hoja";

    pieHoja.appendChild(numSpan);
    articulo.appendChild(pieHoja);

    contenedorHojasRecetas.appendChild(articulo);
    return { articulo, pieHoja, numSpan };
  }

  function desbordaHoja(articulo) {
    return articulo.scrollHeight > articulo.clientHeight + 2;
  }

  function crearBloqueIngredientes(esContinuacion) {
    const secIng = document.createElement("section");
    secIng.className = esContinuacion ? "bloque-ingredientes viene-de-arriba" : "bloque-ingredientes";

    if (!esContinuacion) {
      const h3 = document.createElement("h3");
      h3.className = "subtitulo-receta";
      h3.textContent = "Ingredientes";
      secIng.appendChild(h3);
    }

    const ul = document.createElement("ul");
    ul.className = "lista-ingredientes";

    secIng.appendChild(ul);
    return { secIng, ul };
  }

  function crearBloquePasos(esContinuacion, inicioDesde) {
    const secPasos = document.createElement("section");
    secPasos.className = "bloque-pasos";

    if (!esContinuacion) {
      const h3 = document.createElement("h3");
      h3.className = "subtitulo-receta";
      h3.textContent = "Preparación paso a paso";
      secPasos.appendChild(h3);
    }

    const ol = document.createElement("ol");
    ol.className = "lista-pasos";
    if (inicioDesde > 0) {
      ol.style.counterReset = `paso-receta ${inicioDesde}`;
    }

    secPasos.appendChild(ol);
    return { secPasos, ol };
  }

  function renderizarLibroPaginado() {
    contenedorHojasRecetas.innerHTML = "";

    const hojasGeneradas = [];
    const mapaPaginasInicio = new Map();

    libroOrdenado.forEach((receta) => {
      const paginaInicio = hojasGeneradas.length + 1;
      mapaPaginasInicio.set(receta.id, paginaInicio);

      let hoja = crearHojaA4(`receta-${receta.id}`, receta.titulo);
      hojasGeneradas.push(hoja);

      const insertarEnHoja = (elemento) => {
        hoja.articulo.insertBefore(elemento, hoja.pieHoja);
      };

      const pasarAHojaNueva = (elemento) => {
        hoja.articulo.removeChild(elemento);
        hoja = crearHojaA4(null, receta.titulo);
        hojasGeneradas.push(hoja);
        insertarEnHoja(elemento);
      };

      // 1. Cabecera
      const header = document.createElement("header");
      header.className = "cabecera-receta";

      const h2 = document.createElement("h2");
      h2.className = "titulo-receta";
      h2.textContent = receta.titulo;

      const resumen = document.createElement("p");
      resumen.className = "resumen-receta";
      resumen.textContent = receta.resumen;

      const dl = document.createElement("dl");
      dl.className = "datos-rapidos-receta";
      if (receta.cuandoTomar) {
        dl.append(
          crearDatoRapido("Para", receta.para || "Salud"),
          crearDatoRapido("Cuándo tomar", receta.cuandoTomar),
          crearDatoRapido("Tiempo", receta.tiempo)
        );
      } else {
        dl.append(
          crearDatoRapido("Tiempo", receta.tiempo),
          crearDatoRapido("Rinde", receta.porciones || "Al gusto"),
          crearDatoRapido("Origen", receta.origen || "Receta familiar")
        );
      }

      header.append(h2, resumen, dl);
      insertarEnHoja(header);

      // 2. Fotografía (16:9)
      const figuraFoto = document.createElement("figure");
      figuraFoto.className = "marco-foto-receta";

      const imgReceta = document.createElement("img");
      imgReceta.width = 640;
      imgReceta.height = 360;
      imgReceta.alt = `Fotografía de ${receta.titulo}`;
      imgReceta.addEventListener("error", () => {
        if (imgReceta.dataset.usandoRespaldo !== "true") {
          imgReceta.dataset.usandoRespaldo = "true";
          imgReceta.src = CONFIG_ABUELITA.fotoRecetaRespaldo;
        }
      });
      imgReceta.src = receta.imagen || CONFIG_ABUELITA.fotoRecetaRespaldo;

      figuraFoto.appendChild(imgReceta);
      insertarEnHoja(figuraFoto);
      if (desbordaHoja(hoja.articulo)) {
        pasarAHojaNueva(figuraFoto);
      }

      // 2.1 Botón de video (solo si la receta tiene video)
      if (receta.video) {
        const filaVideo = document.createElement("div");
        filaVideo.className = "fila-video-receta";

        const btnVideo = document.createElement("button");
        btnVideo.type = "button";
        btnVideo.className = "btn-video-receta";
        btnVideo.setAttribute("aria-label", `Ver el video de ${receta.titulo}`);

        const iconoVideo = document.createElement("span");
        iconoVideo.setAttribute("aria-hidden", "true");
        iconoVideo.textContent = "▶";

        const textoVideo = document.createElement("span");
        textoVideo.textContent = "Ver video de esta receta";

        btnVideo.append(iconoVideo, textoVideo);
        btnVideo.addEventListener("click", () => abrirVideo(receta.video, receta.titulo));

        filaVideo.appendChild(btnVideo);
        insertarEnHoja(filaVideo);
        if (desbordaHoja(hoja.articulo)) {
          pasarAHojaNueva(filaVideo);
        }
      }

      // 3. Consejo de Delia
      if (receta.notaAbuela) {
        const aside = document.createElement("aside");
        aside.className = "nota-abuela";
        aside.setAttribute("aria-label", "Consejo de Delia");

        const h3Nota = document.createElement("h3");
        h3Nota.className = "titulo-nota-abuela";
        h3Nota.textContent = "Consejo de Delia";

        const pNota = document.createElement("p");
        pNota.textContent = `“${receta.notaAbuela}”`;

        const audioConsejo = crearReproductorAudio(
          receta.audioNota,
          `Escuchar el consejo de Delia sobre ${receta.titulo}`
        );

        aside.append(h3Nota, pNota, audioConsejo);
        insertarEnHoja(aside);
        if (desbordaHoja(hoja.articulo)) {
          pasarAHojaNueva(aside);
        }
      }

      // 3.1 Recuerdo de Delia (historia personal de la receta)
      if (receta.recuerdo) {
        const bloqueRecuerdo = document.createElement("aside");
        bloqueRecuerdo.className = "recuerdo-delia";
        bloqueRecuerdo.setAttribute("aria-label", "Recuerdo de Delia");

        const pRecuerdo = document.createElement("p");
        pRecuerdo.textContent = receta.recuerdo;

        bloqueRecuerdo.appendChild(pRecuerdo);
        insertarEnHoja(bloqueRecuerdo);
        if (desbordaHoja(hoja.articulo)) {
          pasarAHojaNueva(bloqueRecuerdo);
        }
      }

      // 4. Ingredientes (dividiendo por ítem si no caben en la hoja actual)
      let bloqueIng = crearBloqueIngredientes(false);
      insertarEnHoja(bloqueIng.secIng);
      if (desbordaHoja(hoja.articulo)) {
        pasarAHojaNueva(bloqueIng.secIng);
      }

      (receta.ingredientes || []).forEach((ing, idxIng) => {
        const li = document.createElement("li");
        li.className = "item-ingrediente";

        const label = document.createElement("label");
        const idCheck = `ing-${receta.id}-${idxIng}`;
        label.setAttribute("for", idCheck);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = idCheck;

        const span = document.createElement("span");
        span.textContent = ing;

        label.append(checkbox, span);
        li.appendChild(label);
        bloqueIng.ul.appendChild(li);

        if (desbordaHoja(hoja.articulo) && bloqueIng.ul.children.length > 1) {
          bloqueIng.ul.removeChild(li);
          bloqueIng.secIng.classList.add("continua-abajo");
          hoja = crearHojaA4(null, receta.titulo);
          hojasGeneradas.push(hoja);
          bloqueIng = crearBloqueIngredientes(true);
          insertarEnHoja(bloqueIng.secIng);
          bloqueIng.ul.appendChild(li);
        }
      });

      // 5. Preparación paso a paso (dividiendo por paso si no caben en la hoja actual)
      let bloquePasos = crearBloquePasos(false, 0);
      insertarEnHoja(bloquePasos.secPasos);
      if (desbordaHoja(hoja.articulo)) {
        pasarAHojaNueva(bloquePasos.secPasos);
      }

      (receta.pasos || []).forEach((paso, idxPaso) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = paso;
        li.appendChild(span);
        bloquePasos.ol.appendChild(li);

        if (desbordaHoja(hoja.articulo) && bloquePasos.ol.children.length > 1) {
          bloquePasos.ol.removeChild(li);
          hoja = crearHojaA4(null, receta.titulo);
          hojasGeneradas.push(hoja);
          bloquePasos = crearBloquePasos(true, idxPaso);
          insertarEnHoja(bloquePasos.secPasos);
          bloquePasos.ol.appendChild(li);
        }
      });
    });

    // Numerar todas las hojas correlativamente al pie
    hojasGeneradas.forEach((h, idx) => {
      h.numSpan.textContent = String(idx + 1).padStart(2, "0");
    });

    renderizarIndice(mapaPaginasInicio);
  }

  // Repaginar suavemente si cambia el ancho de ventana (ej. rotar celular)
  let ultimoAncho = window.innerWidth;
  let timerResize = null;
  window.addEventListener("resize", () => {
    if (window.innerWidth === ultimoAncho) return;
    ultimoAncho = window.innerWidth;
    clearTimeout(timerResize);
    timerResize = setTimeout(renderizarLibroPaginado, 180);
  });

  /* ------------------------------------------------------------------------
     Ventana de video (modal nativo <dialog>)
     ------------------------------------------------------------------------ */
  const dialogoVideo = document.getElementById("dialogo-video");
  const cuerpoDialogoVideo = document.getElementById("cuerpo-dialogo-video");
  const tituloDialogoVideo = document.getElementById("titulo-dialogo-video");
  const btnCerrarVideo = document.getElementById("btn-cerrar-video");

  function obtenerIdYoutube(url) {
    const coincidencia = String(url).match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
    );
    return coincidencia ? coincidencia[1] : null;
  }

  function limpiarVideo() {
    if (cuerpoDialogoVideo) cuerpoDialogoVideo.innerHTML = "";
  }

  function abrirVideo(url, titulo) {
    if (!dialogoVideo || !cuerpoDialogoVideo) return;
    limpiarVideo();
    tituloDialogoVideo.textContent = titulo;

    const idYoutube = obtenerIdYoutube(url);
    if (idYoutube) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${idYoutube}?rel=0&autoplay=1`;
      iframe.title = `Video: ${titulo}`;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      cuerpoDialogoVideo.appendChild(iframe);
    } else {
      const video = document.createElement("video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.src = url;
      video.addEventListener("error", () => {
        limpiarVideo();
        const aviso = document.createElement("p");
        aviso.className = "aviso-video";
        aviso.textContent = "Este video todavía no está disponible.";
        cuerpoDialogoVideo.appendChild(aviso);
      });
      cuerpoDialogoVideo.appendChild(video);
    }

    dialogoVideo.showModal();
  }

  function inicializarDialogoVideo() {
    if (!dialogoVideo) return;
    btnCerrarVideo.addEventListener("click", () => dialogoVideo.close());
    dialogoVideo.addEventListener("click", (e) => {
      if (e.target === dialogoVideo) dialogoVideo.close();
    });
    dialogoVideo.addEventListener("close", limpiarVideo);
  }

  // Arranque
  inicializarMenuYTamano();
  inicializarDialogoVideo();
  inicializarPortada();
  renderizarLibroPaginado();
})();
