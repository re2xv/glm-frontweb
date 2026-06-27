/* ============================================================
   CodeVoyage — Static Site Data
   All learning content, challenges, and the local AI-tutor
   knowledge base. No backend required.
   ============================================================ */

window.CV_DATA = {
  paths: [
    {
      slug: 'html-css',
      title: 'HTML & CSS Foundations',
      tagline: 'Structure & style the web',
      description:
        'Master the building blocks of the web. Learn semantic HTML, modern CSS layout, responsive design, and beautiful visual styling from scratch.',
      icon: '🎨',
      gradient: 'from-rose-500 to-orange-400',
      level: 'Beginner',
      duration: '3 weeks',
      order: 1,
    },
    {
      slug: 'javascript',
      title: 'JavaScript Essentials',
      tagline: 'Make the web interactive',
      description:
        'Go from variables to async programming. Understand the language that powers every modern web app, with real DOM manipulation and event handling.',
      icon: '⚙️',
      gradient: 'from-amber-500 to-yellow-400',
      level: 'Beginner → Intermediate',
      duration: '5 weeks',
      order: 2,
    },
    {
      slug: 'react',
      title: 'React Mastery',
      tagline: 'Build component-driven UIs',
      description:
        'Learn React the modern way: hooks, state, effects, and patterns used by top engineering teams to build scalable interfaces.',
      icon: '⚛️',
      gradient: 'from-cyan-500 to-teal-400',
      level: 'Intermediate',
      duration: '6 weeks',
      order: 3,
    },
    {
      slug: 'fullstack',
      title: 'Full-Stack with Next.js',
      tagline: 'Ship production apps',
      description:
        'Combine frontend and backend into one cohesive stack. App Router, API routes, Prisma, auth, and deployment — everything you need to ship.',
      icon: '🚀',
      gradient: 'from-violet-500 to-fuchsia-400',
      level: 'Advanced',
      duration: '7 weeks',
      order: 4,
    },
  ],

  courses: [
    // HTML & CSS
    {
      slug: 'semantic-html',
      pathSlug: 'html-css',
      title: 'Semantic HTML',
      description: 'Write HTML that is meaningful, accessible and SEO-friendly.',
      icon: '📄',
      order: 1,
    },
    {
      slug: 'modern-css-layout',
      pathSlug: 'html-css',
      title: 'Modern CSS Layout',
      description: 'Flexbox, Grid and responsive design that just works.',
      icon: '📐',
      order: 2,
    },
    // JavaScript
    {
      slug: 'js-fundamentals',
      pathSlug: 'javascript',
      title: 'JavaScript Fundamentals',
      description: 'Variables, types, functions and control flow.',
      icon: '🔢',
      order: 1,
    },
    {
      slug: 'dom-events',
      pathSlug: 'javascript',
      title: 'DOM & Events',
      description: 'Manipulate the page and respond to users.',
      icon: '🖱️',
      order: 2,
    },
    {
      slug: 'async-js',
      pathSlug: 'javascript',
      title: 'Async JavaScript',
      description: 'Promises, async/await and fetching data.',
      icon: '🌀',
      order: 3,
    },
    // React
    {
      slug: 'react-core',
      pathSlug: 'react',
      title: 'React Core Concepts',
      description: 'Components, props and JSX.',
      icon: '🧩',
      order: 1,
    },
    {
      slug: 'react-patterns',
      pathSlug: 'react',
      title: 'React Patterns',
      description: 'Composition, context and custom hooks.',
      icon: '📦',
      order: 2,
    },
    // Fullstack
    {
      slug: 'nextjs-app-router',
      pathSlug: 'fullstack',
      title: 'Next.js App Router',
      description: 'Routing, layouts and server components.',
      icon: '🛣️',
      order: 1,
    },
    {
      slug: 'api-prisma',
      pathSlug: 'fullstack',
      title: 'API Routes & Prisma',
      description: 'Build a typed data layer end to end.',
      icon: '🗄️',
      order: 2,
    },
  ],

  lessons: [
    {
      courseSlug: 'semantic-html',
      slug: 'document-structure',
      title: 'The Anatomy of a Document',
      summary: 'Understand every part of an HTML document.',
      content:
        'Every HTML page starts with the same skeleton. The <!DOCTYPE html> declaration tells the browser to use standards mode. The <html> element wraps everything, <head> holds metadata (title, charset, links to stylesheets), and <body> holds the visible content.\n\nSemantic elements like <header>, <nav>, <main>, <article>, <section>, and <footer> describe the role of the content, not just how it looks. This matters for screen readers, search engines, and other developers reading your code.',
      codeExample:
        '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <title>My Page</title>\n  </head>\n  <body>\n    <header>\n      <nav>...</nav>\n    </header>\n    <main>\n      <article>\n        <h1>Hello, web!</h1>\n        <p>This is semantic HTML.</p>\n      </article>\n    </main>\n    <footer>© 2025</footer>\n  </body>\n</html>',
      order: 1,
      duration: 8,
    },
    {
      courseSlug: 'semantic-html',
      slug: 'forms-accessibility',
      title: 'Forms & Accessibility',
      summary: 'Build forms everyone can use, including assistive tech.',
      content:
        'A great form is more than inputs. Always pair each input with a <label> using the for/id link. Use the right type (email, tel, date) to trigger the correct mobile keyboard and built-in validation.\n\naria-* attributes fill the gaps when native HTML is not enough. For example, aria-required="true" and aria-describedby link an input to its hint text so screen readers announce it.',
      codeExample:
        '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required />\n  <p id="email-hint">We never share your email.</p>\n  <button type="submit">Subscribe</button>\n</form>',
      order: 2,
      duration: 10,
    },
    {
      courseSlug: 'modern-css-layout',
      slug: 'flexbox',
      title: 'Flexbox Fundamentals',
      summary: 'Align and distribute items along one dimension.',
      content:
        'Flexbox is a one-dimensional layout model. Set display: flex on a container and its children become flex items. Use justify-content for the main axis and align-items for the cross axis.\n\nThe gap property replaced the old margin hacks for spacing between flex items. Combine flex: 1 on items to make them grow and fill available space equally.',
      codeExample:
        '.row {\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.grow { flex: 1; }',
      order: 1,
      duration: 9,
    },
    {
      courseSlug: 'modern-css-layout',
      slug: 'css-grid',
      title: 'CSS Grid for Two-Dimensional Layouts',
      summary: 'Control rows and columns at the same time.',
      content:
        'Grid shines when you need to control both rows and columns. grid-template-columns: repeat(3, 1fr) creates three equal columns. The fr unit distributes free space proportionally.\n\nUse grid-template-areas to draw your layout in CSS — it reads almost like a picture of the page and is incredibly maintainable.',
      codeExample:
        '.page {\n  display: grid;\n  grid-template-columns: 1fr 3fr;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  min-height: 100vh;\n}',
      order: 2,
      duration: 12,
    },
    {
      courseSlug: 'modern-css-layout',
      slug: 'responsive-design',
      title: 'Responsive Design & Container Queries',
      summary: 'Design once, look great on every screen.',
      content:
        'Start mobile-first, then enhance with min-width media queries. Modern CSS adds container queries — components that respond to their parent\'s width instead of the viewport, making truly reusable components possible.\n\nFluid typography with clamp() lets font sizes scale smoothly between min and max sizes without breakpoints.',
      codeExample:
        'h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}\n\n.card-container { container-type: inline-size; }\n\n@container (min-width: 400px) {\n  .card { display: grid; grid-template-columns: 1fr 2fr; }\n}',
      order: 3,
      duration: 11,
    },
    {
      courseSlug: 'js-fundamentals',
      slug: 'variables-types',
      title: 'Variables & Types',
      summary: 'let, const and the dynamic type system.',
      content:
        'JavaScript has seven primitive types: string, number, bigint, boolean, undefined, null, and symbol. Objects and arrays are reference types.\n\nPrefer const by default, reach for let only when reassignment is needed, and never use var. const on an object locks the binding, not the contents — you can still mutate the object.',
      codeExample:
        'const user = { name: "Ada" };\nuser.name = "Grace";        // OK — mutating\n// user = { name: "Grace" };   // TypeError — reassigning\n\nlet count = 0;\ncount += 1;',
      order: 1,
      duration: 10,
    },
    {
      courseSlug: 'js-fundamentals',
      slug: 'functions-scope',
      title: 'Functions & Scope',
      summary: 'Arrow functions, closures and the scope chain.',
      content:
        'Functions are first-class values: pass them around, return them, store them. Arrow functions inherit this from the surrounding scope, which makes them perfect for short callbacks.\n\nA closure is a function that remembers the variables where it was created. This is how factories, counters, and private state work in JS.',
      codeExample:
        'const add = (a) => (b) => a + b;\nconst add5 = add(5);\nconsole.log(add5(10)); // 15\n\nfunction counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst tick = counter();\ntick(); tick(); // 2',
      order: 2,
      duration: 12,
    },
    {
      courseSlug: 'dom-events',
      slug: 'dom-traversal',
      title: 'Selecting & Modifying Elements',
      summary: 'querySelector, classList, and templates.',
      content:
        'document.querySelector and querySelectorAll use CSS selectors to find elements. Modify content with textContent (safe) or innerHTML (careful with untrusted data — XSS risk).\n\nToggle classes with classList.add/remove/toggle. For repeated markup, use <template> elements and cloneNode(true) for performance.',
      codeExample:
        'const btn = document.querySelector(".toggle");\nbtn.addEventListener("click", () => {\n  btn.classList.toggle("is-active");\n});',
      order: 1,
      duration: 10,
    },
    {
      courseSlug: 'dom-events',
      slug: 'event-delegation',
      title: 'Event Delegation',
      summary: 'One listener to rule them all.',
      content:
        'Instead of attaching a listener to every item in a list, attach one to the parent and use event.target. This handles dynamically added children automatically and saves memory.\n\nUse event.closest(".item") to find the relevant ancestor regardless of which nested element was clicked.',
      codeExample:
        'list.addEventListener("click", (e) => {\n  const item = e.target.closest(".todo-item");\n  if (!item) return;\n  item.classList.toggle("done");\n});',
      order: 2,
      duration: 9,
    },
    {
      courseSlug: 'async-js',
      slug: 'promises',
      title: 'Promises & async/await',
      summary: 'Tame asynchronous code the modern way.',
      content:
        'A Promise represents a future value. async/await is syntactic sugar that lets you write async code that looks synchronous. Always wrap await in try/catch for error handling.\n\nRun independent promises in parallel with Promise.all — much faster than awaiting them one by one.',
      codeExample:
        'async function loadUsers(ids) {\n  const users = await Promise.all(\n    ids.map(id => fetch(`/api/users/${id}`).then(r => r.json()))\n  );\n  return users;\n}',
      order: 1,
      duration: 13,
    },
    {
      courseSlug: 'react-core',
      slug: 'components-props',
      title: 'Components & Props',
      summary: 'Build UIs out of reusable functions.',
      content:
        'A React component is a function that returns JSX. Props are the inputs — they flow down from parent to child. Keep components small and focused; compose them like LEGO bricks.\n\nAlways destructure props and give components a single responsibility. Pass primitive props when possible so children re-render less.',
      codeExample:
        'function Button({ label, onClick, variant = "primary" }) {\n  return (\n    <button className={`btn btn-${variant}`} onClick={onClick}>\n      {label}\n    </button>\n  );\n}',
      order: 1,
      duration: 11,
    },
    {
      courseSlug: 'react-core',
      slug: 'state-effects',
      title: 'State & Effects',
      summary: 'useState and useEffect done right.',
      content:
        'useState holds local state between renders. useEffect synchronizes external systems (subscriptions, fetch, DOM). Always include a dependency array, and clean up subscriptions in the return function.\n\nRule of thumb: if you can derive a value during render, don\'t put it in state.',
      codeExample:
        'function Timer() {\n  const [seconds, setSeconds] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setSeconds(s => s + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n  return <span>{seconds}s</span>;\n}',
      order: 2,
      duration: 14,
    },
    {
      courseSlug: 'react-patterns',
      slug: 'custom-hooks',
      title: 'Custom Hooks',
      summary: 'Extract and reuse stateful logic.',
      content:
        'If multiple components share the same stateful logic, extract it into a custom hook. Name it starting with use. Custom hooks compose naturally with other hooks and keep your components readable.',
      codeExample:
        'function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() =>\n    JSON.parse(localStorage.getItem(key)) ?? initial\n  );\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n  return [value, setValue];\n}',
      order: 1,
      duration: 12,
    },
    {
      courseSlug: 'nextjs-app-router',
      slug: 'file-based-routing',
      title: 'File-Based Routing',
      summary: 'Folders become routes automatically.',
      content:
        'In the App Router, the file system defines your routes. app/dashboard/page.tsx maps to /dashboard. layout.tsx wraps pages and preserves state across navigations.\n\nServer Components are the default — they run on the server, ship zero JS, and can query the database directly. Add "use client" only when you need interactivity.',
      codeExample:
        '// app/dashboard/page.tsx\nimport { db } from "@/lib/db";\n\nexport default async function Page() {\n  const items = await db.item.findMany();\n  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>;\n}',
      order: 1,
      duration: 13,
    },
    {
      courseSlug: 'api-prisma',
      slug: 'route-handlers',
      title: 'Route Handlers',
      summary: 'HTTP endpoints with a single function.',
      content:
        'Route Handlers live in route.ts files. Export named functions (GET, POST, …) for each HTTP verb. Validate input with Zod, then talk to the database through Prisma.\n\nReturn typed NextResponse.json() payloads so your client gets full type safety.',
      codeExample:
        '// app/api/items/route.ts\nimport { NextResponse } from "next/server";\nimport { z } from "zod";\nimport { db } from "@/lib/db";\n\nconst Schema = z.object({ name: z.string().min(1) });\n\nexport async function POST(req) {\n  const body = await req.json();\n  const data = Schema.parse(body);\n  const item = await db.item.create({ data });\n  return NextResponse.json(item, { status: 201 });\n}',
      order: 1,
      duration: 14,
    },
  ],

  challenges: [
    {
      slug: 'reverse-string',
      title: 'Reverse a String',
      description:
        'Write a function that takes a string and returns it reversed. For example, "hello" → "olleh".',
      difficulty: 'Easy',
      category: 'JavaScript',
      points: 10,
      starterCode:
        'function reverseString(str) {\n  // Your code here\n  return str;\n}',
      solution:
        'function reverseString(str) {\n  return str.split("").reverse().join("");\n}',
      hint: 'Strings can be turned into arrays with .split(""), reversed, and joined back.',
      testSpec: 'reverseString("hello")==="olleh" && reverseString("React")==="tcaeR"',
      order: 1,
    },
    {
      slug: 'sum-even',
      title: 'Sum of Even Numbers',
      description:
        'Given an array of numbers, return the sum of all even numbers.',
      difficulty: 'Easy',
      category: 'JavaScript',
      points: 15,
      starterCode:
        'function sumEven(nums) {\n  // Your code here\n  return 0;\n}',
      solution:
        'function sumEven(nums) {\n  return nums.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);\n}',
      hint: 'Filter the even numbers, then reduce them into a single sum.',
      testSpec: 'sumEven([1,2,3,4,5,6])===12 && sumEven([1,3,5])===0',
      order: 2,
    },
    {
      slug: 'flatten-array',
      title: 'Flatten Nested Array',
      description:
        'Given a nested array, return a flat array with all values. e.g. [1,[2,[3,4],5]] → [1,2,3,4,5].',
      difficulty: 'Medium',
      category: 'JavaScript',
      points: 25,
      starterCode:
        'function flatten(arr) {\n  // Your code here\n  return arr;\n}',
      solution: 'function flatten(arr) {\n  return arr.flat(Infinity);\n}',
      hint: 'Array.prototype.flat accepts a depth argument — Infinity flattens everything.',
      testSpec:
        'JSON.stringify(flatten([1,[2,[3,4],5]]))===JSON.stringify([1,2,3,4,5])',
      order: 3,
    },
    {
      slug: 'css-center',
      title: 'Center a Div',
      description:
        'Return a CSS object that perfectly centers content both horizontally and vertically using flexbox. The test checks for display:flex and center alignment.',
      difficulty: 'Easy',
      category: 'CSS',
      points: 10,
      starterCode:
        'function centerStyle() {\n  // Return an object of CSS properties\n  return {};\n}',
      solution:
        'function centerStyle() {\n  return { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" };\n}',
      hint: 'display:flex + justify-content:center + align-items:center does the trick.',
      testSpec:
        'const s=centerStyle(); s.display==="flex" && s.justifyContent==="center" && s.alignItems==="center"',
      order: 4,
    },
    {
      slug: 'debounce',
      title: 'Implement Debounce',
      description:
        'Write a debounce(fn, delay) that returns a function which only invokes fn after delay ms of silence.',
      difficulty: 'Hard',
      category: 'JavaScript',
      points: 40,
      starterCode: 'function debounce(fn, delay) {\n  // Your code here\n}',
      solution:
        'function debounce(fn, delay) {\n  let t;\n  return function (...args) {\n    clearTimeout(t);\n    t = setTimeout(() => fn.apply(this, args), delay);\n  };\n}',
      hint: 'Use setTimeout and clearTimeout to reset the timer on every call.',
      testSpec: 'typeof debounce(()=>{},100)==="function"',
      order: 5,
    },
  ],
};
