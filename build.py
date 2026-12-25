# -*- coding: utf-8 -*-

NAV = [("index.html","Home","home"),("roadmap.html","Roadmap","roadmap"),
       ("lessons.html","Lessons","lessons"),("projects.html","Mini projects","projects"),
       ("about.html","About","about"),("contact.html","Contact","contact")]

ICONS = {
 "home":'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V21h14V9.8"/>',
 "roadmap":'<path d="M4 5h16v14H4z"/><path d="M4 9h16"/><path d="M9 9v10"/>',
 "lessons":'<path d="M3 6.5C3 5.7 3.7 5 4.5 5H10v14H4.5A1.5 1.5 0 0 1 3 17.5z"/><path d="M21 6.5c0-.8-.7-1.5-1.5-1.5H14v14h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
 "projects":'<path d="m8 8-5 4 5 4"/><path d="m16 8 5 4-5 4"/>',
 "about":'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c0-3.6 3.4-5.6 7.5-5.6s7.5 2 7.5 5.6"/>',
 "contact":'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
}

def icon(k):
    return ('<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % ICONS[k])

def nav_link(slug, label, key, active):
    cls = ' class="on"' if active == key else ''
    return '      <a%s href="%s">%s%s</a>' % (cls, slug, icon(key), label)

def sidebar(active):
    L = ['  <aside class="side">',
         '    <div class="logo">Rahma\'s <span>Web Lab</span></div>',
         '    <nav class="nav">',
         nav_link("index.html","Home","home",active),
         '      <p class="nav-label">Learn</p>',
         nav_link("roadmap.html","Roadmap","roadmap",active),
         nav_link("lessons.html","Lessons","lessons",active),
         nav_link("projects.html","Mini projects","projects",active),
         '      <p class="nav-label">More</p>',
         nav_link("about.html","About","about",active),
         nav_link("contact.html","Contact","contact",active),
         '    </nav>',
         '    <div class="side-links">',
         '      <a href="https://github.com/ragabrahma115-droid" target="_blank" rel="noopener">GitHub</a>',
         '      <a href="https://www.linkedin.com/in/rahma-ragab-ab0011426" target="_blank" rel="noopener">LinkedIn</a>',
         '      <a href="contact.html">Email</a>',
         '    </div>',
         '    <p class="side-foot">Built by hand, one lesson at a time.</p>',
         '  </aside>']
    return "\n".join(L)

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="shell">
%s
  <div class="content">
    <main class="main">
      <div class="topbar">
        <button class="toggle" type="button">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          Dark mode
        </button>
      </div>
      <p class="eyebrow">%s</p>
      <h1>%s</h1>
      <p class="intro">%s</p>
%s
    </main>
%s
  </div>
</div>
<script src="js/app.js"></script>
%s
</body>
</html>
"""

def page(filename, title, active, eyebrow, h1, intro, main_extra, panel, scripts=""):
    html = HEAD % (title, sidebar(active), eyebrow, h1, intro, main_extra, panel, scripts)
    open(filename, "w", encoding="utf-8").write(html)
    print("wrote", filename)
