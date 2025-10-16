// Cambiar tema (claro / oscuro)
const botonTema = document.getElementById("temaBtn");

botonTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    botonTema.textContent = "Modo Claro";
  } else {
    botonTema.textContent = "Modo Oscuro";
  }
});

// Formulario de contacto (alerta simulada)
const formulario = document.getElementById("formularioContacto");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  alert(`Gracias ${nombre}, tu mensaje fue enviado correctamente.`);
  formulario.reset();
});
