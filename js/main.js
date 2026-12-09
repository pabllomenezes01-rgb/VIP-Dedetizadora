(function () {
  "use strict";

  var cfg = window.VIP_CONFIG;

  var WHATSAPP_ICON =
    '<svg class="whatsapp-icon" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339-3.9 224.5-26.3 137.1 17.6 49.8 61.5 4.8 159.3 18.7 252.8l-18 65.7c-3.9 14.2 9 27.1 23.2 23.2l65.7-18c93.5 13.9 191.3-31.1 235.2-118.4 43.9-87.4 21.5-201.9-79.9-244.2zM224.1 364.3c-28.5 0-56.4-7.6-80.8-22l-5.8-3.4-38.6 10.6 10.6-38.6-3.4-5.8c-14.4-24.4-22-52.3-22-80.8 0-85.9 69.9-155.8 155.8-155.8s155.8 69.9 155.8 155.8-69.9 155.8-155.8 155.8zm85.6-116.7c-4.7-2.4-27.8-13.7-32.1-15.3-4.3-1.6-7.4-2.4-10.5 2.4-3.1 4.7-12.1 15.3-14.8 18.4-2.7 3.1-5.4 3.5-10.1 1.2-4.7-2.4-19.9-7.3-37.9-23.3-14-12.5-23.4-27.8-26.1-32.5-2.7-4.7-.3-7.3 2-9.7 2.1-2.1 4.7-5.4 7.1-8.1 2.4-2.7 3.1-4.7 4.7-7.8 1.6-3.1.8-5.8-.4-8.1-1.2-2.4-10.5-25.3-14.4-34.7-3.8-9.1-7.7-7.9-10.5-8.1-2.7-.1-5.8-.2-8.9-.2s-8.1 1.2-12.4 5.8c-4.3 4.7-16.3 15.9-16.3 38.8s16.7 45 19 48.1c2.4 3.1 32.8 50.1 79.5 70.3 11.1 4.8 19.7 7.7 26.4 9.9 11.1 3.5 21.2 3 29.2 1.8 8.9-1.3 27.8-11.4 31.7-22.4 3.9-11 3.9-20.5 2.7-22.4-1.2-1.9-4.3-3.1-9-5.4z"/></svg>';
    var WHATSAPP_IMAGE =
      '<img class="whatsapp-image" src="images/bot%C3%A3o%20do%20wpp.jpg" alt="WhatsApp" aria-hidden="true">';

  /* ============================================================
     Ícones de placeholder por serviço (linha, sem aparência de emoji)
     ============================================================ */
  var ICONS = {
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/></svg>',
    rodent:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-4 3-7 7-7 3 0 5 1.5 6 3l3-1-1 3 1 2-3 .5c-.5 2-2.5 3.5-6 3.5-4 0-7-1.9-7-4z"/><circle cx="9" cy="10" r=".6" fill="currentColor"/></svg>',
    wood:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h18M3 12h18M3 16h18"/><path d="M6 8v8M14 8v8"/></svg>',
    droplet:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3-7 6-11z"/></svg>',
    roof:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
    wave:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 9h18"/></svg>',
    bird:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14c3-5 8-7 16-6-2 1-3 2-3 3 0 2 1 3 3 4-2 1-4 1-6 0-1 2-3 3-6 3 1-1 1.5-2 1.5-3-2 0-4-.5-5.5-1z"/></svg>',
    bat:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v6"/><path d="M12 8c-2-3-6-4-9-2 2 1 3 2.5 3 4-2 .5-3 2-3 3 2 0 3.5-.5 4.5-1.5.5 1 1 1.7 1.5 2.5 2-2 2.5-4 3-6z"/><path d="M12 8c2-3 6-4 9-2-2 1-3 2.5-3 4 2 .5 3 2 3 3-2 0-3.5-.5-4.5-1.5-.5 1-1 1.7-1.5 2.5-2-2-2.5-4-3-6z"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    wind:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h11a3 3 0 1 0-3-3"/><path d="M2 13h15a3 3 0 1 1-3 3"/><path d="M4 18h9"/></svg>'
  };

  /* ============================================================
     Serviços — não inventar itens além dos informados
     ============================================================ */
  var SERVICES = [
    {
      title: "Dedetização",
      icon: "shield",
      photo: "images/services/Dedetiza%C3%A7%C3%A3o1.png",
      desc: "Controle de baratas, formigas, pulgas, carrapatos, aranhas, escorpiões e outros insetos em ambientes residenciais e comerciais.",
      lg: true
    },
    {
      title: "Desratização",
      icon: "rodent",
      photo: "images/services/Desratiza%C3%A7%C3%A3o%20.png",
      desc: "Controle de ratos e camundongos com iscas e armadilhas, de forma técnica e segura para o imóvel."
    },
    {
      title: "Descupinização",
      icon: "wood",
      photo: "images/services/Descupiniza%C3%A7%C3%A3o.png",
      desc: "Inspeção e tratamento contra cupins de madeira e subterrâneos, protegendo portas, móveis e estruturas do imóvel."
    },
    {
      title: "Higienização de caixa d'água",
      icon: "droplet",
      photo: "images/services/caixa-agua-2.jpg",
      desc: "Limpeza e higienização profissional de reservatórios de água, removendo sedimentos e resíduos que comprometem a qualidade da água.",
      lg: true
    },
    {
      title: "Lavagem e pintura de telhados",
      icon: "roof",
      photo: "images/services/Telhado.png",
      desc: "Lavagem e pintura profissional para conservação e impermeabilização de telhados."
    },
    {
      title: "Lavagem de toldos e fachadas",
      icon: "wave",
      photo: "images/services/Toldo.png",
      desc: "Limpeza profissional de toldos e fachadas, removendo sujeira, mofo e fungos acumulados."
    },
    {
      title: "Controle de pombos",
      icon: "bird",
      photo: "images/services/Controle%20de%20pombos.png",
      desc: "Instalação de espículas e outras soluções para afastar pombos de telhados, sacadas e fachadas."
    },
    {
      title: "Controle de morcegos",
      icon: "bat",
      photo: "images/services/controle-morcegos.png",
      desc: "Controle técnico da presença de morcegos em telhados e forros, com bloqueio seguro de acessos."
    },
    {
      title: "Limpeza de forros",
      icon: "layers",
      photo: "images/services/Limpeza%20de%20Forro.png",
      desc: "Limpeza profissional de forros residenciais e comerciais, removendo poeira, sujeira e dejetos de pragas."
    },
    {
      title: "Limpeza de exaustores, dutos e coifas",
      icon: "wind",
      photo: "images/services/Exaustor%20.png",
      desc: "Limpeza profissional de coifas, dutos e sistemas de exaustão, removendo gordura acumulada e melhorando a segurança do ambiente.",
      lg: true
    }
  ];

  function whatsappLinkFor(serviceTitle) {
    var msg = serviceTitle
      ? "Olá! Gostaria de solicitar um orçamento para o serviço de " + serviceTitle + "."
      : null;
    return window.buildWhatsAppLink(msg);
  }

  function renderServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid) return;
    var html = SERVICES.map(function (s, i) {
      return (
        '<article class="service-card' +
        (s.lg ? " service-card--lg" : "") +
        '" data-reveal="scale" style="--stagger:' +
        (i % 4) +
        '">' +
        '<div class="photo">' +
        (s.photo
          ? '<img src="' + s.photo + '" alt="' + s.title + '" loading="lazy">'
          : '<div class="photo-placeholder"><span class="photo-placeholder__tag">Foto: ' +
            s.title.toLowerCase() +
            "</span></div>" +
            '<div class="photo-placeholder__icon">' +
            ICONS[s.icon] +
            "</div>") +
        "</div>" +
        '<div class="service-card__body">' +
        '<h3 class="service-card__title">' + s.title + "</h3>" +
        '<p class="service-card__desc">' + s.desc + "</p>" +
        '<a class="service-card__link whatsapp-service-link" target="_blank" rel="noopener" href="' +
        whatsappLinkFor(s.title) +
        '">' +
        WHATSAPP_IMAGE +
        "Solicitar orçamento</a>" +
        "</div>" +
        "</article>"
      );
    }).join("") +
      '<div class="services-note" data-reveal="scale">' +
      '<span class="services-note__eyebrow">Cuidado que se percebe</span>' +
      '<strong>Ambientes protegidos. Mais tranquilidade para viver e trabalhar.</strong>' +
      '<span class="services-note__line"></span>' +
      '<span class="services-note__hint">Soluções pensadas para cada espaço.</span>' +
      "</div>";
    grid.innerHTML = html;
  }

  /* ============================================================
     FAQ
     ============================================================ */
  var FAQ = [
    {
      q: "Como funciona o orçamento?",
      a: "Você entra em contato pelo WhatsApp ou pelo e-mail, explica a necessidade do seu imóvel e nossa equipe organiza o atendimento a partir dessa avaliação inicial."
    },
    {
      q: "Quais tipos de pragas vocês controlam?",
      a: "Atuamos no controle de diversas pragas urbanas, incluindo baratas, formigas, ratos, escorpiões, cupins, mosquitos, aranhas, pombos e morcegos, com soluções adequadas para cada tipo de infestação."
    },
    {
      q: "Vocês atendem empresas?",
      a: "Sim, realizamos atendimento tanto para imóveis residenciais quanto para estabelecimentos comerciais."
    },
    {
      q: "É possível solicitar uma avaliação?",
      a: "Sim. Entre em contato pelo WhatsApp para solicitar uma avaliação da necessidade do seu imóvel."
    },
    {
      q: "Quais ambientes podem receber o serviço?",
      a: "Atendemos ambientes residenciais e comerciais, de acordo com o serviço solicitado."
    },
    {
      q: "Qual região vocês atendem?",
      a: "Atendemos todo o estado do Paraná, com sede em São José dos Pinhais."
    },
    {
      q: "A equipe possui certificações e treinamentos?",
      a: "Sim. Nossa equipe possui os cursos e treinamentos exigidos para a atividade, incluindo as Normas Regulamentadoras aplicáveis (NR-18, NR-33 e NR-35)."
    }
  ];

  function renderFaq() {
    var list = document.getElementById("faqList");
    if (!list) return;
    list.innerHTML = FAQ.map(function (item, i) {
      return (
        '<div class="faq-item" data-index="' +
        i +
        '">' +
        '<button class="faq-item__q" aria-expanded="false">' +
        "<span>" +
        item.q +
        '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>' +
        "</button>" +
        '<div class="faq-item__a"><p>' +
        item.a +
        "</p></div>" +
        "</div>"
      );
    }).join("");

    list.querySelectorAll(".faq-item__q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var answer = item.querySelector(".faq-item__a");
        var isOpen = item.classList.contains("is-open");

        list.querySelectorAll(".faq-item").forEach(function (el) {
          el.classList.remove("is-open");
          el.querySelector(".faq-item__a").style.maxHeight = null;
          el.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("is-open");
          answer.style.maxHeight = answer.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ============================================================
     Footer / config-driven info
     ============================================================ */
  function renderFooterInfo() {
    var contactList = document.getElementById("footerContact");
    if (contactList) {
      var items = [
        cfg.telefoneExibicao ? "Telefone: " + cfg.telefoneExibicao : null,
        cfg.email ? "<span>Email:</span><span class=\"footer-email\">" + cfg.email + "</span>" : null,
        cfg.endereco ? cfg.endereco : null
      ].filter(Boolean);
      contactList.innerHTML = items.map(function (t) {
        return "<li>" + t + "</li>";
      }).join("");
    }

    var region = document.getElementById("footerRegion");
    if (region && cfg.regiaoAtendimento && cfg.regiaoAtendimento.indexOf("PREENCHER") === -1) {
      region.textContent = "Atendimento em " + cfg.regiaoAtendimento;
    }

    var social = document.getElementById("footerSocial");
    if (social) {
      var links = [];
      if (cfg.redesSociais.instagram) {
        links.push(
          '<a href="' +
            cfg.redesSociais.instagram +
            '" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>'
        );
      }
      if (cfg.redesSociais.facebook) {
        links.push(
          '<a href="' +
            cfg.redesSociais.facebook +
            '" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1z"/></svg></a>'
        );
      }
      social.innerHTML = links.join("");
    }

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function wireWhatsappLinks() {
    var link = window.buildWhatsAppLink();
    document.querySelectorAll(".js-whatsapp").forEach(function (el) {
      el.setAttribute("href", link);
      if (!el.querySelector(".whatsapp-image")) {
        el.insertAdjacentHTML("afterbegin", WHATSAPP_IMAGE);
      }
    });
  }

  /* ============================================================
     Header scroll state + mobile nav
     ============================================================ */
  function initHeader() {
    var header = document.getElementById("header");
    var onScroll = function () {
      if (window.scrollY > 24) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var hamburger = document.getElementById("hamburger");
    var mobileNav = document.getElementById("mobileNav");

    function setMobileNavOpen(open) {
      mobileNav.classList.toggle("is-open", open);
      hamburger.classList.toggle("is-active", open);
      hamburger.setAttribute("aria-expanded", open ? "true" : "false");
      hamburger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      document.body.style.overflow = open ? "hidden" : "";
    }

    hamburger.addEventListener("click", function () {
      setMobileNavOpen(!mobileNav.classList.contains("is-open"));
    });

    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMobileNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !mobileNav.classList.contains("is-open")) return;
      setMobileNavOpen(false);
      hamburger.focus();
    });
  }

  /* ============================================================
     Scroll reveal (IntersectionObserver)
     ============================================================ */
  function initReveal() {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var targets = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (t) {
        t.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach(function (t) {
      observer.observe(t);
    });
  }

  /* ============================================================
     Process progress fill on scroll
     ============================================================ */
  function initProcess() {
    var track = document.getElementById("processTrack");
    var fill = document.getElementById("processFill");
    if (!track || !fill) return;
    var steps = track.querySelectorAll(".process-step");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var index = Array.prototype.indexOf.call(steps, entry.target);
            steps.forEach(function (s, i) {
              s.classList.toggle("is-active", i <= index);
            });
            fill.style.width = ((index + 1) / steps.length) * 100 + "%";
          }
        });
      },
      { threshold: 0.6 }
    );
    steps.forEach(function (s) {
      observer.observe(s);
    });
  }

  function initTypingEffect() {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paragraphs = document.querySelectorAll(".process-step p");
    if (!paragraphs.length) return;

    paragraphs.forEach(function (paragraph) {
      var text = paragraph.textContent;
      if (reduceMotion || !("IntersectionObserver" in window)) return;

      paragraph.textContent = "";
      paragraph.classList.add("is-typing");
      var index = 0;
      var timer;
      var observer = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(function () {
          paragraph.textContent = text.slice(0, index + 1);
          index += 1;
          if (index >= text.length) {
            window.clearInterval(timer);
            paragraph.classList.remove("is-typing");
          }
        }, 24);
      }, { threshold: 0.45 });

      observer.observe(paragraph);
    });
  }

  function initHeroInteraction() {
    var hero = document.querySelector(".hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width - 0.5) * -18;
      var y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      hero.style.setProperty("--hero-x", x.toFixed(2) + "px");
      hero.style.setProperty("--hero-y", y.toFixed(2) + "px");
    });

    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--hero-x", "0px");
      hero.style.setProperty("--hero-y", "0px");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderServices();
    renderFaq();
    renderFooterInfo();
    wireWhatsappLinks();
    initHeader();
    initReveal();
    initProcess();
    initTypingEffect();
    initHeroInteraction();
  });
})();
