// Botón "No me presiones"

const boton = document.getElementById("boton");

if (boton) {
    boton.addEventListener("click", function() {
        alert("¡Te dije que no me presionaras! 😂");

        boton.textContent = "¡Ahora me enojé! 😡";
        boton.style.backgroundColor = "black";
        boton.style.color = "red";
    });
}


// Saludo personalizado

const campoNombre = document.getElementById("nombre");
const botonSaludar = document.getElementById("saludar");
const mensaje = document.getElementById("mensaje");

if (campoNombre && botonSaludar && mensaje) {
    botonSaludar.addEventListener("click", function() {
        const nombreEscrito = campoNombre.value;

        if (nombreEscrito === "") {
            mensaje.textContent = "Primero escribe tu nombre.";
        } else {
            mensaje.textContent =
                "¡Hola, " + nombreEscrito + "! Bienvenido a mi página.";
        }
    });
}


// Modo oscuro guardado

const botonTema = document.getElementById("cambiarTema");
const temaGuardado = localStorage.getItem("tema");

// Aplicar el tema guardado al abrir la página

if (temaGuardado === "oscuro") {
    document.body.classList.add("modo-oscuro");
}

// Actualizar el texto inicial del botón

if (botonTema) {
    if (document.body.classList.contains("modo-oscuro")) {
        botonTema.textContent = "☀️ Modo claro";
    } else {
        botonTema.textContent = "🌙 Modo oscuro";
    }

    botonTema.addEventListener("click", function() {
        document.body.classList.toggle("modo-oscuro");

        if (document.body.classList.contains("modo-oscuro")) {
            botonTema.textContent = "☀️ Modo claro";
            localStorage.setItem("tema", "oscuro");
        } else {
            botonTema.textContent = "🌙 Modo oscuro";
            localStorage.setItem("tema", "claro");
        }
    });
}
// Formulario de contacto

const formulario = document.getElementById("formulario");
const resultadoFormulario =
    document.getElementById("resultadoFormulario");

if (formulario && resultadoFormulario) {
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const nombre =
            document.getElementById("nombreContacto").value.trim();

        const correo =
            document.getElementById("correo").value.trim();

        const mensajeContacto =
            document.getElementById("mensajeContacto").value.trim();

        if (nombre === "" || correo === "" || mensajeContacto === "") {
            resultadoFormulario.textContent =
                "Debes completar todos los campos.";

            resultadoFormulario.style.color = "red";
        } else {
            resultadoFormulario.textContent =
                "¡Gracias, " + nombre + "! Tu mensaje está listo.";

            resultadoFormulario.style.color = "green";

            formulario.reset();
        }
    });
}
// Juegos favoritos guardados

const botonesFavoritos =
    document.querySelectorAll(".boton-favorito");

const cantidadFavoritos =
    document.getElementById("cantidadFavoritos");

// Recuperar la lista guardada o crear una vacía

let juegosFavoritos =
    JSON.parse(localStorage.getItem("favoritos")) || [];


// Actualizar botones y contador

function actualizarFavoritos() {
    botonesFavoritos.forEach(function(botonFavorito) {
        const nombreJuego = botonFavorito.dataset.juego;

        if (juegosFavoritos.includes(nombreJuego)) {
            botonFavorito.classList.add("seleccionado");
            botonFavorito.textContent = "❤️ Juego favorito";
        } else {
            botonFavorito.classList.remove("seleccionado");
            botonFavorito.textContent = "🤍 Agregar a favoritos";
        }
    });

    if (cantidadFavoritos) {
        cantidadFavoritos.textContent = juegosFavoritos.length;
    }
}


// Detectar clics en los botones

botonesFavoritos.forEach(function(botonFavorito) {
    botonFavorito.addEventListener("click", function() {
        const nombreJuego = botonFavorito.dataset.juego;

        if (juegosFavoritos.includes(nombreJuego)) {
            juegosFavoritos = juegosFavoritos.filter(
                function(juego) {
                    return juego !== nombreJuego;
                }
            );
        } else {
            juegosFavoritos.push(nombreJuego);
        }

        localStorage.setItem(
            "favoritos",
            JSON.stringify(juegosFavoritos)
        );

        actualizarFavoritos();
    });
});


// Ejecutar cuando abre la página

actualizarFavoritos();

// Buscador de juegos

const campoBusqueda =
    document.getElementById("buscarJuego");

const tarjetasJuegos =
    document.querySelectorAll(".juego");

const sinResultados =
    document.getElementById("sinResultados");

if (campoBusqueda && sinResultados) {
    campoBusqueda.addEventListener("input", function() {
        const textoBuscado =
            campoBusqueda.value.toLowerCase().trim();

        let juegosEncontrados = 0;

        tarjetasJuegos.forEach(function(tarjeta) {
            const titulo =
                tarjeta.querySelector("h2").textContent.toLowerCase();

            const descripcion =
                tarjeta.querySelector("p").textContent.toLowerCase();

            const coincide =
                titulo.includes(textoBuscado) ||
                descripcion.includes(textoBuscado);

            if (coincide) {
                tarjeta.style.display = "block";
                juegosEncontrados++;
            } else {
                tarjeta.style.display = "none";
            }
        });

        if (juegosEncontrados === 0) {
            sinResultados.style.display = "block";
        } else {
            sinResultados.style.display = "none";
        }
    });
}
// Menú para teléfonos

const botonAbrirMenu =
    document.getElementById("abrirMenu");

const enlacesMenu =
    document.getElementById("enlacesMenu");

if (botonAbrirMenu && enlacesMenu) {
    botonAbrirMenu.addEventListener("click", function() {
        enlacesMenu.classList.toggle("activo");

        if (enlacesMenu.classList.contains("activo")) {
            botonAbrirMenu.textContent = "✕";
            botonAbrirMenu.setAttribute(
                "aria-label",
                "Cerrar menú"
            );
        } else {
            botonAbrirMenu.textContent = "☰";
            botonAbrirMenu.setAttribute(
                "aria-label",
                "Abrir menú"
            );
        }
    });
}

// Agregar juegos desde el formulario

const formularioJuego =
    document.getElementById("formularioJuego");

const listaJuegos =
    document.querySelector(".lista-juegos");

const resultadoJuego =
    document.getElementById("resultadoJuego");

if (formularioJuego && listaJuegos && resultadoJuego) {
    formularioJuego.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const nombre =
            document.getElementById("Minecraft").value.trim();

        const descripcion =
            document.getElementById("Un juego de construcción y supervivencia.").value.trim();

        const imagen =
            document.getElementById("minecraft.jpg").value.trim();

        const enlace =
            document.getElementById("https://www.minecraft.net").value.trim();

        if (
            nombre === "" ||
            descripcion === "" ||
            imagen === "" ||
            enlace === ""
        ) {
            resultadoJuego.textContent =
                "Debes completar todos los campos.";

            resultadoJuego.style.color = "red";
            return;
        }

        // Crear la tarjeta

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("juego");

        const imagenNueva = document.createElement("img");
        imagenNueva.src = imagen;
        imagenNueva.alt = nombre;

        const contenido = document.createElement("div");
        contenido.classList.add("contenido-juego");

        const titulo = document.createElement("h2");
        titulo.textContent = nombre;

        const parrafo = document.createElement("p");
        parrafo.textContent = descripcion;

        const botonEnlace = document.createElement("a");
        botonEnlace.href = enlace;
        botonEnlace.target = "_blank";
        botonEnlace.rel = "noopener noreferrer";
        botonEnlace.classList.add("boton-juego");
        botonEnlace.textContent = "Ver juego";

        // Colocar los elementos dentro de la tarjeta

        contenido.appendChild(titulo);
        contenido.appendChild(parrafo);
        contenido.appendChild(botonEnlace);

        tarjeta.appendChild(imagenNueva);
        tarjeta.appendChild(contenido);

        listaJuegos.appendChild(tarjeta);

        resultadoJuego.textContent =
            "¡" + nombre + " fue agregado correctamente!";

        resultadoJuego.style.color = "green";

        formularioJuego.reset();
    });
}
console.log(formularioJuego);