/* ============================================================
   LOST TOKENS — script.js
   JavaScript liberado a partir de 2026-12-07, ainda sem frameworks.
   Tudo aqui é melhoria progressiva: sem este arquivo, a página
   continua inteira — só fica menos assombrada.
   ============================================================ */

(function () {
  "use strict";

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- contador de visitas de verdade ----------
     O número base é o clássico 000666; cada visita soma 1 e fica
     guardado no navegador do visitante. */
  var contador = document.querySelector(".counter-digits");
  if (contador) {
    var visitas = 666;
    try {
      visitas = parseInt(localStorage.getItem("lost-tokens-visitas"), 10) || 666;
      visitas += 1;
      localStorage.setItem("lost-tokens-visitas", String(visitas));
    } catch (erro) {
      /* sem localStorage, o caos segue com o número base */
    }
    contador.textContent = String(visitas).padStart(6, "0");
  }

  /* ---------- relógio da transmissão ----------
     Hora local do visitante, no formato de timecode de fita antiga. */
  var relogio = document.querySelector(".relogio-transmissao");
  if (relogio) {
    var atualizarRelogio = function () {
      var agora = new Date();
      var dois = function (n) { return String(n).padStart(2, "0"); };
      relogio.textContent =
        dois(agora.getHours()) + ":" + dois(agora.getMinutes()) + ":" + dois(agora.getSeconds());
    };
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);
  }

  /* ---------- glitch ocasional no título ----------
     De tempos em tempos, a tagline falha por um instante,
     como sinal de TV antiga perdendo a sincronia. */
  var tagline = document.querySelector(".tagline");
  if (tagline && !reduzMovimento) {
    var original = tagline.textContent;
    var caracteres = "█▓▒░#@$%&?!/\\<>*+=-_";
    var glitch = function () {
      var falhado = original.split("").map(function (letra) {
        return letra !== " " && Math.random() < 0.18
          ? caracteres[Math.floor(Math.random() * caracteres.length)]
          : letra;
      }).join("");
      tagline.textContent = falhado;
      setTimeout(function () { tagline.textContent = original; }, 140);
      setTimeout(glitch, 4000 + Math.random() * 6000);
    };
    setTimeout(glitch, 3000);
  }

  /* ---------- status do sinal instável ----------
     O status oscila entre leituras, porque nada aqui é estável. */
  var status = document.querySelector(".status-sinal");
  if (status && !reduzMovimento) {
    var leituras = ["INSTÁVEL", "PERDIDO", "INTERFERÊNCIA", "INSTÁVEL", "QUASE LÁ", "INSTÁVEL"];
    var indice = 0;
    setInterval(function () {
      indice = (indice + 1) % leituras.length;
      status.textContent = leituras[indice];
    }, 5000);
  }
})();
