(() => {
  'use strict';
  const html = document.documentElement;
  const input = document.getElementById('directory-search');
  const guideChoice = document.getElementById('guide-choice');
  const topicChoice = document.getElementById('topic-choice');
  const result = document.getElementById('matches');
  const reset = document.getElementById('reset');
  const empty = document.getElementById('empty');
  const language = document.getElementById('language-choice');
  const guides = Array.from(document.querySelectorAll('.guide-section'));
  const topics = Array.from(document.querySelectorAll('.topic'));
  const cards = Array.from(document.querySelectorAll('.card'));
  const aliases = new Map(Array.from(document.querySelectorAll('[data-alias-for]'), node => [node.id, node.dataset.aliasFor]));
  const labels = {
    ar: {
      pageTitle: 'فرص البحث والتدريب في التمريض | كلية التمريض، جامعة طبرق',
      language: 'English', placeholder: 'اسم جهة، مهارة، موضوع أو موعد',
      results: (shown, total) => 'البطاقات الظاهرة ' + shown + ' من ' + total
    },
    en: {
      pageTitle: 'Nursing research and training opportunities | Faculty of Nursing, Tobruk University',
      language: 'العربية', placeholder: 'Provider, skill, topic or date',
      results: (shown, total) => 'Showing ' + shown + ' of ' + total + ' cards'
    }
  };
  function normalize(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, char => String(char.charCodeAt(0) - 1632)).toLowerCase().replace(/\s+/g, ' ').trim();
  }
  const searchTerms = new Map(cards.map(card => [card, normalize(Array.from(card.querySelectorAll('.card-status, h4, .summary, dl, .sources'), node => node.textContent).join(' '))]));
  function filter() {
    const terms = normalize(input.value).split(' ').filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const show = (guideChoice.value === 'all' || guideChoice.value === card.dataset.guide)
        && (topicChoice.value === 'all' || topicChoice.value === card.dataset.topic)
        && terms.every(term => searchTerms.get(card).includes(term));
      card.hidden = !show;
      if (show) count++;
    }
    for (const topic of topics) topic.hidden = !topic.querySelector('.card:not([hidden])');
    for (const guide of guides) guide.hidden = !guide.querySelector('.topic:not([hidden])');
    result.textContent = labels[html.lang].results(count, cards.length);
    empty.hidden = count > 0;
    reset.hidden = !input.value && guideChoice.value === 'all' && topicChoice.value === 'all';
  }
  function clearFilters(scope = 'all') {
    input.value = '';
    topicChoice.value = 'all';
    guideChoice.value = scope;
    filter();
  }
  function configureLanguage() {
    const lang = html.lang;
    document.title = labels[lang].pageTitle;
    input.placeholder = labels[lang].placeholder;
    for (const option of document.querySelectorAll('option[data-ar]')) option.textContent = option.dataset[lang];
    for (const element of document.querySelectorAll('[data-label-ar]')) element.setAttribute('aria-label', element.dataset[lang === 'ar' ? 'labelAr' : 'labelEn']);
    language.textContent = labels[lang].language;
    language.lang = lang === 'ar' ? 'en' : 'ar';
    const target = new URL(location.href);
    if (lang === 'ar') target.searchParams.set('lang', 'en');
    else target.searchParams.delete('lang');
    language.href = target.pathname + target.search + target.hash;
    filter();
  }
  function followHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(aliases.get(id) || id);
    if (!target) return;
    if (target.classList.contains('guide-section')) {
      clearFilters(target.id);
    } else if (target.classList.contains('card')) {
      clearFilters(target.dataset.guide);
      target.querySelector('details').open = true;
    } else if (target.classList.contains('topic')) {
      clearFilters(target.closest('.guide-section').id);
    } else {
      return;
    }
    configureLanguage();
    requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
  }
  input.addEventListener('input', filter);
  topicChoice.addEventListener('change', filter);
  function syncGuideAddress() {
    const next = new URL(location.href);
    next.hash = guideChoice.value === 'all' ? '' : guideChoice.value;
    history.replaceState(null, '', next.pathname + next.search + next.hash);
    configureLanguage();
  }
  guideChoice.addEventListener('change', syncGuideAddress);
  reset.addEventListener('click', () => { clearFilters(); syncGuideAddress(); input.focus(); });
  language.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const next = html.lang === 'ar' ? 'en' : 'ar';
    history.replaceState(null, '', language.href);
    html.lang = next;
    html.dir = next === 'en' ? 'ltr' : 'rtl';
    configureLanguage();
  });
  for (const entry of document.querySelectorAll('a[href="#free"], a[href="#reference"]')) {
    entry.addEventListener('click', () => {
      if (location.hash === entry.hash) followHash();
    });
  }
  window.addEventListener('hashchange', followHash);
  configureLanguage();
  followHash();
})();
