/* Functionality and layout. Edit content.js for your project research. */
(() => {
  "use strict";
  const C = PROJECT;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const esc = (value = "") => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const safeImage = (value) => {
    if (!value) return "";
    if (/^assets\/images\//.test(value)) return value;
    return safeUrl(value);
  };
  const textClass = (value) => String(value).trim().startsWith("[") ? "placeholder" : "";
  const citations = (ids = []) => ids.map(id => {
    const index = C.references.items.findIndex(item => item.id === id);
    return index === -1 ? "" : ' <a class="citation" href="#source-' + esc(encodeURIComponent(id)) + '" aria-label="Go to reference ' + (index + 1) + '">[' + (index + 1) + ']</a>';
  }).join("");
  const paragraph = (value, sources = [], cls = "") => '<p class="' + esc(cls + " " + textClass(value)) + '">' + esc(value) + citations(sources) + "</p>";
  const imageIcon = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true"><rect x="5" y="6" width="38" height="36" rx="4"/><circle cx="34" cy="16" r="4"/><path d="M5 34l12-12 11 10 6-5 9 9"/></svg>';
  function figure(image) {
    const src = safeImage(image.src);
    const visual = src
      ? '<img src="' + esc(src) + '" alt="' + esc(image.alt) + '" loading="lazy">'
      : '<div class="image-ph"><div class="image-inner">' + imageIcon + '<strong>' + esc(image.label || "Research image") + '</strong><span>Image placeholder</span></div></div>';
    return '<figure class="image-block">' + visual + '<figcaption>' + esc(image.caption) + "</figcaption></figure>";
  }
  const blocks = (items) => items.map(item => '<article class="text-block"><h3>' + esc(item.title) + '</h3>' + paragraph(item.text, item.sources) + "</article>").join("");
  const heading = (kicker, data) => '<div class="section-head"><div><p class="eyebrow">' + esc(kicker) + '</p><h2>' + esc(data.title) + '</h2></div>' + (data.intro ? paragraph(data.intro) : "") + "</div>";
  const section = (id, kicker, data, body, alt = false) => '<section class="section' + (alt ? " alt" : "") + '" id="' + id + '"><div class="container">' + heading(kicker, data) + body + "</div></section>";

  const sections = [
    ["home", "Home"], ["problem", "The problem"], ["history", "Timeline"], ["case-study", "Case study"],
    ["intersectionality", "Intersectionality"], ["society", "Course concepts"], ["knowledge", "Knowledge check"],
    ["conclusion", "Reflection"], ["references", "Sources"]
  ];
  $("#site-nav").innerHTML = sections.map(([id, label]) => '<a href="#' + id + '">' + esc(label) + '</a>').join("");
  document.title = C.title + " — " + C.subtitle;
  const hero = '<section class="hero" id="home"><div class="container hero-inner"><div>' +
    '<p class="eyebrow">' + esc(C.course) + ' · ' + esc(C.term) + '</p><h1>' + esc(C.title) + '</h1>' +
    '<p class="hero-subtitle">' + esc(C.subtitle) + '</p>' + paragraph(C.intro, [], "hero-intro") +
    '<div class="project-meta"><span><strong>' + esc(C.author) + '</strong></span><span>' + esc(C.university) +
    '</span><span>Professor ' + esc(C.professor) + '</span></div><a class="button" href="#problem">Explore the Project</a></div>' + figure(C.heroImage) + '</div></section>';

  const p = C.problem;
  const comparison = '<div class="panel"><p class="panel-label">Interactive comparison</p><h3>Sex and gender</h3><div class="tabs" id="sex-tabs" role="tablist" aria-label="Sex and gender">' +
    p.comparison.map((item, i) => '<button class="tab" id="sex-tab-' + i + '" type="button" role="tab" aria-selected="' + (i === 0) + '" aria-controls="sex-panel" tabindex="' + (i === 0 ? "0" : "-1") + '">' + esc(item.title) + '</button>').join("") +
    '</div><div class="tab-panel" id="sex-panel" role="tabpanel" aria-labelledby="sex-tab-0" tabindex="0"></div></div>';
  const visual = p.visual;
  const visualBox = '<div class="panel"><p class="panel-label">Visual comparison</p><h3>' + esc(visual.title) + '</h3><div class="comparison-visual">' +
    '<div class="compare-box"><strong>' + esc(visual.left.label) + '</strong>' + paragraph(visual.left.text) + '</div>' +
    '<span class="comparison-symbol" aria-hidden="true">↔</span><div class="compare-box"><strong>' + esc(visual.right.label) + '</strong>' + paragraph(visual.right.text) + '</div></div>' + paragraph(visual.caption, visual.sources, "caption") + '</div>';
  const problem = section("problem", "The foundations", p, '<div class="three-blocks">' + blocks(p.blocks) + '</div><div class="content-grid">' + comparison + visualBox + '</div>');

  const h = C.history;
  const timeline = '<div class="panel"><p class="panel-label">Interactive timeline</p><h3>Explore the milestones</h3><p class="caption">Select an event to see more detail.</p>' +
    '<div class="timeline-list" id="timeline-tabs" role="tablist" aria-label="Historical milestones" aria-orientation="vertical">' +
    h.milestones.map((item, i) => '<button class="milestone" type="button" id="history-tab-' + i + '" role="tab" aria-controls="timeline-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? "0" : "-1") + '"><span class="dot" aria-hidden="true"></span><span class="year">' + esc(item.year) + '</span><span>' + esc(item.title) + '</span></button>').join("") +
    '</div><div class="timeline-details" id="timeline-panel" role="tabpanel" aria-labelledby="history-tab-0" tabindex="0"></div></div>';
  const history = section("history", "Historical perspective", h, '<div class="timeline-layout">' + timeline + figure(h.image) + '</div>', true);

  const cs = C.caseStudy;
  const chart = cs.chart;
  const values = chart.bars.map(bar => Math.max(0, Number(bar.value) || 0));
  const max = Math.max(1, ...values);
  const chartMarkup = '<div class="chart"><p class="panel-label">Research visualization</p><h3>' + esc(chart.title) + '</h3>' +
    (chart.demo ? '<span class="demo-tag">Illustration only · not medical data</span>' : '') +
    '<div role="group" aria-label="' + (chart.demo ? "Illustrative bar comparison, not medical data" : esc(chart.title)) + '">' +
    chart.bars.map((bar, i) => '<div class="bar-item"><div class="bar-label"><span>' + esc(bar.label) + '</span><strong>' +
      (chart.demo ? "Demo" : esc(bar.value) + " " + esc(chart.unit)) + '</strong></div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:' + (100 * values[i] / max) + '%"></div></div></div>').join("") +
    '</div>' + paragraph(chart.caption, chart.sources, "caption") + '</div>';
  const caseSection = section("case-study", "Case study · Ambien (zolpidem)", cs,
    '<div class="case-layout"><div>' + blocks(cs.blocks) + '</div><div>' + chartMarkup + figure(cs.image) + '</div></div><div class="callout"><h3>Why this case matters</h3>' + paragraph(cs.takeaway, cs.sources) + '</div>');

  const int = C.intersectionality;
  const intersectionality = section("intersectionality", "Multiple perspectives", int,
    '<div class="factor-grid">' + int.factors.map(item => '<details class="factor"><summary><span class="factor-icon" aria-hidden="true">' + esc(item.icon) + '</span>' + esc(item.title) + '</summary><div>' + paragraph(item.text, item.sources) + '</div></details>').join("") +
    '</div><div class="callout"><h3>Connecting the factors</h3>' + paragraph(int.conclusion, int.sources) + '</div>', true);

  const s = C.society;
  const diagram = '<div class="society-diagram"><p class="panel-label">Editable relationship diagram</p><div class="flow">' +
    s.diagram.nodes.map((node, i) => (i ? '<span class="flow-arrow" aria-hidden="true">→</span>' : "") + '<div class="flow-node"><strong>' + esc(node.label) + '</strong>' + paragraph(node.text) + '</div>').join("") +
    '</div><div class="feedback"><span aria-hidden="true">↶ &nbsp;</span>' + esc(s.diagram.feedback) + '</div>' + paragraph(s.diagram.caption, s.diagram.sources, "caption") + '</div>';
  const society = section("society", "Theoretical framework", s, '<div class="panel"><h3>' + esc(s.coproduction.title) + '</h3>' + paragraph(s.coproduction.text, s.coproduction.sources) + '</div>' + diagram + '<div class="three-blocks">' + blocks(s.concepts) + '</div>');

  const k = C.knowledge;
  const flashcards = '<div><p class="panel-label">Review cards</p><h3>Flip to reveal</h3><p class="caption">Select each card to see its answer. Select again to return to the question.</p><div class="flash-grid">' +
    k.flashcards.map((card, i) => '<button class="flashcard" type="button" data-card="' + i + '" aria-pressed="false"><span class="flash-tag">Question ' + (i + 1) + '</span><span class="flash-text">' + esc(card.question) + '</span><span class="flash-hint">Select to reveal answer</span></button>').join("") + '</div></div>';
  const knowledge = section("knowledge", "Interactive review", k, '<div class="knowledge-layout">' + flashcards + '<div class="quiz-panel" id="quiz" aria-label="Multiple-choice quiz"></div></div>', true);

  const c = C.conclusion;
  const conclusion = section("conclusion", "Looking back", c, '<div class="content-grid"><div class="text-block"><h3>What the research reveals</h3>' + paragraph(c.findings, c.sources) + '</div><div class="reflection"><h3>My reflection</h3>' + paragraph(c.reflection) + '</div></div>');
  const r = C.references;
  const referenceRows = r.items.length ? '<ol class="reference-list">' + r.items.map((item, i) => {
    const url = safeUrl(item.url);
    return '<li id="source-' + esc(encodeURIComponent(item.id)) + '"><p class="panel-label">Reference ' + (i + 1) + '</p><h3>' + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(item.title) + '</a>' : esc(item.title)) + '</h3><p>' + esc(item.author) + (item.year ? " · " + esc(item.year) : "") + '</p>' + (item.description ? paragraph(item.description) : "") + '</li>';
  }).join("") + '</ol>' : '<div class="panel"><h3>Your sources will appear here</h3><p class="placeholder">[Add your verified sources to the references list in content.js.]</p></div>';
  const references = section("references", "Research and citations", r, referenceRows, true);

  $("#project").innerHTML = hero + problem + history + caseSection + intersectionality + society + knowledge + conclusion + references;
  $("#site-footer").className = "site-footer";
  $("#site-footer").innerHTML = '<div class="container footer-inner"><div><strong>' + esc(C.title) + '</strong><p>' + esc(C.subtitle) + '</p></div><div><p>' + esc(C.author) + ' · ' + esc(C.course) + '</p><p>' + esc(C.university) + ' · ' + esc(C.term) + '</p></div><a href="#home">Back to top</a></div>';

  // Accessible reusable tab behavior for the comparison and timeline.
  function setupTabs(listSelector, panelSelector, items, render, vertical = false) {
    const list = $(listSelector);
    const tabs = $$('[role="tab"]', list);
    const panel = $(panelSelector);
    function activate(index, focus = false) {
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", i === index ? "true" : "false");
        tab.tabIndex = i === index ? 0 : -1;
      });
      if (!items[index]) { panel.textContent = "Add items in content.js."; return; }
      panel.setAttribute("aria-labelledby", tabs[index].id);
      panel.innerHTML = render(items[index]);
      if (focus) tabs[index].focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(i));
      tab.addEventListener("keydown", event => {
        let next = i;
        if (event.key === (vertical ? "ArrowDown" : "ArrowRight")) next = (i + 1) % tabs.length;
        else if (event.key === (vertical ? "ArrowUp" : "ArrowLeft")) next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(next, true);
      });
    });
    activate(0);
  }
  setupTabs("#sex-tabs", "#sex-panel", p.comparison, item => paragraph(item.text, item.sources));
  setupTabs("#timeline-tabs", "#timeline-panel", h.milestones, item => '<h3>' + esc(item.year) + ' · ' + esc(item.title) + '</h3>' + paragraph(item.text, item.sources), true);

  // Flashcards are real toggle buttons, so mouse, touch and keyboard all work.
  $$(".flashcard").forEach(card => card.addEventListener("click", () => {
    const index = Number(card.dataset.card);
    const shown = card.getAttribute("aria-pressed") !== "true";
    card.setAttribute("aria-pressed", String(shown));
    $(".flash-tag", card).textContent = (shown ? "Answer " : "Question ") + (index + 1);
    $(".flash-text", card).textContent = shown ? k.flashcards[index].answer : k.flashcards[index].question;
    $(".flash-hint", card).textContent = shown ? "Select to return to question" : "Select to reveal answer";
  }));

  // Quiz: a locked answer prevents visitors from adding points more than once.
  const quiz = $("#quiz");
  let questionIndex = 0, score = 0, answered = false;
  const quizQuestions = k.quiz;
  function restartQuiz(focus = false) {
    questionIndex = 0; score = 0; answered = false;
    renderQuestion(focus);
  }
  function renderQuestion(focus = false) {
    if (!quizQuestions.length) { quiz.innerHTML = '<h3>Quiz</h3><p>Add quiz questions in content.js.</p>'; return; }
    const q = quizQuestions[questionIndex];
    answered = false;
    quiz.innerHTML = '<p class="panel-label">Multiple-choice quiz</p><h3 id="quiz-question" tabindex="-1">Question ' + (questionIndex + 1) + ' of ' + quizQuestions.length + '</h3>' +
      '<div class="quiz-progress" aria-hidden="true"><span style="width:' + (100 * questionIndex / quizQuestions.length) + '%"></span></div>' +
      '<p>' + esc(q.question) + '</p><div class="quiz-options">' + q.choices.map((choice, i) => '<button type="button" class="quiz-option" data-choice="' + i + '"><span class="letter">' + String.fromCharCode(65 + i) + '.</span><span>' + esc(choice) + '</span></button>').join("") +
      '</div><div class="quiz-feedback" role="status" aria-live="polite"></div><div class="quiz-actions"><button type="button" class="button" id="quiz-next" hidden>' + (questionIndex === quizQuestions.length - 1 ? "See final score" : "Next question") + '</button><button type="button" id="quiz-reset" class="button secondary">Restart quiz</button></div>';
    $$(".quiz-option", quiz).forEach(option => option.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const choice = Number(option.dataset.choice);
      const correct = choice === q.correctIndex;
      if (correct) score++;
      $$(".quiz-option", quiz).forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correctIndex) btn.classList.add("correct");
        else if (i === choice) btn.classList.add("incorrect");
      });
      $(".quiz-feedback", quiz).innerHTML = '<strong>' + (correct ? "Correct!" : "Not quite.") + '</strong>' + esc(q.explanation) +
        (correct ? "" : '<br>Correct choice: ' + esc(q.choices[q.correctIndex] || "[Check correctIndex]"));
      $("#quiz-next").hidden = false;
      $("#quiz-next").focus();
    }));
    $("#quiz-next").addEventListener("click", () => {
      if (!answered) return;
      questionIndex++;
      if (questionIndex === quizQuestions.length) showScore(); else renderQuestion(true);
    });
    $("#quiz-reset").addEventListener("click", () => restartQuiz(true));
    if (focus) $("#quiz-question").focus();
  }
  function showScore() {
    quiz.innerHTML = '<p class="panel-label">Quiz complete</p><h3 id="score-heading" tabindex="-1">Your final score</h3><div class="score-number">' + score + ' / ' + quizQuestions.length + '</div><p>You answered ' + score + ' of ' + quizQuestions.length + ' questions correctly.</p><button type="button" class="button" id="quiz-reset">Restart quiz</button>';
    $("#quiz-reset").addEventListener("click", () => restartQuiz(true));
    $("#score-heading").focus();
  }
  restartQuiz();

  // Mobile navigation, active section, reading progress and back-to-top.
  const menu = $("#menu-toggle");
  const nav = $("#site-nav");
  function closeMenu() {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  $$("a", nav).forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); }
  });
  const sectionElements = sections.map(([id]) => document.getElementById(id));
  function updateScroll() {
    const scrollable = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(100, Math.max(0, scrollY / scrollable * 100));
    $("#reading-progress").style.width = progress + "%";
    $(".back-top").classList.toggle("visible", scrollY > 500);
    let current = sectionElements[0];
    for (const sec of sectionElements) if (sec.getBoundingClientRect().top <= 150) current = sec;
    if (progress >= 99.5) current = sectionElements[sectionElements.length - 1];
    $$("a", nav).forEach(link => {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();
})();
