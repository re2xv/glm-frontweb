/* ============================================================
   CodeVoyage — Static Site App Logic
   Navigation, learn flow, playground, tutor, progress,
   challenges. All client-side, localStorage-backed.
   ============================================================ */

(function () {
  'use strict';

  const DATA = window.CV_DATA;
  const TUTOR = window.CV_TUTOR;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const PROGRESS_KEY = 'codevoyage.progress';
  const SOLVED_KEY = 'codevoyage.solved';
  const LEARNER_KEY = 'codevoyage.learnerId';

  // ---------- helpers ----------
  function getLearnerId() {
    let id = localStorage.getItem(LEARNER_KEY);
    if (!id) {
      id = 'local-' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(LEARNER_KEY, id);
    }
    return id;
  }

  function loadProgress() {
    try {
      return new Set(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }
  function saveProgress(set) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...set]));
  }
  function loadSolved() {
    try {
      return new Set(JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }
  function saveSolved(set) {
    localStorage.setItem(SOLVED_KEY, JSON.stringify([...set]));
  }

  function toast(msg) {
    const host = $('#toast-host');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // gradient lookup for path icons
  const GRADIENTS = {
    'from-rose-500 to-orange-400': 'linear-gradient(135deg,#f43f5e,#fb923c)',
    'from-amber-500 to-yellow-400': 'linear-gradient(135deg,#f59e0b,#facc15)',
    'from-cyan-500 to-teal-400': 'linear-gradient(135deg,#06b6d4,#2dd4bf)',
    'from-violet-500 to-fuchsia-400': 'linear-gradient(135deg,#8b5cf6,#e879f9)',
  };
  function gradientFor(g) {
    return GRADIENTS[g] || GRADIENTS['from-cyan-500 to-teal-400'];
  }

  // ---------- Navigation ----------
  function initNav() {
    const pill = $('#nav-pill');
    const items = $$('.nav-item');

    function movePill(target) {
      const rect = target.getBoundingClientRect();
      const parentRect = target.parentElement.parentElement.getBoundingClientRect();
      pill.style.left = rect.left - parentRect.left + 'px';
      pill.style.width = rect.width + 'px';
    }

    function navigate(id) {
      $$('.view').forEach((v) => v.classList.remove('active'));
      const view = $('#view-' + id);
      if (view) view.classList.add('active');
      items.forEach((i) => i.classList.toggle('active', i.dataset.nav === id));
      const active = items.find((i) => i.dataset.nav === id);
      if (active) movePill(active);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // lazy render
      if (id === 'progress') renderProgress();
      if (id === 'challenges') renderChallenges();
    }

    // delegate all data-nav clicks (including hero buttons)
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-nav]');
      if (target) {
        navigate(target.dataset.nav);
      }
    });

    // initial pill position
    requestAnimationFrame(() => {
      const active = items.find((i) => i.classList.contains('active'));
      if (active) movePill(active);
    });
    window.addEventListener('resize', () => {
      const active = items.find((i) => i.classList.contains('active'));
      if (active) movePill(active);
    });
  }

  // ---------- Learn ----------
  let learnState = { step: 'paths', path: null, course: null, lesson: null };

  function renderLearn() {
    const root = $('#learn-content');
    const back = $('#learn-back');
    if (learnState.step === 'paths') {
      back.hidden = true;
      renderPaths(root);
    } else if (learnState.step === 'courses') {
      back.hidden = false;
      renderCourses(root, learnState.path);
    } else if (learnState.step === 'lessons') {
      back.hidden = false;
      renderLessons(root, learnState.course);
    } else if (learnState.step === 'reader') {
      back.hidden = false;
      renderLessonReader(root, learnState.lesson);
    }
  }

  function renderPaths(root) {
    const progress = loadProgress();
    const html = DATA.paths
      .map((p, i) => {
        const courses = DATA.courses.filter((c) => c.pathSlug === p.slug);
        const total = courses.reduce(
          (acc, c) => acc + DATA.lessons.filter((l) => l.courseSlug === c.slug).length,
          0
        );
        const done = courses.reduce((acc, c) => {
          return (
            acc +
            DATA.lessons.filter(
              (l) => l.courseSlug === c.slug && progress.has(l.slug)
            ).length
          );
        }, 0);
        const pct = total ? Math.round((done / total) * 100) : 0;
        return `
          <button class="path-card" data-path="${p.slug}" style="animation:slideIn 0.4s ease backwards; animation-delay:${i * 0.06}s">
            <div class="glow" style="background:${gradientFor(p.gradient)}"></div>
            <div class="path-icon" style="background:${gradientFor(p.gradient)}">${p.icon}</div>
            <h3>${p.title}</h3>
            <p class="path-tagline">${p.tagline}</p>
            <div class="path-meta">
              <span class="tag">${p.level}</span>
              <span>⏱ ${p.duration}</span>
              <span>${courses.length} courses · ${total} lessons</span>
            </div>
            <div class="path-progress">
              <div class="pp-head"><span>${pct}% complete</span><span>${done}/${total}</span></div>
              <div class="pp-bar"><div class="pp-fill" style="background:${gradientFor(p.gradient)}; width:${pct}%"></div></div>
            </div>
          </button>`;
      })
      .join('');
    root.innerHTML = `<div class="paths-grid">${html}</div>`;

    // animate fill widths after paint
    requestAnimationFrame(() => {
      $$('.pp-fill', root).forEach((el) => {
        const w = el.style.width;
        el.style.width = '0';
        requestAnimationFrame(() => (el.style.width = w));
      });
    });

    $$('.path-card', root).forEach((card) => {
      card.addEventListener('click', () => {
        const slug = card.dataset.path;
        learnState.path = DATA.paths.find((p) => p.slug === slug);
        learnState.step = 'courses';
        renderLearn();
      });
    });
  }

  function renderCourses(root, path) {
    const courses = DATA.courses
      .filter((c) => c.pathSlug === path.slug)
      .sort((a, b) => a.order - b.order);
    const html = courses
      .map((c, i) => {
        const total = DATA.lessons.filter((l) => l.courseSlug === c.slug).length;
        return `
          <button class="course-card" style="animation:slideIn 0.4s ease backwards; animation-delay:${i * 0.05}s" data-course="${c.slug}">
            <div class="cc-top">
              <div class="course-icon">${c.icon}</div>
              <div><h4>${c.title}</h4><div class="cc-count">${total} lessons</div></div>
              <span style="margin-left:auto;color:var(--muted)">›</span>
            </div>
            <p>${c.description}</p>
          </button>`;
      })
      .join('');
    root.innerHTML = `
      <div class="path-hero">
        <h3>${path.icon} ${path.title}</h3>
        <p>${path.description}</p>
      </div>
      <div class="courses-grid">${html}</div>`;

    $$('.course-card', root).forEach((card) => {
      card.addEventListener('click', () => {
        const slug = card.dataset.course;
        learnState.course = DATA.courses.find((c) => c.slug === slug);
        learnState.step = 'lessons';
        renderLearn();
      });
    });
  }

  function renderLessons(root, course) {
    const lessons = DATA.lessons
      .filter((l) => l.courseSlug === course.slug)
      .sort((a, b) => a.order - b.order);
    const progress = loadProgress();
    const html = lessons
      .map((l, i) => {
        const done = progress.has(l.slug);
        return `
          <button class="lesson-row" style="animation:slideIn 0.4s ease backwards; animation-delay:${i * 0.05}s" data-lesson="${l.slug}">
            <span class="check">${done ? '✅' : '⚪'}</span>
            <div class="lr-body">
              <div class="lr-title">${l.title}</div>
              <div class="lr-summary">${l.summary}</div>
            </div>
            <span class="lr-time">⏱ ${l.duration}m</span>
            <span style="color:var(--muted)">›</span>
          </button>`;
      })
      .join('');
    root.innerHTML = `
      <div class="path-hero" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">
        <div><h3>${course.icon} ${course.title}</h3><p>${course.description}</p></div>
        <button class="btn btn-ghost btn-sm" data-goto="tutor">✨ Ask AI tutor</button>
      </div>
      <div class="lessons-list">${html || '<p style="color:var(--muted)">No lessons in this course yet.</p>'}</div>`;

    $$('.lesson-row', root).forEach((row) => {
      row.addEventListener('click', () => {
        const slug = row.dataset.lesson;
        learnState.lesson = DATA.lessons.find((l) => l.slug === slug);
        learnState.step = 'reader';
        renderLearn();
      });
    });
    $$('[data-goto]', root).forEach((btn) =>
      btn.addEventListener('click', () => navigateTo(btn.dataset.goto))
    );
  }

  function renderLessonReader(root, lesson) {
    const progress = loadProgress();
    const done = progress.has(lesson.slug);
    root.innerHTML = `
      <article class="lesson-reader">
        <div class="lesson-main">
          <div style="font-size:0.75rem;color:var(--muted);margin-bottom:0.75rem">⏱ ${lesson.duration} min read · Lesson</div>
          <h1>${lesson.title}</h1>
          <p class="lesson-summary">${lesson.summary}</p>
          <div class="lesson-body">
            ${lesson.content
              .split('\n\n')
              .map((p) => `<p>${escapeHtml(p)}</p>`)
              .join('')}
          </div>
          ${lesson.codeExample ? `
            <div style="margin-top:1.5rem">
              <div style="font-size:0.6875rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--muted);margin-bottom:0.5rem">Example</div>
              ${codeBlockHtml(lesson.codeExample, 'code')}
            </div>` : ''}
          <div class="lesson-actions">
            <button class="btn ${done ? 'btn-ghost' : 'btn-primary'}" id="lesson-toggle">
              ✅ ${done ? 'Completed' : 'Mark as complete'}
            </button>
            <button class="btn btn-ghost" data-goto="tutor">✨ Ask the AI tutor about this</button>
          </div>
        </div>
        <aside class="lesson-aside">
          <h3 style="font-size:0.875rem;font-weight:600;margin-bottom:0.75rem">In this lesson</h3>
          <p style="font-size:0.85rem;color:var(--muted)">${lesson.summary}</p>
          <div style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border)">
            <p style="font-size:0.75rem;color:var(--muted)">Tip: open the playground and paste the example to experiment live.</p>
          </div>
        </aside>
      </article>`;

    $('#lesson-toggle').addEventListener('click', () => {
      const set = loadProgress();
      if (set.has(lesson.slug)) {
        set.delete(lesson.slug);
        toast('Marked as in progress');
      } else {
        set.add(lesson.slug);
        toast('Lesson completed! Nice work 🎉');
      }
      saveProgress(set);
      renderLearn();
    });
    $$('[data-goto]', root).forEach((btn) =>
      btn.addEventListener('click', () => navigateTo(btn.dataset.goto))
    );
  }

  function codeBlockHtml(code, lang) {
    const id = 'cb-' + Math.random().toString(36).slice(2, 8);
    return `
      <div class="code-block">
        <div class="cb-head">
          <span class="cb-lang">${lang}</span>
          <button class="cb-copy" data-copy="${id}">📋 Copy</button>
        </div>
        <pre id="${id}">${escapeHtml(code)}</pre>
      </div>`;
  }

  function initLearnBack() {
    $('#learn-back').addEventListener('click', () => {
      if (learnState.step === 'reader') learnState.step = 'lessons';
      else if (learnState.step === 'lessons') learnState.step = 'courses';
      else if (learnState.step === 'courses') learnState.step = 'paths';
      renderLearn();
    });
  }

  // ---------- Playground ----------
  const TEMPLATES = {
    blank: {
      html: '<div class="card">\n  <h1>Hello, web!</h1>\n  <p>Start editing to see live changes.</p>\n  <button id="btn">Click me</button>\n</div>',
      css: 'body {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.card {\n  padding: 2rem;\n  border-radius: 1rem;\n  background: #1e293b;\n  box-shadow: 0 10px 30px rgba(0,0,0,.4);\n  text-align: center;\n}\nbutton {\n  margin-top: 1rem;\n  padding: .6rem 1.2rem;\n  border: none;\n  border-radius: 999px;\n  background: linear-gradient(120deg,#34d399,#fbbf24);\n  color: #0f172a;\n  font-weight: 600;\n  cursor: pointer;\n}',
      js: 'const btn = document.getElementById("btn");\nlet n = 0;\nbtn.addEventListener("click", () => {\n  n++;\n  btn.textContent = `Clicked ${n} times`;\n});',
    },
    gradient: {
      html: '<div class="orb"></div>\n<div class="glass">\n  <h2>Animated gradient</h2>\n  <p>Pure CSS, zero images.</p>\n</div>',
      css: 'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;overflow:hidden;font-family:system-ui}\n.orb{position:absolute;width:40vmax;height:40vmax;border-radius:50%;background:conic-gradient(from 0deg,#f43f5e,#fbbf24,#34d399,#22d3ee,#a855f7,#f43f5e);filter:blur(60px);opacity:.5;animation:spin 8s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n.glass{position:relative;background:rgba(255,255,255,.06);backdrop-filter:blur(20px);padding:2.5rem 3rem;border-radius:1.25rem;border:1px solid rgba(255,255,255,.15);color:#fff;text-align:center}\nh2{margin:0 0 .5rem}\np{margin:0;color:rgba(255,255,255,.7)}',
      js: '',
    },
    todo: {
      html: '<main>\n  <h1>Todos</h1>\n  <form id="form">\n    <input id="input" placeholder="Add a task..." />\n    <button>Add</button>\n  </form>\n  <ul id="list"></ul>\n</main>',
      css: 'body{font-family:system-ui;background:#111827;color:#e5e7eb;margin:0;padding:2rem}\nmain{max-width:420px;margin:auto}\nh1{font-size:1.5rem}\nform{display:flex;gap:.5rem;margin:1rem 0}\ninput{flex:1;padding:.6rem .8rem;border-radius:.5rem;border:1px solid #374151;background:#1f2937;color:#fff}\nbutton{padding:.6rem 1rem;border:none;border-radius:.5rem;background:#34d399;color:#042f2e;font-weight:600;cursor:pointer}\nul{list-style:none;padding:0}\nli{display:flex;align-items:center;gap:.6rem;padding:.6rem .2rem;border-bottom:1px solid #1f2937}\nli.done span{text-decoration:line-through;color:#6b7280}',
      js: 'const form = document.getElementById("form");\nconst input = document.getElementById("input");\nconst list = document.getElementById("list");\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  if (!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.innerHTML = `<input type="checkbox" /><span>${input.value}</span>`;\n  li.querySelector("input").addEventListener("change", () => li.classList.toggle("done"));\n  list.appendChild(li);\n  input.value = "";\n});',
    },
  };

  const DEVICE_W = { desktop: '100%', tablet: '768px', mobile: '390px' };
  let pgState = { tab: 'html', device: 'desktop' };

  function buildSrcDoc(html, css, js) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>try{${js}}catch(err){document.body.insertAdjacentHTML('beforeend','<pre style="color:#f87171;padding:1rem">'+err.message+'</pre>');}<\/script></body></html>`;
  }

  function initPlayground() {
    const htmlEl = $('#pg-html');
    const cssEl = $('#pg-css');
    const jsEl = $('#pg-js');
    const iframe = $('#pg-iframe');
    const frame = $('#pg-frame');
    const filename = $('#pg-filename');

    // load blank template
    htmlEl.value = TEMPLATES.blank.html;
    cssEl.value = TEMPLATES.blank.css;
    jsEl.value = TEMPLATES.blank.js;

    let debounce;
    function update() {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        iframe.srcdoc = buildSrcDoc(htmlEl.value, cssEl.value, jsEl.value);
      }, 350);
    }
    update();

    htmlEl.addEventListener('input', update);
    cssEl.addEventListener('input', update);
    jsEl.addEventListener('input', update);

    // tabs
    $$('.pg-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        pgState.tab = tab.dataset.tab;
        $$('.pg-tab').forEach((t) => t.classList.toggle('active', t === tab));
        htmlEl.hidden = pgState.tab !== 'html';
        cssEl.hidden = pgState.tab !== 'css';
        jsEl.hidden = pgState.tab !== 'js';
        filename.textContent =
          pgState.tab === 'html'
            ? 'index.html'
            : pgState.tab === 'css'
              ? 'styles.css'
              : 'script.js';
      });
    });

    // devices
    $$('.pg-device').forEach((d) => {
      d.addEventListener('click', () => {
        pgState.device = d.dataset.device;
        $$('.pg-device').forEach((x) => x.classList.toggle('active', x === d));
        frame.style.width = DEVICE_W[pgState.device];
      });
    });

    // run
    $('#pg-run').addEventListener('click', () => {
      iframe.srcdoc = buildSrcDoc(htmlEl.value, cssEl.value, jsEl.value);
      toast('▶ Preview updated');
    });

    // template select
    $('#pg-template').addEventListener('change', (e) => {
      const t = TEMPLATES[e.target.value];
      if (!t) return;
      htmlEl.value = t.html;
      cssEl.value = t.css;
      jsEl.value = t.js;
      update();
      toast('Loaded template: ' + e.target.options[e.target.selectedIndex].text);
      e.target.value = '';
    });

    // reset
    $('#pg-reset').addEventListener('click', () => {
      htmlEl.value = TEMPLATES.blank.html;
      cssEl.value = TEMPLATES.blank.css;
      jsEl.value = TEMPLATES.blank.js;
      update();
      toast('Reset to blank');
    });
  }

  // ---------- Tutor ----------
  function initTutor() {
    const chat = $('#chat');
    const form = $('#chat-form');
    const text = $('#chat-text');
    const send = $('#chat-send');
    const quick = $$('.qp');

    // greeting
    addMessage('assistant', TUTOR.greeting);

    function addMessage(role, content) {
      const el = document.createElement('div');
      el.className = 'msg ' + role;
      el.innerHTML = `
        <div class="msg-avatar">${role === 'assistant' ? '🤖' : '🧑'}</div>
        <div class="msg-bubble">${formatTutorMessage(content)}</div>`;
      chat.appendChild(el);
      chat.scrollTop = chat.scrollHeight;
      // wire copy buttons
      $$('.cb-copy', el).forEach((b) =>
        b.addEventListener('click', () => {
          const pre = $('#' + b.dataset.copy);
          navigator.clipboard.writeText(pre.textContent).then(() => {
            b.textContent = '✓ Copied';
            setTimeout(() => (b.textContent = '📋 Copy'), 1500);
          });
        })
      );
    }

    function addTyping() {
      const el = document.createElement('div');
      el.className = 'msg assistant';
      el.id = 'typing-msg';
      el.innerHTML = `<div class="msg-avatar">🤖</div><div class="msg-bubble"><div class="typing"><span></span><span></span><span></span></div></div>`;
      chat.appendChild(el);
      chat.scrollTop = chat.scrollHeight;
    }
    function removeTyping() {
      const el = $('#typing-msg');
      if (el) el.remove();
    }

    function sendMsg(msg) {
      const content = (msg || '').trim();
      if (!content) return;
      addMessage('user', escapeHtml(content));
      text.value = '';
      text.style.height = 'auto';
      send.disabled = true;
      addTyping();
      // simulate thinking delay
      setTimeout(
        () => {
          removeTyping();
          addMessage('assistant', TUTOR.respond(content));
          send.disabled = false;
        },
        500 + Math.random() * 500
      );
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMsg(text.value);
    });
    text.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMsg(text.value);
      }
    });
    text.addEventListener('input', () => {
      text.style.height = 'auto';
      text.style.height = Math.min(text.scrollHeight, 160) + 'px';
    });
    quick.forEach((q) =>
      q.addEventListener('click', () => sendMsg(q.textContent))
    );

    $('#tutor-clear').addEventListener('click', () => {
      chat.innerHTML = '';
      addMessage('assistant', 'Fresh start! What would you like to learn?');
    });
  }

  function formatTutorMessage(content) {
    // escape, then restore markdown-ish: ```code```, **bold**, `inline`
    let out = escapeHtml(content);
    // fenced code blocks
    out = out.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) =>
      codeBlockHtml(code.replace(/&lt;\/?script&gt;/g, ''), lang || 'code')
    );
    // bold
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // inline code
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    // paragraphs
    out = out
      .split(/\n{2,}/)
      .map((p) => '<p>' + p.replace(/\n/g, '<br>') + '</p>')
      .join('');
    return out;
  }

  // ---------- Progress ----------
  function renderProgress() {
    const progress = loadProgress();
    const completedLessons = DATA.lessons.filter((l) => progress.has(l.slug));
    const totalMinutes = completedLessons.reduce((a, l) => a + l.duration, 0);
    const totalLessons = DATA.lessons.length;
    const overallPct = totalLessons
      ? Math.round((completedLessons.length / totalLessons) * 100)
      : 0;

    // streak: consecutive days ending today or yesterday
    const days = new Set(
      completedLessons.map((l) => {
        // we don't track completion timestamps in localStorage; use today for any completed
        return new Date().toDateString();
      })
    );
    let streak = completedLessons.length > 0 ? 1 : 0;

    // stat cards
    const cards = [
      { icon: '✅', grad: 'linear-gradient(135deg,#34d399,#2dd4bf)', value: `${completedLessons.length}/${totalLessons}`, label: 'Lessons completed', delay: 0 },
      { icon: '⏱', grad: 'linear-gradient(135deg,#fbbf24,#fb923c)', value: `${totalMinutes}m`, label: 'Minutes invested', delay: 0.06 },
      { icon: '🔥', grad: 'linear-gradient(135deg,#fb7185,#e879f9)', value: `${streak}`, label: 'Day streak', delay: 0.12 },
      { icon: '📈', grad: 'linear-gradient(135deg,#22d3ee,#7dd3fc)', value: `${overallPct}%`, label: 'Overall completion', delay: 0.18 },
    ];
    $('#stat-cards').innerHTML = cards
      .map(
        (c) => `
        <div class="stat-card" style="animation-delay:${c.delay}s">
          <div class="sc-icon" style="background:${c.grad}">${c.icon}</div>
          <div class="sc-value">${c.value}</div>
          <div class="sc-label">${c.label}</div>
        </div>`
      )
      .join('');

    // path completion
    const pcHtml = DATA.paths
      .map((p) => {
        const courses = DATA.courses.filter((c) => c.pathSlug === p.slug);
        const total = courses.reduce(
          (a, c) => a + DATA.lessons.filter((l) => l.courseSlug === c.slug).length,
          0
        );
        const done = courses.reduce(
          (a, c) =>
            a +
            DATA.lessons.filter(
              (l) => l.courseSlug === c.slug && progress.has(l.slug)
            ).length,
          0
        );
        const pct = total ? Math.round((done / total) * 100) : 0;
        return `
          <div class="pc-item">
            <div class="pc-head">
              <div class="pc-name"><span class="pc-icon" style="background:${gradientFor(p.gradient)}">${p.icon}</span>${p.title}</div>
              <div class="pc-meta">${done}/${total} · ${pct}%</div>
            </div>
            <div class="pc-bar"><div class="pc-fill" style="background:${gradientFor(p.gradient)}" data-pct="${pct}"></div></div>
          </div>`;
      })
      .join('');
    $('#path-completion').innerHTML = pcHtml;
    requestAnimationFrame(() => {
      $$('.pc-fill').forEach((el) => (el.style.width = el.dataset.pct + '%'));
    });

    // ring
    const r = 70;
    const c = 2 * Math.PI * r;
    $('#progress-ring').innerHTML = `
      <div class="ring-wrap">
        <svg viewBox="0 0 160 160">
          <defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="50%" stop-color="#fbbf24"/>
            <stop offset="100%" stop-color="#f472b6"/>
          </linearGradient></defs>
          <circle class="ring-bg" cx="80" cy="80" r="${r}"/>
          <circle class="ring-fg" cx="80" cy="80" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c - (c * overallPct) / 100}"/>
        </svg>
        <div class="ring-center">
          <div class="ring-pct grad-text">${overallPct}%</div>
          <div class="ring-label">complete</div>
        </div>
      </div>`;
    $('#ring-msg').textContent =
      overallPct === 0
        ? 'Complete your first lesson to fill the ring!'
        : overallPct < 50
          ? 'Great start — keep the momentum.'
          : overallPct < 100
            ? 'More than halfway there!'
            : 'All lessons complete. Legendary!';

    // activity chart — distribute completions across last 7 days (best-effort, all today)
    const today = new Date();
    const dayLabels = [];
    const dayCounts = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      dayLabels.push(d.toLocaleDateString('en', { weekday: 'short' }));
    }
    if (completedLessons.length > 0) dayCounts[6] = completedLessons.length;
    const max = Math.max(1, ...dayCounts);
    const colors = ['#34d399', '#fbbf24', '#f472b6', '#22d3ee', '#a855f7', '#fb7185', '#facc15'];
    $('#activity-chart').innerHTML = dayLabels
      .map(
        (label, i) => `
        <div class="chart-bar-col">
          <div class="chart-count">${dayCounts[i] || ''}</div>
          <div class="chart-bar" style="background:${colors[i]}; height:${(dayCounts[i] / max) * 100}%" title="${dayCounts[i]} lessons"></div>
          <div class="chart-label">${label}</div>
        </div>`
      )
      .join('');
  }

  // ---------- Challenges ----------
  let activeChallenge = null;

  function renderChallenges() {
    const list = $('#ch-list');
    const solved = loadSolved();
    const challenges = [...DATA.challenges].sort((a, b) => a.order - b.order);

    $('#ch-total').textContent = challenges.length;
    const totalPoints = challenges.reduce(
      (a, c) => a + (solved.has(c.slug) ? c.points : 0),
      0
    );
    $('#ch-points').textContent = totalPoints;
    $('#ch-solved').textContent = solved.size;

    list.innerHTML = challenges
      .map((c) => {
        const isSolved = solved.has(c.slug);
        return `
          <button class="ch-item ${isSolved ? 'solved' : ''} ${activeChallenge && activeChallenge.slug === c.slug ? 'active' : ''}" data-slug="${c.slug}">
            <div class="ch-ico">${isSolved ? '✓' : '🔒'}</div>
            <div class="ch-info">
              <div class="ch-title">${c.title}</div>
              <div class="ch-sub"><span class="diff ${c.difficulty}">${c.difficulty}</span> · ${c.points} pts</div>
            </div>
          </button>`;
      })
      .join('');

    $$('.ch-item', list).forEach((item) => {
      item.addEventListener('click', () => {
        activeChallenge = challenges.find((c) => c.slug === item.dataset.slug);
        renderChallengeDetail();
        renderChallenges();
      });
    });
  }

  function renderChallengeDetail() {
    const root = $('#ch-active');
    if (!activeChallenge) {
      root.innerHTML = `<div class="ch-placeholder"><div class="ico-big">💻</div><p>Pick a challenge on the left to begin.</p></div>`;
      return;
    }
    const c = activeChallenge;
    const solved = loadSolved();
    const isSolved = solved.has(c.slug);
    root.innerHTML = `
      <div class="ch-detail">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap">
          <div>
            <h3>${c.title}</h3>
            <div class="ch-tags">
              <span class="tag">${c.category}</span>
              <span class="diff ${c.difficulty}">${c.difficulty}</span>
              <span>· ${c.points} points</span>
            </div>
          </div>
          ${isSolved ? '<span class="pill" style="background:rgba(52,211,153,0.15);color:#6ee7b7;border-color:rgba(52,211,153,0.3)">✓ Solved</span>' : ''}
        </div>
        <p class="ch-desc">${c.description}</p>
        <label>Your solution</label>
        <textarea class="ch-code" id="ch-code" spellcheck="false">${escapeHtml(c.starterCode)}</textarea>
        <div class="ch-actions">
          <button class="btn btn-primary btn-sm" id="ch-run">▶ Run tests</button>
          <button class="btn btn-ghost btn-sm" id="ch-reset">↺ Reset</button>
          <button class="btn btn-ghost btn-sm" id="ch-hint">💡 Hint</button>
          <button class="btn btn-ghost btn-sm" id="ch-solution">✨ Solution</button>
        </div>
        <div id="ch-hint-box"></div>
        <div id="ch-solution-box"></div>
        <div id="ch-result"></div>
      </div>`;

    const codeEl = $('#ch-code');
    $('#ch-run').addEventListener('click', () => {
      try {
        const fn = new Function(`${codeEl.value}\n; return (${c.testSpec});`);
        const ok = fn();
        const result = $('#ch-result');
        if (ok) {
          result.innerHTML = `<div class="ch-result ok">✅ All tests passed. Nice work!</div>`;
          const set = loadSolved();
          if (!set.has(c.slug)) {
            set.add(c.slug);
            saveSolved(set);
            toast(`Challenge solved · +${c.points} pts 🏆`);
            renderChallenges();
          }
        } else {
          result.innerHTML = `<div class="ch-result fail">❌ Tests failed. Check the function output against the examples in the description.</div>`;
        }
      } catch (err) {
        $('#ch-result').innerHTML = `<div class="ch-result fail">⚠️ Runtime error: ${escapeHtml(err.message)}</div>`;
      }
    });
    $('#ch-reset').addEventListener('click', () => {
      codeEl.value = c.starterCode;
      $('#ch-result').innerHTML = '';
    });
    $('#ch-hint').addEventListener('click', () => {
      $('#ch-hint-box').innerHTML = `<div class="ch-hint">💡 ${c.hint}</div>`;
    });
    $('#ch-solution').addEventListener('click', () => {
      $('#ch-solution-box').innerHTML =
        `<label style="margin-top:1rem">Reference solution</label>` +
        codeBlockHtml(c.solution, 'javascript');
      $('#ch-solution-box').querySelector('.cb-copy').addEventListener('click', function () {
        const pre = this.parentElement.nextElementSibling;
        navigator.clipboard.writeText(pre.textContent).then(() => {
          this.textContent = '✓ Copied';
          setTimeout(() => (this.textContent = '📋 Copy'), 1500);
        });
      });
    });
  }

  // ---------- global copy delegation (lesson code blocks) ----------
  function initCopyDelegation() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.cb-copy');
      if (!btn || btn.dataset.wired) return;
      // handled inline above for tutor/challenges; this catches lesson reader
    });
  }

  // ---------- navigation helper ----------
  function navigateTo(id) {
    const item = $(`.nav-item[data-nav="${id}"]`);
    if (item) item.click();
  }

  // ---------- init ----------
  function init() {
    getLearnerId();
    initNav();
    renderLearn();
    initLearnBack();
    initPlayground();
    initTutor();
    initCopyDelegation();

    // wire hero/quick buttons that use data-nav — already handled by global delegation
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
