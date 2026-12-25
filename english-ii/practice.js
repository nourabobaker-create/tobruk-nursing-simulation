// Supplementary English II materials. Teaching sequence follows the faculty's
// 12-topic course map and Lessons 6–12 workbook. All case data are fictional.
(() => {
'use strict';
const words = (...terms) => ({type:'terms',title:'Words you will hear',ar:'مصطلحات الموقف',terms});
const concept = (title,ar,body,arBody) => ({type:'concept',title,ar,body,arBody});
const language = (title,ar,body,arBody) => ({type:'language',title,ar,body,arBody});
const chart = (title,ar,headers,rows,arNote) => ({type:'table',title,ar,headers,rows,arNote});
const cards = (title,ar,cards,arNote) => ({type:'cards',title,ar,cards,arNote});
const check = (q,choices,a,ex) => ({q,choices,a,ex});
const teachBack = ['AHRQ · Teach-back','https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html'];
const lessons = [
{
 id:'preop',number:6,unit:'Intermediate Plus, Unit 8',pages:'1–6',accent:'#00685f',light:'#e6f6f1',icon:'📋',
 title:'Pre-operative Assessment',titleAr:'تقييم المريض قبل العملية',
 subtitle:'Ask an open question · verify the record · hand over a gap',
 subtitleAr:'اسأل دون تلقين الإجابة، وقارن ما تسمعه بما هو موثّق.',
 starter:{
  role:'A patient speaks before surgery',
  script:'I had breakfast at seven. I had a drink later, but I can’t remember the time.',
  prompt:'Identify the one time you know. Ask for the other time without suggesting an answer.',
  ar:'حدّد الوقت المؤكد. اطلب وقت الشراب بسؤال مفتوح دون اقتراح إجابة.',
  hint:'Identify = pick out one fact. Then ask “When …?” or “What time …?”',
  model:'Breakfast was at seven. About what time did you last have a drink?',
  reason:'“Later” gives an order, not a clock time. If the time is still unknown, keep that gap visible.'
 },
 outcomes:['Ask a patient to state their identity and describe the planned procedure.','Distinguish a report from a verified entry and an unanswered item.','Use adjectives, adverbs and connectors in a brief handover.','Explain a preparation step in plain English without inventing instructions.'],
 sections:[
 concept('Who said it? What matches?','من قال المعلومة؟ وما الذي تطابق؟',
 '“Could you tell me your full name and date of birth?” invites the person to supply the information. “You are Amal, right?” gives away an answer. In a practice handover, name the source of each fact. A patient statement, a matching record and an unchecked field are three different things.',
 'اطلب من الشخص ذكر بياناته بنفسه. «ذكرت المريضة» تنسب الكلام إليها، و«تطابقت البيانات» تحتاج إلى مقارنة، والخانة الفارغة تظل غير مؤكدة.'),
 words(['pre-operative','before an operation','قبل العملية'],['procedure','the planned operation or other intervention','الإجراء المخطط له'],['site','the area of the body involved','موضع الإجراء'],['side','left or right in this example','الجهة، يمنى أو يسرى'],['verify','check information against a source','يتحقّق من المعلومة'],['consent','agreement after receiving information and having a choice','الموافقة بعد التوضيح وإتاحة الاختيار'],['allergy','a reaction to a substance involving the immune system','حساسية'],['handover','passing relevant information to another team member','تسليم المعلومات لزميل']),
 chart('Read the evidence before you tick','اقرأ الدليل قبل اختيار الإجابة',['Item','Practice record','What can you write?'],[
 ['Identity','Two identifiers match the record.','Identity checked.'],
 ['Procedure site','The patient says “left knee”. The list says “right knee”.','The two sides differ. The team needs to clarify this.'],
 ['Last drink','The time is blank.','Time not recorded.'],
 ['Dentures removed?','The patient has no dentures.','N/A on this practice form.']
 ],'تعني N/A أن البند لا ينطبق. غياب وقت الشراب لا يخبرنا أن المريض لم يشرب. اختلاف جهة الإجراء يحتاج إلى توضيح من الفريق.'),
 cards('Explain a word before you use it','بسّط المصطلح للمريض',[
 ['Gown','“The sheet asks you to change into this hospital gown.”'],
 ['Dressing','“A dressing is a cover over the wound.”'],
 ['Drain','“A drain carries fluid away from the area.”'],
 ['IV infusion','“A drip carries fluid into a vein.”']
 ],'فرّق بين into للدخول وaway from للابتعاد. عند شرح التحضير استخدم ما ورد في ورقة الحالة فقط.'),
 language('Clear or clearly? Before or at?','الصفة والظرف وحروف الجر',
 '“The instruction is clear.” Clear describes the instruction. “The nurse explained it clearly.” Clearly describes how she explained it. Compare “before the operation” with “at 08:00”. Join two facts with “but” when the second fact limits the first.',
 'تصف clear التعليمات، وتبيّن clearly كيفية الشرح. يضع before حدثًا قبل آخر، ويحدّد at ساعة بعينها. استخدم but لإبراز ما بقي دون تأكيد.'),
 concept('Turn a checklist into one sentence','حوّل القائمة إلى جملة تسليم',
 'Given “name matches / procedure still to check”, a useful handover is “The name matches the record, but the procedure still needs checking.” Practise reading the sentence aloud. Which part tells your colleague what remains to be done?',
 'استخرج المعلومة التي تطابقت أولًا، ثم اذكر بوضوح البند الذي ما زال يحتاج إلى تحقق.')
 ],
 quiz:[
 check('Choose the question that lets the patient supply the operation site.',['It’s your left knee, isn’t it?','Which part of your body is the operation on?','Is it the right side?'],1,'“Which part” asks for information without proposing a side.'),
 check('Complete “She explained the preparation ___.”',['clear','clearness','clearly'],2,'The missing word describes the action “explained”, so use the adverb.'),
 check('The consent field is empty. Which phrase stays closest to the record?',['Consent status not recorded.','The patient refused.','The patient agreed.'],0,'An empty field gives no evidence of either decision.'),
 check('Join “The details match” and “One time is missing” to show contrast.',['The details match because one time is missing.','The details match, but one time is missing.','One time is missing so the details match.'],1,'“But” signals a contrast. Neither statement explains the other.')
 ],
 spot:{title:'Can both sides be correct?',body:'The note says “Left wrist”. The list says “Right wrist”. A student writes “Wrist procedure confirmed.” What has disappeared?',answer:'The side is missing from the summary. Say “The note says left wrist, but the list says right wrist. The team needs to clarify the side.”',ar:'إسقاط الجهة أخفى التعارض. انقل ما ورد في كل مصدر دون أن تختار جهةً من عندك.'},
 scenario:{title:'At the preparation desk',body:'The patient asks for a preparation time. The teaching card says “Time to be confirmed by the team.” Which response fits?',choices:['“Come at the usual time.”','“There is no preparation.”','“I’ll check the exact time with the team.”'],a:2,why:'A pending time calls for clarification. The card gives no time to repeat.',ar:'تدرّب على الرد المهني عند غياب المعلومة من البطاقة.'},
 finalCase:'The patient states “left shoulder”. The procedure form also says “left shoulder”. The patient says “I last ate at six this morning”. The drink field is empty. Write a two-sentence handover and one open question.',
 transfer:{ar:'انقل التطابق ووقت الأكل ومصدره، ثم اطلب معلومة الشراب الناقصة.',model:'The patient and the form both indicate the left shoulder. The patient reports last eating at 06:00, but the time of the last drink is not recorded. When did you last have anything to drink?',checks:['Left shoulder appears with both sources.','The time of food is attributed to the patient.','The question asks about the missing drink time.']},
 references:[['WHO · Surgical safety checklist resources','https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery/tool-and-resources']]
},
{
 id:'postop',number:7,unit:'Intermediate Plus, Unit 9',pages:'7–12',accent:'#784572',light:'#fbf1f8',icon:'🕒',
 title:'Post-operative Assessment',titleAr:'تقييم المريض بعد العملية',
 subtitle:'Hear the patient · compare pain scores · report the change',
 subtitleAr:'انقل وصف المريض وقارن الدرجات في ضوء الوقت والحركة.',
 starter:{
  role:'A patient returns to the ward',script:'At two my pain was six out of ten. Now, at three, it’s four out of ten. It still aches.',
  prompt:'Compare both ratings in one sentence. Is “pain-free” a fair summary?',
  ar:'قارن الدرجتين في جملة، وفسّر هل اختفى الألم.',
  hint:'Compare = keep both times and both ratings. Try “fell from … to …”.',
  model:'The patient’s reported pain fell from 6/10 at 2 o’clock to 4/10 at 3 o’clock. The patient still reports an ache.',
  reason:'A lower number describes a change. “Pain-free” would erase the patient’s last words.'
 },
 outcomes:['Separate an observation on return to the ward from a patient’s description.','Ask about site, quality and intensity of pain.','Compare two reports on the same scale and identify a change in context.','Write a time-stamped reassessment without claiming an unrecorded cause.'],
 sections:[
 concept('A patient can be awake and still in pain','صِف ما تراه وانقل ما يقوله المريض',
 'A return-to-ward note says “Awake, answering questions. Dressing dry.” The patient says “My side hurts.” Keep both sources. An observation about a dressing does not tell you how much pain a person feels.',
 'يمكن توثيق اليقظة وجفاف الضماد مع قول المريض إن جانبه يؤلمه. لكل معلومة مصدرها، ودرجة الألم تُنقل عن المريض.'),
 words(['post-operative','after an operation','بعد العملية'],['ward','hospital area where patients receive care','الجناح'],['drowsy','sleepy','ناعس'],['intact','still in place and undamaged','سليم وفي موضعه'],['aching','describing a continuous dull pain','ألم موجع مستمر'],['sharp','describing a sudden cutting or stabbing sensation','حاد أو واخز'],['analgesia','pain relief','تسكين الألم'],['reassessment','checking again and comparing with earlier findings','إعادة التقييم']),
 cards('Ask for the missing detail','اسأل عن التفصيل الناقص',[
 ['Location','“Where do you feel the pain?”'],
 ['Quality','“What does it feel like?”'],
 ['Intensity','“On a scale from zero to ten, how strong is it?” In this exercise zero means no pain and ten means the worst pain imaginable.'],
 ['Context','“Were you resting or moving when you felt it?”']
 ],'يجيب المكان والوصف والدرجة والسياق عن أربعة أسئلة مختلفة. لا تستنتج مكان الألم من الدرجة.'),
 chart('Three moments after the return','ثلاث ملاحظات بعد العودة',['Time','Patient’s words','Context'],[
 ['13:00','“It aches. Six out of ten.”','At rest'],
 ['13:30','“It’s four now.”','At rest, same scale'],
 ['13:40','“It’s sharper when I move. Five.”','Moving, same scale']
 ],'تتشابه ظروف القراءتين الأوليين. عند مقارنة الدرجة الأخيرة بهما اذكر أنها أثناء الحركة.'),
 language('From, to and by','الفرق بين الدرجة النهائية ومقدار التغير',
 '“The score fell from six to four” gives both values. “It fell by two points” gives the size of the change. “The pain was sharper during movement” compares a description. Say “The patient answered calmly” to describe how the person spoke.',
 'تذكر from نقطة البداية وto النهاية، بينما تُبيّن by مقدار التغيّر. تصف sharper الألم وتصف calmly طريقة الإجابة.'),
 concept('Show that you heard the concern','استجب للقلق بعبارة واضحة',
 'A patient says “I’m worried because it still hurts.” Try “I hear that you’re worried. Can you tell me what has changed since we last spoke?” In a role-play, have a partner answer. Pass on the concern as well as the number.',
 'اعترف بقلق الشخص واسأله عمّا تغيّر. أضف القلق إلى التسليم دون تقديم وعود أو افتراض سبب التحسّن.')
 ],
 quiz:[
 check('A score fell from 8/10 to 5/10. By how many points did it fall?',['Five','Eight','Three'],2,'Subtract the second value from the first. The new score is five and the change is three points.'),
 check('Which question asks about quality?',['What does it feel like?','When was it first recorded?','Where is it?'],0,'An answer such as “sharp” describes the experience.'),
 check('Which note contains the patient’s own report?',['Dressing dry.','Patient reports an ache at rest.','Patient answers questions.'],1,'“Reports” identifies the patient as the source.'),
 check('At 11:00 the score was taken at rest. At 11:20 it was taken on movement. What must a comparison retain?',['Only the higher number','The presumed cause','The activity at each time'],2,'The context changed. Include it so the reader can understand the comparison.')
 ],
 spot:{title:'A claim without a source',body:'At 17:00 the patient reported 6/10. At 17:40 the patient reported 3/10. The student writes “The medicine worked and the pain disappeared.” Correct both claims.',answer:'“The patient reported a fall in pain from 6/10 at 17:00 to 3/10 at 17:40.” The extract gives no cause and the final score is above zero.',ar:'انقل الانخفاض كما ورد. السجل لا يحدد سببه، والدرجة الأخيرة لا تعني زوال الألم.'},
 scenario:{title:'The missing reference point',body:'The patient says “It hurts less now.” Your colleague asks for the new rating. What can you say?',choices:['“It is zero.”','“They say it hurts less. I’ll ask what number they would give it now.”','“It is half the previous score.”'],a:1,why:'“Less” gives a direction. A new score must come from the patient.',ar:'ميّز بين اتجاه التغير والدرجة المحددة.'},
 finalCase:'At 09:15 the patient returned awake and described a sharp pain near the incision, 5/10 at rest. At 09:45 the patient described an ache there, 3/10 at rest. Give a two-sentence handover. What changed besides the number?',
 transfer:{ar:'اذكر اليقظة، ثم قارن الدرجة والوصف مع توضيح أن القراءتين أثناء الراحة.',model:'The patient returned awake at 09:15 and reported sharp pain near the incision, 5/10 at rest. At 09:45, the patient described an ache in the same area, 3/10 at rest.',checks:['Both ratings have times and a common context.','Sharp changed to aching near the incision.','No treatment or reason for the change was invented.']},
 references:[['Open RN · Comfort and pain assessment','https://www.ncbi.nlm.nih.gov/books/NBK610831/']]
},
{
 id:'discharge',number:8,unit:'Intermediate Plus, Unit 10',pages:'13–18',accent:'#8b4d19',light:'#fff4e8',icon:'🏠',
 title:'Discharge Planning',titleAr:'التخطيط للخروج',
 subtitle:'Name the support · check what is arranged · explain follow-up',
 subtitleAr:'حدّد الدعم وحالة الطلب، واشرح الموعد بكلمات بسيطة.',
 starter:{
  role:'A family member calls about equipment',script:'We ordered the walking frame on Monday. We are still waiting for it. My brother can collect it if needed.',
  prompt:'Choose one status for the frame. Is it needed only, ordered or delivered? Quote the clue.',
  ar:'حدّد المرحلة التي وصل إليها طلب المشّاية واستشهد بالكلمات الدالة عليها.',
  hint:'Choose = select one status. Quote = repeat the words that support it.',
  model:'Ordered, delivery pending. “We ordered the walking frame” and “still waiting” tell us that it has not arrived.',
  reason:'An offer to collect something does not show that anyone collected it.'
 },
 outcomes:['Describe daily activities and specific help a person needs.','Read a referral or equipment status without overstating progress.','Turn an appointment card into a plain-language instruction.','Invite the patient to explain the plan in their own words.'],
 sections:[
 concept('What can this person do at home?','ماذا يستطيع الشخص عمله في المنزل؟',
 'A person recovering after a stroke says “I can eat by myself if someone prepares the food.” Feeding and meal preparation are different tasks. A useful referral states what the person can do and the particular task that needs help.',
 'قول الشخص إنه يأكل وحده بعد تجهيز طعامه يفرّق بين تناول الوجبة وإعدادها. اذكر المهمة المحددة التي تحتاج إلى دعم.'),
 words(['discharge','leaving hospital care for home or another setting','الخروج من المستشفى'],['ADL','activity of daily living','نشاط من أنشطة الحياة اليومية'],['referral','a request for another service to help','إحالة إلى خدمة أخرى'],['carer','a person who gives support','مقدّم الرعاية'],['walking frame','a frame used for support when walking','مشّاية'],['pending','waiting for confirmation or completion','قيد الانتظار'],['dysphagia','difficulty swallowing','صعوبة البلع'],['dysarthria','difficulty speaking clearly because of impaired speech muscle control','عسر التلفّظ']),
 chart('Read individual activities on an ADL record','اقرأ كل نشاط في سجل الحياة اليومية',['Activity in the Katz index','Practice note'],[
 ['Bathing','Needs help getting into the shower.'],['Dressing','Dresses without help.'],['Toileting','Uses the toilet without help.'],['Transferring','Needs help moving from bed to chair.'],['Continence','Reports bladder and bowel control.'],['Feeding','Eats independently once food is served.']
 ],'حدّد النشاطين اللذين ذُكرت فيهما المساعدة. الهدف قراءة البنود وفهمها، وليس حساب درجة سريرية.'),
 cards('How far has the plan progressed?','إلى أي مرحلة وصل الترتيب؟',[
 ['Needed','“A frame is needed at home.” A need has been identified.'],
 ['Ordered','“A frame was ordered on Sunday.” A request has been made.'],
 ['Delivered','“The family confirmed delivery today.” The item arrived.'],
 ['Referred','“The referral was sent.” Ask whether the service has confirmed a visit.']
 ],'فرّق بين طلب الجهاز ووصوله، وبين إرسال الإحالة وتأكيد موعد الزيارة.'),
 language('Make a small appointment card speak','من البطاقة إلى جملة مفهومة',
 'Card entries read “Review · Clinic C · Wednesday · 10:30 · bring referral letter”. Say “Please come to Clinic C on Wednesday at 10:30 and bring your referral letter.” Use “on” for the day and “at” for the time. “And” links the two actions.',
 'اذكر الفعل والمكان واليوم والوقت وما يجب إحضاره كما ورد في البطاقة. تربط and بين الحضور وإحضار الرسالة.'),
 concept('Check your explanation','تحقّق من وضوح شرحك',
 'Try “I want to check I explained that clearly. In your own words, where will you go and what will you take?” If the reply misses the letter, explain that part again in a short sentence. Ask what the person will bring.',
 'اجعل السؤال اختبارًا لوضوح شرحك. عند غياب تفصيل أعد شرحه ثم اطلب من الشخص ذكره بطريقته.')
 ],
 quiz:[
 check('The person can eat alone but someone cooks for them. Which task needs help?',['Meal preparation','Feeding','Dressing'],0,'The help described concerns preparing food.'),
 check('“Referral sent. Visit date pending.” Which statement is supported?',['Visit completed.','Visit booked for tomorrow.','The visit date still needs confirmation.'],2,'Sending a request does not tell us whether a date was agreed.'),
 check('Complete “Please come ___ Thursday ___ 09:15.”',['at / on','on / at','in / by'],1,'Use “on” with the day and “at” with the clock time.'),
 check('Which question checks understanding in the patient’s own words?',['Could you tell me when and where you will return?','Is everything clear?','Can I close the file?'],0,'The first question invites the person to describe the plan.')
 ],
 spot:{title:'Two updates that never happened',body:'The record says “Chair ordered. Sister available on Friday.” A summary says “Chair delivered. Sister available every day.” Rewrite it.',answer:'“The chair has been ordered. The sister is available on Friday.” The record gives no delivery date or other days of support.',ar:'احتفظ بحالة الطلب واليوم المحدد دون تعميم.'},
 scenario:{title:'A call to the receiving service',body:'The home visit request has been sent, but no date appears. What do you ask?',choices:['“Why did you miss yesterday’s visit?”','“Could you confirm whether a visit has been booked and, if so, when?”','“So the visit is on Monday?”'],a:1,why:'Ask about booking status before requesting a date. The other versions assume a date.',ar:'اطلب توضيح حالة الحجز والموعد دون افتراض مسبق.'},
 finalCase:'Card for a fictional patient • Clinic A, Sunday, 11:20. Bring the discharge letter. A shower chair was ordered and delivery is unconfirmed. Explain the appointment, state the equipment update and check understanding.',
 transfer:{ar:'اشرح الموعد والمطلوب إحضاره، ثم انقل حالة الكرسي وتحقق من فهم الشخص.',model:'Please come to Clinic A on Sunday at 11:20 and bring your discharge letter. The shower chair has been ordered. We are still waiting for delivery confirmation. To check I explained it clearly, when will you come back and what will you bring?',checks:['Place, day, time and letter all match.','The chair is described as ordered, with delivery unconfirmed.','The patient is invited to restate the plan.']},
 references:[['MedlinePlus · Discharge planning','https://medlineplus.gov/ency/patientinstructions/000867.htm'],teachBack]
},
{
 id:'history',number:9,unit:'Intermediate Plus, Unit 1',pages:'19–24',accent:'#1b598e',light:'#e8f4fc',icon:'💬',
 title:'Patient Admissions',titleAr:'استقبال المريض وأخذ التاريخ الصحي',
 subtitle:'Listen closely · separate past and present · check one detail',
 subtitleAr:'أنصت لحديث الشخص وافصل سبب الحضور عن تاريخه السابق.',
 starter:{
  role:'At the admissions desk',script:'I came in because I felt dizzy this morning. I had an operation last year. My sister has the name of the hospital.',
  prompt:'Summarise the reason for coming today. Which detail belongs in the surgical history?',
  ar:'لخّص سبب الحضور اليوم، ثم حدّد ما يندرج تحت التاريخ الجراحي.',
  hint:'Summarise = keep the central fact in your own words. Listen for “this morning” and “last year”.',
  model:'The patient reports dizziness this morning. The operation last year belongs in the surgical history.',
  reason:'“Because” explains why the patient came in. The statement gives no link between the operation and the dizziness.'
 },
 outcomes:['Open an interview and respond to a concern respectfully.','Identify who provided each detail and when it happened.','Put present concerns, medical and surgical history, and uncertain details into separate fields.','Give a brief handover using only the supplied facts.'],
 sections:[
 concept('Let the story come first','امنح المريض فرصة لسرد ما حدث',
 'Try “I’m a student nurse working with the team. May I ask what brought you in today?” Listen to the whole reply. If someone says “It started earlier”, ask “What time did you first notice it?” A focused question fills a particular gap.',
 'عرّف بنفسك واطلب الإذن واسأل سؤالًا مفتوحًا. بعد سماع الإجابة حدّد المعلومة الناقصة واطلبها بسؤال قصير.'),
 words(['admission','receiving a patient for hospital care','دخول المريض إلى المستشفى'],['present concern','what brings the person in now','سبب الحضور الحالي'],['onset','when the problem began','بداية المشكلة'],['past medical history','previous illnesses or conditions','التاريخ المرضي السابق'],['surgical history','previous operations','التاريخ الجراحي'],['next of kin','the person listed as the closest relative or contact in this record','القريب أو جهة الاتصال المسجلة'],['BP','blood pressure','ضغط الدم'],['pulse','the heartbeat felt at an artery','النبض']),
 cards('A small reply can change the conversation','استجابات قصيرة تشجّع المريض على الحديث',[
 ['Acknowledge','“I see. That sounds worrying.” Pause and let the person continue.'],
 ['Clarify','“When you say ‘unsteady’, what did you notice?”'],
 ['Check','“Have I understood you correctly? You first felt dizzy after breakfast.”'],
 ['Give space','If the patient says “Oh, I forgot something”, try “Please go on.” An alarmed “Oh no!” can interrupt the story.']
 ],'عبارة I see تُظهر الإصغاء. عند التردد اطلب التوضيح برفق. تجنّب إقحام الدهشة أو التخمين في وصف الحالة.'),
 chart('Sort one interview into fields','رتّب معلومات المقابلة في خاناتها',['Patient’s words','Field','Short entry'],[
 ['“I have felt tired since Monday.”','Current concern','Reports tiredness since Monday.'],
 ['“I had pneumonia in 2021.”','Past medical history','Pneumonia in 2021, reported by patient.'],
 ['“I had knee surgery last year.”','Surgical history','Knee operation last year.'],
 ['“I take a tablet. I forget the name.”','Current medication','Reports taking a tablet. Name to confirm.']
 ],'لا تضع «لا يتناول أدوية» عندما تكون المعلومة الناقصة هي اسم الدواء.'),
 language('Dizzy or dizziness?','اختيار الصفة أو الاسم',
 '“I felt dizzy after breakfast” uses an adjective after “felt”. Shift to the noun in “The patient reports dizziness after breakfast.” “After” keeps the sequence. Replacing it with “because of” would add an explanation the patient did not give.',
 'تأتي الصفة dizzy بعد felt، ونستخدم الاسم dizziness مع reports. كلمة after تحدد الترتيب الزمني دون إثبات السبب.'),
 concept('A record has a clock too','اربط القياس بوقته ومصدره',
 'A practice chart gives BP 128/82 mmHg at 08:00 and 126/80 mmHg at 12:00. If asked for the latest reading, say “At noon the chart shows one hundred and twenty-six over eighty millimetres of mercury.” Include the time and unit in your written note.',
 'إذا طُلبت آخر قراءة فاختر الأحدث زمنيًا، وانقل الرقم والوحدة كما وردا. ميّز ما ورد في السجل عمّا قاله الشخص.')
 ],
 quiz:[
 check('“I took the tablet after lunch.” What does “after” establish?',['A reason','A sequence','A dosage'],1,'“After” tells us which event came first.'),
 check('Which opening invites an account in the person’s own words?',['Were you dizzy?','Was it breakfast?','What brought you in today?'],2,'An open question allows an unexpected answer.'),
 check('Where does “appendix removed in 2019” belong?',['Past surgical history','Current medication','Next of kin'],0,'The statement describes a previous operation.'),
 check('The patient says “I feel weak.” Complete “The patient reports ___.”',['weakly','weakness','weaken'],1,'“Reports” takes the noun “weakness” here. “Feels” would take “weak”.')
 ],
 spot:{title:'Who actually said it?',body:'The relative says “I think the operation was in May.” A student records “Patient confirms operation in May.” Correct the source and the certainty.',answer:'“A relative thinks the operation was in May. The month is unconfirmed.” The speaker and the level of certainty have both changed in the student’s version.',ar:'انسب المعلومة إلى القريب، واحتفظ بمعنى الاحتمال.'},
 scenario:{title:'An unfinished answer',body:'“I had a reaction to something once. I can’t remember the name.” Which reply invites more detail?',choices:['“What do you remember about what happened?”','“I’ll write no allergies.”','“It must have been an antibiotic.”'],a:0,why:'The person has described uncertainty. Ask for more information without guessing the substance.',ar:'اختر سؤالًا يتيح للشخص وصف ما يتذكره.'},
 finalCase:'A patient says “I felt unsteady after lunch. I had a shoulder operation two years ago. I take a morning tablet and my daughter has the box.” Give a three-line handover and ask one clarification question.',
 transfer:{ar:'رتّب سبب الحضور والتاريخ الجراحي والدواء، ثم اسأل عمّا ينقصك.',model:'The patient reports feeling unsteady after lunch. They report a shoulder operation two years ago. They take a morning tablet whose name needs checking. Could you tell me what name is on the box?',checks:['“After lunch” remains a time reference.','The operation is separate from today’s concern.','The medicine name is still open for clarification.']},
 references:[['Open RN · Health history','https://www.ncbi.nlm.nih.gov/books/NBK596721/']]
},
{
 id:'respiratory',number:10,unit:'Intermediate Plus, Unit 2',pages:'25–30',accent:'#006782',light:'#e7f6fa',icon:'🫁',
 title:'Respiratory Problems',titleAr:'المشكلات التنفسية',
 subtitle:'Read the units · compare three entries · describe breathing',
 subtitleAr:'ميّز وحدات القياس وعبّر عن الفرق بين الوصف والقراءة.',
 starter:{
  role:'A patient describes three walks',script:'On Sunday the walk felt easy. On Monday it felt more difficult than on Sunday. Tuesday was the most difficult day of the three.',
  prompt:'Compare Monday with Sunday. Then name the most difficult day.',
  ar:'قارن يوم الاثنين بالأحد ثم حدّد اليوم الأصعب بين الأيام الثلاثة.',
  hint:'Compare two with “more … than”. Select one from the group with “the most …”.',
  model:'The walk was more difficult on Monday than on Sunday. Tuesday was the most difficult day.',
  reason:'You are comparing the experience the patient described. No breathing rate or other measurement was supplied.'
 },
 outcomes:['Tell a respiratory rate from a peak flow reading by its unit.','Describe the difference between a peak flow meter and a nebuliser.','Use more, most, adjectives and adverbs in a comparison.','Report a patient’s description alongside a timed recording.'],
 sections:[
 concept('A question from a patient with asthma','سؤال من مريض بالربو',
 '“Are these two devices doing the same thing?” A peak flow meter measures how fast someone can blow air out. A nebuliser turns liquid medicine into a mist to breathe in. Listen for “measures” and “turns into”. One verb describes measurement and the other describes a change in form.',
 'يقيس مقياس ذروة الجريان سرعة خروج الهواء، ويحوّل جهاز الرذاذ الدواء السائل إلى رذاذ يُستنشق. ركّز على الفعل الذي يشرح وظيفة كل جهاز.'),
 words(['inspiration','breathing in','الشهيق'],['expiration','breathing out','الزفير'],['airway','a passage through which air moves','مجرى هوائي'],['asthma','a condition affecting the airways','الربو'],['breathless','feeling short of breath','يشعر بضيق النفس'],['RR','respiratory rate in breaths per minute','معدل التنفس، نفس في الدقيقة'],['peak flow','the fastest rate of air flow when blowing out forcefully','ذروة جريان هواء الزفير'],['nebuliser','a device that produces a mist of medicine','جهاز الرذاذ']),
 chart('Look at the heading before the number','اقرأ العنوان والوحدة قبل الرقم',['Record','Practice entry','What it measures'],[
 ['Respiratory rate','18 breaths/min','A count of breaths in a minute.'],['Peak flow','380 L/min','Air flow in litres per minute.'],['Patient report','“I feel more breathless on the stairs.”','The person’s experience.']
 ],'لا تقارن 18 و380 كأنهما قياسان للشيء نفسه. كلمة minute مشتركة، لكن الكمية المقاسة مختلفة.'),
 language('Breathless, easily, more and most','الصفة والظرف والمقارنة والتفضيل',
 '“She feels breathless” describes the person. “She breathes easily” describes how she breathes. Compare “She is more breathless than yesterday” and “She is breathing more easily than yesterday”. To select one from three records, say “She felt most breathless on Monday.”',
 'تصف breathless الشخص، بينما تصف easily كيفية التنفس. انتبه للمعنى، فزيادة سهولة التنفس تختلف عن زيادة ضيقه.'),
 chart('Read across a fictional diary','اقرأ سجلًا تدريبيًا حسب الزمن',['Time','RR in breaths/min','Patient report'],[
 ['08:00','22','“Breathing feels difficult.”'],['09:00','20','“It feels easier now.”'],['10:00','18','“I feel comfortable at rest.”']
 ],'قارن القراءة الأولى بالأخيرة وانقل وصف المريض في الوقت نفسه. هذه الأرقام لقراءة السجل، فلا تستنتج منها علاجًا أو هدفًا.'),
 concept('Read a question about three values','اقرأ المطلوب عند وجود ثلاث قيم',
 'The practice sheet asks for the highest of three peak flow values, 360, 385 and 375 L/min. Underline “highest”. The answer is 385 L/min. If the question instead asks for the last value, the answer is 375 L/min. The data stayed the same. The question changed.',
 'القراءة الأعلى هي 385 لترًا في الدقيقة، أما الأخيرة فهي 375. تغيّر المطلوب وحده فتغيّرت الإجابة.')
 ],
 quiz:[
 check('Which entry is a respiratory rate?',['390 L/min','19 breaths/min','“I feel breathless.”'],1,'“Breaths” identifies the count. Litres describe a volume.'),
 check('Complete “The patient is breathing more ___ today.”',['easy','easiest','easily'],2,'Use an adverb to describe the action “breathing”.'),
 check('A diary lists 415, 400 and 410 L/min in that order. Select the latest reading.',['410 L/min','415 L/min','400 L/min'],0,'“Latest” means last in time. The highest value was first.'),
 check('A person asks what produces the mist. Which term fits?',['A peak flow meter','A nebuliser','A respiratory rate'],1,'“Mist” identifies the nebuliser in this comparison.')
 ],
 spot:{title:'Both records say “per minute”',body:'The sheet lists peak flow 370 L/min and RR 20 breaths/min. The handover reads “RR 370 breaths/min, peak flow 20 L/min.” What has moved?',answer:'The numbers have been exchanged. Restore the original pairs, RR 20 breaths/min and peak flow 370 L/min.',ar:'أعد كل رقم إلى عنوانه ووحدته في الورقة الأصلية.'},
 scenario:{title:'A colleague asks for the trend',body:'At 10:00 RR was 21 breaths/min. At 11:00 RR was 19 breaths/min. No treatment details appear. Which sentence fits?',choices:['“The treatment caused a fall.”','“The patient has fully recovered.”','“RR fell from 21 to 19 breaths/min between 10:00 and 11:00.”'],a:2,why:'The numbers support a timed comparison. The extract gives no treatment details or overall outcome.',ar:'انقل اتجاه التغيّر في ضوء البيانات المتاحة.'},
 finalCase:'After the same walk, the patient describes breathing as “comfortable” on Monday, “more difficult” on Tuesday and “most difficult” on Wednesday. Peak flow recorded on Wednesday was 365 L/min. Write a comparison, select the hardest day and report the reading.',
 transfer:{ar:'قارن يومين، ثم حدّد اليوم الأصعب من الثلاثة واكتب قراءة ذروة الجريان بوحدتها.',model:'The patient found breathing more difficult on Tuesday than on Monday. Breathing felt most difficult on Wednesday. Wednesday’s recorded peak flow was 365 L/min.',checks:['The comparison names two days.','The strongest description is attributed to the patient.','The number is identified as peak flow with the correct unit.']},
 references:[['NHS · Peak flow test','https://www.nhs.uk/tests-and-treatments/peak-flow-test/'],['MedlinePlus · Nebulisers','https://medlineplus.gov/ency/patientinstructions/000006.htm']]
},
{
 id:'imaging',number:11,unit:'Pre-intermediate, Unit 7',pages:'31–36',accent:'#54478f',light:'#f2effd',icon:'🩻',
 title:'Medical Imaging',titleAr:'التصوير الطبي',
 subtitle:'Hear a corrected booking · give directions · follow the report',
 subtitleAr:'التقط الموعد المعدّل، واشرح الطريق وتابع حالة التقرير.',
 starter:{
  role:'A call from the imaging department',script:'This is Radiology. The Tuesday slot has been cancelled. Your ultrasound is now confirmed for Thursday at ten fifteen in Room Three, opposite the lifts.',
  prompt:'Confirm the new test, day, time and location in one sentence. Which day was cancelled?',
  ar:'أعِد ذكر الفحص واليوم والساعة والمكان بعد التعديل. أيّ يوم أُلغي؟',
  hint:'Confirm = read the details back. Listen for “now confirmed”.',
  model:'Let me check. The ultrasound is on Thursday at 10:15 in Room 3, opposite the lifts. Tuesday was cancelled.',
  reason:'The first day you heard is the old appointment. “Opposite” means across from the lifts.'
 },
 outcomes:['Identify an imaging test and its booking status.','Listen for a change and repeat the agreed time and place.','Ask about preparation and consent without assuming either.','Separate completed imaging from receipt of the report.'],
 sections:[
 concept('What does the letter actually say?','ماذا ورد في خطاب الموعد؟',
 'A letter names an ultrasound. The patient remembers a CT scan. Say “The letter says ultrasound. Let me check which test is booked.” Use the wording of the letter when you explain preparation. Different appointments may have different instructions.',
 'عند اختلاف اسم الفحص بين الخطاب وما يتذكره الشخص، اذكر ما في الخطاب واطلب التحقق. لا تنقل تعليمات تحضير من موعد آخر.'),
 words(['Radiology','the imaging department in this example','قسم الأشعة'],['X-ray','an image made using X-rays','الأشعة السينية'],['CT','computed tomography','التصوير المقطعي المحوسب'],['MRI','magnetic resonance imaging','التصوير بالرنين المغناطيسي'],['ultrasound','imaging using sound waves','التصوير بالموجات فوق الصوتية'],['contrast','a substance used to make certain areas easier to see','مادة تباين'],['reschedule','move an appointment to a different time','يعيد جدولة موعد'],['report','a written account of the findings','تقرير النتائج']),
 chart('Read the latest message','اقرأ الرسالة الأحدث',['Message','Wording','Status'],[
 ['08:10','“Could you see us at 11?”','Requested'],['08:20','“We can offer 11:45.”','Offered'],['08:25','“Yes, please.”','Accepted'],['08:28','“Booked for 11:45 in Room 2.”','Confirmed']
 ],'اقرأ التسلسل كاملًا. لم يصبح الوقت الذي طُلب أولًا هو الوقت الذي حُجز فعليًا.'),
 language('Put a listener in the right place','أرشد المستمع إلى المكان الصحيح',
 '“On Monday at 11:45, go to the desk in Room 2. Walk past the lifts. The room is on the left, next to the stairs.” On names the day or side, at gives the time, in places you inside the room, and past tells you to continue beyond a landmark.',
 'تخيّل المسار في هذا المبنى الافتراضي. past تعني تجاوز المَعْلم، وnext to تعني بجواره، وopposite تعني في الجهة المقابلة.'),
 cards('Three different questions','ثلاثة أسئلة بأغراض مختلفة',[
 ['Preparation','“What preparation instructions did the department give you?”'],
 ['Agreement','“What questions would you like to ask before you decide?” A booking does not show a consent decision.'],
 ['Clarification','“Did you say ten fifteen or ten fifty?” Repeat the confirmed time slowly.'],
 ['Follow-up','“Has the report reached the ward, or are we still waiting for it?”']
 ],'اختر سؤالًا مناسبًا للمعلومة التي تبحث عنها. وجود الموعد لا يدل وحده على توثيق الموافقة.'),
 concept('When is a report available?','متى نستطيع القول إن التقرير وصل؟',
 'A fictional timeline reads “Scan complete at 13:40. Report requested at 14:00. Report received at 15:20.” At 14:10, a precise message is “The scan is complete and we are waiting for the report.” Say what the record showed at the time of the call.',
 'استعن بوقت المكالمة. عند الساعة 14:10 كان الفحص منتهيًا، لكن التقرير وصل بعد المكالمة.')
 ],
 quiz:[
 check('Complete “The scan is ___ Friday ___ 08:40 ___ Room 6.”',['at / on / to','on / at / in','in / at / on'],1,'Day, time and room take “on”, “at” and “in” here.'),
 check('Which instruction means “across from the stairs”?',['Opposite the stairs.','Next to the stairs.','Past the stairs.'],0,'“Opposite” places the destination on the other side.'),
 check('“Scan complete. Report pending.” What does the second statement tell you?',['The report is normal.','The scan is cancelled.','The report is still awaited.'],2,'“Pending” describes status and gives no finding.'),
 check('A caller asks for 14:00. The desk confirms 14:30. Which time goes in the confirmed field?',['14:00','14:30','Both times'],1,'The later message confirms a different slot.')
 ],
 spot:{title:'Did the scan start at the appointment time?',body:'Booked for 12:00. Completion confirmed at 12:45. A note says “Scan started at twelve and lasted 45 minutes.” What was assumed?',answer:'The actual start time is missing. Only the booking time and completion confirmation are given. The duration cannot be calculated from these entries.',ar:'وقت الحجز لا يثبت وقت البدء الفعلي، لذلك لا يمكن حساب مدة الفحص.'},
 scenario:{title:'A difficult number on the phone',body:'You hear “two fif…” and the line goes quiet. Which reply resolves the ambiguity?',choices:['“Could you repeat the time? Was that two fifteen or two fifty?”','“I’ll write two fifteen.”','“It must be the same time as last week.”'],a:0,why:'Both endings sound possible. Ask the speaker and repeat the confirmed answer.',ar:'عند تقارب النطق اطلب التكرار وميّز بين الاحتمالين.'},
 finalCase:'The initial request was Monday at 09:00. Radiology confirms an MRI on Wednesday at 09:30 in Room 5 beside reception. Preparation instructions are missing. Give the corrected booking and ask one question.',
 transfer:{ar:'انقل الحجز المؤكد مع المكان، ثم اطلب توضيح التحضير.',model:'Your MRI is booked for Wednesday at 09:30 in Room 5, next to reception. Could the imaging team confirm the preparation instructions for this appointment?',checks:['The confirmed day and time replace the request.','MRI, Room 5 and the landmark are present.','Preparation is requested without guessing.']},
 references:[['Royal Cornwall Hospitals NHS Trust · Clinical imaging','https://royalcornwallhospitals.nhs.uk/services/clinical-imaging/']]
},
{
 id:'careplan',number:12,unit:'Pre-intermediate, Unit 8',pages:'37–42',accent:'#276349',light:'#ebf7ed',icon:'📝',
 title:'Supporting Diabetes Management',titleAr:'مساعدة المرضى في إدارة السكري',
 subtitle:'Ask permission · explain a record · check understanding',
 subtitleAr:'اطلب الإذن واشرح السجل ببساطة وتحقق من وضوح كلامك.',
 starter:{
  role:'A question at a diabetes review',script:'I wrote down this morning’s glucose reading. The letter mentions an A one C test too. Do they both tell me about this morning?',
  prompt:'Explain the difference in one short sentence without interpreting a result.',
  ar:'اشرح الفرق الزمني بين القراءة الفردية والتحليل التراكمي بجملة بسيطة دون تفسير نتيجة.',
  hint:'Explain = make the difference clear. Ask which time period each represents.',
  model:'Your glucose reading is for that moment, while HbA1c reflects average blood glucose over about the past three months.',
  reason:'The contrast is about time. The speaker has given you no results or personal target.'
 },
 outcomes:['Ask permission before explaining a test.','Distinguish a single glucose reading from HbA1c in plain English.','Read the timing, units and action status in a fictional care plan.','Edit a note, identify a question about an insulin pen and check understanding.'],
 sections:[
 concept('Start with a choice','أعطِ الشخص فرصة الاختيار',
 '“May I explain what this glucose check is for?” Wait for the answer. If the person asks to speak later, acknowledge that request. Permission to hear an explanation and agreement to have a test are separate decisions.',
 'اطلب الإذن بالشرح وانتظر الرد. وافق الشخص على سماع الشرح؟ هذه المعلومة وحدها لا تثبت موافقته على إجراء الفحص.'),
 words(['blood glucose','sugar in the blood','سكر الدم'],['HbA1c','a blood test reflecting average glucose over about three months','تحليل يعكس متوسط سكر الدم خلال ثلاثة أشهر تقريبًا'],['reading','one measured value','قراءة واحدة'],['care plan','a record of agreed care and follow-up','خطة الرعاية'],['review','a planned discussion or check of progress','مراجعة المتابعة'],['insulin pen','a pen-shaped device for giving insulin','قلم الإنسولين'],['label','the printed information identifying the product','ملصق بيانات المنتج'],['dial','the part turned to select a setting on a device','قرص ضبط الجهاز']),
 chart('Preserve each value with its label','أبقِ كل قيمة مع اسمها ووحدتها',['Field','Fictional entry','Meaning in the record'],[
 ['Daily log','07:30 · before breakfast · 6.8 mmol/L','A single reading.'],['HbA1c','Current 7.2% · previous 7.6%','The current value is lower.'],['Eye appointment','Booked for 15 May','A future appointment.'],['Patient question','Help reading the pen label','A request for support.']
 ],'لا تقارن رقم التحليل التراكمي برقم القراءة الفردية. قارن التحليل التراكمي السابق بالحالي فقط. القيم هنا للتدريب اللغوي ولا تمثل أهدافًا علاجية.'),
 language('Keep the meaning when you edit','صحّح اللغة مع الحفاظ على المعنى',
 'Edit “She checks usually her glucose before breakfast and writes it careful.” Try “She usually checks her glucose before breakfast and records the result carefully.” Usually describes frequency, before links the check to the meal, and carefully tells us how she records it. A usual habit alone cannot confirm what happened today.',
 'يأتي usually قبل الفعل الرئيسي، وتربط before الفحص بالوجبة، ويصف carefully طريقة التسجيل. افصل العادة عمّا حدث اليوم.'),
 cards('A question about an insulin pen','سؤال عن قلم الإنسولين',[
 ['Patient','“I cannot read the small print on the label.”'],
 ['Clarify','“Which part of the label is difficult to read?”'],
 ['Support','“Let’s ask the diabetes team to explain the label on your own pen.”'],
 ['Document','“Patient requests help reading the insulin pen label.”']
 ],'احتفظ بالمشكلة كما وصفها الشخص. صعوبة قراءة الملصق لا تثبت استخدامًا خاطئًا أو حاجة إلى تغيير الجرعة.'),
 concept('Teach-back is about your explanation','اختبر وضوح شرحك',
 'The plan says “Bring the glucose diary on Sunday.” Try “To check I explained that clearly, what will you bring on Sunday?” If the person replies “My appointment slip”, repeat the diary detail and ask again in different words.',
 'عند اختلاف الإجابة عن الخطة، وضّح التفصيل المقصود بلغة أبسط، ثم أتح للشخص شرحه بكلماته دون لوم.')
 ],
 quiz:[
 check('Which question asks permission to give an explanation?',['You understand, right?','What was the result?','May I explain what the test checks?'],2,'“May I” invites a choice before you begin.'),
 check('Which pair describes the same measure over two visits?',['Previous HbA1c and current HbA1c','Morning glucose and the appointment time','Morning glucose and HbA1c'],0,'The two HbA1c entries describe the same measure at different visits.'),
 check('Edit “She writes the value careful.”',['She carefully the value writes.','She writes the value carefully.','She writes the value care.'],1,'An adverb describes how she writes.'),
 check('Which sentence checks your explanation of a follow-up plan?',['Do you agree with me?','Have I finished?','Could you tell me in your own words what you will bring?'],2,'An answer in the person’s own words shows what they took from your explanation.')
 ],
 spot:{title:'A unit and a timing error',body:'The diary says “08:10, after breakfast, glucose 7.1 mmol/L.” The typed note says “Before breakfast, HbA1c 7.1%.” Correct the note.',answer:'“At 08:10 after breakfast, the recorded blood glucose was 7.1 mmol/L.” Restore the time, meal context, test name and unit.',ar:'الرقم وحده لا يكفي. حافظ على وقت القياس وعلاقته بالوجبة ونوع القراءة ووحدتها.'},
 scenario:{title:'A patient asks to wait',body:'You offer to explain a test. The patient says “I’d like my questions answered first.” What fits best?',choices:['“That means you agreed.”','“Of course. What would you like to ask first?”','“I’ll record that you refused the test.”'],a:1,why:'A request to ask questions is neither a decision to proceed nor a refusal.',ar:'احترم طلب الاستيضاح واترك القرار مفتوحًا.'},
 finalCase:'Practice record • Today at 07:15 before breakfast, glucose 6.4 mmol/L. HbA1c 7.3%, previously 7.8%. Bring the diary on Tuesday. The patient asks about the pen label. Write a short record, then ask the patient to restate the follow-up task.',
 transfer:{ar:'سجّل القراءتين بوحداتهما وقارن التراكمي بالسابق، وأدرج طلب المساعدة، ثم اطرح سؤالًا للتحقق من الفهم.',model:'At 07:15 before breakfast, blood glucose was 6.4 mmol/L. HbA1c was 7.3%, lower than the previous 7.8%. The patient requests help with the insulin pen label. To check my explanation, what will you bring on Tuesday?',checks:['The time, meal and unit belong to the daily reading.','The comparison uses only HbA1c results.','The question about the label and the diary check remain distinct.']},
 references:[['NIDDK · The A1C test','https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test'],teachBack]
}
];
window.ENGLISH2_DATA.lessons.push(...lessons);
})();
