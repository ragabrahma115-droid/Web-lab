/* the steps page: one stage at a time, grouped checklists, progress kept in this browser */
(function () {
  var current = 1;
  var stagesEl = document.getElementById('stages');
  var bodyEl = document.getElementById('stageBody');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');

  function key(id) { return 'weblab.stage' + id; }
  function load(id) {
    try { return JSON.parse(localStorage.getItem(key(id))) || []; } catch (e) { return []; }
  }
  function save(id, done) { localStorage.setItem(key(id), JSON.stringify(done)); }

  function total(stage) {
    return stage.groups.reduce(function (a, g) { return a + g.items.length; }, 0);
  }

  function open(id) {
    if (id < 1) id = 1;
    if (id > STAGES.length) id = STAGES.length;
    current = id;
    localStorage.setItem('weblab.stageOpen', id);
    draw(id);
    document.querySelectorAll('.stage').forEach(function (b) {
      b.classList.toggle('on', Number(b.dataset.stage) === id);
    });
    prevBtn.disabled = id === 1;
    nextBtn.disabled = id === STAGES.length;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function draw(id) {
    var stage = STAGES.filter(function (s) { return s.id === id; })[0];
    var done = load(id);
    var all = total(stage);
    var n = 0;

    var html = '';
    html += '<h2>' + stage.title + '</h2>';
    html += '<p class="desc">' + stage.desc + '</p>';
    html += '<div class="meter"><div class="bar"><span id="bar" style="width:0%"></span></div>' +
            '<p class="count" id="count"></p></div>';
    html += '<div class="tools-row">' + stage.tools.map(function (t) {
      return '<span class="tool">' + t + '</span>';
    }).join('') + '</div>';

    var i = 0;
    stage.groups.forEach(function (g) {
      html += '<div class="group">';
      html += '<div class="group-h"><h3>' + g.label + '</h3><span class="ln"></span></div>';
      html += '<ul class="checklist">';
      g.items.forEach(function (text) {
        var idx = i++;
        html += '<li><label><input type="checkbox" data-i="' + idx + '"' +
                (done.indexOf(idx) !== -1 ? ' checked' : '') +
                '><span class="box"></span><span class="txt">' + text + '</span></label></li>';
      });
      html += '</ul></div>';
    });

    html += '<div class="complete"><p class="k">Stage complete when</p><p>' + stage.done + '</p></div>';
    bodyEl.innerHTML = html;

    var bar = document.getElementById('bar');
    var count = document.getElementById('count');
    function paint() {
      var d = load(id).length;
      bar.style.width = Math.round((d / all) * 100) + '%';
      count.textContent = d + ' of ' + all + ' done';
    }
    paint();

    bodyEl.querySelectorAll('input[type=checkbox]').forEach(function (box) {
      box.addEventListener('change', function () {
        var idx = Number(box.dataset.i);
        var cur = load(id);
        var at = cur.indexOf(idx);
        if (box.checked && at === -1) cur.push(idx);
        if (!box.checked && at !== -1) cur.splice(at, 1);
        save(id, cur);
        paint();
      });
    });
  }

  STAGES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'stage';
    b.dataset.stage = s.id;
    b.innerHTML = '<span class="num">Stage ' + s.id + '</span>' +
                  '<strong>' + s.name + '</strong>' +
                  '<em>' + s.tag + '</em>';
    b.addEventListener('click', function () { open(s.id); });
    stagesEl.appendChild(b);
  });

  var fromUrl = Number((location.search.match(/[?&]stage=(\d+)/) || [])[1]);
  current = fromUrl || Number(localStorage.getItem('weblab.stageOpen')) || 1;
  open(current);

  prevBtn.addEventListener('click', function () { open(current - 1); });
  nextBtn.addEventListener('click', function () { open(current + 1); });
})();
