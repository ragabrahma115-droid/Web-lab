/* one place for the lesson data, used by the lessons grid and the lesson page */
var LESSONS = [
  { id:'html-structure', topic:'HTML', title:'HTML structure and the tags I actually use', mins:4,
    body:'A page is a head and a body. Headings go from h1 to h6, and only one h1 belongs on a page.',
    where:'Sphinx free HTML course, session 1.',
    confused:'Why a page is not allowed more than one h1. It looked like a rule with no reason behind it.',
    fix:'Headings are an outline, not a font size. If I want text bigger, that is CSS. One h1, then h2 for the main sections, h3 inside them. A screen reader uses the same outline to jump between sections, which is why skipping levels breaks it.',
    snippet:{ lang:'html', code:'<h1>Rahma\'s Web Lab</h1>\n<h2>Latest lesson</h2>\n<p>Text goes in a paragraph, not in <br> tags.</p>' } },

  { id:'links-images', topic:'HTML', title:'Links, images and tables', mins:4,
    body:'A link needs href, an image needs src and alt. Alt text is not optional.',
    where:'Sphinx course, session 2, plus the alt text page on W3C.',
    confused:'alt and title looked like the same thing, so I used whichever came to mind.',
    fix:'title shows a tooltip on hover, and most people never hover. alt is read out loud by a screen reader and shown when the image fails to load. If the image is pure decoration, alt="" and move on.',
    snippet:{ lang:'html', code:'<img src="img/portfolio.png" alt="Screenshot of my portfolio homepage">' } },

  { id:'css-three-ways', topic:'CSS', title:'Three ways to add CSS', mins:3,
    body:'Inline, internal in a style tag, or external in its own file.',
    where:'Sphinx CSS, session 1.',
    confused:'Inline styles worked immediately, so I did not see why I should bother with a separate file.',
    fix:'Because the site has seven pages. Changing a colour in one stylesheet changed all seven; inline meant seven edits and one page I always forgot. External from the first line now.' },

  { id:'box-model', topic:'CSS', title:'The box model: margin, border, padding', mins:5,
    body:'Every element is a box. Padding is space inside the border, margin is space outside it.',
    where:'Sphinx CSS, session 2.',
    confused:'A card I set to 300px was 340px wide on the page and I could not find the extra 40px.',
    fix:'width measures the content box by default, then padding and border are added on top of it. box-sizing: border-box makes width include them, which is what I meant every time.',
    snippet:{ lang:'css', code:'*, *::before, *::after { box-sizing: border-box; }' } },

  { id:'flexbox-row', topic:'CSS', title:'Flexbox: three cards in one row', mins:6,
    body:'display: flex on the parent turns the children into a row, and gap spaces them.',
    where:'Sphinx CSS, session 3, then Flexbox Froggy until it stuck.',
    confused:'justify-content and align-items both moved things, and I kept reaching for the wrong one.',
    fix:'justify-content moves along the main axis, which is the row by default. align-items moves across it. And flex-wrap lets the cards drop to a second line instead of squashing on a phone.',
    snippet:{ lang:'css', code:'.row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n}' } },

  { id:'js-basics', topic:'JavaScript', title:'const, operators and functions', mins:5,
    body:'Use const until you actually need to change the value. A function takes input and returns output.',
    where:'Sphinx JavaScript course, problems 1 to 4, run in the browser console.',
    confused:'const and let looked identical to me, so I used let everywhere and never thought about it.',
    fix:'const stops the name being reassigned, it does not freeze the contents. I use const by default and switch to let only where I really reassign. Doing that caught two places where I had overwritten a value by accident.' },

  { id:'js-loops', topic:'JavaScript', title:'Switch, loops, map and reduce', mins:7,
    body:'switch is a cleaner if/else chain when one value has many cases. map returns a new array, reduce folds it into one value.',
    where:'Sphinx JavaScript course, problems 5 to 13.',
    confused:'map and forEach looked like the same thing until I logged what each one returned.',
    fix:'forEach returns undefined, map returns a new array so it can be chained. If I need the result, map. If I only need the side effect, forEach. reduce is for turning the whole array into one number, like a total.',
    snippet:{ lang:'js', code:'const prices = [12, 30, 8];\nconst total = prices.reduce((sum, n) => sum + n, 0);\nconsole.log(total); // 50' } }
];
