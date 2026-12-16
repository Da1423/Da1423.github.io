(function () {
  var S = window.SITE;
  var params = new URLSearchParams(location.search);

  function stored() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }
  function store(v) {
    try { localStorage.setItem("lang", v); } catch (e) {}
  }

  var lang = params.get("lang") || stored() || "en";
  if (!S.ui[lang]) lang = "en";

  function t(key) { return (S.ui[lang] && S.ui[lang][key]) || S.ui.en[key] || ""; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function shot(img, alt) {
    if (img.src) {
      var i = el("img", "shot");
      i.src = img.src;
      i.alt = alt;
      i.loading = "lazy";
      return i;
    }
    var p = el("div", "shot placeholder");
    p.setAttribute("role", "img");
    p.setAttribute("aria-label", alt);
    p.appendChild(el("span", null, t("img.missing")));
    var f = el("code", null, img.file);
    f.dir = "ltr";
    p.appendChild(f);
    return p;
  }

  function shown() { return S.projects.filter(function (p) { return !p.hidden; }); }
  function cases() { return shown().filter(function (p) { return p.caseStudy !== false; }); }

  function kindLabel(kind) {
    if (kind === "code") return t("skills.code");
    if (kind === "both") return t("skills.design") + " + " + t("skills.code");
    return t("skills.design");
  }

  function tagList(tags) {
    var ul = el("ul", "tags");
    ul.dir = "ltr";
    (tags || []).forEach(function (x) { ul.appendChild(el("li", null, x)); });
    return ul;
  }

  function linkEls(links) {
    return (links || []).map(function (l) {
      var n = el("a", "ext", t("link." + l.type));
      n.href = l.url; n.target = "_blank"; n.rel = "noopener";
      return n;
    });
  }

  function caseHref(id) { return "case.html?p=" + encodeURIComponent(id) + "&lang=" + lang; }

  function applyText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = t(n.getAttribute("data-i18n"));
      if (v) n.textContent = v;
    });
    document.querySelectorAll("[data-link]").forEach(function (n) {
      var k = n.getAttribute("data-link");
      n.href = k === "email" ? "mailto:" + S.links.email : S.links[k];
    });
    if (!document.body.classList.contains("case-page")) document.title = t("meta.title");
    document.querySelectorAll('a[href^="index.html"]').forEach(function (a) {
      var hash = a.getAttribute("href").split("#")[1];
      a.href = "index.html?lang=" + lang + (hash ? "#" + hash : "");
    });
  }

  function renderHome() {
    var list = document.querySelector("[data-projects]");
    if (!list) return;
    list.innerHTML = "";
    shown().forEach(function (p) {
      var c = p[lang];
      var isCase = p.caseStudy !== false;
      var li = el("li", "project");
      var row = el("div", "project-row");
      var text = el("div", "project-text");
      var meta = el("p", "project-meta");
      meta.appendChild(el("span", null, c.client));
      if (c.when) meta.appendChild(el("span", null, c.when));
      meta.appendChild(el("span", "kind kind-" + p.kind, kindLabel(p.kind)));
      text.appendChild(meta);
      var h = el("h3");
      if (isCase) {
        var ha = el("a", null, c.title);
        ha.href = caseHref(p.id);
        h.appendChild(ha);
      } else h.textContent = c.title;
      text.appendChild(h);
      text.appendChild(el("p", "project-summary", c.summary));
      text.appendChild(tagList(p.tags));
      var acts = el("p", "project-links");
      if (isCase) {
        var more = el("a", "more", t("work.open"));
        more.href = caseHref(p.id);
        acts.appendChild(more);
      }
      linkEls(p.links).forEach(function (n) { acts.appendChild(n); });
      text.appendChild(acts);
      row.appendChild(text);
      var pic = el(isCase ? "a" : "div", "project-pic");
      if (isCase) pic.href = caseHref(p.id);
      pic.tabIndex = -1;
      pic.setAttribute("aria-hidden", "true");
      pic.appendChild(shot(p.images[0], c.title));
      row.appendChild(pic);
      li.appendChild(row);
      list.appendChild(li);
    });

    var hl = document.querySelector("[data-highlights]");
    if (hl) {
      hl.innerHTML = "";
      S.highlights.forEach(function (x) {
        var li = el("li");
        li.appendChild(el("strong", null, x[lang][0]));
        li.appendChild(el("p", null, x[lang][1]));
        hl.appendChild(li);
      });
    }

    ["design", "code"].forEach(function (k) {
      var ul = document.querySelector('[data-skills="' + k + '"]');
      if (!ul) return;
      ul.innerHTML = "";
      S.skills[k].forEach(function (s) { ul.appendChild(el("li", null, s)); });
    });

    var exp = document.querySelector("[data-exp]");
    if (exp) {
      exp.innerHTML = "";
      S.experience.forEach(function (x) {
        var li = el("li");
        var y = el("span", "years", (lang === "ar" && x.yearsAr) || x.years);
        if (!(lang === "ar" && x.yearsAr)) y.dir = "ltr";
        li.appendChild(y);
        var d = el("div");
        d.appendChild(el("strong", null, x[lang][0]));
        d.appendChild(el("span", null, x[lang][1]));
        li.appendChild(d);
        exp.appendChild(li);
      });
    }
  }

  function renderCase() {
    var root = document.querySelector("[data-case]");
    if (!root) return;
    root.innerHTML = "";
    var list = cases();
    var idx = list.findIndex(function (p) { return p.id === params.get("p"); });
    if (idx < 0) {
      root.appendChild(el("p", "case-missing", t("case.missing")));
      return;
    }
    var p = list[idx];
    var c = p[lang];
    document.title = c.title + " — " + t("hero.name");

    var head = el("header", "case-head");
    head.appendChild(el("p", "project-meta", c.client));
    head.appendChild(el("h1", null, c.title));
    head.appendChild(el("p", "case-summary", c.summary));
    var facts = el("dl", "facts");
    [["case.role", c.role], ["case.when", c.when], ["case.tools", p.tools]].forEach(function (f) {
      var w = el("div");
      w.appendChild(el("dt", null, t(f[0])));
      w.appendChild(el("dd", null, f[1]));
      facts.appendChild(w);
    });
    head.appendChild(facts);
    root.appendChild(head);

    root.appendChild(shot(p.images[0], c.title));

    function block(key, body) {
      var s = el("section", "case-block");
      s.appendChild(el("h2", null, t(key)));
      s.appendChild(body);
      root.appendChild(s);
    }
    block("case.problem", el("p", null, c.problem));
    block("case.users", el("p", null, c.users));
    var steps = el("ol", "steps");
    c.process.forEach(function (s) { steps.appendChild(el("li", null, s)); });
    block("case.process", steps);

    p.images.slice(1).forEach(function (img) { root.appendChild(shot(img, c.title)); });

    var res = el("div");
    res.appendChild(el("p", null, c.result));
    if (p.links && p.links.length) {
      var lr = el("p", "project-links");
      linkEls(p.links).forEach(function (n) { n.className = "btn"; lr.appendChild(n); });
      res.appendChild(lr);
    }
    block("case.result", res);

    var next = list[(idx + 1) % list.length];
    var n = el("a", "next");
    n.href = caseHref(next.id);
    n.appendChild(el("span", null, t("case.next")));
    n.appendChild(el("strong", null, next[lang].title));
    root.appendChild(n);
  }

  function render() {
    applyText();
    renderHome();
    renderCase();
  }

  document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = lang === "en" ? "ar" : "en";
      store(lang);
      var u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u);
      render();
    });
  });

  var stage = document.querySelector(".stage");
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-view");
      stage.setAttribute("data-mode", v);
      document.querySelectorAll("[data-view]").forEach(function (o) {
        o.setAttribute("aria-pressed", String(o === b));
      });
      stage.querySelector(".view-code").setAttribute("aria-hidden", String(v !== "code"));
      stage.querySelector(".view-design").setAttribute("aria-hidden", String(v !== "design"));
    });
  });

  render();
})();
