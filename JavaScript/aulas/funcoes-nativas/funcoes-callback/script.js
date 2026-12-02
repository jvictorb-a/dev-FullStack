function processar(callbackSucesso, callbackErro) {
  let resultadoProcessamento = false;

  if (resultadoProcessamento) {
    callbackSucesso();
  } else {
    callbackErro();
  }
}

const salvarResultado = function () {
  console.log("Salvar resultado");
};

const cancelar = function () {
  console.log("erro");
};

processar(salvarResultado, cancelar);
