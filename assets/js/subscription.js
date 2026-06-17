var formulario = document.getElementById("subscription-form");
var tituloSuscripcion = document.getElementById("subscription-title");

var inputNombre = document.getElementById("fullname");
var errorNombre = document.getElementById("error-fullname");

var inputEmail = document.getElementById("email");
var errorEmail = document.getElementById("error-email");

var inputPassword = document.getElementById("password");
var errorPassword = document.getElementById("error-password");

var inputPassword2 = document.getElementById("password2");
var errorPassword2 = document.getElementById("error-password2");

var inputEdad = document.getElementById("age");
var errorEdad = document.getElementById("error-age");

var inputTelefono = document.getElementById("phone");
var errorTelefono = document.getElementById("error-phone");

var inputDireccion = document.getElementById("address");
var errorDireccion = document.getElementById("error-address");

var inputCiudad = document.getElementById("city");
var errorCiudad = document.getElementById("error-city");

var inputCodigoPostal = document.getElementById("zip");
var errorCodigoPostal = document.getElementById("error-zip");

var inputDni = document.getElementById("dni");
var errorDni = document.getElementById("error-dni");

var modalOverlay = document.getElementById("modal-overlay");
var modalTitulo = document.getElementById("modal-title");
var modalContenido = document.getElementById("modal-content");
var botonCerrarModal = document.getElementById("modal-close");

function marcarCampo(input, error, mensaje) {
    var contenedor = input.parentElement;

    if (mensaje === "") {
        error.textContent = "";
        contenedor.className = "form-field field-valid";
        return true;
    } else {
        error.textContent = mensaje;
        contenedor.className = "form-field field-invalid";
        return false;
    }
}

function limpiarCampo(input, error) {
    error.textContent = "";
    input.parentElement.className = "form-field";
}

function validarNombre() {
    var valor = inputNombre.value.trim();
    var soloLetras = /^[A-Za-zÁÉÍÓÚÑáéíóúñ ]+$/.test(valor);
    var letras = valor.replace(/\s/g, "");
    var posicionEspacio = valor.indexOf(" ");
    var tieneDosPalabras = posicionEspacio > 0 && posicionEspacio < valor.length - 1;
    var mensaje = "";

    if (!soloLetras || !tieneDosPalabras || letras.length <= 6) {
        mensaje = "Debe tener más de 6 letras y al menos un espacio entre medio.";
    }

    return marcarCampo(inputNombre, errorNombre, mensaje);
}

function validarEmail() {
    var valor = inputEmail.value.trim();
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var mensaje = "";

    if (!regexEmail.test(valor)) {
        mensaje = "Ingresá un email con formato válido.";
    }

    return marcarCampo(inputEmail, errorEmail, mensaje);
}

function validarPassword() {
    var valor = inputPassword.value;
    var tieneLetra = /[A-Za-z]/.test(valor);
    var tieneNumero = /[0-9]/.test(valor);
    var mensaje = "";

    if (valor.length < 8 || !tieneLetra || !tieneNumero) {
        mensaje = "Debe tener al menos 8 caracteres, con letras y números.";
    }

    return marcarCampo(inputPassword, errorPassword, mensaje);
}

function validarPassword2() {
    var valor = inputPassword2.value;
    var mensaje = "";

    if (valor !== inputPassword.value) {
        mensaje = "Ambas contraseñas deben ser iguales.";
    }

    return marcarCampo(inputPassword2, errorPassword2, mensaje);
}

function validarEdad() {
    var valor = inputEdad.value.trim();
    var esNumeroEntero = /^[0-9]+$/.test(valor);
    var mensaje = "";

    if (!esNumeroEntero || parseInt(valor, 10) < 18) {
        mensaje = "Debe ser un número entero mayor o igual a 18.";
    }

    return marcarCampo(inputEdad, errorEdad, mensaje);
}

function validarTelefono() {
    var valor = inputTelefono.value.trim();
    var mensaje = "";

    if (!/^[0-9]{7,}$/.test(valor)) {
        mensaje = "Debe tener al menos 7 dígitos, sin espacios, guiones ni paréntesis.";
    }

    return marcarCampo(inputTelefono, errorTelefono, mensaje);
}

function validarDireccion() {
    var valor = inputDireccion.value.trim();
    var tieneLetra = /[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(valor);
    var tieneNumero = /[0-9]/.test(valor);
    var tieneEspacio = valor.indexOf(" ") > 0;
    var mensaje = "";

    if (valor.length < 5 || !tieneLetra || !tieneNumero || !tieneEspacio) {
        mensaje = "Debe tener al menos 5 caracteres, con letras, números y un espacio en el medio.";
    }

    return marcarCampo(inputDireccion, errorDireccion, mensaje);
}

function validarCiudad() {
    var valor = inputCiudad.value.trim();
    var mensaje = "";

    if (valor.length < 3) {
        mensaje = "Debe tener al menos 3 caracteres.";
    }

    return marcarCampo(inputCiudad, errorCiudad, mensaje);
}

function validarCodigoPostal() {
    var valor = inputCodigoPostal.value.trim();
    var mensaje = "";

    if (valor.length < 3) {
        mensaje = "Debe tener al menos 3 caracteres.";
    }

    return marcarCampo(inputCodigoPostal, errorCodigoPostal, mensaje);
}

function validarDni() {
    var valor = inputDni.value.trim();
    var mensaje = "";

    if (!/^[0-9]{7,8}$/.test(valor)) {
        mensaje = "Debe ser un número de 7 u 8 dígitos.";
    }

    return marcarCampo(inputDni, errorDni, mensaje);
}

inputNombre.addEventListener("blur", validarNombre);
inputNombre.addEventListener("focus", function () {
    limpiarCampo(inputNombre, errorNombre);
});

inputEmail.addEventListener("blur", validarEmail);
inputEmail.addEventListener("focus", function () {
    limpiarCampo(inputEmail, errorEmail);
});

inputPassword.addEventListener("blur", validarPassword);
inputPassword.addEventListener("focus", function () {
    limpiarCampo(inputPassword, errorPassword);
});

inputPassword2.addEventListener("blur", validarPassword2);
inputPassword2.addEventListener("focus", function () {
    limpiarCampo(inputPassword2, errorPassword2);
});

inputEdad.addEventListener("blur", validarEdad);
inputEdad.addEventListener("focus", function () {
    limpiarCampo(inputEdad, errorEdad);
});

inputTelefono.addEventListener("blur", validarTelefono);
inputTelefono.addEventListener("focus", function () {
    limpiarCampo(inputTelefono, errorTelefono);
});

inputDireccion.addEventListener("blur", validarDireccion);
inputDireccion.addEventListener("focus", function () {
    limpiarCampo(inputDireccion, errorDireccion);
});

inputCiudad.addEventListener("blur", validarCiudad);
inputCiudad.addEventListener("focus", function () {
    limpiarCampo(inputCiudad, errorCiudad);
});

inputCodigoPostal.addEventListener("blur", validarCodigoPostal);
inputCodigoPostal.addEventListener("focus", function () {
    limpiarCampo(inputCodigoPostal, errorCodigoPostal);
});

inputDni.addEventListener("blur", validarDni);
inputDni.addEventListener("focus", function () {
    limpiarCampo(inputDni, errorDni);
});

function actualizarTitulo() {
    var nombre = inputNombre.value.trim();

    if (nombre === "") {
        tituloSuscripcion.textContent = "HOLA";
    } else {
        tituloSuscripcion.textContent = "HOLA " + nombre.toUpperCase();
    }
}

inputNombre.addEventListener("keydown", function () {
    setTimeout(actualizarTitulo, 0);
});
inputNombre.addEventListener("focus", actualizarTitulo);

function mostrarModal(titulo, htmlLista) {
    modalTitulo.textContent = titulo;
    modalContenido.innerHTML = htmlLista;
    modalOverlay.className = "modal-overlay is-open";
}

botonCerrarModal.addEventListener("click", function () {
    modalOverlay.className = "modal-overlay";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nombreValido = validarNombre();
    var emailValido = validarEmail();
    var passwordValido = validarPassword();
    var password2Valido = validarPassword2();
    var edadValido = validarEdad();
    var telefonoValido = validarTelefono();
    var direccionValido = validarDireccion();
    var ciudadValido = validarCiudad();
    var codigoPostalValido = validarCodigoPostal();
    var dniValido = validarDni();

    var todoValido = nombreValido && emailValido && passwordValido && password2Valido &&
        edadValido && telefonoValido && direccionValido && ciudadValido &&
        codigoPostalValido && dniValido;

    if (todoValido) {
        var datosCargados = "<ul class='modal-data'>" +
            "<li>Nombre completo: " + inputNombre.value.trim() + "</li>" +
            "<li>Email: " + inputEmail.value.trim() + "</li>" +
            "<li>Edad: " + inputEdad.value.trim() + "</li>" +
            "<li>Teléfono: " + inputTelefono.value.trim() + "</li>" +
            "<li>Dirección: " + inputDireccion.value.trim() + "</li>" +
            "<li>Ciudad: " + inputCiudad.value.trim() + "</li>" +
            "<li>Código Postal: " + inputCodigoPostal.value.trim() + "</li>" +
            "<li>DNI: " + inputDni.value.trim() + "</li>" +
            "<li>Contraseña: ********</li>" +
            "</ul>";

        mostrarModal("Suscripción exitosa", datosCargados);
    } else {
        var listaErrores = "";

        if (!nombreValido) {
            listaErrores += "<li>Nombre completo: " + errorNombre.textContent + "</li>";
        }
        if (!emailValido) {
            listaErrores += "<li>Email: " + errorEmail.textContent + "</li>";
        }
        if (!passwordValido) {
            listaErrores += "<li>Contraseña: " + errorPassword.textContent + "</li>";
        }
        if (!password2Valido) {
            listaErrores += "<li>Repetir Contraseña: " + errorPassword2.textContent + "</li>";
        }
        if (!edadValido) {
            listaErrores += "<li>Edad: " + errorEdad.textContent + "</li>";
        }
        if (!telefonoValido) {
            listaErrores += "<li>Teléfono: " + errorTelefono.textContent + "</li>";
        }
        if (!direccionValido) {
            listaErrores += "<li>Dirección: " + errorDireccion.textContent + "</li>";
        }
        if (!ciudadValido) {
            listaErrores += "<li>Ciudad: " + errorCiudad.textContent + "</li>";
        }
        if (!codigoPostalValido) {
            listaErrores += "<li>Código Postal: " + errorCodigoPostal.textContent + "</li>";
        }
        if (!dniValido) {
            listaErrores += "<li>DNI: " + errorDni.textContent + "</li>";
        }

        mostrarModal("Se encontraron errores", "<ul class='modal-errors'>" + listaErrores + "</ul>");
    }
});
