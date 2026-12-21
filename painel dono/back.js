
const buton = document.getElementById("btn-tema");
const iconeTema = buton.querySelector(".icone-tema");

function mudarTema() {
  const estaEscuro = document.body.classList.toggle("tema");
  iconeTema.textContent = estaEscuro ? "☀️" : "🌙";
}

buton.addEventListener("click", mudarTema);