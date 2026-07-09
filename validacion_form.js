
const formulario = document.getElementById('formularioPedido');
const resultado = document.getElementById('resultado');
const mensajeResultado = document.getElementById('mensajeResultado');
const satisfaccion = document.getElementById('satisfaccion');
const valorSatisfaccion = document.getElementById('valorSatisfaccion');

satisfaccion.addEventListener('input', function () {
    valorSatisfaccion.textContent = satisfaccion.value;
});

function escribirError(id, mensaje) {
    document.getElementById(id).textContent = mensaje;
}

function limpiarErrores() {
    const errores = document.querySelectorAll('.error');
    errores.forEach(function (error) {
        error.textContent = '';
    });
}

function obtenerRadioSeleccionado(nombre) {
    return document.querySelector('input[name="' + nombre + '"]:checked');
}

function obtenerCheckboxSeleccionados(nombre) {
    return document.querySelectorAll('input[name="' + nombre + '"]:checked');
}

function validarFormulario() {
    limpiarErrores();
    let esValido = true;

    const nombre = document.getElementById('nombre').value.trim();
    const cedula = document.getElementById('cedula').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const correo = document.getElementById('correo');
    const login = document.getElementById('login').value.trim();
    const clave = document.getElementById('clave').value.trim();
    const edad = Number(document.getElementById('edad').value);
    const fechaReserva = document.getElementById('fechaReserva').value;
    const horaReserva = document.getElementById('horaReserva').value;
    const sede = document.getElementById('sede').value;
    const bebida = document.getElementById('bebida').value.trim();
    const comentarios = document.getElementById('comentarios').value.trim();
    const terminos = document.getElementById('terminos').checked;
    const metodoPago = obtenerRadioSeleccionado('metodoPago');

    if (nombre.length < 3 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre)) {
        escribirError('errorNombre', 'Ingrese un nombre válido de mínimo 3 letras.');
        esValido = false;
    }

    if (!/^\d{6,10}$/.test(cedula)) {
        escribirError('errorCedula', 'La cédula debe tener entre 6 y 10 dígitos.');
        esValido = false;
    }

    if (!/^\d{10}$/.test(telefono)) {
        escribirError('errorTelefono', 'El teléfono debe tener exactamente 10 dígitos.');
        esValido = false;
    }

    if (!correo.checkValidity() || correo.value.trim() === '') {
        escribirError('errorCorreo', 'Ingrese un correo electrónico válido.');
        esValido = false;
    }

    if (login.length < 4) {
        escribirError('errorLogin', 'El usuario debe tener mínimo 4 caracteres.');
        esValido = false;
    }

    if (clave.length < 6) {
        escribirError('errorClave', 'La contraseña debe tener mínimo 6 caracteres.');
        esValido = false;
    }

    if (isNaN(edad) || edad < 18 || edad > 100) {
        escribirError('errorEdad', 'La edad debe estar entre 18 y 100 años.');
        esValido = false;
    }

    if (Number(satisfaccion.value) < 1 || Number(satisfaccion.value) > 10) {
        escribirError('errorSatisfaccion', 'Seleccione un nivel entre 1 y 10.');
        esValido = false;
    }

    if (fechaReserva === '') {
        escribirError('errorFecha', 'Seleccione una fecha de reserva.');
        esValido = false;
    } else {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaIngresada = new Date(fechaReserva + 'T00:00:00');
        if (fechaIngresada < hoy) {
            escribirError('errorFecha', 'La fecha no puede ser anterior al día actual.');
            esValido = false;
        }
    }

    if (horaReserva === '') {
        escribirError('errorHora', 'Seleccione una hora de reserva.');
        esValido = false;
    }

    if (sede === '') {
        escribirError('errorSede', 'Seleccione una sede.');
        esValido = false;
    }

    if (bebida.length < 3) {
        escribirError('errorBebida', 'Escriba o seleccione una bebida.');
        esValido = false;
    }

    if (!metodoPago) {
        escribirError('errorPago', 'Seleccione un método de pago.');
        esValido = false;
    }

    if (comentarios.length > 200) {
        escribirError('errorComentarios', 'Los comentarios no deben superar 200 caracteres.');
        esValido = false;
    }

    if (!terminos) {
        escribirError('errorTerminos', 'Debe aceptar el tratamiento de datos personales.');
        esValido = false;
    }

    return esValido;
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    if (validarFormulario()) {
        const nombre = document.getElementById('nombre').value.trim();
        const bebida = document.getElementById('bebida').value.trim();
        const sede = document.getElementById('sede').value;
        resultado.style.display = 'block';
        mensajeResultado.textContent = 'El pedido de ' + nombre + ' fue registrado correctamente. Bebida: ' + bebida + '. Sede: ' + sede + '.';
        resultado.scrollIntoView({ behavior: 'smooth' });
    } else {
        resultado.style.display = 'none';
    }
});

formulario.addEventListener('reset', function () {
    limpiarErrores();
    resultado.style.display = 'none';
    valorSatisfaccion.textContent = '5';
});
