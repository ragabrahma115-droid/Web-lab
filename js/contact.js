var form = document.getElementById('contactForm');
var sent = document.getElementById('sent');

function setError(id, msg) {
  document.getElementById(id).textContent = msg || '';
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  var ok = true;

  var name = document.getElementById('name').value.trim();
  if (name.length < 2) { setError('nameErr', 'Please write your name.'); ok = false; }
  else setError('nameErr', '');

  var email = document.getElementById('email').value.trim();
  var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!emailOk) { setError('emailErr', 'That email does not look right.'); ok = false; }
  else setError('emailErr', '');

  var topic = document.getElementById('topic').value;
  if (!topic) { setError('topicErr', 'Choose a topic.'); ok = false; }
  else setError('topicErr', '');

  var message = document.getElementById('message').value.trim();
  if (message.length < 10) { setError('messageErr', 'A little more, at least 10 characters.'); ok = false; }
  else setError('messageErr', '');

  sent.hidden = !ok;
  if (ok) form.reset();
});
