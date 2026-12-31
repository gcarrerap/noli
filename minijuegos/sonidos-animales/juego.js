// "Sonidos de Animales": video con las instrucciones (en inglés y español) para un juego de fiesta en persona.
// OK o tocar = reproducir / pausa; izquierda / derecha = 10 s; arriba = desde el principio; Atrás = regresar.
import { Noli } from "../../kit/noli.js";

const video = document.getElementById("video");
const boton = document.getElementById("boton");
const texto = document.getElementById("texto");

function pintar() {
  boton.hidden = !video.paused;
  texto.textContent = video.ended ? "Ver otra vez · Replay" : video.currentTime > 0 ? "Seguir · Resume" : "Ver instrucciones · Play";
}

function alternar() {
  if (!video.paused) return video.pause();
  if (video.ended) video.currentTime = 0;
  const p = video.play();
  // El navegador puede no dejar que suene hasta que se toque la pantalla: el botón se queda a la vista
  if (p) p.catch(pintar);
}

for (const e of ["play", "pause", "ended"]) video.addEventListener(e, pintar);
boton.addEventListener("click", alternar);
video.addEventListener("click", alternar);
video.addEventListener("error", () => { boton.hidden = false; texto.textContent = "No se pudo cargar el video"; });

Noli.alEntrar((accion) => {
  if (accion === "ok") alternar();
  else if (accion === "izquierda") video.currentTime = Math.max(0, video.currentTime - 10);
  else if (accion === "derecha") video.currentTime = Math.min(video.duration || 0, video.currentTime + 10);
  else if (accion === "arriba") video.currentTime = 0;
  // "atras" no se atiende: el kit regresa al catálogo
});
