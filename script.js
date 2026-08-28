let botao = document.getElementById("verificacao1");

let botao2 = document.getElementById("verificacao2");

let botao3 = document.getElementById("verificacao3");

let botoes = document.getElementById("botoes");

let sim = document.getElementById("sim");

let nao = document.getElementById("nao");

let letraG = document.getElementById("letraG");

let letraR = document.getElementById("letraR");

let letraP = document.getElementById("letraP");

let letraS = document.getElementById("letraS");

let botao4 = document.getElementById("verificacao4");

let botaoFinal = document.getElementById("verificacaoFinal");

let mensagemErro = document.getElementById("mensagemErro");

let respostaTrue = document.getElementById("respostaTrue");

let respostaFalse = document.getElementById("respostaFalse");

let respostaUndefined = document.getElementById("respostaUndefined");

let respostaError = document.getElementById("respostaError");

botao.addEventListener("click", function () {
  botao.style.display = "none";

  botao2.style.display = "flex";

  escolhaRobo();
});

function escolhaRobo() {
  let sorteio = Math.floor(Math.random() * 2);

  if (sorteio === 0) {
    botoes.insertBefore(sim, nao);
  } else {
    botoes.insertBefore(nao, sim);
  }
}

sim.addEventListener("click", function () {
  console.log("ACERTOU!");

  botao2.style.display = "none";

  botao3.style.display = "flex";
});

nao.addEventListener("click", function () {
  console.log("ERROU!");

  botao2.style.display = "none";

  mostrarErro();
});

function mostrarErro() {
  mensagemErro.style.display = "flex";

  setTimeout(function () {
    mensagemErro.style.display = "none";

    botao.style.display = "flex";
  }, 1500);
}

function verificarLetra(letra) {
  if (letra === "R") {
    console.log("ACERTOU");

    botao3.style.display = "none";

    botao4.style.display = "flex";
  } else {
    console.log("ERROU");

    botao3.style.display = "none";

    mostrarErro();
  }
}

letraG.addEventListener("click", function () {
  verificarLetra("G");
});

letraR.addEventListener("click", function () {
  verificarLetra("R");
});

letraP.addEventListener("click", function () {
  verificarLetra("P");
});

letraS.addEventListener("click", function () {
  verificarLetra("S");
});

respostaTrue.addEventListener("click", function () {
  console.log("ROBÔ DETECTADO!");

  botao4.style.display = "none";

  mostrarErro();
});

respostaFalse.addEventListener("click", function () {
  console.log("HUMANO CONFIRMADO!");

  botao4.style.display = "none";

  botaoFinal.style.display = "flex";
});

respostaError.addEventListener("click", function () {
  console.log("HUMANO CONFIRMADO!");

  botao4.style.display = "none";

  botaoFinal.style.display = "flex";
});

respostaUndefined.addEventListener("click", function () {
  console.log("HUMANO CONFIRMADO!");

  botao4.style.display = "none";

  botaoFinal.style.display = "flex";
});
