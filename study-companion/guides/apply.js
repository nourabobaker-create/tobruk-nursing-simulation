// Practice in the existing course guide. No answers, grades or identities are sent.
(() => {
'use strict';
const data=JSON.parse(document.getElementById('lesson-practice').textContent);
const {key,questions,related}=data;
const main=document.querySelector('main');
const lessons=[...main.querySelectorAll('article[id^="topic-"]')];
if(lessons.length!==questions.length) return;
const name=main.querySelector('h1').textContent;
const label=i=>lessons[i].querySelector('h2').textContent;
const sessionKey='tu.practice.20261225.'+key;
let done={};
try{done=JSON.parse(sessionStorage.getItem(sessionKey)||'{}')||{}}catch{}
const el=(tag,cls,t)=>{
  const n=document.createElement(tag);if(cls)n.className=cls;
  if(t!=null)n.textContent=t;return n;
};
function button(t,f,c=''){
  const b=el('button','ap-btn '+c,t);b.type='button';b.onclick=f;return b;
}
const go=(t,href,c='')=>{const a=el('a','ap-btn '+c,t);a.href=href;return a;};
const add=(parent,...children)=>{parent.append(...children);return parent};
const auto=(t,cls='')=>{const n=el('p',cls,t);n.dir='auto';return n;};
const disclosure=(t,...children)=>add(el('details','ap-more'),el('summary','',t),...children);
const policy='تدريب تكميلي قيد مراجعة أستاذ المقرر. الحالات افتراضية، ولا تحدد أسئلة الامتحان أو تغني عن التدريب بإشراف المختص.';
const focus=n=>{n.tabIndex=-1;n.focus({preventScroll:true});n.scrollIntoView({block:'start',behavior:'instant'})};
const panel=el('section','ap-stage');panel.hidden=true;
main.before(panel);
const invitation=el('div','ap-invite');
main.querySelector('.hero .lead').after(invitation);
function invite(){
 const first=lessons.findIndex((_,i)=>!done[i]);
 invitation.replaceChildren(go(first<=0?'تدرّب على موقف جديد':'واصل التدريب · '+(first+1),'#try-'+(first<0?1:first+1),'ap-main'),go('اختر الدرس','#map'),go('مراجعة الأستاذ','#review','ap-link'));
}
invite();
lessons.forEach((l,i)=>{
  const bar=el('div','ap-inline');
  bar.append(go('طبّق الفكرة في موقف جديد ←','#try-'+(i+1),'ap-main'));
  if(related[i+1])bar.append(go(related[i+1][0],related[i+1][1]));
  l.querySelector('details.answer').after(bar);
});
function relatedCard(i){
 const r=related[i+1]; if(!r)return el('span');
 const a=go(r[0]+' ↗',r[1]); a.target='_blank';a.rel='noopener';
 return add(el('aside','ap-sim'),el('strong','',key==='english2'?'في الدرس التفاعلي':'من السؤال إلى المحاكاة'),el('p','',r[2]),a);
}
const stems=[
 [/قارن|قارني|فرّق|ميّز|الفرق|يختلف|تختلف|compare|contrast|differ/i,'Compare','اختر وجه مقارنة واحدًا واذكر ما ينطبق على كل طرف.'],
 [/احسب|حوّل.*(?:سم|دقيقة)|ما نسب|كم |calculate/i,'Calculate','حدّد المطلوب ثم اكتب الأرقام بوحداتها. هل المقام أو زمن القياس مناسب؟'],
 [/رتّب|أولًا|أول |الترتيب|الأولوية|أسبقية|first|order the/i,'Prioritise / Order','ما الذي يجب أن يسبق غيره؟ اعتمد على قيد واضح في السؤال.'],
 [/لماذا|فسّر|فسر|علّل|علل|explain|why\b/i,'Explain','اذكر الاستنتاج، ثم أضف «لأنّ» واربطه بمعطى في النص.'],
 [/صحّح|صحح|الخطأ|correct\b/i,'Correct','اعزل الجزء غير الدقيق، ثم أعد كتابة العبارة مع حفظ بقية المعنى.'],
 [/اكتب|صغ|صُغ|عبارة|صف |دوّن|بلّغ|write\b|describe/i,'Write / Describe','كوّن جملة قصيرة تنقل المطلوب فقط. انتبه إلى من قاله، ومتى، وما بقي غير مؤكد.'],
 [/حدّد|حدد|اختر|اذكر|أيّ|أيهما|identify|select|choose/i,'Identify / Select','سمّ المطلوب بدقة. عيّن كلمة أو رقمًا من النص يؤيّد اختيارك.']
];
function readAloud(t){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return el('span');
 const b=button('استمع للمصطلح',()=>{
   const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;
   u.onerror=()=>{b.textContent='تعذّر الصوت على هذا الجهاز'};
   speechSynthesis.cancel();speechSynthesis.speak(u);
 },'ap-link');return b;
}
function practice(i){
 const l=lessons[i],q=questions[i],n=i+1,txt=sel=>l.querySelector(sel)?.textContent.trim()||'';
 const sample=txt('.practice p'),answer=txt('details.answer p'),term=txt('p .eng');
 const step=stems.map(r=>[sample.search(r[0]),r]).filter(([i])=>i>=0).sort((a,b)=>a[0]-b[0])[0]?.[1]||[null,'Read the task','اسأل نفسك ما الذي ينبغي أن أقدمه؟ أعد صياغة المطلوب في كلمات قليلة.'];
 const top=el('div','ap-top'),select=el('select');
 select.setAttribute('aria-label','انتقل إلى موضوع آخر');
 lessons.forEach((_,k)=>select.add(new Option((done[k]?'✓ ':'')+(k+1)+' · '+label(k),String(k+1))));
 select.value=String(n);select.onchange=()=>{location.hash='try-'+select.value;};
 top.append(go('دليل المقرر','#topic-'+n,'ap-link'),go('كل المقررات','index.html#year'+data.year,'ap-link'),go('مراجعة الأستاذ','#review','ap-link'));
 const header=el('header','ap-head');
 const subtitle=el('div','ap-meta',name+'   /   '+n+' من '+lessons.length);
 header.append(subtitle,el('h1','',label(i)),select);
 const mark=el('small','ap-status');
 function update(){
  const count=Object.keys(done).length;
  mark.textContent='جرّبت '+count+' من '+lessons.length+' موضوعًا في هذا التبويب';
  if(done[i])select.options[i].text='✓ '+n+' · '+label(i);
 }
 update();
 const warm=el('article','ap-card'),challenge=el('article','ap-card ap-test'),foot=el('div','ap-actions');
 const tip=el('div','ap-instruction');
 tip.append(el('bdi','',step[1]),el('span','',step[2]));
 const clue=disclosure('ارجع إلى شرح الفكرة',auto(txt('p:nth-of-type(2)')));
 const source=l.querySelector('p a[href]');if(source)clue.append(add(el('p'),source.cloneNode(true)));
 if(term){clue.append(el('bdi','eng',term),readAloud(term))}
 const scratch=el('textarea');
 scratch.rows=2;scratch.dir='auto';scratch.setAttribute('aria-label','مسودة إجابتك الاختيارية');
 scratch.placeholder='جرّب الإجابة كتابةً أو قلها بصوتك. لا تُدخل أي بيانات شخصية.';scratch.autocomplete='off';
 const compare=disclosure('قارن بإجابة مشروحة',auto(answer),el('p','ap-prompt','أي جزء في إجابتك يستند إلى دليل؟ عدّل كلمة واحدة لتحسين الدقة.'));
 warm.append(el('h2','','1 · افهم المطلوب'),auto(sample,'ap-task'),tip,clue,scratch,compare);
 const options=el('div','ap-options');
 const feedback=el('div','ap-answer');feedback.hidden=true;feedback.setAttribute('role','status');
 const rationale=el('p','ap-prompt','اختر إجابة ثم استشهد بكلمة أو رقم يبرّر اختيارك.');
 const again=button('أعد المحاولة',()=>{build();options.firstElementChild.focus();});
 function build(){
  options.replaceChildren();feedback.hidden=true;feedback.replaceChildren();
  const order=Math.random()<.5?[1,2]:[2,1];
  for(const x of order){
    const option=button('',()=>{
      done[i]=true;
      try{sessionStorage.setItem(sessionKey,JSON.stringify(done))}catch{}
      invite();update();
      [...options.children].forEach((b,j)=>{b.disabled=true;b.classList.toggle('ap-yes',order[j]===1)});
      const correct=x===1;
      if(!correct)option.classList.add('ap-no');
      const title=correct?'أحسنت. راجع سبب الاختيار.':'راجع القرينة ثم جرّب مرة أخرى.';
      feedback.className='ap-answer '+(correct?'':'ap-retry');feedback.hidden=false;
      feedback.append(el('strong','',title),auto(q[1],'ap-correct'),auto(q[3]),el('p','ap-prompt','لو اختفى أحد المعطيات، هل ستبقى الإجابة مؤكدة؟ اشرح السبب لزميلك.'),again);
      if(related[n])feedback.append(relatedCard(i));
      feedback.scrollIntoView({block:'nearest',behavior:'instant'});
    },'ap-choice');
    const b=el('bdi','',q[x]);b.dir='auto';option.append(b);options.append(option);
  }
 }
 build();
 challenge.append(el('h2','','2 · تغيّر الموقف، ماذا تختار؟'),auto(q[0],'ap-task'),rationale,options,feedback);
 if(n>1)foot.append(go('السابق','#try-'+(n-1)));
 foot.append(n<lessons.length?go('الموضوع التالي ←','#try-'+(n+1),'ap-main'):go('العودة إلى خريطة الدروس','#map','ap-main'));
 foot.append(go('انسخ رابط الدرس','#try-'+n,'ap-copy'));
 foot.lastChild.onclick=e=>{e.preventDefault();copy(location.href,e.currentTarget)};
 panel.replaceChildren(top,header,el('p','ap-policy',policy),mark,warm,challenge);
 if(related[n])panel.append(disclosure(key==='english2'?'استكشف الدرس الكامل':'جرّب المحاكاة المرتبطة',relatedCard(i)));
 panel.append(foot);
}
async function copy(t,b){
 try{await navigator.clipboard.writeText(t);b.textContent='نُسخ الرابط'}catch{window.prompt('انسخ الرابط',t)}
}
function review(){
 const top=add(el('div','ap-top'),go('العودة إلى الدليل','#map'),go('واجهة الطالب','#try-1','ap-main'),button('طباعة للمراجعة',()=>window.print()));
 panel.replaceChildren(top,el('h1','','مراجعة الأنشطة · '+name),el('p','ap-policy',policy),
  el('p','','راجع توافق الموضوع مع ما دُرّس ودقة البدائل والتعليل. عند وجود ملاحظة، انسخ رابط النشاط وأرسل مع التعديل المقترح عبر قناة الكلية المعتادة. لا يسجّل فتح الصفحة موافقة.'));
 if(data.refs.length){
  const references=disclosure('مراجع مساندة للمراجعة');
  for(const [title,url] of data.refs){
    const a=el('a','',title);a.href=url;a.dir='auto';a.target='_blank';a.rel='noopener noreferrer';
    references.append(add(el('p'),a));
  }
  panel.append(references);
 }
 questions.forEach((q,i)=>{
   const card=el('article','ap-card');
   const link=go('عرض النشاط','#try-'+(i+1));
   const f=go('الشرح ومصدر الدرس','#topic-'+(i+1));
   card.append(el('h2','',(i+1)+' · '+label(i)),auto(lessons[i].querySelector('.scope').textContent,'ap-policy'),auto(q[0],'ap-task'));
   for(const [j,s]of [[1,'الإجابة'],[2,'البديل'],[3,'التعليل']])card.append(add(el('div','ap-row'),el('strong','',s),auto(q[j])));
   if(related[i+1])card.append(relatedCard(i));
   card.append(add(el('div','ap-actions'),link,f,button('نسخ رابط النشاط',e=>copy(link.href,e.currentTarget))));
   panel.append(card);
 });
}
function route(){
 const h=location.hash,m=/^#try-([1-9]\d?)$/.exec(h),i=m?Number(m[1])-1:-1;
 if(h==='#review'||(i>=0&&i<lessons.length)){
   main.hidden=true;panel.hidden=false;
   if(h==='#review')review();else practice(i);
   document.title=(i<0?'مراجعة الأنشطة':label(i))+' · '+name;
   focus(panel);return;
 }
 const back=main.hidden;
 main.hidden=false;panel.hidden=true;panel.replaceChildren();
 document.title=name+' · رفيق الدراسة';
 if(back)focus(document.getElementById(h.slice(1))||main);
}
window.addEventListener('hashchange',route);route();
})();
