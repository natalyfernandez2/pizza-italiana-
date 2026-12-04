alert("🍕 ¿Estás seguro de que querés adentrarte en el mundo de la pizza?");
function bienvenida() {
    alert("¿Estás seguro de que querés adentrarte en el delicioso mundo de la pizza? ¡Prepará tus sentidos para descubrir sabores de todo el mundo!");
}
function cambiarModo() {
    document.body.classList.toggle("modo-inclusivo");

    let boton = document.getElementById("botonInclusivo");

    if (document.body.classList.contains("modo-inclusivo")) {
        boton.textContent = "Desactivar modo inclusivo";
    } else {
        boton.textContent = "Activar modo inclusivo";
    }
}