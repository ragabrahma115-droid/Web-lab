/* theme: two-tone is the default, the toggle switches to all-cream and is remembered */
(function () {
  var btn = document.querySelector('.toggle');
  if (!btn) return;
  function paint(light) {
    document.body.classList.toggle('light', light);
    btn.setAttribute('aria-pressed', light ? 'true' : 'false');
    btn.title = light ? 'Dark mode' : 'Light mode';
  }
  paint(localStorage.getItem('weblab.theme') === 'light');
  btn.addEventListener('click', function () {
    var light = !document.body.classList.contains('light');
    paint(light);
    localStorage.setItem('weblab.theme', light ? 'light' : 'dark');
  });
})();

/* faq accordion */
(function () {
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();

/* Home-screen app: lets the browser install this site as an app with its own icon. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
