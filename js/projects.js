var PROJECTS = [
  { id:'weblab', tags:['HTML + CSS','JavaScript'], week:'Now', tryHref:'index.html', tryText:'the home page',
    title:'This site: a learning log that remembers you',
    goal:'Build a real multi-page site instead of another landing page, and make it do something.',
    built:'Seven pages, one stylesheet, a dark mode that survives a refresh, a roadmap with tick boxes saved in the browser, search and filters on the lessons and projects pages, and a contact form that validates itself.',
    lesson:'Keeping state in one place. Every page reads the same keys, so a tick on the roadmap and a saved lesson do not fight each other.' },
  { id:'roadmap', tags:['JavaScript'], week:'Week 1', tryHref:'steps.html', tryText:'the checklist',
    title:'Roadmap checklist with saved progress',
    goal:'Turn a static plan into something I can actually work through.',
    built:'Five stages, each with its own list of steps. Ticking a step updates the count and the progress bar, and the ticks survive a page reload.',
    lesson:'Reading and writing localStorage, and re-rendering the list from data instead of editing the DOM by hand.' },
  { id:'filter', tags:['JavaScript'], week:'Week 2', tryHref:'lessons.html', tryText:'the search',
    title:'Search and filter without a library',
    goal:'Find a lesson quickly when the list gets long.',
    built:'A search box, topic chips, and a grid that rebuilds itself from an array of objects every time the query changes.',
    lesson:'Filtering data first and drawing second keeps the code short. Rebuilding the grid is simpler than hiding cards one by one.' },
  { id:'portfolio', tags:['HTML + CSS','Design'], week:'Before this',
    href:'https://rahma-portfolio-psi.vercel.app',
    title:'My portfolio site, live on Vercel',
    goal:'Put the UI/UX work somewhere real, on a domain I could send to people.',
    built:'One page, a work section with the Cyber Game work, and a contact block. It is deployed, not a mockup, and the link is the same one on my LinkedIn.',
    lesson:'Deploying is part of the work. A design that only exists on my laptop is not finished, and the first deploy taught me more than a week of tutorials.' }
];

var grid = document.getElementById('projGrid');
var chipsEl = document.getElementById('projChips');
var searchEl = document.getElementById('projSearch');
var emptyEl = document.getElementById('projEmpty');
var filter = 'All';

function tags() {
  var all = ['All'];
  PROJECTS.forEach(function (p) { p.tags.forEach(function (t) { if (all.indexOf(t) === -1) all.push(t); }); });
  return all;
}

function chipRow() {
  chipsEl.innerHTML = '';
  tags().forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (t === filter ? ' on' : '');
    b.textContent = t;
    b.addEventListener('click', function () { filter = t; chipRow(); draw(); });
    chipsEl.appendChild(b);
  });
}

function draw() {
  var q = (searchEl.value || '').toLowerCase().trim();
  var list = PROJECTS.filter(function (p) {
    var okTag = filter === 'All' || p.tags.indexOf(filter) !== -1;
    var okText = !q || (p.title + ' ' + p.goal + ' ' + p.built + ' ' + p.lesson).toLowerCase().indexOf(q) !== -1;
    return okTag && okText;
  });

  grid.innerHTML = '';
  emptyEl.hidden = list.length !== 0;

  list.forEach(function (p) {
    var card = document.createElement('article');
    card.className = 'pcard';
    var chips = p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('');
    var visit = p.href ? '<a class="visit" href="' + p.href + '" target="_blank" rel="noopener">Visit the live site →</a>' : '';
    var tryit = p.tryHref ? '<a class="visit" href="' + p.tryHref + '">Try it: ' + p.tryText + ' →</a>' : '';
    card.innerHTML =
      (p.cover
        ? '<div class="cover has-img"><img src="' + p.cover + '" alt="Screenshot of ' + p.title + '"></div>'
        : '<div class="cover"></div>') +
      '<div class="pbody">' +
        '<p class="tagrow">' + chips + '<span class="week">' + p.week + '</span></p>' +
        '<h3>' + p.title + '</h3>' +
        '<p><strong>Goal:</strong> ' + p.goal + '</p>' +
        '<p><strong>Built:</strong> ' + p.built + '</p>' +
        '<p><strong>Lesson:</strong> ' + p.lesson + '</p>' + tryit + visit +
      '</div>';
    grid.appendChild(card);
  });
}

searchEl.addEventListener('input', draw);
chipRow();
draw();
