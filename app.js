const numSpan = document.getElementById("numContador")
const botonSumar = document.getElementById("sumar");
const botonRestar = document.getElementById("restar");
const botonResetear = document.getElementById("resetear");

let contador = 0;

botonSumar.addEventListener("click", () => {
  contador++;
  numSpan.textContent = contador;
});

botonRestar.addEventListener("click", () => {
  contador--;
  numSpan.textContent = contador;
});

botonResetear.addEventListener("click", () => {
  contador = 0;
  numSpan.textContent = contador;
});
