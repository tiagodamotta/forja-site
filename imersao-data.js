/*
  DADOS DA PRÓXIMA IMERSÃO F.O.R.J.A.
  Para trocar a data do mês, mude só as linhas abaixo e salve.
  A página /imersao, o cartão da Imersão em /links e o resultado do /diagnostico leem daqui.
*/
window.IMERSAO = {
  data: "9 de janeiro de 2027",      // data completa
  dataCurta: "9 de janeiro",          // usada no cartão da página de links
  diaSemana: "Sábado",
  horario: "9h às 12h",
  preco: "R$ 49,99"
};

/* Preenche na página todo elemento marcado com data-imersao="campo". Não precisa mexer aqui. */
(function () {
  function preencher() {
    var I = window.IMERSAO;
    var campos = {
      data: I.data,
      dataCurta: I.dataCurta,
      diaSemana: I.diaSemana,
      horario: I.horario,
      preco: I.preco,
      dataCompleta: I.diaSemana + ", " + I.data,
      rotuloLinks: I.diaSemana + ", " + I.dataCurta + " · " + I.horario + " · online e ao vivo"
    };
    document.querySelectorAll("[data-imersao]").forEach(function (el) {
      var v = campos[el.getAttribute("data-imersao")];
      if (v) el.textContent = v;
    });
    var zap = "https://wa.me/5548996704363?text=" + encodeURIComponent("Olá, Tiago! Quero garantir minha vaga na Imersão F.O.R.J.A. do dia " + I.dataCurta + ".");
    document.querySelectorAll("[data-imersao-zap]").forEach(function (a) { a.href = zap; });
    var desc = document.querySelector('meta[name="description"][data-imersao-desc]');
    if (desc) desc.setAttribute("content", "Imersão F.O.R.J.A.: Comunicação que Gera Autoridade. " + I.diaSemana + ", " + I.data + ", das " + I.horario.replace(" às ", " às ") + ". Online e ao vivo.");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", preencher);
  else preencher();
})();
