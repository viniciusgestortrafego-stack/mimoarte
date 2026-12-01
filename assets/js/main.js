(function () {
  "use strict";

  var WHATS = "5511953792104";

  function wa(msg) {
    return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg);
  }

  function preco(v) {
    if (v === null || v === undefined || v === "") return "R$ —";
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ICON_FOTO =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 38s-13-8.2-13-17.2A7.3 7.3 0 0 1 24 16a7.3 7.3 0 0 1 13 4.8C37 29.8 24 38 24 38z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M17 12c2-3 5-4 7-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

  function media(foto, alt, label) {
    if (foto) {
      return '<img src="' + esc(foto) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">';
    }
    return (
      '<div class="ph" role="img" aria-label="' + esc(alt) + ' (foto em breve)">' +
      ICON_FOTO +
      "<span>" + esc(label || "Foto do produto") + "</span></div>"
    );
  }

  /* ---------- Faixa de fotos do hero ---------- */
  var faixa = document.getElementById("faixa-fotos");
  if (faixa && window.FAIXA_FOTOS) {
    faixa.innerHTML = window.FAIXA_FOTOS.map(function (f) {
      return '<figure class="faixa__item">' + media(f.foto, f.alt, f.alt) + "</figure>";
    }).join("");
  }

  /* ---------- Portfólios ---------- */
  var port = document.getElementById("lista-portfolios");
  if (port && window.PORTFOLIOS) {
    port.innerHTML = window.PORTFOLIOS.map(function (p, i) {
      var n = String(i + 1).padStart(2, "0");
      return (
        '<article class="portfolio reveal' + (i % 2 ? " portfolio--inv" : "") + '" id="portfolio-' + esc(p.id) + '">' +
          '<div class="portfolio__texto">' +
            '<span class="portfolio__num">' + n + "</span>" +
            '<span class="portfolio__chamada">' + esc(p.chamada) + "</span>" +
            '<h3 class="portfolio__nome">' + esc(p.nome) + "</h3>" +
            '<a class="portfolio__pdf" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 14h6M10 17h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
              "Ver portfólio em PDF <span aria-hidden=\"true\">→</span></a>" +
            '<p class="portfolio__desc">' + esc(p.descricao) + "</p>" +
            '<a class="link-sutil" href="' + wa("Olá! Quero um orçamento do portfólio " + p.nome + ".") + '" target="_blank" rel="noopener">Pedir orçamento deste portfólio</a>' +
          "</div>" +
          '<div class="portfolio__destaque">' +
            '<div class="portfolio__foto">' + media(p.foto, p.produto, "Foto do produto destaque") + "</div>" +
            '<div class="preco-selo">' +
              '<span class="preco-selo__produto">' + esc(p.produto) + "</span>" +
              '<span class="preco-selo__label">a partir de</span>' +
              '<strong class="preco-selo__valor">' + preco(p.aPartirDe) + "</strong>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- Produtos em destaque ---------- */
  var prod = document.getElementById("grade-produtos");
  if (prod && window.PRODUTOS) {
    prod.innerHTML = window.PRODUTOS.map(function (p) {
      return (
        '<article class="produto reveal">' +
          '<div class="produto__foto">' + media(p.foto, p.nome, p.nome) +
            (p.selo ? '<span class="produto__selo">' + esc(p.selo) + "</span>" : "") +
          "</div>" +
          '<h3 class="produto__nome">' + esc(p.nome) + "</h3>" +
          '<p class="produto__preco"><span>a partir de</span> <strong>' + preco(p.aPartirDe) + "</strong></p>" +
          '<a class="btn btn--mini" href="' + wa("Olá! Quero um orçamento de: " + p.nome + ".") + '" target="_blank" rel="noopener">Pedir orçamento</a>' +
        "</article>"
      );
    }).join("");
  }

  /* ---------- Links de WhatsApp genéricos ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-wa") || "Olá! Vim pelo site e quero um orçamento.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Menu mobile ---------- */
  var btn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("menu-aberto", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        btn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-aberto");
      }
    });
  }

  /* ---------- Cabeçalho ao rolar ---------- */
  var header = document.querySelector(".topo");
  function onScroll() {
    if (header) header.classList.toggle("topo--rolado", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Revelar ao rolar ---------- */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visivel");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("visivel"); });
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
