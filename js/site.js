(function () {
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  var botao = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (!botao || !menu) return;

  function abrir(sim) {
    botao.setAttribute("aria-expanded", String(sim));
    menu.classList.toggle("aberto", sim);
  }
  botao.addEventListener("click", function () {
    abrir(botao.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) abrir(false);
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("header")) abrir(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
      abrir(false);
      botao.focus();
    }
  });
})();
