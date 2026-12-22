/* Question stems: meaning, response expected, simple practice prompt and model answer. */
const questionLanguage = {
  "interrogatives": [
    [
      "Which …? / Which of the following …?",
      "أيّ؟ / أيّ مما يأتي؟",
      "اختر العنصر الصحيح من الخيارات.",
      "Which organ pumps blood: heart or liver?",
      "The heart."
    ],
    [
      "What …? / What is meant by …?",
      "ما؟ / ما المقصود بـ؟",
      "اذكر الشيء أو معناه حسب السؤال.",
      "What is a thermometer?",
      "An instrument that measures temperature."
    ],
    [
      "Who …? / Whom …?",
      "مَن؟ / إلى مَن؟",
      "اذكر الشخص أو الدور.",
      "Who provides nursing care?",
      "The nurse."
    ],
    [
      "Whose …?",
      "لِمَن؟",
      "اذكر صاحب الشيء.",
      "Whose book is this? It belongs to Sara.",
      "Sara’s."
    ],
    [
      "Where …?",
      "أين؟",
      "اذكر المكان.",
      "Where is the heart located?",
      "In the chest."
    ],
    [
      "When …?",
      "متى؟",
      "اذكر الوقت أو التاريخ. وقد تعني «عندما» في بداية حالة.",
      "When does the lecture begin? (9:00)",
      "At 9:00."
    ],
    [
      "Why …?",
      "لماذا؟",
      "اذكر السبب.",
      "Why do we wash our hands?",
      "To reduce the spread of germs."
    ],
    [
      "How …?",
      "كيف؟",
      "اشرح الطريقة أو الخطوات.",
      "How do you write a short note?",
      "Write the main points."
    ],
    [
      "How many …?",
      "كم عدد؟",
      "اذكر العدد.",
      "How many eyes does a person normally have?",
      "Two."
    ],
    [
      "How much …?",
      "كم تبلغ الكمية؟",
      "اذكر الكمية ووحدتها.",
      "How much water is in two 100 mL cups?",
      "200 mL."
    ],
    [
      "How often …?",
      "كم مرة؟ / ما تواتر…؟",
      "اذكر عدد مرات التكرار أو الفاصل الزمني.",
      "How often is a class held on Monday and Thursday?",
      "Twice a week."
    ],
    [
      "How long …?",
      "كم استغرق؟ / ما المدة؟",
      "اذكر المدة ووحدتها.",
      "How long is a class from 9 to 10?",
      "One hour."
    ],
    [
      "By how much did … change?",
      "بأي مقدار تغيّر؟",
      "احسب الفرق، واذكر اتجاهه ووحدته.",
      "By how much did the score rise from 5 to 8?",
      "By 3 points."
    ],
    [
      "Is / Are / Do / Does / Did …?",
      "هل؟",
      "أجب بنعم أو لا وأضف السبب إذا طُلب.",
      "Is the heart an organ?",
      "Yes."
    ]
  ],
  "commands": [
    [
      "Choose / Select / Circle",
      "اختر / ضع دائرة",
      "اختر الخيار أو العدد المطلوب.",
      "Choose a unit of time: kg, min, L.",
      "min."
    ],
    [
      "Identify / Name",
      "حدّد / سمِّ",
      "اكتب اسم الشيء مباشرة.",
      "Name the organ that pumps blood.",
      "The heart."
    ],
    [
      "List / Enumerate / Mention",
      "اذكر / عدّد",
      "اكتب النقاط المطلوبة بالعدد المحدد.",
      "List two colours.",
      "Red and blue."
    ],
    [
      "State / Give",
      "اذكر بوضوح / أعطِ",
      "اذكر الحقيقة مباشرة.",
      "State the number of days in a week.",
      "Seven."
    ],
    [
      "Define",
      "عرّف",
      "اكتب تعريفًا قصيرًا ودقيقًا.",
      "Define hygiene.",
      "Practices that maintain cleanliness."
    ],
    [
      "Describe",
      "صِف",
      "اذكر الصفات أو ما تلاحظه.",
      "Describe the shape of a ball.",
      "It is round."
    ],
    [
      "Explain / Account for",
      "اشرح / فسّر السبب",
      "وضح السبب أو كيفية الحدوث.",
      "Explain why we use an alarm clock.",
      "It helps us wake up on time."
    ],
    [
      "Give an example / Illustrate",
      "أعطِ مثالاً / وضّح بمثال",
      "اذكر مثالًا ينطبق على المفهوم.",
      "Give one example of a fruit.",
      "An apple."
    ],
    [
      "Compare",
      "قارِن",
      "اذكر التشابه والاختلاف على محور واحد.",
      "Compare a pen and a pencil.",
      "Both are used for writing. A pen uses ink; a pencil uses graphite."
    ],
    [
      "Contrast / Differentiate / Distinguish",
      "بيّن الفرق / ميّز",
      "اذكر الفرق بوضوح.",
      "Differentiate between day and night.",
      "Day is light; night is dark."
    ],
    [
      "Classify / Categorise",
      "صنّف",
      "ضع كل عنصر في فئته.",
      "Classify apple and carrot: fruit or vegetable.",
      "Apple: fruit. Carrot: vegetable."
    ],
    [
      "Match / Pair",
      "صِل / طابِق",
      "طابق العناصر ذات العلاقة.",
      "Match 1. Time / 2. Mass with A. kg / B. min.",
      "1–B; 2–A."
    ],
    [
      "Complete / Fill in",
      "أكمل / املأ الفراغ",
      "اكتب الكلمة أو العدد الناقص.",
      "Complete: A week has ___ days.",
      "Seven."
    ],
    [
      "Arrange / Sequence / Rank",
      "رتّب / ضع في تسلسل",
      "رتّب حسب المعيار المحدد.",
      "Arrange 3, 1, 2 from smallest to largest.",
      "1, 2, 3."
    ],
    [
      "Label / Annotate",
      "سمِّ الأجزاء / أضف ملاحظات توضيحية",
      "ضع الاسم عند السهم؛ أضف شرحًا عند طلب Annotate.",
      "Label the organ that pumps blood in a body diagram.",
      "Heart."
    ],
    [
      "Calculate / Work out",
      "احسب",
      "اكتب العملية والنتيجة ووحدتها إن وجدت.",
      "Calculate: 4 + 6.",
      "10."
    ],
    [
      "Convert",
      "حوّل",
      "غيّر الوحدة مع الحفاظ على الكمية.",
      "Convert 1 litre to millilitres.",
      "1,000 mL."
    ],
    [
      "Interpret",
      "فسّر المعطيات",
      "اذكر ما تعنيه البيانات واستند إلى دليل.",
      "Interpret: Monday 5 students; Tuesday 8.",
      "Attendance was higher on Tuesday."
    ],
    [
      "Justify / Give a rationale",
      "علّل / قدّم مبرراً",
      "ادعم اختيارك بسبب واضح.",
      "Justify choosing a bag for carrying books.",
      "It keeps the books together."
    ],
    [
      "Outline / Summarise",
      "اكتب الخطوط الرئيسة / لخّص",
      "اكتب الفكرة الرئيسة فقط.",
      "Summarise: Sara read, wrote notes and revised.",
      "Sara studied."
    ],
    [
      "Discuss",
      "ناقش",
      "تناول أكثر من جانب بحسب المطلوب.",
      "Discuss studying alone: one benefit and one drawback.",
      "It is quiet, but help may be unavailable."
    ],
    [
      "Analyse",
      "حلّل",
      "حلّل الأجزاء والعلاقة بينها.",
      "Analyse attendance: A: 5/10; B: 8/10.",
      "B is higher by 3 students."
    ],
    [
      "Evaluate / Assess",
      "قيّم",
      "احكم وفق معيار، واذكر دليلك.",
      "Evaluate: The goal was 5 questions; the student answered 5.",
      "The goal was met."
    ],
    [
      "Correct / Rewrite",
      "صحّح / أعد الصياغة",
      "حدّد الخطأ واكتب الصحيح.",
      "Correct: A day has 12 hours.",
      "A day has 24 hours."
    ]
  ],
  "qualifiers": [
    [
      "NOT / Incorrect / False",
      "ليس / غير صحيح / خطأ",
      "انتبه للنفي واختر غير المطابق.",
      "Which is NOT a fruit: apple, banana, carrot?",
      "Carrot."
    ],
    [
      "EXCEPT / All … except",
      "باستثناء",
      "اختر العنصر المستثنى.",
      "All are days EXCEPT: Monday, Friday, January.",
      "January."
    ],
    [
      "Odd one out / Odd sentence",
      "اختر المختلف / العبارة الشاذة",
      "اختر العنصر المختلف عن البقية.",
      "Odd one out: red, blue, Monday.",
      "Monday."
    ],
    [
      "Best / Most appropriate",
      "الأفضل / الأكثر ملاءمة",
      "اختر الأنسب للهدف.",
      "Which is best for writing: a pen or a spoon?",
      "A pen."
    ],
    [
      "First / Initial / Next",
      "أولاً / مبدئي / تالٍ",
      "حدد المرحلة الأولى أو التالية.",
      "What comes next after Monday?",
      "Tuesday."
    ],
    [
      "Priority / Highest priority",
      "الأولوية / أعلى أولوية",
      "اختر الأهم وفق الهدف أو الحالة.",
      "Your exam starts in 5 minutes. What is your priority: enter the hall or decorate your notebook?",
      "Enter the hall."
    ],
    [
      "Most likely / Least likely",
      "الأرجح / الأقل احتمالاً",
      "اختر الأرجح أو الأقل احتمالًا حسب الكلمة.",
      "Which is least likely to be a time: 9:00, 10:00, 5 kg?",
      "5 kg."
    ],
    [
      "Select all that apply / Select two",
      "اختر كل ما ينطبق / اختر اثنين",
      "اختر جميع ما ينطبق أو العدد المحدد.",
      "Select all colours: red, Monday, blue.",
      "Red and blue."
    ],
    [
      "According to / Based on",
      "وفقاً لـ / استناداً إلى",
      "أجب من المعطيات المذكورة.",
      "According to the list: Ali 7, Sara 9. Who scored higher?",
      "Sara."
    ],
    [
      "Per / Each / Total / Per day",
      "لكلّ / كلّ / الإجمالي / يومياً",
      "حدد مقدار كل وحدة أو المجموع المطلوب.",
      "There are 3 books per bag and 2 bags. Total?",
      "6 books."
    ],
    [
      "Only / At least / No more than",
      "فقط / على الأقل / بحد أقصى",
      "التزم بالعدد أو الحد المطلوب.",
      "List no more than two fruits.",
      "Apple, banana."
    ],
    [
      "Increase by / Increase to",
      "يزداد بمقدار / يصل إلى",
      "By تعني مقدار التغيّر؛ To القيمة النهائية.",
      "A score rises from 5 to 8. Increase by? Increase to?",
      "By 3; to 8."
    ]
  ],
  "formats": [
    [
      "Single best answer (MCQ)",
      "اختيار أفضل إجابة واحدة",
      "اختر إجابة واحدة.",
      "Which is a fruit? A. Apple B. Chair C. Pen",
      "A. Apple."
    ],
    [
      "Matching",
      "المطابقة بين عمودين",
      "طابق كل عنصر بنظيره.",
      "Match 1. Colour / 2. Day with A. Monday / B. Red.",
      "1–B; 2–A."
    ],
    [
      "Term identification",
      "تحديد المصطلح من الوصف",
      "اكتب المصطلح المقصود من الوصف.",
      "Write the term: a device that tells the time.",
      "Clock."
    ],
    [
      "True / False",
      "صواب أو خطأ",
      "احكم على العبارة.",
      "True or false: A week has 7 days.",
      "True."
    ],
    [
      "Modified true / false",
      "صواب أو خطأ مع التصحيح",
      "اكتب خطأ أو صواب وصحّح الخطأ.",
      "True or false? Correct: A week has 5 days.",
      "False. A week has 7 days."
    ],
    [
      "Enumeration / Short notes",
      "التعداد / ملاحظات قصيرة",
      "اذكر نقاطًا قصيرة بالعدد المطلوب.",
      "List two things needed for class.",
      "A pen and a notebook."
    ],
    [
      "Fill in the blanks / Table completion",
      "ملء الفراغ / استكمال جدول",
      "أكمل الفراغ وفق العنوان أو الوحدة.",
      "Complete: 1 hour = ___ minutes.",
      "60."
    ],
    [
      "Calculation with units",
      "مسألة حسابية بوحدة",
      "احسب واكتب الوحدة المطلوبة.",
      "Find the total: 100 mL + 50 mL.",
      "150 mL."
    ],
    [
      "Multiple response",
      "اختيار أكثر من إجابة",
      "اختر كل الإجابات الصحيحة.",
      "Select all fruits: apple, pen, banana.",
      "Apple and banana."
    ],
    [
      "Short answer / Rationale",
      "إجابة قصيرة مع التعليل",
      "أجب باختصار واذكر السبب إن طُلب.",
      "Why use a timetable?",
      "To organise time."
    ],
    [
      "Case / Chart interpretation",
      "حالة قصيرة / قراءة مخطط",
      "استخرج المطلوب من الحالة أو المخطط.",
      "A chart shows 5 students on Monday and 8 on Tuesday. What changed?",
      "The number increased by 3."
    ],
    [
      "Ordered response",
      "ترتيب الخطوات أو الأحداث",
      "رتّب حسب الاتجاه أو الخطوات المحددة.",
      "Order: 10:00, 9:00, 11:00. Earliest first.",
      "9:00, 10:00, 11:00."
    ]
  ]
};
const exampleArabic = {
  "interrogatives": [
    [
      "أي عضو يضخ الدم: القلب أم الكبد؟",
      "القلب."
    ],
    [
      "ما مقياس الحرارة؟",
      "أداة لقياس درجة الحرارة."
    ],
    [
      "من يقدم الرعاية التمريضية؟",
      "الممرض."
    ],
    [
      "لمن هذا الكتاب؟ إنه لسارة.",
      "لسارة."
    ],
    [
      "أين يوجد القلب؟",
      "في الصدر."
    ],
    [
      "متى تبدأ المحاضرة؟ (9:00)",
      "الساعة 9:00."
    ],
    [
      "لماذا نغسل أيدينا؟",
      "للحد من انتقال الجراثيم."
    ],
    [
      "كيف تكتب ملاحظة قصيرة؟",
      "اكتب النقاط الرئيسة."
    ],
    [
      "كم عينًا للإنسان عادة؟",
      "عينان."
    ],
    [
      "ما كمية الماء في كوبين بكل منهما 100 مل؟",
      "200 مل."
    ],
    [
      "كم مرة تُعقد المحاضرة إذا كانت يومي الاثنين والخميس؟",
      "مرتين في الأسبوع."
    ],
    [
      "كم مدة محاضرة من 9 إلى 10؟",
      "ساعة واحدة."
    ],
    [
      "بكم ارتفعت الدرجة من 5 إلى 8؟",
      "بمقدار 3 درجات."
    ],
    [
      "هل القلب عضو؟",
      "نعم."
    ]
  ],
  "commands": [
    [
      "اختر وحدة الزمن: kg أو min أو L.",
      "الدقيقة."
    ],
    [
      "سمِّ العضو الذي يضخ الدم.",
      "القلب."
    ],
    [
      "اذكر لونين.",
      "أحمر وأزرق."
    ],
    [
      "اذكر عدد أيام الأسبوع.",
      "سبعة."
    ],
    [
      "عرّف النظافة.",
      "ممارسات تحافظ على النظافة."
    ],
    [
      "صِف شكل الكرة.",
      "مستديرة."
    ],
    [
      "اشرح لماذا نستخدم المنبّه.",
      "يساعدنا على الاستيقاظ في الموعد."
    ],
    [
      "أعط مثالًا على فاكهة.",
      "تفاحة."
    ],
    [
      "قارن بين القلم الجاف والرصاص.",
      "كلاهما للكتابة؛ أحدهما بالحبر والآخر بالجرافيت."
    ],
    [
      "ميّز بين النهار والليل.",
      "النهار مضيء والليل مظلم."
    ],
    [
      "صنّف التفاح والجزر إلى فاكهة أو خضار.",
      "تفاح: فاكهة؛ جزر: خضار."
    ],
    [
      "صِل الزمن والكتلة بالدقيقة والكيلوغرام.",
      "الزمن: دقيقة؛ الكتلة: كيلوغرام."
    ],
    [
      "أكمل: الأسبوع فيه ___ أيام.",
      "سبعة."
    ],
    [
      "رتّب 3، 1، 2 تصاعديًا.",
      "1، 2، 3."
    ],
    [
      "سمِّ العضو الذي يضخ الدم في رسم الجسم.",
      "القلب."
    ],
    [
      "احسب 4 + 6.",
      "10."
    ],
    [
      "حوّل لترًا إلى مليلتر.",
      "1000 مل."
    ],
    [
      "فسّر: الاثنين 5 طلاب، الثلاثاء 8.",
      "الحضور أعلى يوم الثلاثاء."
    ],
    [
      "علّل اختيار حقيبة لحمل الكتب.",
      "تجمع الكتب معًا."
    ],
    [
      "لخّص: قرأت سارة وكتبت ملاحظات وراجعت.",
      "ذاكرت سارة."
    ],
    [
      "ناقش المذاكرة الفردية: ميزة وعيب.",
      "الهدوء، لكن قد لا تتوفر مساعدة."
    ],
    [
      "حلّل الحضور: أ 5/10، ب 8/10.",
      "حضور ب أعلى بثلاثة طلاب."
    ],
    [
      "قيّم: الهدف 5 أسئلة والطالب أجاب عن 5.",
      "تحقق الهدف."
    ],
    [
      "صحّح: اليوم 12 ساعة.",
      "اليوم 24 ساعة."
    ]
  ],
  "qualifiers": [
    [
      "أيّ مما يأتي ليس فاكهة: تفاح، موز، جزر؟",
      "الجزر."
    ],
    [
      "كل الآتي أيام باستثناء: الاثنين، الجمعة، يناير.",
      "يناير."
    ],
    [
      "اختر المختلف: أحمر، أزرق، الاثنين.",
      "الاثنين."
    ],
    [
      "ما الأنسب للكتابة: قلم أم ملعقة؟",
      "قلم."
    ],
    [
      "ما اليوم التالي للاثنين؟",
      "الثلاثاء."
    ],
    [
      "الامتحان بعد 5 دقائق: ما الأولوية، دخول القاعة أم تزيين الكشكول؟",
      "دخول القاعة."
    ],
    [
      "ما الأقل احتمالًا أن يكون وقتًا: 9:00، 10:00، 5 كغ؟",
      "5 كغ."
    ],
    [
      "اختر كل الألوان: أحمر، الاثنين، أزرق.",
      "أحمر وأزرق."
    ],
    [
      "وفق القائمة: علي 7، سارة 9. من أحرز الأعلى؟",
      "سارة."
    ],
    [
      "3 كتب لكل حقيبة وحقيبتان. ما الإجمالي؟",
      "6 كتب."
    ],
    [
      "اذكر فاكهتين كحد أقصى.",
      "تفاح، موز."
    ],
    [
      "درجة ترتفع من 5 إلى 8. بكم زادت؟ وإلى كم؟",
      "بمقدار 3؛ إلى 8."
    ]
  ],
  "formats": [
    [
      "أيّ الآتي فاكهة؟ تفاحة، كرسي، قلم.",
      "التفاحة."
    ],
    [
      "طابق اللون واليوم مع الاثنين والأحمر.",
      "اللون: أحمر؛ اليوم: الاثنين."
    ],
    [
      "اكتب المصطلح: جهاز يدل على الوقت.",
      "ساعة."
    ],
    [
      "صواب أم خطأ: الأسبوع 7 أيام.",
      "صواب."
    ],
    [
      "صواب أم خطأ مع التصحيح: الأسبوع 5 أيام.",
      "خطأ؛ الأسبوع 7 أيام."
    ],
    [
      "اذكر شيئين تحتاجهما للمحاضرة.",
      "قلم وكشكول."
    ],
    [
      "أكمل: ساعة = ___ دقيقة.",
      "60."
    ],
    [
      "احسب المجموع: 100 مل + 50 مل.",
      "150 مل."
    ],
    [
      "اختر كل الفواكه: تفاح، قلم، موز.",
      "تفاح وموز."
    ],
    [
      "لماذا نستخدم الجدول الزمني؟",
      "لتنظيم الوقت."
    ],
    [
      "المخطط 5 طلاب الاثنين و8 الثلاثاء. ما التغير؟",
      "زاد العدد 3."
    ],
    [
      "رتّب 10، 9، 11 من الأسبق.",
      "9، 10، 11."
    ]
  ]
};
