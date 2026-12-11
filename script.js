/* ============================================================
   LOST TOKENS — script.js
   JavaScript liberado a partir de 2026-12-07, ainda sem frameworks.
   Tudo aqui é melhoria progressiva: sem este arquivo, a página
   continua inteira — só fica menos assombrada.
   ============================================================ */

(function () {
  "use strict";

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var caosAtual = 0.5;

  function guardar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (erro) { /* o vazio não guarda tudo */ }
  }
  function ler(chave) {
    try { return localStorage.getItem(chave); } catch (erro) { return null; }
  }

  var toast = document.getElementById("toast");
  var toastTimer = null;
  function mostrarToast(texto, duracao) {
    if (!toast) return;
    toast.textContent = texto;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, duracao || 3600);
  }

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
        return letra !== " " && Math.random() < 0.06 + caosAtual * 0.3
          ? caracteres[Math.floor(Math.random() * caracteres.length)]
          : letra;
      }).join("");
      tagline.textContent = falhado;
      setTimeout(function () { tagline.textContent = original; }, 140);
      setTimeout(glitch, (7000 - caosAtual * 5500) + Math.random() * 3000);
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

  /* ---------- boot da transmissão ----------
     Overlay de TV antiga, uma vez por sessão. Nunca aparece para
     quem prefere menos movimento, e some ao clicar/teclar. */
  var boot = document.getElementById("boot");
  if (boot && !reduzMovimento) {
    var jaViuBoot = false;
    try { jaViuBoot = sessionStorage.getItem("lost-tokens-boot") === "1"; } catch (erro) {}
    if (!jaViuBoot) {
      boot.hidden = false;
      var fecharBoot = function () {
        if (boot.hidden) return;
        boot.classList.add("saindo");
        try { sessionStorage.setItem("lost-tokens-boot", "1"); } catch (erro) {}
        setTimeout(function () { boot.hidden = true; }, 260);
        document.removeEventListener("keydown", fecharBoot);
      };
      boot.addEventListener("click", fecharBoot);
      document.addEventListener("keydown", fecharBoot);
      setTimeout(fecharBoot, 1600);
    }
  }

  /* ---------- intensidade do caos ----------
     Slider que ajusta variáveis CSS em tempo real e persiste. */
  var slider = document.getElementById("intensidade-caos");
  var caosRotulo = document.getElementById("caos-rotulo");
  function rotuloDoCaos(valor) {
    if (valor <= 20) return "sinal limpo (suspeito)";
    if (valor <= 45) return "caos doméstico";
    if (valor <= 70) return "digital chaos";
    if (valor <= 90) return "realidade falhando";
    return "COLAPSO TOTAL";
  }
  function aplicarCaos(valor) {
    caosAtual = valor / 100;
    document.documentElement.style.setProperty("--caos", String(caosAtual));
    document.documentElement.style.setProperty(
      "--caos-velocidade", String(0.4 + caosAtual * 1.8));
    if (caosRotulo) caosRotulo.textContent = rotuloDoCaos(valor);
  }
  if (slider) {
    var caosSalvo = parseInt(ler("lost-tokens-caos"), 10);
    if (!isNaN(caosSalvo)) slider.value = String(Math.min(100, Math.max(0, caosSalvo)));
    aplicarCaos(parseInt(slider.value, 10));
    slider.addEventListener("input", function () {
      aplicarCaos(parseInt(slider.value, 10));
      guardar("lost-tokens-caos", slider.value);
    });
  }

  /* ---------- beep sintetizado (só após gesto do usuário) ---------- */
  var audioCtx = null;
  function beep(frequencias) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      frequencias.forEach(function (freq, i) {
        var osc = audioCtx.createOscillator();
        var ganho = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.value = freq;
        ganho.gain.setValueAtTime(0.05, audioCtx.currentTime + i * 0.09);
        ganho.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + i * 0.09 + 0.16);
        osc.connect(ganho).connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.09);
        osc.stop(audioCtx.currentTime + i * 0.09 + 0.18);
      });
    } catch (erro) { /* sem som, o token continua achado */ }
  }

  /* ---------- caça aos tokens ---------- */
  var placar = document.getElementById("tokens-encontrados");
  var botoesToken = Array.prototype.slice.call(document.querySelectorAll(".token-escondido"));
  var coletados = [];
  try { coletados = JSON.parse(ler("lost-tokens-coletados") || "[]"); } catch (erro) { coletados = []; }
  if (!Array.isArray(coletados)) coletados = [];

  function pintarTokens() {
    botoesToken.forEach(function (botao) {
      var achado = coletados.indexOf(botao.getAttribute("data-token")) !== -1;
      botao.classList.toggle("coletado", achado);
      botao.disabled = achado;
      if (achado) botao.setAttribute("aria-label", "Token já coletado ★");
    });
    if (placar) placar.textContent = String(coletados.length);
  }
  pintarTokens();

  botoesToken.forEach(function (botao) {
    botao.addEventListener("click", function () {
      var id = botao.getAttribute("data-token");
      if (coletados.indexOf(id) !== -1) return;
      coletados.push(id);
      guardar("lost-tokens-coletados", JSON.stringify(coletados));
      pintarTokens();
      if (coletados.length >= botoesToken.length) {
        beep([660, 880, 1100, 1320, 1760]);
        mostrarToast("★ TODOS OS TOKENS ENCONTRADOS ★ a realidade agradece. a galinha também. questione tudo de novo amanhã.", 6000);
      } else {
        beep([880, 1320]);
        mostrarToast("★ token encontrado! " + coletados.length + " de " + botoesToken.length + " — faltam " +
          (botoesToken.length - coletados.length) + " perdidos por aí.");
      }
    });
  });

  /* ---------- livro de visitas funcional ----------
     Texto do usuário sempre via textContent: nada de HTML cru. */
  var form = document.getElementById("guestbook-form");
  var lista = document.getElementById("lista-recados");
  var formStatus = document.getElementById("guestbook-status");

  function criarEntrada(nome, recado, hora, nova) {
    var p = document.createElement("p");
    p.className = "guestbook-entry" + (nova ? " nova" : "");
    var nomeEl = document.createElement("span");
    nomeEl.className = "guest-name";
    nomeEl.textContent = nome;
    p.appendChild(nomeEl);
    p.appendChild(document.createTextNode(" — " + hora + " — \"" + recado + "\""));
    return p;
  }

  var recados = [];
  try { recados = JSON.parse(ler("lost-tokens-recados") || "[]"); } catch (erro) { recados = []; }
  if (!Array.isArray(recados)) recados = [];
  if (lista) {
    recados.slice().reverse().forEach(function (r) {
      if (r && r.nome && r.recado) lista.insertBefore(criarEntrada(r.nome, r.recado, r.hora || "--:--", false), lista.firstChild);
    });
  }

  if (form && lista) {
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var nome = document.getElementById("recado-nome").value.trim();
      var recado = document.getElementById("recado-texto").value.trim();
      if (!nome || !recado) {
        if (formStatus) formStatus.textContent = "o vazio exige codinome E recado. tente de novo.";
        return;
      }
      var agora = new Date();
      var dois = function (n) { return String(n).padStart(2, "0"); };
      var hora = dois(agora.getHours()) + ":" + dois(agora.getMinutes());
      lista.insertBefore(criarEntrada(nome, recado, hora, true), lista.firstChild);
      recados.push({ nome: nome, recado: recado, hora: hora });
      if (recados.length > 20) recados = recados.slice(recados.length - 20);
      guardar("lost-tokens-recados", JSON.stringify(recados));
      form.reset();
      if (formStatus) formStatus.textContent = "★ recado assinado no vazio. ele sabe. ★";
      beep([523, 784]);
    });
  }

  /* ---------- transmissões clicáveis: modal acessível ---------- */
  var transmissoes = {
    saxofonista: {
      titulo: "O SAXOFONISTA",
      tag: "formato recorrente",
      img: "assets/thumb-saxofonista.webp",
      alt: "Saxofonista calmo tocando enquanto uma multidão hipnotizada olha para telas gigantes sob um OVNI",
      desc: "O mesmo saxofonista, calmo, tocando enquanto ao fundo a sociedade é distraída por alguma febre coletiva — lançamento de jogo, fila, tela gigante. Ele nunca olha para a câmera. A câmera é que fica desconfortável."
    },
    badbaby: {
      titulo: "BAD BABY",
      tag: "série · sitcom do caos",
      img: "assets/thumb-bad-baby.webp",
      alt: "Leo, bebê de macacão amarelo segurando uma dentadura, no colo do vovô Nelson dormindo",
      desc: "Leo tem cara de anjo e planos de vilão. A mãe sai rapidinho, o vovô Nelson dorme, e a casa vira território dele. Quando ela volta, ele é um anjinho. O vovô é que leva a bronca."
    },
    abducao: {
      titulo: "A ABDUÇÃO",
      tag: "caos cômico",
      img: "assets/thumb-galinha-abduzida.webp",
      alt: "Galinha de óculos de aviador sendo abduzida por um OVNI sobre pirâmides",
      desc: "A galinha de óculos de aviador sendo levada pelo feixe verde sobre as pirâmides. Ela viu coisas lá em cima. Ela não conta. Ela só encara — e volta para o próximo vídeo como se nada tivesse acontecido."
    }
  };

  var modal = document.getElementById("modal-transmissao");
  var ultimoFoco = null;
  function abrirModal(chave, origem) {
    var dados = transmissoes[chave];
    if (!modal || !dados) return;
    ultimoFoco = origem || document.activeElement;
    var img = document.getElementById("modal-img");
    img.src = dados.img;
    img.alt = dados.alt;
    document.getElementById("modal-titulo").textContent = dados.titulo;
    document.getElementById("modal-desc").textContent = dados.desc;
    document.getElementById("modal-tag").textContent = dados.tag;
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    var fechar = document.getElementById("modal-fechar");
    if (fechar) fechar.focus();
  }
  function fecharModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) modal.close();
    else modal.removeAttribute("open");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  document.querySelectorAll(".transmissao-abrir").forEach(function (botao) {
    botao.addEventListener("click", function () {
      abrirModal(botao.getAttribute("data-transmissao"), botao);
    });
  });
  var botaoFechar = document.getElementById("modal-fechar");
  if (botaoFechar) botaoFechar.addEventListener("click", fecharModal);
  if (modal) {
    modal.addEventListener("click", function (evento) {
      var caixa = modal.getBoundingClientRect();
      var dentro = evento.clientX >= caixa.left && evento.clientX <= caixa.right &&
                   evento.clientY >= caixa.top && evento.clientY <= caixa.bottom;
      if (!dentro) fecharModal();
    });
    modal.addEventListener("close", function () {
      if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    });
  }

  /* ---------- revelação ao rolar + menu destacando a seção ---------- */
  var secoes = document.querySelectorAll("main .box, main .columns .box");
  if ("IntersectionObserver" in window && !reduzMovimento) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "200% 0px 20% 0px" });
    secoes.forEach(function (secao) {
      secao.classList.add("revelar");
      observador.observe(secao);
    });
  }

  var linksMenu = document.querySelectorAll(".menu a");
  if ("IntersectionObserver" in window && linksMenu.length) {
    var mapaMenu = {};
    linksMenu.forEach(function (link) { mapaMenu[link.getAttribute("href").slice(1)] = link; });
    var observadorMenu = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting && mapaMenu[entrada.target.id]) {
          linksMenu.forEach(function (link) {
            link.classList.remove("ativo");
            link.removeAttribute("aria-current");
          });
          mapaMenu[entrada.target.id].classList.add("ativo");
          mapaMenu[entrada.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["inicio", "redes", "transmissoes", "vinheta", "livro"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observadorMenu.observe(el);
    });
  }

  /* ---------- rastro de faíscas (desktop, ponteiro fino) ---------- */
  var canvas = document.getElementById("faiscas");
  var ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  if (canvas && ponteiroFino && !reduzMovimento) {
    var ctx = canvas.getContext("2d");
    var particulas = [];
    var cores = ["#FF00C8", "#39FF14", "#8A00FF", "#E8DBBF"];
    var dimensionar = function () {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    dimensionar();
    window.addEventListener("resize", dimensionar);
    var ultimo = 0;
    document.addEventListener("mousemove", function (evento) {
      var agora = performance.now();
      if (agora - ultimo < 32) return;
      ultimo = agora;
      var quantidade = 1 + Math.round(caosAtual * 3);
      for (var i = 0; i < quantidade; i++) {
        particulas.push({
          x: evento.clientX, y: evento.clientY,
          vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6 - 0.4,
          vida: 1, cor: cores[Math.floor(Math.random() * cores.length)]
        });
      }
      if (particulas.length > 140) particulas = particulas.slice(particulas.length - 140);
    });
    var animar = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particulas = particulas.filter(function (p) { return p.vida > 0; });
      particulas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vida -= 0.03;
        ctx.globalAlpha = Math.max(p.vida, 0);
        ctx.fillStyle = p.cor;
        ctx.fillRect(p.x, p.y, 3, 3);
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(animar);
    };
    requestAnimationFrame(animar);
  }
})();

/* ---------- joguinho: fuga da galinha ---------- */
(function () {
  var canvas = document.getElementById("jogo-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var W = canvas.width, H = canvas.height, CHAO = H - 34;
  var pontosEl = document.getElementById("jogo-pontos");
  var recordeEl = document.getElementById("jogo-recorde");
  var statusEl = document.getElementById("jogo-status");
  var botao = document.getElementById("jogo-botao");
  var recorde = 0;
  try { recorde = parseInt(localStorage.getItem("lost-tokens-galinha-recorde") || "0", 10) || 0; } catch (e) {}
  recordeEl.textContent = recorde;

  var jogando = false, pontos = 0, velocidade = 5, quadro = 0;
  var galinha = { x: 80, y: CHAO, vy: 0, r: 17 };
  var feixes = [], proximo = 70;

  function desenharFundo() {
    ctx.fillStyle = "#0b0812"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e8dbbf";
    for (var i = 0; i < 40; i++) {
      var sx = (i * 173 + 41) % W, sy = (i * 97 + 13) % (CHAO - 60);
      ctx.fillRect(sx, sy, 2, 2);
    }
    // pirâmides ao fundo
    ctx.fillStyle = "#1a0033";
    [[40, 130], [300, 90], [560, 150]].forEach(function (p) {
      ctx.beginPath(); ctx.moveTo(p[0], CHAO); ctx.lineTo(p[0] + p[1] / 2, CHAO - p[1] * 0.62); ctx.lineTo(p[0] + p[1], CHAO); ctx.closePath(); ctx.fill();
    });
    // chão
    ctx.fillStyle = "#8a00ff"; ctx.fillRect(0, CHAO + 16, W, 3);
    ctx.fillStyle = "#39ff14";
    for (var x = -(quadro * velocidade % 36); x < W; x += 36) ctx.fillRect(x, CHAO + 24, 18, 3);
    // OVNI
    var ux = W - 130 + Math.sin(quadro / 22) * 26, uy = 42 + Math.sin(quadro / 15) * 5;
    ctx.fillStyle = "rgba(57,255,20,0.16)";
    ctx.beginPath(); ctx.moveTo(ux - 16, uy + 12); ctx.lineTo(ux + 16, uy + 12); ctx.lineTo(ux + 52, CHAO + 16); ctx.lineTo(ux - 52, CHAO + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#8a00ff";
    ctx.beginPath(); ctx.ellipse(ux, uy + 10, 46, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ff00c8";
    ctx.beginPath(); ctx.ellipse(ux, uy, 22, 15, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#39ff14";
    [-30, -10, 10, 30].forEach(function (d) { ctx.beginPath(); ctx.arc(ux + d, uy + 13, 3.4, 0, Math.PI * 2); ctx.fill(); });
  }

  function desenharGalinha() {
    var x = galinha.x, y = galinha.y, passo = Math.sin(quadro / 3) * 6;
    ctx.strokeStyle = "#e8dbbf"; ctx.lineWidth = 3;
    if (galinha.y >= CHAO) {
      ctx.beginPath(); ctx.moveTo(x - 4, y + 12); ctx.lineTo(x - 4 + passo, y + 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 6, y + 12); ctx.lineTo(x + 6 - passo, y + 20); ctx.stroke();
    }
    ctx.fillStyle = "#e8dbbf";
    ctx.beginPath(); ctx.ellipse(x, y, 20, 15, 0, 0, Math.PI * 2); ctx.fill(); // corpo
    ctx.beginPath(); ctx.arc(x + 16, y - 13, 10, 0, Math.PI * 2); ctx.fill(); // cabeça
    ctx.fillStyle = "#ff00c8";
    ctx.beginPath(); ctx.arc(x + 13, y - 23, 4, 0, Math.PI * 2); ctx.arc(x + 19, y - 24, 4, 0, Math.PI * 2); ctx.fill(); // crista
    ctx.fillStyle = "#39ff14";
    ctx.beginPath(); ctx.moveTo(x + 25, y - 14); ctx.lineTo(x + 34, y - 10); ctx.lineTo(x + 25, y - 7); ctx.closePath(); ctx.fill(); // bico
    ctx.fillStyle = "#0b0812";
    ctx.fillRect(x + 8, y - 18, 15, 6); // óculos
    ctx.fillRect(x + 2, y - 16, 7, 2);
    ctx.strokeStyle = "#8a00ff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x - 18, y - 4); ctx.quadraticCurveTo(x - 30, y - 16, x - 24, y - 24); ctx.stroke(); // rabo
  }

  function desenhar() {
    desenharFundo();
    feixes.forEach(function (f) {
      var grad = ctx.createLinearGradient(f.x, CHAO - f.h, f.x, CHAO + 16);
      grad.addColorStop(0, "rgba(57,255,20,0.95)"); grad.addColorStop(1, "rgba(57,255,20,0.25)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(f.x + f.w / 2, CHAO - f.h); ctx.lineTo(f.x + f.w, CHAO + 16); ctx.lineTo(f.x, CHAO + 16);
      ctx.closePath(); ctx.fill();
    });
    desenharGalinha();
  }

  function fimDeJogo() {
    jogando = false;
    if (pontos > recorde) {
      recorde = pontos; recordeEl.textContent = recorde;
      try { localStorage.setItem("lost-tokens-galinha-recorde", String(recorde)); } catch (e) {}
      statusEl.textContent = "★ ABDUZIDA! mas com recorde novo: " + pontos + " pontos ★";
    } else {
      statusEl.textContent = "ABDUZIDA com " + pontos + " pontos. Ela volta no próximo vídeo.";
    }
    botao.textContent = "▶ FUGIR DE NOVO";
  }

  function passo() {
    if (!jogando) return;
    quadro++; pontos++;
    if (pontos % 10 === 0) pontosEl.textContent = Math.floor(pontos / 10);
    velocidade = 5 + pontos / 900;
    galinha.vy += 0.85; galinha.y += galinha.vy;
    if (galinha.y > CHAO) { galinha.y = CHAO; galinha.vy = 0; }
    if (--proximo <= 0) {
      feixes.push({ x: W + 10, w: 34 + Math.random() * 22, h: 44 + Math.random() * 42 });
      proximo = 62 + Math.random() * 55 - Math.min(24, pontos / 220);
    }
    feixes.forEach(function (f) { f.x -= velocidade; });
    feixes = feixes.filter(function (f) { return f.x + f.w > -10; });
    for (var i = 0; i < feixes.length; i++) {
      var f = feixes[i];
      var dentroX = galinha.x + 14 > f.x + 6 && galinha.x - 14 < f.x + f.w - 6;
      var dentroY = galinha.y + 12 > CHAO - f.h + 14;
      if (dentroX && dentroY) { desenhar(); fimDeJogo(); return; }
    }
    desenhar();
    requestAnimationFrame(passo);
  }

  function pular() {
    if (!jogando) return;
    if (galinha.y >= CHAO) galinha.vy = -13.5;
  }
  function comecar() {
    pontos = 0; quadro = 0; velocidade = 5; feixes = []; proximo = 80;
    galinha.y = CHAO; galinha.vy = 0;
    pontosEl.textContent = "0"; statusEl.textContent = "";
    jogando = true; botao.textContent = "★ PULAR ★";
    requestAnimationFrame(passo);
  }
  botao.addEventListener("click", function () { jogando ? pular() : comecar(); });
  canvas.addEventListener("pointerdown", function (e) { e.preventDefault(); jogando ? pular() : comecar(); });
  document.addEventListener("keydown", function (e) {
    if (e.code === "Space" && jogando) { e.preventDefault(); pular(); }
  });
  desenhar();
})();
