/* ============================================================
   CodeVoyage — Local AI Tutor Knowledge Base
   A rule-based "DevMentor" that answers common web-dev questions
   without needing a backend. Works fully static on GitHub Pages.

   You can later upgrade this to call a real LLM API by replacing
   the `respond()` function with a fetch() call to your endpoint.
   ============================================================ */

window.CV_TUTOR = (() => {
  const KB = [
    {
      keys: ['closure', 'closures'],
      answer:
        'A **closure** is a function that "remembers" the variables from the scope where it was created — even after that outer scope has finished running.\n\n```javascript\nfunction counter() {\n  let n = 0;\n  return () => ++n; // closes over `n`\n}\nconst tick = counter();\ntick(); tick(); // 2\n```\n\nClosures power data privacy, factories, and partial application. Next step: try building a `once(fn)` helper that only runs a function the first time.',
    },
    {
      keys: ['let', 'const', 'var', 'difference between let and const', 'variable'],
      answer:
        '**`const`** — a binding that cannot be reassigned. Use this by default.\n**`let`** — a binding you can reassign. Use only when needed.\n**`var`** — old, function-scoped, hoisted. **Avoid.**\n\n```javascript\nconst user = { name: "Ada" };\nuser.name = "Grace"; // OK (mutating the object)\n// user = {}; // TypeError (reassigning the binding)\n\nlet count = 0;\ncount += 1; // fine\n```\n\nNext step: enable `"noUnusedLocals"` and prefer `const` everywhere a reassignment isn\'t obvious.',
    },
    {
      keys: ['flexbox', 'flex', 'center', 'centering', 'justify-content', 'align-items'],
      answer:
        '**Flexbox** is a one-dimensional layout system. Set `display: flex` on a container and its children become flex items.\n\n```css\n.center {\n  display: flex;\n  justify-content: center; /* main axis */\n  align-items: center;     /* cross axis */\n  gap: 1rem;\n}\n```\n\n`justify-content` controls the main axis, `align-items` the cross axis. `gap` spaces items without margin hacks. Next step: try `flex: 1` on a child to make it grow.',
    },
    {
      keys: ['grid', 'css grid', 'template-columns', 'template-areas'],
      answer:
        '**CSS Grid** controls rows **and** columns at once — perfect for page layouts.\n\n```css\n.page {\n  display: grid;\n  grid-template-columns: 1fr 3fr;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  min-height: 100vh;\n}\n```\n\n`fr` distributes free space proportionally. `grid-template-areas` lets you literally draw your layout in CSS. Next step: pair Grid for the page with Flexbox inside components.',
    },
    {
      keys: ['hook', 'hooks', 'usestate', 'useeffect', 'react hook'],
      answer:
        'A **hook** is a function that lets a function component "hook into" React features.\n\n- `useState(initialValue)` — local state.\n- `useEffect(fn, deps)` — sync with external systems (fetch, subscriptions, DOM).\n\n```jsx\nfunction Timer() {\n  const [s, setS] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setS(n => n + 1), 1000);\n    return () => clearInterval(id); // cleanup!\n  }, []);\n  return <span>{s}s</span>;\n}\n```\n\nNext step: extract reusable logic into a custom hook (name it `useSomething`).',
    },
    {
      keys: ['usestate', 'state', 'react state'],
      answer:
        '`useState` gives a component memory between renders.\n\n```jsx\nconst [count, setCount] = useState(0);\n```\n\n- The setter is **async** — call it with the new value or a function: `setCount(n => n + 1)`.\n- If you can compute a value during render, **don\'t** put it in state.\n- State updates are batched; reading `count` right after `setCount` shows the old value.\n\nNext step: lift shared state up to the nearest common parent.',
    },
    {
      keys: ['useeffect', 'effect', 'side effect'],
      answer:
        '`useEffect(fn, deps)` runs after render to sync with the outside world.\n\n```jsx\nuseEffect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(...);\n  return () => ctrl.abort(); // cleanup on unmount/re-run\n}, [url]); // only re-run when url changes\n```\n\nRules:\n- `[]` → run once on mount.\n- `[a, b]` → run when `a` or `b` change.\n- No array → run after every render (usually a mistake).\n\nNext step: always clean up subscriptions, timers, and abort fetches.',
    },
    {
      keys: ['props', 'component', 'components'],
      answer:
        'A **component** is a function returning JSX. **Props** are its inputs — they flow down from parent to child.\n\n```jsx\nfunction Button({ label, onClick, variant = "primary" }) {\n  return (\n    <button className={`btn btn-${variant}`} onClick={onClick}>\n      {label}\n    </button>\n  );\n}\n```\n\nKeep components small, give them one job, and destructure props. Next step: compose small components instead of building one giant one.',
    },
    {
      keys: ['async', 'await', 'promise', 'promises', 'asynchronous'],
      answer:
        'A **Promise** represents a future value. `async/await` makes async code read top-to-bottom.\n\n```javascript\nasync function loadUsers(ids) {\n  const users = await Promise.all(\n    ids.map(id => fetch(`/api/users/${id}`).then(r => r.json()))\n  );\n  return users;\n}\n```\n\n- Wrap `await` in `try/catch` for errors.\n- Use `Promise.all` to run independent work in parallel — way faster than awaiting in sequence.\n\nNext step: add an AbortController so users can cancel in-flight requests.',
    },
    {
      keys: ['semantic', 'semantic html', 'accessibility', 'aria'],
      answer:
        '**Semantic HTML** uses elements that describe meaning, not just appearance: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`.\n\nBenefits: screen readers navigate by it, SEO improves, and your code self-documents.\n\n```html\n<main>\n  <article>\n    <h1>Title</h1>\n    <section><h2>Sub</h2></section>\n  </article>\n</main>\n```\n\nReach for `aria-*` only when native HTML can\'t express what you need. Next step: pair every `<input>` with a `<label>`.',
    },
    {
      keys: ['dom', 'queryselector', 'element', 'classlist'],
      answer:
        'The **DOM** is the live object tree the browser builds from your HTML.\n\n```javascript\nconst btn = document.querySelector(".toggle");\nbtn.addEventListener("click", () => {\n  btn.classList.toggle("is-active");\n});\n```\n\n- `querySelector` / `querySelectorAll` use CSS selectors.\n- `textContent` is safe; `innerHTML` can introduce XSS with untrusted data.\n- `classList.add/remove/toggle` beats manual string juggling.\n\nNext step: use **event delegation** — one listener on a parent instead of many on children.',
    },
    {
      keys: ['event delegation', 'delegation', 'event.target', 'closest'],
      answer:
        '**Event delegation** attaches one listener to a parent and uses `event.target` to handle clicks on any child — even ones added later.\n\n```javascript\nlist.addEventListener("click", (e) => {\n  const item = e.target.closest(".todo-item");\n  if (!item) return;\n  item.classList.toggle("done");\n});\n```\n\nIt saves memory and handles dynamic content automatically. Next step: use it for any list of interactive items.',
    },
    {
      keys: ['responsive', 'media query', 'media queries', 'container query', 'clamp'],
      answer:
        '**Responsive design** = looks great on every screen. Go mobile-first.\n\n```css\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); }\n\n@container (min-width: 400px) {\n  .card { display: grid; grid-template-columns: 1fr 2fr; }\n}\n```\n\n- `clamp(min, preferred, max)` for fluid type.\n- **Container queries** let a component respond to its parent — true reusability.\n- Use `min-width` media queries to enhance upward.\n\nNext step: audit your breakpoints — you usually need fewer than you think.',
    },
    {
      keys: ['next.js', 'nextjs', 'app router', 'server component'],
      answer:
        '**Next.js App Router** maps the file system to routes: `app/dashboard/page.tsx` → `/dashboard`. `layout.tsx` wraps pages and persists across navigation.\n\nServer Components are the default — they run on the server, ship zero JS, and can hit the database directly. Add `"use client"` only where you need interactivity.\n\n```tsx\n// app/page.tsx\nexport default async function Page() {\n  const items = await db.item.findMany();\n  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>;\n}\n```\n\nNext step: keep heavy data-fetching in Server Components; isolate interactivity in small Client Components.',
    },
    {
      keys: ['prisma', 'database', 'orm', 'db'],
      answer:
        '**Prisma** is a typed ORM. Define a schema, run `prisma db push`, and query with full autocomplete.\n\n```prisma\nmodel Post {\n  id     String @id @default(cuid())\n  title  String\n  author User  @relation(fields: [authorId], references: [id])\n}\n```\n\n```typescript\nconst posts = await db.post.findMany({ where: { published: true } });\n```\n\nNext step: use `select` to fetch only the columns you need — fewer over-fetching surprises.',
    },
    {
      keys: ['api', 'rest', 'fetch', 'endpoint'],
      answer:
        'A **REST API** exposes resources over HTTP verbs: GET (read), POST (create), PUT/PATCH (update), DELETE.\n\n```javascript\nconst res = await fetch("/api/items", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Hello" }),\n});\nconst created = await res.json();\n```\n\nNext step: always check `res.ok` and handle non-2xx responses before parsing JSON.',
    },
    {
      keys: ['css selector', 'specificity', 'cascade'],
      answer:
        'The **cascade** picks the winner when multiple rules target the same element. Order of precedence:\n\n1. `!important` (avoid)\n2. Inline styles\n3. Specificity: IDs > classes/attributes > elements\n4. Source order (last wins)\n\n```css\n.btn { }              /* 0,1,0 */\n#nav .btn { }         /* 1,1,0 */\nbutton.btn.primary { }/* 0,2,1 */\n```\n\nNext step: prefer classes over IDs for styling to keep specificity flat and predictable.',
    },
    {
      keys: ['xss', 'security', 'sanitize', 'innerhtml'],
      answer:
        '**XSS** (cross-site scripting) happens when untrusted data is rendered as HTML/JS. Defense:\n\n- Use `textContent` instead of `innerHTML` for plain text.\n- Never interpolate user input into `innerHTML` or `eval`.\n- Sanitize HTML with a library like DOMPurify.\n- Set a Content-Security-Policy header.\n\n```javascript\nel.textContent = userInput; // safe\nel.innerHTML = userInput;   // ❌ dangerous\n```\n\nNext step: audit every `innerHTML` / `dangerouslySetInnerHTML` in your project.',
    },
  ];

  const GREETING =
    "Hey! I'm **DevMentor**, your local web-dev tutor. I can explain HTML, CSS, JavaScript, React, and full-stack concepts, and review small snippets. (I run entirely in your browser — no server required!)";

  const FALLBACKS = [
    "I focus on HTML, CSS, JavaScript, React, and full-stack topics. Try asking about **closures**, **flexbox**, **useEffect**, **async/await**, or **semantic HTML** — I have detailed notes on those.",
    "Good question! For the deepest coverage, ask me about a specific concept like **promises**, **CSS Grid**, **React hooks**, or **event delegation** and I'll walk you through it with an example.",
    "I'm a lightweight offline tutor, so I'm best at common web-dev fundamentals. Pick a topic like **let vs const**, **flexbox centering**, or **the DOM** and I'll give you a crisp explanation.",
  ];

  function normalize(s) {
    return s.toLowerCase();
  }

  function respond(message) {
    const q = normalize(message);

    if (!q.trim()) return "Ask me anything about web development!";

    let best = null;
    let bestScore = 0;
    for (const entry of KB) {
      let score = 0;
      for (const k of entry.keys) {
        if (q.includes(k)) score += k.length; // longer matches weigh more
      }
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    }

    if (best && bestScore > 0) {
      return best.answer;
    }

    // fallback rotation
    return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
  }

  return { respond, greeting: GREETING };
})();
