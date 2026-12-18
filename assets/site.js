// Podemos Ibiapaba — comportamento compartilhado das páginas internas
(function () {
  "use strict";
  var nav = document.getElementById("nav");
  var progresso = document.getElementById("progresso");
  function aoRolar() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle("rolou", y > 40); nav.classList.toggle("capsula", y > 40);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progresso) {
      progresso.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    }
    // desfoque progressivo nas bordas: entra ao rolar, some no fim
    var faixa = function (v) { return Math.max(0, Math.min(1, v)); };
    document.body.style.setProperty("--foco-topo", faixa(y / 220).toFixed(3));
  }
  // indicador da página atual
  var caminho = window.location.pathname;
  var linksNav = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a, .menu-mobile a"));
  var melhor = "";
  linksNav.forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) !== "/") return;
    var casa = href === "/" ? caminho === "/" : caminho.indexOf(href) === 0;
    if (casa && href.length > melhor.length) melhor = href;
  });
  linksNav.forEach(function (a) {
    if (melhor && a.getAttribute("href") === melhor) {
      a.classList.add("ativo"); a.setAttribute("aria-current", "page");
    }
  });
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  var hamb = document.getElementById("hamburguer");
  var menu = document.getElementById("menuMobile");
  if (hamb && menu) {
    function fecharMenu() {
      menu.classList.remove("aberto"); document.body.classList.remove("menu-aberto");
      document.body.style.overflow = "";
      hamb.setAttribute("aria-expanded", "false"); hamb.setAttribute("aria-label", "Abrir menu");
    }
    hamb.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      document.body.classList.toggle("menu-aberto", aberto);
      hamb.setAttribute("aria-expanded", aberto ? "true" : "false");
      hamb.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      document.body.style.overflow = aberto ? "hidden" : "";
      if (aberto) { var primeiro = menu.querySelector("a"); if (primeiro) primeiro.focus({preventScroll:true}); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("aberto")) { fecharMenu(); hamb.focus(); } });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fecharMenu); });
  }

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } });
  }, { threshold: 0.02, rootMargin: "0px 0px 12% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io) io.observe(el); else el.classList.add("visivel");
  });

  // filtros / abas (notícias e projetos)
  document.querySelectorAll("[data-filtros]").forEach(function (grupo) {
    var botoes = grupo.querySelectorAll(".filtro");
    var alvo = document.querySelector(grupo.getAttribute("data-filtros"));
    if (!alvo) return;
    botoes.forEach(function (btn) {
      btn.addEventListener("click", function () {
        botoes.forEach(function (b) { b.classList.remove("ativo"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("ativo"); btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filtro");
        var visiveis = 0;
        alvo.querySelectorAll("[data-categoria]").forEach(function (card) {
          var mostra = f === "todas" || card.getAttribute("data-categoria") === f;
          card.style.display = mostra ? "" : "none";
          if (mostra) { visiveis++; card.classList.add("visivel"); }
        });
        var vazio = alvo.parentElement.querySelector("[data-vazio]");
        if (vazio) vazio.style.display = visiveis ? "none" : "";
      });
    });
  });

  // máscaras CPF e telefone
  function mascara(el, fn) {
    if (!el) return;
    el.addEventListener("input", function () { el.value = fn(el.value); });
  }
  mascara(document.querySelector("[data-mascara-cpf]"), function (v) {
    v = v.replace(/\D/g, "").slice(0, 11);
    return v.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  });
  document.querySelectorAll("[data-mascara-fone]").forEach(function (el) {
    mascara(el, function (v) {
      v = v.replace(/\D/g, "").slice(0, 11);
      if (v.length > 6) return "(" + v.slice(0, 2) + ") " + v.slice(2, 7) + "-" + v.slice(7);
      if (v.length > 2) return "(" + v.slice(0, 2) + ") " + v.slice(2);
      return v;
    });
  });

  // Ideia da População: tentativa real de envio ao sistema atual (Django do
  // site antigo), com os nomes de campo exatos dele. Cross-origin sem token
  // CSRF tende a ser rejeitado (403/CORS) até existir proxy/backend próprio;
  // por isso qualquer falha mostra aviso honesto e preserva os dados, e só
  // uma resposta 2xx de verdade é tratada como envio concluído.
  var formIdeia = document.getElementById("formIdeia");
  if (formIdeia) {
    formIdeia.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var aviso = formIdeia.querySelector(".form-aviso");
      function mostrar(texto) {
        if (!aviso) return;
        aviso.textContent = texto;
        aviso.classList.add("mostra");
        aviso.focus && aviso.focus();
      }
      if (!formIdeia.checkValidity()) { formIdeia.reportValidity(); return; }
      var limites = [["arquivo_pdf", 10], ["foto", 5]];
      for (var i = 0; i < limites.length; i++) {
        var campo = formIdeia.elements[limites[i][0]];
        if (campo && campo.files && campo.files[0] && campo.files[0].size > limites[i][1] * 1024 * 1024) {
          mostrar("O arquivo em “" + (limites[i][0] === "arquivo_pdf" ? "Projeto em PDF" : "Anexar Foto") +
            "” passa do limite de " + limites[i][1] + "MB. Sua ideia ainda não foi enviada — troque o arquivo e tente de novo.");
          campo.focus();
          return;
        }
      }
      var botao = formIdeia.querySelector("button[type=submit]");
      var rotulo = botao ? botao.textContent : "";
      if (botao) { botao.disabled = true; botao.textContent = "Enviando…"; }
      var dados = new FormData(formIdeia);
      ["arquivo_pdf", "foto"].forEach(function (nome) {
        var f = dados.get(nome);
        if (f && !f.size && !f.name) dados.delete(nome);
      });
      fetch(formIdeia.action, { method: "POST", body: dados, credentials: "omit" })
        .then(function (resp) {
          if (resp.ok) {
            formIdeia.reset();
            mostrar("Ideia enviada com sucesso! Nossa equipe entrará em contato para mais detalhes. Obrigado por participar.");
          } else {
            mostrar("Não conseguimos enviar agora (o sistema respondeu " + resp.status + "). Sua ideia ainda NÃO foi enviada — seus dados continuam preenchidos aqui. Tente novamente em breve ou fale com a equipe do Podemos Ibiapaba.");
          }
        })
        .catch(function () {
          mostrar("Não conseguimos enviar agora: o envio online ainda está sendo conectado ao novo site. Sua ideia ainda NÃO foi enviada — seus dados continuam preenchidos aqui. Tente novamente em breve ou fale com a equipe do Podemos Ibiapaba.");
        })
        .then(function () {
          if (botao) { botao.disabled = false; botao.textContent = rotulo; }
        });
    });
  }

  // filiação em 2 etapas
  var formFil = document.getElementById("formFiliacao");
  if (formFil) {
    var etapa1 = document.getElementById("etapa1"), etapa2 = document.getElementById("etapa2");
    var rotulo = document.getElementById("etapaRotulo"), barra = document.getElementById("etapaBarra");
    function mostrar(n) {
      etapa1.hidden = n !== 1; etapa2.hidden = n !== 2;
      rotulo.textContent = n === 1 ? "Etapa 1 de 2 — Dados Pessoais" : "Etapa 2 de 2 — Dados Eleitorais";
      barra.style.width = n === 1 ? "50%" : "100%";
      var primeiro = (n === 1 ? etapa1 : etapa2).querySelector("input,select,textarea");
      if (primeiro) primeiro.focus({ preventScroll: true });
      formFil.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    document.getElementById("btnProxima").addEventListener("click", function () {
      var ok = true;
      etapa1.querySelectorAll("[required]").forEach(function (c) { if (!c.checkValidity()) ok = false; });
      if (!ok) { formFil.reportValidity(); return; }
      mostrar(2);
    });
    document.getElementById("btnVoltar").addEventListener("click", function () { mostrar(1); });
  }
})();
