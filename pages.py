# -*- coding: utf-8 -*-
from build import page

# ---------------- ROADMAP ----------------
roadmap_panel = """    <section class="panel">
      <div class="panel-inner">
        <h2 id="stageTitle"></h2>
        <p class="desc" id="stageDesc"></p>
        <div class="meter">
          <div class="bar"><span id="bar" style="width:0%"></span></div>
          <p class="count" id="count"></p>
        </div>
        <ul class="checklist" id="list"></ul>
      </div>
    </section>"""

page("roadmap.html", "Roadmap — Rahma's Web Lab", "roadmap",
     "The plan", "My learning roadmap",
     "Five stages, in order. Pick one to see the steps inside it and tick them off as you finish. The ticks are saved in this browser.",
     '      <div class="stages" id="stages"></div>',
     roadmap_panel, '    <script src="js/roadmap.js"></script>')

# ---------------- LESSONS ----------------
lessons_panel = """    <section class="panel">
      <div class="panel-inner">
        <div class="note">
          <p>Every lesson follows the same shape: what I learned, where I learned it, what confused me, and how I fixed it. A tick in the roadmap only counts once its lesson exists here.</p>
        </div>
        <div class="filters">
          <input id="lessonSearch" class="search" type="search" placeholder="Search lessons... e.g. flexbox, box model" aria-label="Search lessons">
          <div class="chips" id="lessonChips"></div>
        </div>
        <div class="grid" id="lessonGrid"></div>
        <p class="empty" id="lessonEmpty" hidden>Nothing matches that search yet.</p>
      </div>
    </section>"""

page("lessons.html", "Lessons — Rahma's Web Lab", "lessons",
     "The library", "Lessons I've actually finished",
     "Short notes written while learning, in my own words. Search by keyword, filter by topic, and save the ones you want to come back to.",
     "", lessons_panel, '    <script src="js/lessons.js"></script>')

# ---------------- PROJECTS ----------------
projects_panel = """    <section class="panel">
      <div class="panel-inner">
        <div class="filters">
          <input id="projSearch" class="search" type="search" placeholder="Search builds... e.g. checklist, form" aria-label="Search mini projects">
          <div class="chips" id="projChips"></div>
        </div>
        <div class="grid grid-proj" id="projGrid"></div>
        <p class="empty" id="projEmpty" hidden>Nothing matches that search yet.</p>
      </div>
    </section>"""

page("projects.html", "Mini projects — Rahma's Web Lab", "projects",
     "Proof of work", "Mini projects, documented honestly",
     "Small builds, finished properly: what I was trying to learn, what broke, and what I fixed. The gallery grows as I finish things.",
     "", projects_panel, '    <script src="js/projects.js"></script>')

# ---------------- ABOUT ----------------
about_panel = """    <section class="panel">
      <div class="panel-inner about">
        <div class="about-text">
          <h2>Why this lab exists</h2>
          <p>I kept collecting tutorials and forgetting them. Watching is not learning, so I changed the rule: nothing counts until it is written, built, screenshotted and saved here. This site is both the notebook and the proof.</p>
          <p>The order matters to me. UI/UX first, because a page nobody can use is just decoration. Then front-end, because designs deserve to become real. Then the back end and a database, so the whole picture is mine and not borrowed.</p>
          <ul class="ticks">
            <li>Learn by building small things, every week</li>
            <li>Write each lesson in my own words, while it is fresh</li>
            <li>Screenshot the work, including the errors and the fixes</li>
            <li>Push everything to GitHub, so the journey is visible</li>
          </ul>
          <p class="small">I build with guidance and I say so. The notes, the design decisions and the finished pages are mine; where a piece was built with help, the project card says it.</p>
        </div>
        <div class="about-side">
          <div class="quote">
            <p>Nothing counts until it is written down, built, and screenshotted.</p>
          </div>
          <dl class="facts">
            <div><dt>Studying</dt><dd>IT, second year</dd></div>
            <div><dt>Currently</dt><dd>JavaScript</dd></div>
            <div><dt>Goal</dt><dd>Full stack</dd></div>
            <div><dt>Tools</dt><dd>Figma, VS Code, Git</dd></div>
          </dl>
        </div>
      </div>
    </section>"""

page("about.html", "About — Rahma's Web Lab", "about",
     "About the learner", "Hi, I'm Rahma, and I'm building my way in",
     "No product, no business. Just a plan, a laptop, and the habit of writing down everything I learn.",
     "", about_panel)

# ---------------- CONTACT ----------------
contact_panel = """    <section class="panel">
      <div class="panel-inner">
        <div class="contact-wrap">
          <form class="form" id="contactForm" novalidate>
            <div class="row">
              <label>Your name *
                <input type="text" id="name" name="name" placeholder="e.g. Sara Ahmed">
                <span class="err" id="nameErr"></span>
              </label>
              <label>Email address *
                <input type="email" id="email" name="email" placeholder="e.g. sara@example.com">
                <span class="err" id="emailErr"></span>
              </label>
            </div>
            <label>Topic *
              <select id="topic" name="topic">
                <option value="">Choose a topic...</option>
                <option>A lesson question</option>
                <option>A mini-project idea</option>
                <option>A resource to share</option>
                <option>Just saying hello</option>
              </select>
              <span class="err" id="topicErr"></span>
            </label>
            <label>Your message *
              <textarea id="message" name="message" rows="5" placeholder="Write at least 10 characters..."></textarea>
              <span class="err" id="messageErr"></span>
            </label>
            <button class="btn btn-main" type="submit">Send message</button>
            <p class="sent" id="sent" hidden>Everything checks out. This demo does not send yet, so nothing left your browser.</p>
          </form>
          <div class="contact-side">
            <h2>Say hello</h2>
            <p>Stuck on a lesson, or have a mini-project idea for next week? Send it over. I read everything.</p>
            <ul class="contact-list">
              <li><a href="https://www.linkedin.com/in/rahma-ragab-ab0011426" target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href="https://github.com/ragabrahma115-droid" target="_blank" rel="noopener">GitHub</a></li>
            </ul>
            <p class="small">The form checks your name, email, topic and message with JavaScript. The checking happens in your browser only, because actually sending a message needs a back end, which is stage 3 of my roadmap.</p>
          </div>
        </div>
      </div>
    </section>"""

page("contact.html", "Contact — Rahma's Web Lab", "contact",
     "Say hello", "Ask, suggest, or share",
     "A question about a lesson, an idea for next week, or a resource worth reading. The form checks everything before it lets you send.",
     "", contact_panel, '    <script src="js/contact.js"></script>')

print("all pages written")
