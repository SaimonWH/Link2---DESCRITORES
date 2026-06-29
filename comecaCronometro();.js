comecaCronometro();

function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;
    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);
  
    segundos %= 60;
    minutos %= 60;
    horas %= 24;
    if (tempoFinal > 0) {
      return [dias, horas, minutos, segundos];
    } else {
      return [0, 0, 0, 0];
    }
  }

  const pintura = ["Solitude", "2018", "aquarela"];
document.getElementById("titulo").textContent = pintura[2];

const livro = ["O Pequeno Príncipe", "1943"];

document.getElementById("texto1");

let textoParagrafo = document.getElementById("texto1");
document.getElementById("texto1").style.color = "red";
<p class="texto">Olá, mundo!</p>

