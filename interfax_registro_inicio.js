
const formulario = document.querySelector(".formulario")

formulario.addEventListener("submit",
function(event) {

    event.preventDefault();

    const mensaje = document.querySelector("#mensaje")

    const usuario = document.querySelector("#usuario").value;
    const contrasena = document.querySelector("#contrasena").value;

    if (usuario === "" || contrasena === "") {
    mensaje.textContent = "¡debes completar todos los espacios!";
    return;
    };
    mensaje.textContent = "Datos recibidos correctamente";
});

usuario.addEventListener("input", function() {
    mensaje.textContent = "";
});
contrasena.addEventListener("input", function() {
    mensaje.textContent = "";
});
