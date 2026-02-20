const musicaInicio = document.getElementById("musica-inicio");
const sonidoError = document.getElementById("sonido-error");
const musicaCorrecta = document.getElementById("musica-correcta");

let musicaArrancada = false;

function verificarCodigo() {
  const codigo = document.getElementById("codigo").value.trim();
  const error = document.getElementById("error-codigo");

  const pantallaCodigo = document.getElementById("pantalla-codigo");
  const paginaPrincipal = document.getElementById("pagina-principal");

  const CODIGO_CORRECTO = "02082024";

  // 🎵 iniciar música SOLO una vez
  if (!musicaArrancada) {
    musicaInicio.play();
    musicaArrancada = true;
  }

  if (codigo === CODIGO_CORRECTO) {
    pantallaCodigo.style.display = "none";
    paginaPrincipal.style.display = "block";
  } else {
    error.textContent = "Prueba otra vez";

    if (navigator.vibrate) {
      navigator.vibrate(300);
    }
  }
}

function verificar() {
  const texto = document.getElementById("entrada").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");
  const corazon = document.getElementById("corazon-container");

  const video1 = document.getElementById("video1");
  const video2 = document.getElementById("video2");
  const fondo = document.getElementById("fondo-imagen");

  if (texto === "camila") {
    musicaInicio.pause();

    sonidoError.pause();
    sonidoError.currentTime = 0;

    musicaCorrecta.play();

    resultado.textContent =
      "mi querida cami te amo tanto que no puedo negar mis sentimientos hacia ti nose que nos prepara el futuro pero estoy contigo y si esto no te hace feliz lo entendere pero eres mi persona especial mi unico deseo y mi todo";

    corazon.classList.add("mostrar");

    fondo.style.opacity = "0";

    video1.pause();
    video2.play();

    video1.style.opacity = "0";
    video2.style.opacity = "1";

  } else {
    if (navigator.vibrate) {
      navigator.vibrate([150, 100, 150]);
    }

    musicaCorrecta.pause();
    musicaCorrecta.currentTime = 0;

    sonidoError.play();

    resultado.textContent = "NOP NUNCA";
    corazon.classList.remove("mostrar");

    video1.style.opacity = "0";
    video2.style.opacity = "0";
    fondo.style.opacity = "1";
  }
}
