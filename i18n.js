(() => {
  const STORAGE_KEY = "rolando-site-lang";
  const SUPPORTED_LANGS = new Set(["pt", "en"]);

  const TRANSLATIONS = {
    pt: {
      "nav.main": "Navegação principal",
      "nav.mobile": "Navegação móvel",
      "nav.menuButton": "Menu de navegação",
      "nav.about": "Sobre",
      "nav.research": "Investigação",
      "nav.projects": "Projetos",
      "nav.publications": "Publicações",
      "nav.links": "Ligações",
      "lang.label": "Selecionar idioma",
      "footer.top": "Voltar ao início ↑",

      "home.title": "Rolando Miragaia — Professor e Investigador",
      "home.description":
        "Rolando Lúcio Germano Miragaia, Professor Auxiliar na Universidade de Leiria e Oeste e investigador em inteligência artificial.",
      "hero.eyebrow": "Professor Auxiliar · Investigador",
      "hero.summary":
        "Inteligência artificial, aprendizagem automática e computação evolutiva.",
      "hero.affiliation":
        'Universidade de Leiria e Oeste <span aria-hidden="true">·</span> Portugal',
      "hero.cta": "Conheça o meu percurso",
      "hero.portraitAlt": "Fotografia de Rolando Lúcio Germano Miragaia",

      "about.eyebrow": "Perfil",
      "about.title": "Sobre mim",
      "about.p1":
        "Sou Professor Auxiliar na Universidade de Leiria e Oeste e investigador no Centro de Investigação em Informática e Comunicações (CIIC). A minha investigação explora métodos de inteligência artificial aplicados a problemas de áreas como música, visão por computador e análise de imagem.",
      "about.p2":
        "Sou doutorado, <em>cum laude</em>, em Tecnologias Aeroespaciais — Informática, numa formação conjunta da Universidade de Vigo e da Universidade da Extremadura. A minha tese estudou sistemas multi-classificador evolutivos para estimar múltiplas notas em música para piano, recorrendo a Programação Genética Cartesiana. Obtive também o mestrado em Tecnologias de Informação pela Universidade da Extremadura e a licenciatura em Engenharia Electrotécnica e de Computadores pelo Instituto Superior Técnico.",

      "research.eyebrow": "Interesses científicos",
      "research.title": "Áreas de investigação",
      "research.t1": "Inteligência artificial",
      "research.t2": "Aprendizagem automática e profunda",
      "research.t3": "Computação e algoritmos evolutivos",
      "research.t4": "Programação Genética Cartesiana",
      "research.t5": "Visão por computador",
      "research.t6": "Processamento de sinal",
      "research.t7": "Transcrição automática de música",
      "research.t8": "Gémeos digitais e análise de imagem com UAV",
      "research.projectsLink":
        'Ver projetos de investigação <span aria-hidden="true">→</span>',

      "affiliations.eyebrow": "Atividade",
      "affiliations.title": "Instituições",
      "affiliations.ulo.name": "Universidade de Leiria e Oeste",
      "affiliations.ulo.role":
        "Professor Auxiliar · Departamento de Engenharia Informática",
      "affiliations.ulo.link":
        'Visitar a universidade <span aria-hidden="true">↗</span>',
      "affiliations.ciic.role":
        "Centro de Investigação em Informática e Comunicações",
      "affiliations.ciic.link":
        'Visitar o centro <span aria-hidden="true">↗</span>',
      "affiliations.gea.name": "GEA · Universidad de Extremadura",
      "affiliations.gea.role":
        "Colaboração em investigação em evolução artificial",
      "affiliations.gea.link":
        'Visitar o grupo <span aria-hidden="true">↗</span>',

      "publications.eyebrow": "Produção científica",
      "publications.title": "Publicações",
      "publications.thesis":
        "Tese de doutoramento, Universidad de Extremadura · 2022",
      "publications.dea":
        "Dissertação de mestrado (DEA), Universidad de Extremadura · 2008",
      "publications.more":
        'Ver o perfil completo no Google Scholar <span aria-hidden="true">↗</span>',

      "links.eyebrow": "Mais informação",
      "links.title": "Ligações",
      "links.scholar":
        'Perfil Google Scholar e publicações <span aria-hidden="true">↗</span>',
      "links.email": 'E-mail <span aria-hidden="true">↗</span>',

      "projects.title": "Projetos — Rolando Miragaia",
      "projects.description":
        "Projetos de investigação e desenvolvimento de Rolando Lúcio Germano Miragaia.",
      "projects.hero.eyebrow": "Investigação &amp; Desenvolvimento",
      "projects.hero.title": "Projetos",
      "projects.hero.summary":
        "Projetos de investigação científica e desenvolvimento tecnológico em inteligência artificial, aprendizagem automática, computação evolutiva, visão por computador e sistemas inteligentes.",
      "projects.hero.back": "← Voltar à página principal",
      "projects.hero.stats": "13 projetos · 3 em curso · 10 concluídos",
      "projects.ongoing.eyebrow": "Atividade atual",
      "projects.ongoing.title": "Projetos em curso",
      "projects.completed.eyebrow": "Histórico",
      "projects.completed.title": "Projetos concluídos",
      "projects.status.active": "Em curso",
      "projects.status.done": "Concluído",
      "projects.period.202304Done": "Início: 2023/04",
      "projects.label.reference": "Referência:",
      "projects.label.role": "Função:",
      "projects.label.institution": "Instituição:",
      "projects.label.institutions": "Instituições:",
      "projects.label.funding": "Financiamento:",
      "projects.role.researcher": "Investigador",
      "projects.role.copi": "Co-Investigador Responsável (Co-IR)",
      "projects.inst.ipleiria": "Instituto Politécnico de Leiria, Portugal",
      "projects.inst.ipleiriaCiic":
        "Instituto Politécnico de Leiria — CIIC, Portugal",
      "projects.inst.ipleiriaInesc":
        "Instituto Politécnico de Leiria; INESC TEC, Portugal",
      "projects.inst.unexUgr":
        "Universidad de Extremadura; Universidad de Granada, Espanha",
      "projects.fund.fct": "Fundação para a Ciência e a Tecnologia (FCT)",
      "projects.fund.mcin": "España Ministerio de Ciencia e Innovación",
      "projects.fund.compete":
        "Autoridade de Gestão do Programa Operacional Competitividade e Internacionalização",
      "projects.fund.centro2030":
        "Comissão de Coordenação e Desenvolvimento Regional do Centro (CENTRO 2030 / FEDER)",
      "projects.fund.feder":
        "Fundo Europeu de Desenvolvimento Regional (FEDER)",
      "projects.ref.smartfarm": "Projeto n.º 46078 - Mobilizador",
      "projects.more":
        'Ver o perfil completo no Ciência Vitae <span aria-hidden="true">↗</span>',
    },

    en: {
      "nav.main": "Primary navigation",
      "nav.mobile": "Mobile navigation",
      "nav.menuButton": "Navigation menu",
      "nav.about": "About",
      "nav.research": "Research",
      "nav.projects": "Projects",
      "nav.publications": "Publications",
      "nav.links": "Links",
      "lang.label": "Select language",
      "footer.top": "Back to top ↑",

      "home.title": "Rolando Miragaia — Professor and Researcher",
      "home.description":
        "Rolando Lúcio Germano Miragaia, Assistant Professor at the University of Leiria and Oeste and researcher in artificial intelligence.",
      "hero.eyebrow": "Assistant Professor · Researcher",
      "hero.summary":
        "Artificial intelligence, machine learning, and evolutionary computation.",
      "hero.affiliation":
        'University of Leiria and Oeste <span aria-hidden="true">·</span> Portugal',
      "hero.cta": "Learn about my background",
      "hero.portraitAlt": "Portrait of Rolando Lúcio Germano Miragaia",

      "about.eyebrow": "Profile",
      "about.title": "About me",
      "about.p1":
        "I am an Assistant Professor at the University of Leiria and Oeste and a researcher at the Computer Science and Communication Research Centre (CIIC). My research explores artificial intelligence methods applied to problems in areas such as music, computer vision, and image analysis.",
      "about.p2":
        "I hold a PhD, <em>cum laude</em>, in Aerospace Technologies — Computer Science, awarded jointly by the University of Vigo and the University of Extremadura. My thesis investigated evolutionary multi-classifier systems for multi-pitch estimation in piano music using Cartesian Genetic Programming. I also hold an MSc in Information Technologies from the University of Extremadura and a degree in Electrical and Computer Engineering from Instituto Superior Técnico.",

      "research.eyebrow": "Scientific interests",
      "research.title": "Research areas",
      "research.t1": "Artificial intelligence",
      "research.t2": "Machine learning and deep learning",
      "research.t3": "Evolutionary computation and algorithms",
      "research.t4": "Cartesian Genetic Programming",
      "research.t5": "Computer vision",
      "research.t6": "Signal processing",
      "research.t7": "Automatic music transcription",
      "research.t8": "Digital twins and UAV image analysis",
      "research.projectsLink":
        'View research projects <span aria-hidden="true">→</span>',

      "affiliations.eyebrow": "Activity",
      "affiliations.title": "Affiliations",
      "affiliations.ulo.name": "University of Leiria and Oeste",
      "affiliations.ulo.role":
        "Assistant Professor · Department of Computer Engineering",
      "affiliations.ulo.link":
        'Visit the university <span aria-hidden="true">↗</span>',
      "affiliations.ciic.role":
        "Computer Science and Communication Research Centre",
      "affiliations.ciic.link":
        'Visit the centre <span aria-hidden="true">↗</span>',
      "affiliations.gea.name": "GEA · University of Extremadura",
      "affiliations.gea.role":
        "Research collaboration in artificial evolution",
      "affiliations.gea.link":
        'Visit the group <span aria-hidden="true">↗</span>',

      "publications.eyebrow": "Scientific output",
      "publications.title": "Publications",
      "publications.thesis": "PhD thesis, University of Extremadura · 2022",
      "publications.dea": "MSc / DEA thesis, University of Extremadura · 2008",
      "publications.more":
        'View full profile on Google Scholar <span aria-hidden="true">↗</span>',

      "links.eyebrow": "More information",
      "links.title": "Links",
      "links.scholar":
        'Google Scholar profile and publications <span aria-hidden="true">↗</span>',
      "links.email": 'Email <span aria-hidden="true">↗</span>',

      "projects.title": "Projects — Rolando Miragaia",
      "projects.description":
        "Research and development projects of Rolando Lúcio Germano Miragaia.",
      "projects.hero.eyebrow": "Research &amp; Development",
      "projects.hero.title": "Projects",
      "projects.hero.summary":
        "Scientific research and technological development projects in artificial intelligence, machine learning, evolutionary computation, computer vision, and intelligent systems.",
      "projects.hero.back": "← Back to home page",
      "projects.hero.stats": "13 projects · 3 ongoing · 10 completed",
      "projects.ongoing.eyebrow": "Current activity",
      "projects.ongoing.title": "Ongoing projects",
      "projects.completed.eyebrow": "Track record",
      "projects.completed.title": "Completed projects",
      "projects.status.active": "Ongoing",
      "projects.status.done": "Completed",
      "projects.period.202304Done": "Started: 2023/04",
      "projects.label.reference": "Reference:",
      "projects.label.role": "Role:",
      "projects.label.institution": "Institution:",
      "projects.label.institutions": "Institutions:",
      "projects.label.funding": "Funding:",
      "projects.role.researcher": "Researcher",
      "projects.role.copi": "Co-Principal Investigator (Co-PI)",
      "projects.inst.ipleiria": "Polytechnic University of Leiria, Portugal",
      "projects.inst.ipleiriaCiic":
        "Polytechnic University of Leiria — CIIC, Portugal",
      "projects.inst.ipleiriaInesc":
        "Polytechnic University of Leiria; INESC TEC, Portugal",
      "projects.inst.unexUgr":
        "University of Extremadura; University of Granada, Spain",
      "projects.fund.fct": "Foundation for Science and Technology (FCT)",
      "projects.fund.mcin": "Spanish Ministry of Science and Innovation",
      "projects.fund.compete":
        "Competitiveness and Internationalization Operational Programme (COMPETE 2020)",
      "projects.fund.centro2030":
        "Regional Coordination and Development Commission of the Centre (CENTRO 2030 / ERDF)",
      "projects.fund.feder": "European Regional Development Fund (ERDF)",
      "projects.ref.smartfarm": "Project No. 46078 — Mobilizing",
      "projects.more":
        'View full profile on Ciência Vitae <span aria-hidden="true">↗</span>',
    },
  };

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.has(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors (e.g. restricted browsing contexts).
    }
    return null;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors.
    }
  }

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED_LANGS.has(paramLang)) {
      return paramLang;
    }
    return getSavedLang() || "pt";
  }

  function applyLanguage(lang, { persist = false, syncUrl = false } = {}) {
    const target = SUPPORTED_LANGS.has(lang) ? lang : "pt";
    const dict = TRANSLATIONS[target];

    document.documentElement.lang = target;

    const page = document.body.dataset.page || "home";
    const titleKey = `${page}.title`;
    const descKey = `${page}.description`;
    if (dict[titleKey]) {
      document.title = dict[titleKey];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict[descKey]) {
      metaDesc.setAttribute("content", dict[descKey]);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    const scholarLang = target === "en" ? "en" : "pt-PT";
    document.querySelectorAll("[data-scholar-profile]").forEach((el) => {
      el.setAttribute(
        "href",
        `https://scholar.google.com/citations?user=_BrgOuYAAAAJ&hl=${scholarLang}`
      );
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === target;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (persist) {
      saveLang(target);
    }

    if (syncUrl && window.history && typeof window.history.replaceState === "function") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", target);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore URL rewrite errors on restricted schemes.
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = getInitialLang();
    applyLanguage(initial, { persist: false, syncUrl: false });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang-btn");
        if (chosen) {
          applyLanguage(chosen, { persist: true, syncUrl: true });
        }
      });
    });
  });
})();
