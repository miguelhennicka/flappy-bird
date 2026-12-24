(() => {
  "use strict";
  // Fonte única da versão exibida no jogo e usada pela documentação de release.
  const VERSION = "3.4.0";
  window.SkyHopVersion = VERSION;
  const label = document.getElementById("version-label");
  if (label) label.textContent = "SKY HOP v" + VERSION;
})();
