/* ==========================================================================
   LÓGICA DEL RECETARIO DE MAMÁ DELIA
   Libro continuo en hojas A4 hacia abajo, conectado con enlaces directos
   ========================================================================== */

(function () {
  "use strict";

  const CLAVE_TAMANO = "mamadelia_tamano_texto";
  const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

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
  const listaCategorias = document.getElementById("lista-categorias");
  const contenedorHojasRecetas = document.getElementById("contenedor-hojas-recetas");
  const textoPiePagina = document.getElementById("texto-pie-pagina");

  // Lista ordenada global de recetas para numerar páginas y enlazar hojas
  const libroOrdenado = [];
  CATEGORIAS.forEach((cat) => {
    RECETAS.filter((r) => r.categoria === cat.id).forEach((receta) => {
      libroOrdenado.push(receta);
    });
  });

  function anunciar(mensaje) {
    anuncioEstado.textContent = "";
    window.setTimeout(() => {
      anuncioEstado.textContent = mensaje;
    }, 50);
  }

  function obtenerNombreCategoria(idCategoria) {
    const cat = CATEGORIAS.find((c) => c.id === idCategoria);
    return cat ? cat.nombre : "Recetario";
  }

  function obtenerNumeroPagina(idReceta) {
    const pos = libroOrdenado.findIndex((r) => r.id === idReceta);
    const num = pos >= 0 ? pos + 1 : 1;
    return String(num).padStart(2, "0");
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

  /* ------------------------------------------------------------------------
     Portada e Índice del Libro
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
  }

  function crearFilaIndice(receta) {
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
    pagina.textContent = `Pág. ${obtenerNumeroPagina(receta.id)}`;

    enlace.append(nombre, puntos, pagina);
    li.appendChild(enlace);
    return li;
  }

  function renderizarIndice() {
    listaCategorias.innerHTML = "";

    CATEGORIAS.forEach((cat, idx) => {
      const recetasCat = RECETAS.filter((r) => r.categoria === cat.id);

      const capitulo = document.createElement("section");
      capitulo.className = "capitulo-indice";
      capitulo.setAttribute("aria-labelledby", `cat-titulo-${cat.id}`);

      const cabecera = document.createElement("div");
      cabecera.className = "cabecera-capitulo";

      const romano = ROMANOS[idx] || String(idx + 1);
      const titulo = document.createElement("h3");
      titulo.id = `cat-titulo-${cat.id}`;
      titulo.className = "nombre-categoria";
      titulo.textContent = `${romano}. ${cat.nombre}`;

      cabecera.appendChild(titulo);

      const ul = document.createElement("ul");
      ul.className = "lista-platos-indice";

      if (recetasCat.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "indice-pendiente";
        vacio.textContent = "Espacio listo para agregar las recetas que nos dicte Mamá Delia.";
        capitulo.append(cabecera, vacio);
      } else {
        recetasCat.forEach((receta) => ul.appendChild(crearFilaIndice(receta)));
        capitulo.append(cabecera, ul);
      }

      listaCategorias.appendChild(capitulo);
    });
  }

  /* ------------------------------------------------------------------------
     Renderizado de Todas las Hojas de Receta en Formato A4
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

  function renderizarHojasRecetas() {
    contenedorHojasRecetas.innerHTML = "";
    const total = libroOrdenado.length;

    libroOrdenado.forEach((receta, pos) => {
      const articulo = document.createElement("article");
      articulo.id = `receta-${receta.id}`;
      articulo.className = "tarjeta-porcelana hoja-a4 hoja-receta";
      articulo.setAttribute("aria-labelledby", `titulo-${receta.id}`);

      // Cabecera de la hoja
      const header = document.createElement("header");
      header.className = "cabecera-receta";

      const etCat = document.createElement("p");
      etCat.className = "etiqueta-categoria-receta";
      etCat.textContent = obtenerNombreCategoria(receta.categoria);

      const h2 = document.createElement("h2");
      h2.id = `titulo-${receta.id}`;
      h2.className = "titulo-receta";
      h2.textContent = receta.titulo;

      const resumen = document.createElement("p");
      resumen.className = "resumen-receta";
      resumen.textContent = receta.resumen;

      const dl = document.createElement("dl");
      dl.className = "datos-rapidos-receta";
      if (receta.pendiente) {
        dl.append(
          crearDatoRapido("Origen", receta.origen || "Receta familiar"),
          crearDatoRapido("Estado", "Por dictar con Mamá Delia")
        );
      } else if (receta.cuandoTomar) {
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

      header.append(etCat, h2, resumen, dl);
      articulo.appendChild(header);

      const pieHoja = document.createElement("footer");
      pieHoja.className = "pie-pagina-hoja";
      pieHoja.textContent = String(pos + 1).padStart(2, "0");

      if (receta.pendiente) {
        const avisoPendiente = document.createElement("div");
        avisoPendiente.className = "hoja-pendiente";
        avisoPendiente.textContent =
          "Esta hoja del libro está reservada para anotar los ingredientes y pasos exactos tal como los prepara y los dicta Delia Bouby Morales.";
        articulo.append(avisoPendiente, pieHoja);
        contenedorHojasRecetas.appendChild(articulo);
        return;
      }

      // Fotografía única horizontal (16:9) debajo de la cabecera
      const figuraFoto = document.createElement("figure");
      figuraFoto.className = "marco-foto-receta";

      const imgReceta = document.createElement("img");
      imgReceta.loading = "lazy";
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
      articulo.appendChild(figuraFoto);

      // Consejo de Delia
      if (receta.notaAbuela) {
        const aside = document.createElement("aside");
        aside.className = "nota-abuela";
        aside.setAttribute("aria-label", "Consejo de Delia");

        const h3Nota = document.createElement("h3");
        h3Nota.className = "titulo-nota-abuela";
        h3Nota.textContent = "Consejo de Delia";

        const pNota = document.createElement("p");
        pNota.textContent = `“${receta.notaAbuela}”`;

        aside.append(h3Nota, pNota);
        articulo.appendChild(aside);
      }

      // Cuerpo lineal único: Ingredientes -> Preparación
      const cuerpo = document.createElement("div");
      cuerpo.className = "cuerpo-receta";

      const secIng = document.createElement("section");
      secIng.className = "bloque-ingredientes";

      const h3Ing = document.createElement("h3");
      h3Ing.className = "subtitulo-receta";
      h3Ing.textContent = "Ingredientes";

      const ulIng = document.createElement("ul");
      ulIng.className = "lista-ingredientes";
      receta.ingredientes.forEach((ing, idxIng) => {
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
        ulIng.appendChild(li);
      });

      secIng.append(h3Ing, ulIng);

      const secPasos = document.createElement("section");
      secPasos.className = "bloque-pasos";

      const h3Pasos = document.createElement("h3");
      h3Pasos.className = "subtitulo-receta";
      h3Pasos.textContent = "Preparación paso a paso";

      const olPasos = document.createElement("ol");
      olPasos.className = "lista-pasos";
      receta.pasos.forEach((paso) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = paso;
        li.appendChild(span);
        olPasos.appendChild(li);
      });

      secPasos.append(h3Pasos, olPasos);
      cuerpo.append(secIng, secPasos);
      articulo.append(cuerpo, pieHoja);

      contenedorHojasRecetas.appendChild(articulo);
    });
  }

  // Arranque
  inicializarMenuYTamano();
  inicializarPortada();
  renderizarIndice();
  renderizarHojasRecetas();
})();
