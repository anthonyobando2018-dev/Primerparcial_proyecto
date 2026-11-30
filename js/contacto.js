const btnEnviar = document.querySelector("#enviar");
const btnOtro = document.querySelector(".otro");
//seleccionar elementos y asociarles un evento
/*btnEnviar.addEventListener("click", function(evento){
    console.log(evento);
    evento.preventDefault();//por defecto recarga

})*/
//Eventos de teclado
const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const telefono = document.querySelector("#telefono");
const asunto  = document.querySelector("#asunto");
const mensaje = document.querySelector("#mensaje");
const acepto = document.querySelector("#acepto");
//Leer Datos
nombre.addEventListener("input", leerTexto);
correo.addEventListener("input", leerTexto);
telefono.addEventListener("input", leerTexto);
asunto.addEventListener("change", leerTexto);
mensaje.addEventListener("input", leerTexto);
acepto.addEventListener("change", leerTexto);

function leerTexto(e) {
  if (e.target.type === "checkbox") {
    datos[e.target.id] = e.target.checked;
  } else {
    datos[e.target.id] = e.target.value;
  }
  //Eliminar error cuando el usuario corrige el campo
  const contenedor = e.target.closest(".campo");
  const errorAnterior = contenedor.querySelector(".error");
  if (errorAnterior) {
    errorAnterior.remove();
  }
 
}
const datos = {
    nombre: "",
    correo: "",
    telefono: "",
    asunto: "",
    mensaje: "",
    acepto: false
}


//Eventos de formulario
const formulario = document.querySelector("#form-contacto");
formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    // Eliminar errores anteriores
    document.querySelectorAll(".error").forEach(function(error) {
    error.remove();
    });
    let hayError = false;
    //validar formulario
    if (datos.nombre.trim() === "") {
        mostrarError(nombre, "El nombre es obligatorio");
        hayError = true;
    } else if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]+$/.test(datos.nombre)) {
        mostrarError(nombre, "El nombre no debe contener números");
        hayError = true;
    }

    if (datos.correo.trim() === "") {
        mostrarError(correo, "El correo es obligatorio");
        hayError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
        mostrarError(correo, "Ingresa un correo válido (ej: nombre@correo.com).");
        hayError = true;
    }

    // VALIDAR TELEFONO (OPCIONAL)
    if (datos.telefono.trim() !== "") {
        if (!/^[0-9]+$/.test(datos.telefono)) {
            mostrarError(telefono, "El teléfono solamente debe contener números");
            hayError = true;
        } else if (datos.telefono.length !== 10) {
            mostrarError(telefono, "El teléfono debe tener exactamente 10 números");
            hayError = true;
        }
    }

    if (datos.asunto.trim() === "") {
        mostrarError(asunto, "Selecciona un asunto");
        hayError = true;
    }

    if (datos.mensaje.trim() === "") {
        mostrarError(mensaje, "Escribe un mensaje");
        hayError = true;
    } else if (datos.mensaje.trim().length < 20) {
        mostrarError(mensaje, "El mensaje debe tener al menos 20 caracteres");
        hayError = true;
    }

    if (!datos.acepto) {
        mostrarError(acepto, "Debes aceptar las condiciones");
        hayError = true;
    }

    if (hayError) {
        return;
    }

    // Si todo está correcto
    formulario.hidden = true;

    mostrarExito();
});
//Crear mensaje de error
function mostrarError(campo,mensaje) {
    //Evitar errores dupliacados
    const errorAnterior = campo.parentElement.querySelector(".error");
    if(errorAnterior) {
        errorAnterior.remove();
    }

    const error = document.createElement("P");
    error.textContent = mensaje;
    error.classList.add("error");
    campo.parentElement.appendChild(error);
    
    
}
function mostrarOk(mensaje){
    const exito = document.querySelector("#exito");
    const exitoTexto = document.querySelector("#exito-texto");
    exitoTexto.textContent = mensaje; // Inserta el texto en el <p id="exito-texto">
    exito.hidden = false;             // Quita el atributo hidden del HTML
    exito.focus();                    // Mueve el foco por accesibilidad (tienes tabindex="-1")
}
function mostrarExito() {

    const exito = document.createElement("DIV");

    exito.classList.add("exito");

    exito.innerHTML = `
        <h3>¡Mensaje enviado correctamente!</h3>
        <p>Gracias por comunicarte con nosotros.</p>
        <button type="button" id="otro" class="boton">
            Enviar otro mensaje
        </button>
    `;

    formulario.insertAdjacentElement("beforebegin", exito);

    // Botón para volver a mostrar el formulario
    document.querySelector("#otro").addEventListener("click", function() {

        exito.remove();

        formulario.reset();

        Object.keys(datos).forEach(function(campo) {
            datos[campo] = campo === "acepto" ? false : "";
        });
        formulario.hidden = false;
    });

}

// Seleccionar todos los botones del acordeón
const botonesAcordeon = document.querySelectorAll(".acordeon-boton");
botonesAcordeon.forEach(function(boton){
    boton.addEventListener("click", function(){
        // Obtener el ID del panel relacionado con el botón
        const idPanel = boton.getAttribute("aria-controls");
        // Seleccionar el panel
        const panel = document.querySelector("#" + idPanel);
        // Comprobar si está abierto
        const estaAbierto = boton.getAttribute("aria-expanded") === "true";
        // Cerrar todos los paneles
        botonesAcordeon.forEach(function(otroBoton) {
            const otroId = otroBoton.getAttribute("aria-controls");
            const otroPanel = document.querySelector("#" + otroId);
            otroBoton.setAttribute("aria-expanded", "false");
            otroPanel.hidden = true;
        });
        // Si estaba cerrado, abrirlo
        if (!estaAbierto) {
            boton.setAttribute("aria-expanded", "true");
            panel.hidden = false;
        }
    });
});
