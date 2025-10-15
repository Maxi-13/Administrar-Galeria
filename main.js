let imagenes = [];

  const galeria = document.getElementById("galeria");
  const filtroTema = document.getElementById("filtro-tema");
  const filtroFecha = document.getElementById("filtro-fecha");

  const formSubida = document.getElementById("form-subida");
  const imagenInput = document.getElementById("imagen-input");
  const temaInput = document.getElementById("tema-input");
  const fechaInput = document.getElementById("fecha-input");
  const nombreInput = document.getElementById("nombre-input");

 
  if (localStorage.getItem("galeriaImagenes")) {
    imagenes = JSON.parse(localStorage.getItem("galeriaImagenes"));
  }

  function guardarEnLocalStorage() {
    localStorage.setItem("galeriaImagenes", JSON.stringify(imagenes));
  }

  function mostrarImagenes() {
    const temaSeleccionado = filtroTema.value;
    const fechaSeleccionada = filtroFecha.value;
    galeria.innerHTML = "";


    const ordenadas = [...imagenes].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    const filtradas = ordenadas.filter(img => {
      const coincideTema = temaSeleccionado === "todos" || img.tema === temaSeleccionado;
      const coincideFecha = fechaSeleccionada === "todos" || img.fecha.startsWith(fechaSeleccionada);
      return coincideTema && coincideFecha;
    });

    if (filtradas.length === 0) {
      galeria.innerHTML = "<p>No hay imágenes.</p>";
      return;
    }

    filtradas.forEach(img => {
      const div = document.createElement("div");
      div.className = "imagen";
      div.innerHTML = `
        <img src="${img.src}" alt="${img.tema}">
        <div class="nombre-imagen">${img.nombre}</div>
      `;
      galeria.appendChild(div);
    });
  }

  function actualizarFiltros() {
    const temas = [...new Set(imagenes.map(img => img.tema))];
    const fechas = [...new Set(imagenes.map(img => img.fecha.slice(0, 4)))];

    filtroTema.innerHTML = '<option value="todos">Temas</option>';
    filtroFecha.innerHTML = '<option value="todos">Fechas</option>';

    temas.forEach(t => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      filtroTema.appendChild(opt);
    });

    fechas.sort().reverse().forEach(f => {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      filtroFecha.appendChild(opt);
    });
  }

  formSubida.addEventListener("submit", function (e) {
    e.preventDefault();

    const archivo = imagenInput.files[0];
    const tema = temaInput.value.trim();
    const fecha = fechaInput.value;
    const nombre = nombreInput.value.trim();

    if (!archivo || !tema || !fecha || !nombre) {
      alert("Completa todos los campos");
      return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
      const nuevaImagen = {
        src: e.target.result,
        tema: tema,
        fecha: fecha,
        nombre: nombre
      };

      imagenes.push(nuevaImagen);
      guardarEnLocalStorage();

      imagenInput.value = "";
      temaInput.value = "";
      fechaInput.value = "";
      nombreInput.value = "";

      actualizarFiltros();
      mostrarImagenes();
    };

    reader.readAsDataURL(archivo);
  });

  filtroTema.addEventListener("change", mostrarImagenes);
  filtroFecha.addEventListener("change", mostrarImagenes);

  actualizarFiltros();
  mostrarImagenes();