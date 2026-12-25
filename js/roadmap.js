/* the roadmap overview: five stages, what each one is, and how far along it is */
(function () {
  var grid = document.getElementById('rgrid');
  if (!grid) return;

  function load(id) {
    try { return JSON.parse(localStorage.getItem('weblab.stage' + id)) || []; } catch (e) { return []; }
  }

  STAGES.forEach(function (s) {
    var all = s.groups.reduce(function (a, g) { return a + g.items.length; }, 0);
    var done = load(s.id).length;
    var pct = all ? Math.round((done / all) * 100) : 0;

    var card = document.createElement('article');
    card.className = 'rcard';
    card.innerHTML =
      '<p class="num">Stage ' + s.id + '</p>' +
      '<h3>' + s.name + '</h3>' +
      '<p class="sub">' + s.tag + '</p>' +
      '<p class="b">' + s.desc + '</p>' +
      '<p class="meta"><b>Tools:</b> ' + s.tools.join(', ') + '</p>' +
      '<div class="pmini"><div class="pbar"><span style="width:' + pct + '%"></span></div>' +
        '<span class="pnum">' + done + ' of ' + all + '</span></div>' +
      '<div class="go"><a href="steps.html?stage=' + s.id + '">Open the steps →</a></div>';
    grid.appendChild(card);
  });
})();
