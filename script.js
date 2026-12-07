/* Barbearia Dom Bigode — comportamento básico (sem animações; elas ficam com o Animador) */
(function () {
  "use strict";

  /* ---------- Menu do celular ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ---------- Aberto agora? (horário de Belo Horizonte) ---------- */
  // 0 = domingo ... 6 = sábado; [abre, fecha] em horas
  var HOURS = {
    0: null,
    1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20],
    6: [8, 18]
  };
  var DAY_NAMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

  function nowInBH() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Sao_Paulo",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var hour = parseInt(map.hour, 10) % 24;
      return { day: days[map.weekday], time: hour + parseInt(map.minute, 10) / 60 };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), time: d.getHours() + d.getMinutes() / 60 };
    }
  }

  function nextOpening(day) {
    for (var i = 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (HOURS[d]) {
        var label = i === 1 ? "amanhã" : DAY_NAMES[d];
        return label + " às " + HOURS[d][0] + "h";
      }
    }
    return "";
  }

  var status = document.querySelector("[data-status]");
  var statusText = document.querySelector("[data-status-text]");

  if (status && statusText) {
    var now = nowInBH();
    var today = HOURS[now.day];
    if (today && now.time >= today[0] && now.time < today[1]) {
      status.classList.add("is-open");
      statusText.textContent = "Aberto agora · até " + today[1] + "h";
    } else if (today && now.time < today[0]) {
      statusText.textContent = "Fechado agora · abre hoje às " + today[0] + "h";
    } else {
      statusText.textContent = "Fechado agora · abre " + nextOpening(now.day);
    }
  }

  /* ---------- Ano no rodapé ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  /* =========================================================
     Animações (GSAP + ScrollTrigger)
     - Só transform e opacity.
     - Se o GSAP não carregar ou o usuário pedir menos movimento,
       nada é escondido: o conteúdo fica como está no HTML.
     ========================================================= */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      var EASE = "power3.out";
      var clear = "transform,opacity";

      /* ----- Topo: entrada (animação de impacto da página) ----- */
      var title = document.querySelector(".hero-title");
      var lines = [];
      if (title) {
        var parts = title.innerHTML.split(/<br\s*\/?>/i);
        title.innerHTML = "";
        parts.forEach(function (html) {
          var mask = document.createElement("span");
          mask.style.cssText = "display:block;overflow:hidden;padding-block:0.06em;margin-block:-0.06em;";
          var line = document.createElement("span");
          line.style.display = "block";
          line.innerHTML = html;
          mask.appendChild(line);
          title.appendChild(mask);
          lines.push(line);
        });
      }

      var hero = gsap.timeline({ defaults: { ease: EASE } });
      hero.fromTo(".hero-photo", { scale: 1.2 }, { scale: 1.1, duration: 2.2, ease: "power2.out" }, 0);
      hero.from(".status", { opacity: 0, y: 16, duration: 0.5 }, 0.15);
      if (lines.length) hero.from(lines, { yPercent: 110, duration: 0.9, stagger: 0.14, ease: "power4.out" }, 0.25);
      hero.from(".hero-lead", { opacity: 0, y: 20, duration: 0.6 }, 0.75);
      hero.from(".hero-actions .btn", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, 0.9);
      hero.from(".hero-address", { opacity: 0, y: 12, duration: 0.5 }, 1.1);
      hero.from(".site-header .brand, .site-header .header-cta", { opacity: 0, y: -12, duration: 0.5, stagger: 0.1 }, 0.1);
      hero.from(".mobile-cta", { yPercent: 100, duration: 0.5 }, 1.3);

      // Foto do topo desce devagar ao rolar
      gsap.to(".hero-photo", {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });

      /* ----- Revelações ao rolar ----- */
      function reveal(selector, vars) {
        var targets = gsap.utils.toArray(selector);
        if (!targets.length) return;
        var from = Object.assign({ opacity: 0, y: 28 }, vars && vars.from);
        var to = Object.assign({ opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.08, clearProps: clear }, vars && vars.to);
        gsap.set(targets, from);
        ScrollTrigger.batch(targets, {
          start: "top 88%",
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, Object.assign({ overwrite: true }, to));
            if (vars && vars.after) vars.after(batch);
          }
        });
      }

      // Títulos e textos de cada seção
      reveal(".section .eyebrow, .section-title, .section-lead, .services-note, .steps-hours, .about-text > p:not(.eyebrow)");
      // Serviços: linhas do cardápio entram uma a uma
      reveal(".menu-item", { from: { y: 36 }, to: { duration: 0.6, stagger: 0.1 } });
      // Como agendar
      reveal(".step", {
        from: { y: 44 },
        to: { duration: 0.7, stagger: 0.14 },
        after: function (batch) {
          batch.forEach(function (step, i) {
            var num = step.querySelector(".step-num");
            if (num) gsap.fromTo(num, { scale: 0.6, transformOrigin: "left bottom" }, { scale: 1, duration: 0.7, delay: i * 0.14 + 0.1, ease: "back.out(1.6)", clearProps: "transform" });
          });
        }
      });
      reveal(".steps-cta .btn", { to: { duration: 0.5 } });
      // Galeria: cada foto sobe e a imagem assenta de uma escala maior
      reveal(".gallery-item", {
        from: { y: 48 },
        to: { duration: 0.8, stagger: 0.12 },
        after: function (batch) {
          batch.forEach(function (item, i) {
            var img = item.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.2, delay: i * 0.12, ease: "power2.out", clearProps: "transform" });
          });
        }
      });
      // Sobre
      reveal(".about-photo", {
        from: { y: 0, x: -32 },
        to: { x: 0, duration: 0.8 },
        after: function (batch) {
          batch.forEach(function (fig) {
            var img = fig.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.2, ease: "power2.out", clearProps: "transform" });
          });
        }
      });
      reveal(".about-points li", { from: { y: 0, x: -20 }, to: { x: 0, duration: 0.5, stagger: 0.1 } });
      // Onde fica
      reveal(".info-box, .location-info .btn", { to: { duration: 0.6, stagger: 0.1 } });
      reveal(".map-frame", { from: { y: 36 }, to: { duration: 0.8 } });
      // Rodapé
      reveal(".footer-grid > *", { from: { y: 20 }, to: { duration: 0.5, stagger: 0.1 } });

      // Foto da seção de serviços (computador)
      var sPhoto = document.querySelector(".services-photo");
      if (sPhoto) {
        gsap.from(sPhoto, {
          opacity: 0, y: 36, duration: 0.8, ease: EASE, clearProps: clear,
          scrollTrigger: { trigger: sPhoto, start: "top 90%", once: true }
        });
      }

      /* ----- Detalhe marcante: a placa mostarda do bar é "descoberta" ----- */
      var strip = document.querySelector(".bar-strip");
      if (strip) {
        var cover = document.createElement("span");
        cover.setAttribute("aria-hidden", "true");
        cover.style.cssText = "position:absolute;inset:0;z-index:2;background:#14110F;transform-origin:100% 50%;pointer-events:none;";
        strip.appendChild(cover);
        var items = strip.querySelectorAll(".bar-strip-title, .bar-strip-list li");
        gsap.set(items, { opacity: 0, x: -24 });
        var stripTl = gsap.timeline({
          defaults: { ease: EASE },
          scrollTrigger: { trigger: strip, start: "top 85%", once: true }
        });
        stripTl
          .to(cover, { scaleX: 0, duration: 0.9, ease: "power3.inOut" })
          .to(items, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, clearProps: clear }, "-=0.35")
          .add(function () { cover.remove(); });
      }

      // Recalcula posições depois que fontes e imagens assentam
      window.addEventListener("load", function () { ScrollTrigger.refresh(); });

      return function () { /* matchMedia desfaz as animações ao mudar a preferência */ };
    });
  }

  // Os scripts do GSAP carregam antes (defer, em ordem); se faltarem, initMotion não faz nada
  initMotion();
})();
