(() => {
  'use strict';

  const data = window.YEAR1_QUESTION_STEMS;
  if (!data) return;

  const base = new URL('.', document.currentScript.src);
  const en = document.documentElement.lang === 'en';
  const label = (ar, english) => en ? english : ar;
  const firstCourse = location.hash.slice(1);
  let openOnArrival = new URLSearchParams(location.search).get('view') === 'questions';
  let panel;

  function node(tag, value, lang) {
    const item = document.createElement(tag);
    item.textContent = value;
    if (lang) {
      item.lang = lang;
      item.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
    return item;
  }

  function example(stem) {
    const row = document.createElement('li');
    row.append(node('p', stem.en, 'en'), node('p', stem.ar, 'ar'));
    const solution = document.createElement('details');
    solution.append(node('summary', label('قارن إجابتك', 'Check your answer')));
    const arabic = node('p', stem.hintAr, 'ar');
    const english = node('p', stem.hintEn, 'en');
    solution.append(...(en ? [english, arabic] : [arabic, english]));
    row.append(solution);
    return row;
  }

  function resource(nav, title, path, event) {
    const a = node('a', title);
    a.href = new URL(path, base).href;
    a.dataset.metricsEvent = 'resource_open';
    a.dataset.metricsItem = event;
    nav.append(a);
  }

  function mount() {
    const section = document.querySelector('.course.active');
    const host = section?.querySelector('.courseBody') ||
      document.querySelector('#courseView.active #courseContent .courseBody');
    const id = section?.id || location.hash.slice(1);
    if (host && panel?.parentNode === host && panel.dataset.year1Questions === id) return;
    panel?.remove();
    panel = null;
    if (!host || !Object.hasOwn(data, id)) return;

    panel = document.createElement('details');
    panel.dataset.year1Questions = id;
    panel.className = 'year1-questions';
    const heading = node('summary', label('رؤوس أسئلة المقرر', 'Course practice questions'));
    panel.append(heading, node('p', label(
      'اقرأ السؤال وحدّد ما يطلبه الفعل، ثم أجب قبل فتح الإجابة المقترحة. هذه أمثلة للمذاكرة، ويحدد أستاذ المقرر نطاق الامتحان.',
      'Identify what the verb asks you to do. Try an answer before opening the suggested response. These are practice examples. Your instructor sets the exam scope.'
    )));
    const list = document.createElement('ol');
    list.append(...data[id].map(example));
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', label('مزيد من التدريب', 'More practice'));
    resource(nav, label('تدريبات الدروس الـ12', '12 lesson exercises (Arabic)'), 'guides/' + id + '.html#map', 'year1-lessons/' + id);
    resource(nav, label('دليل فهم صيغة السؤال', 'Exam language guide (Arabic)'), '../exam-language/#guide', 'exam-language/guide');
    resource(nav, label('تدرّب على فهم السؤال', 'Practise exam instructions (Arabic)'), '../exam-language/#practice', 'exam-language/practice');
    panel.append(list, nav);
    const actions = host.querySelector('.course-guide-actions');
    if (actions) actions.after(panel);
    else host.prepend(panel);
    if (openOnArrival && id === firstCourse) {
      openOnArrival = false;
      panel.open = true;
      const currentPanel = panel;
      requestAnimationFrame(() => {
        if (currentPanel.isConnected) {
          heading.focus({preventScroll: true});
          currentPanel.scrollIntoView({block: 'start'});
        }
      });
    }
  }

  const observer = new MutationObserver(mount);
  observer.observe(document.querySelector('main'), {childList: true, subtree: true, attributes: true, attributeFilter: ['class']});
  mount();
})();
