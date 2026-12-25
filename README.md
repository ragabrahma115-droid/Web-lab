# Rahma's Web Lab

A learning-in-public website: a roadmap from UI/UX to full-stack, the lessons I have actually
finished, and the small builds that prove them. Everything here is hand-written HTML, CSS and
JavaScript. No framework, no template, no build step.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: what the lab is, the current stage, and the latest lessons |
| `roadmap.html` | The five stages, what each one covers, and how far along it is |
| `steps.html` | Every stage broken into steps, with tick boxes and a progress bar |
| `lessons.html` | The lesson library, with search and topic filters |
| `lesson.html` | One lesson: what I learned, where from, what confused me, how I fixed it |
| `projects.html` | Mini projects: goal, what I built, what I learned, and a link to try it |
| `about.html` | Who I am, how I work, and honest answers to common questions |
| `contact.html` | A contact form that validates itself in the browser |

## Features

- **Dark and light mode** that is remembered after a refresh.
- **Tick boxes with saved progress**: the roadmap and steps pages keep what is finished in `localStorage`.
- **Search and topic filters** on the lessons and projects pages, rebuilt from data on every keystroke.
- **Form validation** on the contact page: name, email, topic and message are checked before submit,
  and the error appears under the field it belongs to.
- **FAQ accordion** on the about page.
- **Responsive layout**: three columns on desktop, two on tablet, one on a phone.

## Files

```
weblab/
  index.html  roadmap.html  steps.html  lessons.html  lesson.html
  projects.html  about.html  contact.html
  css/style.css
  js/app.js       theme toggle, FAQ accordion
  js/steps.js     the five stages and their steps (one source of truth)
  js/steps-page.js  the steps page
  js/roadmap.js   the roadmap overview
  js/data.js      the lessons
  js/lessons.js   the lesson library
  js/lesson.js    one lesson page
  js/projects.js  the mini projects
  js/contact.js   form validation
  img/            photos and covers
```

## Run it

Open `index.html` in a browser. That is it, there is nothing to install and nothing to compile.

## What is honest about it

The contact form validates in the browser and stops there: really sending a message needs a back
end, which is stage 3 of the roadmap. Progress is saved in the browser's `localStorage`, not in an
account. Where a piece was built with guidance, the page says so.

## Author

Rahma Ragab, UI/UX designer moving into web development.
