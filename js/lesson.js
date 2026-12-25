/* one lesson page, built from the id in the URL */
(function () {
  var id = new URLSearchParams(location.search).get('id');
  var at = LESSONS.map(function (l) { return l.id; }).indexOf(id);
  var title = document.getElementById('lessonTitle');
  var topic = document.getElementById('lessonTopic');
  var intro = document.getElementById('lessonIntro');
  var body = document.getElementById('lessonBody');
  var nav = document.getElementById('lessonNav');

  if (at === -1) {
    topic.textContent = 'Lesson';
    title.textContent = 'That lesson does not exist';
    intro.textContent = 'The link is probably old. The list has everything I have actually finished.';
    body.innerHTML = '<p><a class="btn btn-ghost" href="lessons.html">Back to all lessons</a></p>';
    return;
  }

  var l = LESSONS[at];
  document.title = l.title + ' — Rahma\'s Web Lab';
  topic.textContent = l.topic + ' · ' + l.mins + ' min read';
  title.textContent = l.title;
  intro.textContent = l.body;

  function block(k, heading, text) {
    if (!text) return '';
    return '<div class="lc-block"><p class="lc-k">' + heading + '</p><p class="lc-t">' + text + '</p></div>';
  }

  var html = '';
  html += block('where', 'Where I learned it', l.where);
  html += block('confused', 'What confused me', l.confused);
  html += block('fix', 'How I fixed it', l.fix);
  if (l.snippet) {
    html += '<div class="lc-block"><p class="lc-k">The bit worth keeping</p>' +
            '<pre class="snippet"><code>' + l.snippet.code.replace(/</g, '&lt;') + '</code></pre></div>';
  }
  body.innerHTML = html;

  var prev = LESSONS[at - 1], next = LESSONS[at + 1];
  var n = '<a class="btn btn-ghost" href="lessons.html">All lessons</a>';
  if (prev) n += '<a class="lesson-step" href="lesson.html?id=' + prev.id + '"><span>Previous</span>' + prev.title + '</a>';
  if (next) n += '<a class="lesson-step right" href="lesson.html?id=' + next.id + '"><span>Next</span>' + next.title + '</a>';
  nav.innerHTML = n;
})();
