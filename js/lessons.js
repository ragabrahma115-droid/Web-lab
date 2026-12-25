var grid = document.getElementById('lessonGrid');
var chipsEl = document.getElementById('lessonChips');
var searchEl = document.getElementById('lessonSearch');
var emptyEl = document.getElementById('lessonEmpty');
var filter = 'All';

function saved() {
  try { return JSON.parse(localStorage.getItem('weblab.savedLessons')) || []; } catch (e) { return []; }
}
function toggleSave(id) {
  var s = saved(), at = s.indexOf(id);
  if (at === -1) s.push(id); else s.splice(at, 1);
  localStorage.setItem('weblab.savedLessons', JSON.stringify(s));
}

function chipRow() {
  var topics = ['All'];
  LESSONS.forEach(function (l) { if (topics.indexOf(l.topic) === -1) topics.push(l.topic); });
  chipsEl.innerHTML = '';
  topics.forEach(function (t) {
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
  var list = LESSONS.filter(function (l) {
    var okTopic = filter === 'All' || l.topic === filter;
    var okText = !q || (l.title + ' ' + l.body + ' ' + l.topic).toLowerCase().indexOf(q) !== -1;
    return okTopic && okText;
  });

  grid.innerHTML = '';
  emptyEl.hidden = list.length !== 0;

  list.forEach(function (l) {
    var isSaved = saved().indexOf(l.id) !== -1;
    var card = document.createElement('article');
    card.className = 'lcard';
    card.innerHTML =
      '<p class="tag">' + l.topic + '</p>' +
      '<h3><a href="lesson.html?id=' + l.id + '">' + l.title + '</a></h3>' +
      '<p class="meta">' + l.mins + ' min read</p>' +
      '<p class="body">' + l.body + '</p>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'save' + (isSaved ? ' on' : '');
    btn.textContent = isSaved ? 'Saved' : 'Save';
    btn.addEventListener('click', function () {
      toggleSave(l.id);
      var on = saved().indexOf(l.id) !== -1;
      btn.classList.toggle('on', on);
      btn.textContent = on ? 'Saved' : 'Save';
    });
    card.appendChild(btn);
    grid.appendChild(card);
  });
}

searchEl.addEventListener('input', draw);
chipRow();
draw();
