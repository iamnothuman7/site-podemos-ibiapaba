// Podemos Ibiapaba — transição rápida entre páginas internas.
// Overlay na identidade do site ao clicar em link interno; some assim
// que a nova página está pronta. Nunca intercepta link externo,
// âncora, ctrl/cmd+clique ou botão do meio; sem JS, navegação normal.
(function () {
  "use strict";
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CHAVE = "podemos-transicao";

  var overlay = document.createElement("div");
  overlay.className = "transicao";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML =
    '<div class="transicao-centro">' +
      '<img class="transicao-icone" src="/assets/favicon.svg?v=20261218-4" alt="">' +
      '<div class="transicao-nome">podemos<small>MUDAR O BRASIL</small></div>' +
      '<div class="transicao-trilho"><span class="transicao-barra"></span></div>' +
    "</div>";
  document.body.appendChild(overlay);

  var escondido = true;
  function mostrar() {
    escondido = false;
    overlay.classList.add("ativa");
  }
  function esconder() {
    if (escondido) return;
    escondido = true;
    overlay.classList.remove("ativa");
    overlay.classList.add("saindo");
    setTimeout(function () { overlay.classList.remove("saindo"); }, 320);
  }

  // chegada: se viemos de um clique interno, o overlay já nasce visível
  // e sai no primeiro frame pronto — teto curto, sem segurar conteúdo.
  var veioDeClique = false;
  try {
    veioDeClique = sessionStorage.getItem(CHAVE) === "1";
    sessionStorage.removeItem(CHAVE);
  } catch (e) { /* sem sessionStorage, segue normal */ }
  if (veioDeClique && !reduzido) {
    overlay.classList.add("ativa", "sem-transicao");
    escondido = false;
    document.documentElement.classList.add("transicao-entrada");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.remove("sem-transicao");
        esconder();
      });
    });
    setTimeout(esconder, 900); // segurança: nunca travar no loading
  }
  // voltar pelo histórico (bfcache): garante overlay escondido
  window.addEventListener("pageshow", function (ev) {
    if (ev.persisted) esconder();
  });

  if (reduzido) return; // sem animação: navegação direta

  function linkInterno(a) {
    if (!a || !a.href) return null;
    if (a.target && a.target !== "_self") return null;
    if (a.hasAttribute("download")) return null;
    var url;
    try { url = new URL(a.href, window.location.href); } catch (e) { return null; }
    if (url.origin !== window.location.origin) return null; // externo: filiação, Instagram…
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      return null; // âncora ou a própria página
    }
    return url;
  }

  // pré-busca ao passar o mouse/tocar: a página seguinte chega mais rápido
  var prebuscados = {};
  function prebuscar(url) {
    if (prebuscados[url.href]) return;
    prebuscados[url.href] = true;
    var l = document.createElement("link");
    l.rel = "prefetch";
    l.href = url.href;
    document.head.appendChild(l);
  }
  document.addEventListener("mouseover", function (ev) {
    var url = linkInterno(ev.target.closest && ev.target.closest("a"));
    if (url) prebuscar(url);
  }, { passive: true });
  document.addEventListener("touchstart", function (ev) {
    var url = linkInterno(ev.target.closest && ev.target.closest("a"));
    if (url) prebuscar(url);
  }, { passive: true });

  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var url = linkInterno(ev.target.closest && ev.target.closest("a"));
    if (!url) return;
    ev.preventDefault();
    try { sessionStorage.setItem(CHAVE, "1"); } catch (e) { /* segue sem flag */ }
    mostrar();
    // um respiro curto para o overlay pintar; a página nova assume daí
    setTimeout(function () { window.location.href = url.href; }, 150);
    setTimeout(esconder, 2500); // se a navegação falhar, não fica preso
  });

  // offline básico: página "sem conexão" quando a navegação falha
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
})();
