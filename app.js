/* لوحتي — عبدالله
   كل البيانات في localStorage على الجهاز. مفيش أي سيرفر. */
(function () {
  "use strict";

  var KEY = "abdullah-dashboard-v1";
  var SECTIONS = ["tasks", "study", "money", "ideas"];

  var SUBJECTS = {
    phys: { label: "فيزياء", cls: "tag-phys" },
    chem: { label: "كيمياء", cls: "tag-chem" },
    code: { label: "برمجة", cls: "tag-code" }
  };

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5L12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',
    tasks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M8 12l2.5 2.5L16 9"/></svg>',
    study: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 4.9 7.5 4.5 4 4.8v13.4c3.5-.3 6 .1 8 1.7 2-1.6 4.5-2 8-1.7V4.8c-3.5-.3-6 .1-8 1.7z"/><path d="M12 6.5v13.4"/></svg>',
    money: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12.5" rx="3"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    ideas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3.5a5.5 5.5 0 00-3.2 9.9c.5.4.7.9.7 1.5v.1h5v-.1c0-.6.2-1.1.7-1.5A5.5 5.5 0 0012 3.5z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 6.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.5 2.5 0 10-3.5-3.5L4.5 16.5 4 20z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15"/><path d="M9.5 7V5.2A1.2 1.2 0 0110.7 4h2.6a1.2 1.2 0 011.2 1.2V7"/><path d="M6.5 7l.8 12.2A1.8 1.8 0 009.1 21h5.8a1.8 1.8 0 001.8-1.8L17.5 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  /* ---------- state ---------- */
  function seed() {
    var now = Date.now();
    return {
      v: 1,
      theme: "light",
      tasks: [
        { id: uid(), text: "راجع خطة الأسبوع وحدد أهم 3 حاجات", done: false, created: now },
        { id: uid(), text: "سلّم الأسايمنت قبل الميعاد", done: false, created: now },
        { id: uid(), text: "رتّب المكتب", done: true, created: now }
      ],
      study: [
        { id: uid(), text: "مراجعة شابتر 3", subject: "phys", done: false, created: now },
        { id: uid(), text: "حل مسائل الوحدة الأولى", subject: "chem", done: false, created: now },
        { id: uid(), text: "تمرين على الحلقات (loops)", subject: "code", done: true, created: now }
      ],
      money: [
        { id: uid(), text: "مواصلات", amount: 45, created: now },
        { id: uid(), text: "كشك", amount: 20, created: now }
      ],
      ideas: [
        { id: uid(), text: "فكرة مشروع صغير", note: "اكتب هنا أي تفصيلة تفتكرها", created: now },
        { id: uid(), text: "فيديو يوتيوب", note: "", created: now }
      ]
    };
  }

  function uid() {
    return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  }

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return seed();
      var s = JSON.parse(raw);
      if (!s || typeof s !== "object") return seed();
      SECTIONS.forEach(function (k) {
        if (!Array.isArray(s[k])) s[k] = [];
      });
      if (s.theme !== "dark" && s.theme !== "light") s.theme = "light";
      return s;
    } catch (e) {
      return seed();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* storage full or blocked: keep the page usable */
    }
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function money(n) {
    var v = Number(n) || 0;
    return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }

  function openCount(list) {
    return list.filter(function (r) { return !r.done; }).length;
  }

  function pct(list) {
    if (!list.length) return 0;
    return Math.round((list.filter(function (r) { return r.done; }).length / list.length) * 100);
  }

  function findItem(section, id) {
    for (var i = 0; i < state[section].length; i++) {
      if (state[section][i].id === id) return state[section][i];
    }
    return null;
  }

  /* ---------- rows ---------- */
  function checkRow(item, section) {
    return '<button class="check" type="button" role="checkbox" aria-checked="' + (item.done ? "true" : "false") +
      '" data-action="toggle" data-section="' + section + '" data-id="' + item.id +
      '" aria-label="' + (item.done ? "إلغاء الإنجاز" : "تم") + '">' + ICONS.check + "</button>";
  }

  function actions(section, id) {
    return '<div class="row-actions">' +
      '<button class="mini" type="button" data-action="edit" data-section="' + section + '" data-id="' + id + '" aria-label="تعديل">' + ICONS.edit + "</button>" +
      '<button class="mini danger" type="button" data-action="del" data-section="' + section + '" data-id="' + id + '" aria-label="حذف">' + ICONS.trash + "</button>" +
      "</div>";
  }

  function taskRow(item, section) {
    var sub = section === "study" && SUBJECTS[item.subject]
      ? '<div class="row-sub"><span class="tag ' + SUBJECTS[item.subject].cls + '">' + SUBJECTS[item.subject].label + "</span></div>"
      : "";
    return '<div class="row' + (item.done ? " is-done" : "") + '" data-row="' + item.id + '">' +
      checkRow(item, section) +
      '<div class="row-main"><div class="row-text">' + esc(item.text) + "</div>" + sub + "</div>" +
      actions(section, item.id) +
      "</div>";
  }

  function moneyRow(item) {
    return '<div class="row" data-row="' + item.id + '">' +
      '<div class="row-main"><div class="row-text">' + esc(item.text) + "</div></div>" +
      '<div class="amount">' + money(item.amount) + "\u00A0ج.م</div>" +
      actions("money", item.id) +
      "</div>";
  }

  function ideaRow(item) {
    return '<div class="row" data-row="' + item.id + '">' +
      '<div class="row-main"><div class="row-text">' + esc(item.text) + "</div>" +
      (item.note ? '<div class="idea-note">' + esc(item.note) + "</div>" : "") +
      "</div>" + actions("ideas", item.id) +
      "</div>";
  }

  function emptyState(text) {
    return '<div class="empty">' + esc(text) + "</div>";
  }

  /* ---------- views ---------- */
  function viewHome() {
    var t = state.tasks, s = state.study, m = state.money, i = state.ideas;
    var spent = m.reduce(function (a, r) { return a + (Number(r.amount) || 0); }, 0);
    var hour = new Date().getHours();
    var greet = hour < 12 ? "صباح الخير" : hour < 18 ? "نهارك سعيد" : "مساء الخير";

    function card(route, cls, icon, title, meta, p) {
      return '<a class="card section-card ' + cls + '" href="#/' + route + '">' +
        '<span class="ico">' + icon + "</span>" +
        '<span class="body"><b>' + title + "</b><span>" + meta + "</span>" +
        (p === null ? "" : '<span class="bar"><i style="width:' + p + '%"></i></span>') +
        "</span>" +
        '<span class="arrow">' + ICONS.arrow + "</span></a>";
    }

    return '<section class="hero">' +
      "<h1>" + greet + " يا عبدالله 👋</h1>" +
      "<p>كل حاجة في مكان واحد: المهام، الدراسة، المصاريف، والأفكار.</p>" +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + openCount(t) + "</b><span>مهمة مفتوحة</span></div>" +
        '<div class="hero-stat"><b>' + openCount(s) + "</b><span>مذاكرة مفتوحة</span></div>" +
        '<div class="hero-stat"><b>' + money(spent) + "</b><span>مصاريف (ج.م)</span></div>" +
        '<div class="hero-stat"><b>' + i.length + "</b><span>فكرة</span></div>" +
      "</div>" +
      "</section>" +
      '<div class="grid">' +
      card("tasks", "s-tasks", ICONS.tasks, "المهام", openCount(t) + " مفتوحة من " + t.length, pct(t)) +
      card("study", "s-study", ICONS.study, "الدراسة", openCount(s) + " مفتوحة من " + s.length, pct(s)) +
      card("money", "s-money", ICONS.money, "المصاريف", money(spent) + "\u00A0ج.م · " + m.length + " سطر", null) +
      card("ideas", "s-ideas", ICONS.ideas, "أفكار", i.length + " فكرة مسجّلة", null) +
      "</div>" +
      '<section class="card howto">' +
      "<h2>إزاي تستخدمه</h2>" +
      "<ol>" +
      "<li>افتح القسم اللي عايزه من الشريط تحت.</li>" +
      "<li>اكتب السطر في الخانة واضغط <b>زود</b>، وعلّم على اللي خلص.</li>" +
      "<li>كل حاجة بتتحفظ لوحدها على جهازك، وتفضل موجودة لما تقفل وتفتح تاني.</li>" +
      "</ol>" +
      "</section>" +
      '<section class="card settings">' +
      "<h2>بياناتك</h2>" +
      "<p>مفيش حاجة بتتبعت للنت. لو مسحت بيانات المتصفح هتتمسح من هنا كمان.</p>" +
      '<button class="btn btn-ghost" type="button" data-action="reset">رجّع الأمثلة من الأول</button>' +
      "</section>";
  }

  function viewTasks() {
    var list = state.tasks;
    return '<div class="page-head"><div><h1>المهام</h1><p>' + openCount(list) + " مفتوحة من " + list.length + "</p></div>" +
      '<span class="pill">' + pct(list) + "% خلصت</span></div>" +
      '<section class="card list">' + (list.length ? list.map(function (r) { return taskRow(r, "tasks"); }).join("") : emptyState("مفيش مهام لسه. زود أول واحدة.")) + "</section>" +
      '<form class="card add" data-form="tasks">' +
      '<input name="text" type="text" placeholder="مهمة جديدة…" autocomplete="off" required maxlength="140" aria-label="مهمة جديدة">' +
      '<button class="btn" type="submit">' + ICONS.plus + "زود</button>" +
      "</form>";
  }

  function viewStudy() {
    var list = state.study;
    return '<div class="page-head"><div><h1>الدراسة</h1><p>' + openCount(list) + " مفتوحة من " + list.length + "</p></div>" +
      '<span class="pill">' + pct(list) + "% خلصت</span></div>" +
      '<section class="card list">' + (list.length ? list.map(function (r) { return taskRow(r, "study"); }).join("") : emptyState("مفيش مذاكرة مسجّلة.")) + "</section>" +
      '<form class="card add" data-form="study">' +
      '<input name="text" type="text" placeholder="مذاكرة جديدة…" autocomplete="off" required maxlength="140" aria-label="مذاكرة جديدة">' +
      '<select name="subject" aria-label="المادة">' +
      Object.keys(SUBJECTS).map(function (k) { return '<option value="' + k + '">' + SUBJECTS[k].label + "</option>"; }).join("") +
      "</select>" +
      '<button class="btn" type="submit">' + ICONS.plus + "زود</button>" +
      "</form>";
  }

  function viewMoney() {
    var list = state.money;
    var spent = list.reduce(function (a, r) { return a + (Number(r.amount) || 0); }, 0);
    return '<div class="page-head"><div><h1>المصاريف</h1><p>اكتب المصروف والمبلغ، والمجموع بيتحسب لوحده</p></div></div>' +
      '<section class="card summary">' +
      '<div><div class="lbl">إجمالي المصاريف</div><div class="val">' + money(spent) + "<small>\u00A0ج.م</small></div></div>" +
      '<div class="count">' + list.length + " سطر مسجّل</div>" +
      "</section>" +
      '<section class="card list">' + (list.length ? list.map(moneyRow).join("") : emptyState("مفيش مصاريف مسجّلة.")) + "</section>" +
      '<form class="card add" data-form="money">' +
      '<input name="text" type="text" placeholder="المصروف (مثال: مواصلات)" autocomplete="off" required maxlength="100" aria-label="المصروف">' +
      '<input name="amount" type="number" inputmode="decimal" step="0.5" min="0" placeholder="المبلغ" required aria-label="المبلغ">' +
      '<button class="btn" type="submit">' + ICONS.plus + "زود</button>" +
      "</form>";
  }

  function viewIdeas() {
    var list = state.ideas;
    return '<div class="page-head"><div><h1>أفكار</h1><p>' + list.length + " فكرة محفوظة</p></div></div>" +
      '<section class="card list">' + (list.length ? list.map(ideaRow).join("") : emptyState("مفيش أفكار مسجّلة.")) + "</section>" +
      '<form class="card add" data-form="ideas">' +
      '<input name="text" type="text" placeholder="فكرة جديدة…" autocomplete="off" required maxlength="120" aria-label="فكرة جديدة">' +
      '<input name="note" type="text" placeholder="تفصيلة (اختياري)" autocomplete="off" maxlength="160" aria-label="تفصيلة اختيارية">' +
      '<button class="btn" type="submit">' + ICONS.plus + "زود</button>" +
      "</form>";
  }

  var VIEWS = { home: viewHome, tasks: viewTasks, study: viewStudy, money: viewMoney, ideas: viewIdeas };

  /* ---------- render ---------- */
  var viewEl = document.getElementById("view");

  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "").split("?")[0] || "home";
    return VIEWS[h] ? h : "home";
  }

  function render() {
    var r = route();
    document.body.dataset.route = r;
    viewEl.innerHTML = VIEWS[r]();
    document.querySelectorAll(".tab").forEach(function (a) {
      var on = a.getAttribute("data-nav") === r;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = (r === "home" ? "لوحتي" : { tasks: "المهام", study: "الدراسة", money: "المصاريف", ideas: "أفكار" }[r]) + " — عبدالله";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0b0f1d" : "#12172b");
  }

  /* ---------- interactions ---------- */
  function startEdit(rowEl, section, item) {
    var main = rowEl.querySelector(".row-main");
    if (!main || rowEl.querySelector(".edit-input")) return;
    var amount = item.amount;
    main.innerHTML = '<input class="edit-input" type="text" value="' + esc(item.text) + '" maxlength="140" aria-label="تعديل السطر">' +
      (section === "money" ? '<input class="edit-input" style="margin-top:6px" type="number" step="0.5" min="0" value="' + esc(amount == null ? "" : amount) + '" aria-label="المبلغ">' : "");
    var inputs = main.querySelectorAll(".edit-input");
    var first = inputs[0];
    first.focus();
    first.setSelectionRange(first.value.length, first.value.length);

    function commit() {
      var text = first.value.trim();
      if (text) {
        item.text = text;
        if (section === "money" && inputs[1]) {
          var v = parseFloat(inputs[1].value);
          item.amount = isNaN(v) ? 0 : v;
        }
      }
      save();
      render();
    }
    function cancel() { render(); }

    inputs.forEach(function (inp) {
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); commit(); }
        if (e.key === "Escape") { e.preventDefault(); cancel(); }
      });
      inp.addEventListener("blur", function () {
        setTimeout(function () {
          if (!document.body.contains(inp)) return;
          if (main.contains(document.activeElement)) return;
          commit();
        }, 120);
      });
    });
  }

  viewEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var section = btn.getAttribute("data-section");
    var id = btn.getAttribute("data-id");

    if (action === "reset") {
      if (confirm("هيتمسح كل اللي كتبته وترجع الأمثلة من الأول. متأكد؟")) {
        state = seed();
        save();
        applyTheme();
        render();
      }
      return;
    }

    if (!section || !id) return;
    var item = findItem(section, id);
    if (!item) return;

    if (action === "toggle") {
      item.done = !item.done;
      save();
      render();
    } else if (action === "del") {
      state[section] = state[section].filter(function (r) { return r.id !== id; });
      save();
      render();
    } else if (action === "edit") {
      var rowEl = btn.closest(".row");
      if (rowEl) startEdit(rowEl, section, item);
    }
  });

  viewEl.addEventListener("submit", function (e) {
    var form = e.target.closest("form[data-form]");
    if (!form) return;
    e.preventDefault();
    var kind = form.getAttribute("data-form");
    var data = new FormData(form);
    var text = String(data.get("text") || "").trim();
    if (!text) return;
    var rec = { id: uid(), text: text, created: Date.now() };

    if (kind === "money") {
      var amt = parseFloat(data.get("amount"));
      rec.amount = isNaN(amt) ? 0 : amt;
      state.money.unshift(rec);
    } else if (kind === "study") {
      rec.subject = String(data.get("subject") || "phys");
      rec.done = false;
      state.study.unshift(rec);
    } else if (kind === "ideas") {
      rec.note = String(data.get("note") || "").trim();
      state.ideas.unshift(rec);
    } else {
      rec.done = false;
      state.tasks.unshift(rec);
    }
    save();
    render();
    var again = viewEl.querySelector('form[data-form="' + kind + '"] input[name="text"]');
    if (again) again.focus();
  });

  document.getElementById("themeBtn").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    save();
    applyTheme();
  });

  window.addEventListener("hashchange", render);

  /* date line */
  (function () {
    var el = document.getElementById("today");
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat("ar-EG", {
        weekday: "long", day: "numeric", month: "long"
      }).format(new Date());
    } catch (e) {
      el.textContent = new Date().toLocaleDateString();
    }
  })();

  applyTheme();
  render();
})();
