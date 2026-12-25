/* the five stages: one source of truth for the roadmap overview and the steps page */
var STAGES = [
  {
    id: 1, name: 'UI/UX', tag: 'See like a user',
    title: 'Stage 1 — UI/UX: learn to see like a user',
    desc: 'Design is not decoration. This stage is about understanding people: what they tap, what confuses them, and how a screen guides them without words. No production code here, just sketching, questioning and testing.',
    tools: ['Figma', 'Paper and pen', 'FigJam'],
    done: 'You can take one idea and produce a tested, clickable Figma prototype with a clear hierarchy and a colour and type system, and hand it to a developer without explaining it.',
    groups: [
      { label: 'Understand the user', items: [
        'Design tools: pages, frames, and one organised Figma file from day one',
        'UI vs UX: what you see (the interface) vs what you feel (the experience)',
        'Watch how people scan: they look for the obvious first action instead of reading',
        'Write five short questions and ask two real people before designing anything'
      ]},
      { label: 'Plan before pixels', items: [
        'Sitemap: every page and section in order, before any screen exists',
        'User flow: the step-by-step path for one task, including going back and cancelling',
        'Persona: a one-page profile of the person the thing is being built for',
        'Paper wireframes: grey boxes and real words, no colour yet'
      ]},
      { label: 'Make it testable', items: [
        'Figma wireframes: the same screens built digitally so they are easy to change',
        'Colour and type system: one small palette, two fonts at most, sizes decided once',
        'Spacing scale: one set of numbers used everywhere, not gaps eyeballed per screen',
        'Components and states: buttons, inputs and cards in normal, hover, disabled, empty and error',
        'Clickable prototype, tested with two people, then fix the biggest problem it showed'
      ]}
    ]
  },
  {
    id: 2, name: 'Front-End', tag: 'Build the screens',
    title: 'Stage 2 — Front-End: build the screens',
    desc: 'Turning a design into a page that works on a phone and on a laptop. HTML for structure, CSS for layout, JavaScript for behaviour, and Git from the first day so nothing is lost.',
    tools: ['HTML', 'CSS', 'Flexbox', 'Grid', 'JavaScript', 'Git'],
    done: 'A designed screen becomes a working multi-page site, readable on a phone, with a form that checks itself and no console errors, published on GitHub Pages.',
    groups: [
      { label: 'Structure', items: [
        'Semantic HTML: header, nav, main, section, footer',
        'One h1 per page, then h2 and h3 in order, no skipping levels',
        'Links and images: href, src, and alt text that describes the picture',
        'Forms with a label tied to every input, not just a placeholder'
      ]},
      { label: 'Layout and style', items: [
        'The box model, and box-sizing: border-box from the first line',
        'Flexbox for a row, Grid for two dimensions at once',
        'One stylesheet in its own file, not inline styles on every element',
        'Media queries at 640px and 900px: three columns, then two, then one'
      ]},
      { label: 'Behaviour', items: [
        'Variables, functions, arrays and objects',
        'The DOM: select an element and change what it says',
        'Events: make a click or a keystroke do something',
        'Form validation in JavaScript, with the error under the field it belongs to',
        'localStorage: remember something after the page is closed'
      ]},
      { label: 'Ship it', items: [
        'Git: a commit after every working piece, with a message that says what changed',
        'GitHub: one public repo per project, README written in my own words',
        'GitHub Pages: the live link opened on my phone, not just my laptop'
      ]}
    ]
  },
  {
    id: 3, name: 'Back-End', tag: 'Power the logic',
    title: 'Stage 3 — Back-End: power the logic',
    desc: 'The part the visitor never sees: a server that answers a request, checks who is allowed to ask, and sends data back. Node.js and Express, one small route at a time.',
    tools: ['Node.js', 'Express', 'Postman'],
    done: 'Your server receives a request, validates it, applies a rule and returns clear JSON, tested in Postman, with every secret kept in an environment variable.',
    groups: [
      { label: 'A server that answers', items: [
        'The terminal without fear: cd, ls, and running a file',
        'Node.js: run a JavaScript file outside the browser',
        'Express: one route that answers with text, then with JSON'
      ]},
      { label: 'A real API', items: [
        'GET, POST, PUT and DELETE, and what each one is for',
        'Read a request body and send a response back',
        'Status codes: 200, 201, 400, 401, 404, 500 and when each is honest',
        'Test every route in Postman before the front end touches it'
      ]},
      { label: 'Access', items: [
        'Environment variables for anything secret, never in the code',
        'Hashing passwords, never storing them as plain text',
        'Sessions or tokens: how the server remembers who is asking'
      ]}
    ]
  },
  {
    id: 4, name: 'Database', tag: 'Store the data',
    title: 'Stage 4 — Database: store the data',
    desc: 'Where the data actually lives after the browser closes. SQL first, then PostgreSQL, then joining a real database to the API.',
    tools: ['SQL', 'PostgreSQL', 'psql'],
    done: 'You can design a schema on paper, then create, read, update and delete real rows with SQL and JOINs, and serve them from your own API.',
    groups: [
      { label: 'SQL', items: [
        'SELECT, INSERT, UPDATE and DELETE on a table you made yourself',
        'Tables, types, primary keys and foreign keys',
        'One-to-many and many-to-many, drawn on paper before it is written',
        'JOIN and GROUP BY on rows that actually exist'
      ]},
      { label: 'Connect it', items: [
        'PostgreSQL installed, psql open, a database of my own',
        'The API reads and writes through queries, not a hardcoded array',
        'Never glue user text into a query: parameters only'
      ]}
    ]
  },
  {
    id: 5, name: 'Full Stack', tag: 'The destination',
    title: 'Stage 5 — Full Stack: put it all together',
    desc: 'One real project with a front end, an API and a database, deployed and written up. This is the stage that turns the list above into something a stranger can open and use.',
    tools: ['Everything above'],
    done: 'One complete application, designed, built, deployed, and written up publicly: the problem, the build, what broke, and what you would change.',
    groups: [
      { label: 'One real project', items: [
        'One project with a real front end, an API and a database behind it',
        'Deploy the front end and the API, and keep them talking to each other',
        'Secrets stay in environment variables, never in the repository',
        'Fix what breaks in production, and keep the notes on how',
        'Write it up as a case study someone can read in five minutes'
      ]}
    ]
  }
];
