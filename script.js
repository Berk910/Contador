let valor = parseInt(localStorage.getItem("puntosAmistad")) || 0;

// Obtener referencias a los elementos
const pantalla = document.getElementById("contador");
const estado = document.getElementById("estado");
const imgEstado = document.getElementById("imgEstado");
const body = document.querySelector("body");

actualizar();
// Cambiar con botones fijos
function cambiar(num) {
    valor += num;
    actualizar();
}

// Cambiar con valor personalizado
function personalizado(accion) {
    const input = document.getElementById("personalizado");
    const numero = parseInt(input.value);

    if (isNaN(numero)) {
        alert("⚠️ Ingresa un número válido");
        return;
    }

    if (accion === '+') {
        valor += numero;
    } else {
        valor -= numero;
    }

    actualizar();
}

function actualizar() {
    pantalla.textContent = valor;
    localStorage.setItem("puntosAmistad", valor);
    body.classList.remove("fondo-mejor-amigo", "fondo-amigo", "fondo-enojado");

    if (valor >= 100) {
        estado.textContent = "Mejor amigo! ";
        imgEstado.src = "https://cdn.stickers.gg/stickers/6306-sage-love.png";
        body.classList.add("fondo-mejor-amigo");
    } else if (valor >= 0) {
        estado.textContent = "Amigo normal 🙂";
        imgEstado.src = "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZnQzZHF2b3B5ZjZudHptbWtreWo2amMzYTR3a2k4a2N2OXkwbjVheiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/pwSO7cBLq9IsUPxk4I/giphy.gif"
        body.classList.add("fondo-amigo");
    } else {
        estado.textContent = "Enojada contigo 😡";
        imgEstado.src = "https://i.pinimg.com/1200x/b9/e9/7d/b9e97dd6e18930cb34d8c7458330aebe.jpg"
        body.classList.add("fondo-enojado");
    }
}
