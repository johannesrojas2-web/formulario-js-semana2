const form = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorMensaje = document.getElementById("errorMensaje");
const estado = document.getElementById("estado");
const btnEnviar = document.getElementById("btnEnviar");
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// VALIDACIONES
function validarNombre() {
  if (nombre.value.trim() === "") {
    errorNombre.textContent = "El nombre es obligatorio.";
    return false;
  }
  errorNombre.textContent = "";
  return true;
}
function validarCorreo() {
  if (correo.value.trim() === "") {
    errorCorreo.textContent = "El correo es obligatorio.";
    return false;
  }
  if (!regexCorreo.test(correo.value.trim())) {
    errorCorreo.textContent = "Correo inválido.";
    return false;
  }
  errorCorreo.textContent = "";
  return true;
}
function validarMensaje() {
  if (mensaje.value.trim() === "") {
    errorMensaje.textContent = "El mensaje es obligatorio.";
    return false;
  }
  errorMensaje.textContent = "";
  return true;
}
// EVENTOS DOM
nombre.addEventListener("input", validarNombre);
correo.addEventListener("input", validarCorreo);
mensaje.addEventListener("input", validarMensaje);
nombre.addEventListener("blur", validarNombre);
correo.addEventListener("blur", validarCorreo);
mensaje.addEventListener("blur", validarMensaje);
// PROMESA
function enviarFormulario(datos) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fallo = Math.random() < 0.3;
      if (fallo) {
        reject("Error al enviar el formulario.");
      } else {
        resolve(`Formulario enviado correctamente, ${datos.nombre}`);
      }
    }, 2000);
  });
}
// SUBMIT
form.addEventListener("submit", async function(e) {
  e.preventDefault();
  const v1 = validarNombre();
  const v2 = validarCorreo();
  const v3 = validarMensaje();
  if (!v1 || !v2 || !v3) {
    estado.textContent = "Corrija los errores.";
    estado.style.color = "#fca5a5";
    return;
  }
  const datos = {
    nombre: nombre.value,
    correo: correo.value,
    mensaje: mensaje.value
  };
  try {
    btnEnviar.disabled = true;
    btnEnviar.textContent = "Enviando...";
    estado.textContent = "Procesando...";
    estado.style.color = "#fde68a";
    const respuesta = await enviarFormulario(datos);
    estado.textContent = respuesta;
    estado.style.color = "#86efac";
    form.reset();
  } catch (error) {
    estado.textContent = error;
    estado.style.color = "#fca5a5";
  } finally {
    btnEnviar.disabled = false;
    btnEnviar.textContent = "Enviar";
  }
});
