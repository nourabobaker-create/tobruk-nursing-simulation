const SignLanguageLessons = (() => {
  const dictionary = 'https://drive.google.com/file/d/1k0_n30ld3r9vSDPygsr2CImnzj0PdTbj/preview';
  const publisher = 'https://www.libyasigns.care/ليبيا/القاموس';
  const hand = (id, group, ar, en, describe) => ({ id, group, ar, en, describe });
  const alphabet = [
    hand('alif', 'letters', 'ا', 'Alif', ['أغلق أصابعك واجعل الإبهام إلى أعلى. أَرِ زميلك اليد من جانبها قليلًا.', 'Make a fist with the thumb up. Turn your hand slightly sideways.']),
    hand('ba', 'letters', 'ب', 'Ba', ['وجّه كفك إلى زميلك. ارفع السبابة واثنِ الأصابع الباقية وردّ الإبهام على الكف.', 'Face your palm towards your partner. Raise the index finger and curl the others, keeping the thumb folded.']),
    hand('ta', 'letters', 'ت', 'Ta', ['وجّه كفك إلى زميلك. ارفع السبابة والوسطى متلاصقتين. اثنِ البنصر والخنصر وردّ الإبهام على الكف.', 'Face your palm towards your partner. Raise the index and middle fingers together. Curl the ring and little fingers and tuck in your thumb.']),
    hand('tha', 'letters', 'ث', 'Tha', ['وجّه كفك إلى زميلك. ارفع السبابة والوسطى والبنصر متجاورة. اثنِ الخنصر وردّ الإبهام على الكف.', 'Face your palm towards your partner. Raise the index, middle and ring fingers close together. Curl the little finger and fold the thumb.']),
    hand('sin', 'letters', 'س', 'Sin', ['وجّه كفك إلى زميلك. ارفع أربعة أصابع متقاربة واجعل الإبهام ملاصقًا لجانب الكف.', 'Face your palm towards your partner. Raise four fingers close together, with the thumb folded by the palm.']),
    hand('shin', 'letters', 'ش', 'Shin', ['وجّه كفك إلى زميلك. ارفع أربعة أصابع وباعد بينها واجعل الإبهام قرب الكف.', 'Face your palm towards your partner. Spread the four raised fingers apart. Keep the thumb folded close to the palm.']),
    hand('lam', 'letters', 'ل', 'Lam', ['وجّه كفك إلى زميلك. ارفع السبابة ومدّ الإبهام إلى الخارج. اثنِ الأصابع الثلاثة الباقية.', 'Face your palm towards your partner. Point the index finger up and extend the thumb to the side. Curl the other three fingers.']),
    hand('mim', 'letters', 'م', 'Mim', ['وجّه كفك إلى زميلك. ارفع الخنصر وحده. اثنِ الأصابع الباقية وردّ الإبهام على الكف.', 'Face your palm towards your partner. Raise only the little finger. Curl the other fingers and fold the thumb.']),
    hand('ya', 'letters', 'ي', 'Ya', ['مدّ الخنصر والإبهام بعيدًا عن بعضهما. اثنِ السبابة والوسطى والبنصر نحو الكف.', 'Spread the little finger and thumb apart. Curl the index, middle and ring fingers towards your palm.']),
  ];
  const numbers = [
    hand('one', 'numbers', '1', '1', ['وجّه ظهر يدك إلى زميلك وارفع السبابة وحدها. اطوِ بقية الأصابع.', 'Show your partner the back of your hand. Raise only the index finger and fold the others.']),
    hand('two', 'numbers', '2', '2', ['وجّه ظهر يدك إلى زميلك. ارفع السبابة والوسطى وباعد بينهما، واطوِ بقية الأصابع.', 'Show the back of your hand. Raise and spread your index and middle fingers. Fold the other fingers.']),
    hand('three', 'numbers', '3', '3', ['وجّه ظهر يدك إلى زميلك. ارفع السبابة والوسطى والبنصر، وباعِد بين الأصابع الثلاثة قليلًا، واطوِ الخنصر والإبهام.', 'Show the back of your hand. Raise and spread the index, middle and ring fingers slightly. Fold the little finger and thumb.']),
    hand('four', 'numbers', '4', '4', ['وجّه ظهر يدك إلى زميلك. ارفع أربعة أصابع وباعد بينها قليلًا، واترك الإبهام مطويًا.', 'Show the back of your hand. Raise and lightly spread four fingers. Keep the thumb tucked.']),
    hand('five', 'numbers', '5', '5', ['وجّه ظهر يدك إلى زميلك. افتح الأصابع الأربعة ومدّ الإبهام إلى الجانب.', 'Show the back of your hand. Open all four fingers and spread your thumb to the side.']),
    hand('seven', 'numbers', '7', '7', ['وجّه كفك إلى زميلك. ارفع السبابة والوسطى وباعد بينهما، واطوِ بقية الأصابع.', 'Show your palm. Raise and spread your index and middle fingers. Fold the other fingers.']),
    hand('ten', 'numbers', '10', '10', ['وجّه ظهر يدك إلى زميلك. ارفع السبابة والخنصر واثنِ الوسطى والبنصر واطوِ الإبهام.', 'Show the back of your hand. Raise the index and little fingers. Fold your middle finger, ring finger and thumb.']),
  ];
  const words = [
    hand('water', 'words', 'ماء', 'Water', ['اثنِ أصابع يدك اليمنى ومدّ الإبهام وحده نحو طرف فمك. انظر إلى موضع الإبهام في الرسمة.', 'Curl the fingers of your right hand and extend only your thumb towards the side of your mouth. Look at where the thumb sits in the drawing.']),
    hand('thank-you', 'words', 'شكرًا', 'Thank you', ['قرّب يدك اليمنى من جانب جبهتك الأيمن. اجعل الأصابع الأربعة متقاربة ومائلة إلى أعلى.', 'Bring your right hand to the right side of your forehead. Keep the four fingers together and angle them upwards.']),
    hand('please', 'words', 'تفضّل', 'Here you go', ['مدّ ساعدك الأيمن إلى الجانب قليلًا. افتح الكف واتركها تواجه الأعلى والأصابع متقاربة.', 'Extend your right forearm slightly to the side. Open the hand with the palm facing up and the fingers together.']),
    hand('sleep', 'words', 'ينام', 'Sleep', ['ضع كفك اليمنى مفتوحة على خدك الأيمن والأصابع إلى أعلى. أمل رأسك قليلًا إلى الكف.', 'Place your open right palm against your right cheek with the fingers pointing up. Tilt your head gently towards your hand.']),
    hand('here', 'words', 'هنا', 'Here', ['اجعل يدك اليمنى أمام صدرك وأشِر بالسبابة إلى أسفل. اثنِ الأصابع الباقية.', 'Hold your right hand in front of your chest and point your index finger down. Curl the other fingers.']),
    hand('there', 'words', 'هناك', 'There', ['مدّ سبّابة يدك اليمنى إلى الأمام وثنِ الأصابع الباقية. حرّك اليد قليلًا نحو المكان البعيد باتجاه السهم.', 'Point your right index finger forward and curl the other fingers. Move the hand a short way towards the distant spot along the arrow.']),
  ];

  const arabicAlphabet = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
  const starterWordPages = [66, 236, 236, 219, 233, 233];
  const withArt = (module, group) => module.items.map(item => ({
    ...item, group: group ?? item.group, page: item.page ?? item.sourcePage ?? (group === 'letters' ? 12 : undefined), render: module.render,
  }));
  const starterWords = words.map((word, index) => ({ ...word, page: starterWordPages[index], render: SignKidsWordArt.render }));
  const wordById = new Map(starterWords.map(item => [item.id, item]));
  const alphabetIndex = new Map([...alphabet.map(item => ({ ...item, page: 12, render: SignKidsHandArt.render })),
    ...withArt(SignKidsMoreLetters, 'letters')].map(item => [item.ar, { ...item, artId: item.id, id: `letter-${item.id}` }]));
  const letters = arabicAlphabet.map(letter => alphabetIndex.get(letter));
  const numberCards = [...numbers.map(item => ({ ...item, page: Number(item.ar) <= 5 ? 239 : 240, render: SignKidsHandArt.render })),
    ...withArt(SignKidsMoreNumbers, 'numbers')].sort((a, b) => Number(a.ar) - Number(b.ar));
  const daily = withArt(SignKidsDailyArt);
  const community = withArt(SignKidsCommunityArt);
  const speech = withArt(SignKidsConversationArt);
  const makeWords = (id, titles, lead, cards) => ({ id, titles, lead, items: cards.map(item => ({ ...item, group: id })), kind: 'words' });
  const vocabulary = [
    makeWords('greetings', ['التحية والأسئلة', 'Greetings and questions'], ['جرّب إشارة للتحية، ثم اختَر بطاقة مثل «شكرًا» أو «أين؟».', 'Try a greeting, then choose a card for “Thank you” or “Where?”'],
      [wordById.get('thank-you'), wordById.get('please'), ...speech]),
    makeWords('family', ['البيت والأسرة والطعام', 'Home, family and food'], ['تدرّب على إشارات الأسرة والملابس والطعام. تجد بطاقات الفاكهة في المجموعتين الثالثة والرابعة، والخضار في المجموعة السادسة.', 'Practise signs for family, clothes and food. Find fruit cards in Sets 3 and 4 and vegetables in Set 6.'],
      [...withArt(SignKidsHomeArt), wordById.get('water'), wordById.get('sleep')]),
    makeWords('daily', ['يومي ومشاعري', 'My day and feelings'], ['جرّب إشارة تصف شعورك أو شيئًا تفعله في يومك. ابحث عن بطاقات الحيوانات في المجموعات من 6 إلى 8.', 'Try a sign for how you feel or something you do during the day. Look for the animal cards in Sets 6 to 8.'], daily),
    makeWords('places', ['الأماكن والاتجاهات', 'Places and directions'], ['دلّ صديقك على شيء قريب أو بعيد. جرّبا «يمين» و«يسار» في المجموعة الثالثة، ثم ابحثا عن أشياء في البيت في المجموعة الرابعة.', 'Show a friend something near or far. Try “Right” and “Left” in Set 3, then look for things around the house in Set 4.'],
      [wordById.get('here'), wordById.get('there'), ...community.filter(item => item.topic === 'place')]),
    makeWords('time', ['الوقت', 'Time'], ['اختر يومًا من التقويم وابحث عن بطاقته. ثم قارن «الوقت» في المجموعة الثانية بـ«ثانية» و«دقيقة» في الثالثة.', 'Choose a day on the calendar and find its card. Then compare “Time” in Set 2 with “Second” and “Minute” in Set 3.'], community.filter(item => item.topic === 'time')),
    makeWords('colors', ['الألوان', 'Colours'], ['ابحث عن لون في الغرفة وجرّب إشارته.', 'Find a colour in the room and try its sign.'], community.filter(item => item.topic === 'colors')),
  ];
  const units = [
    { id: 'alphabet', titles: ['الحروف', 'Letters'], lead: ['تعلّم الحروف العربية الـ28 في أربع مجموعات. شاهد الرسمة، ثم استخدم الحروف لتهجئة كلمة.', 'Learn all 28 Arabic letters in four sets. Watch each drawing, then use the letters to fingerspell a word.'], items: letters },
    { id: 'numbers', titles: ['الأرقام', 'Numbers'], lead: ['تدرّب على الأرقام من 0 إلى 20. جرّب العشرات في المجموعتين الرابعة والخامسة، وابحث عن 100 و200 في المجموعة الخامسة. اتبع الأسهم أو ترتيب اللقطات.', 'Practise the numbers from 0 to 20. Try the tens in Sets 4 and 5, and find 100 and 200 in Set 5. Follow the arrows or the numbered panels.'], items: numberCards },
    { id: 'greetings', titles: ['الكلمات', 'Words'] },
    { id: 'game', titles: ['لعبة الإشارات', 'Sign game'] },
    { id: 'conversations', titles: ['محاكاة يوم مع الأصدقاء', 'A day with friends'] },
  ];
  const wordCount = vocabulary.reduce((total, unit) => total + unit.items.length, 0);
  const items = [...letters, ...numberCards, ...vocabulary.flatMap(unit => unit.items)];
  const byId = new Map(items.map(item => [item.id, item]));
  const comparisons = {
    alphabet: { choices: ['letter-ayn', 'letter-ghayn'], answer: 'letter-ghayn' },
    numbers: { choices: ['two', 'seven'], answer: 'seven' },
    greetings: { choices: ['where', 'when'], answer: 'when' },
    places: { choices: ['outside', 'inside'], answer: 'inside' },
    daily: { choices: ['tennis', 'table-tennis'], answer: 'table-tennis' },
    time: { choices: ['thursday', 'saturday'], answer: 'saturday' },
    colors: { choices: ['brown', 'grey'], answer: 'grey' },
  };
  const placeComparisons = [
    { id: 'signKidsAboveBelow', textKey: 'aboveBelow', choices: ['above', 'below'], answer: 'below' },
    { id: 'signKidsFrontBehind', textKey: 'frontBehind', choices: ['in-front', 'behind'], answer: 'behind' },
  ];
  const colourComparisons = [
    { id: 'signKidsRedWhiteGreen', textKey: 'redWhiteGreen', choices: ['red', 'white', 'green'], answer: 'white' },
    { id: 'signKidsBlueRed', textKey: 'blueRed', choices: ['red', 'blue'], answer: 'blue' },
  ];
  const timeComparisons = [
    { id: 'signKidsSunsetIsha', textKey: 'sunsetIsha', choices: ['sunset', 'isha'], answer: 'isha' },
    { id: 'signKidsSecondMinute', textKey: 'secondMinute', choices: ['minute', 'time-second'], answer: 'time-second' },
  ];
  const familyComparisons = [
    { id: 'signKidsSpoonJug', textKey: 'spoonJug', choices: ['spoon', 'pitcher'], answer: 'pitcher' },
    { id: 'signKidsCauliflowerBanana', textKey: 'cauliflowerBanana', choices: ['banana', 'cauliflower'], answer: 'cauliflower' },
  ];
  const tallShortComparison = { id: 'signKidsTallShort', choices: ['short', 'tall'], answer: 'tall' };
  const greetingsComparisons = [
    { id: 'signKidsWhatHowMany', textKey: 'whatHowMany', choices: ['what', 'how-many'], answer: 'how-many' },
    { id: 'signKidsMeYou', textKey: 'meYou', choices: ['you', 'me'], answer: 'me' },
  ];
  const numberComparisons = [
    { id: 'signKidsSixEightNine', textKey: 'sixEightNine', choices: ['nine', 'eight', 'six'], answer: 'six' },
    { id: 'signKidsFourFive', textKey: 'fourFive', choices: ['four', 'five'], answer: 'five' },
    { id: 'signKidsThreeTha', textKey: 'threeTha', choices: ['letter-tha', 'three'], answer: 'three' },
    { id: 'signKidsElevenTwelveEight', textKey: 'elevenTwelveEight', choices: ['eight', 'twelve', 'eleven'], answer: 'twelve' },
    { id: 'signKidsTenTwenty', textKey: 'tenTwenty', choices: ['ten', 'twenty'], answer: 'twenty' },
  ];
  const alphabetComparisons = [
    { id: 'signKidsBaTaTha', textKey: 'baTaTha', choices: ['letter-ba', 'letter-tha', 'letter-ta'], answer: 'letter-tha' },
    { id: 'signKidsSinShin', textKey: 'sinShin', choices: ['letter-shin', 'letter-sin'], answer: 'letter-shin' },
    { id: 'signKidsRaZay', textKey: 'raZay', choices: ['letter-ra', 'letter-zay'], answer: 'letter-zay' },
    { id: 'signKidsSinKaf', textKey: 'sinKaf', choices: ['letter-sin', 'letter-kaf'], answer: 'letter-kaf' },
    { id: 'signKidsSadDad', textKey: 'sadDad', choices: ['letter-sad', 'letter-dad'], answer: 'letter-dad' },
    { id: 'signKidsFaQaf', textKey: 'faQaf', choices: ['letter-fa', 'letter-qaf'], answer: 'letter-qaf' },
    { id: 'signKidsLamMimYa', textKey: 'lamMimYa', choices: ['letter-mim', 'letter-lam', 'letter-ya'], answer: 'letter-ya' },
  ];
  const aliases = { everyday: 'family', questions: 'greetings', health: 'conversations' };
  const phrases = {
    ar: {
      title: 'رحلة اليدين', subtitle: 'نتعلّم لغة الإشارة الليبية باللعب', intro: 'شاهد شكل اليد في الرسمة، جرّبه، ثم استخدمه في اللعبة والمحاكاة.',
      lessons: 'اختر كيف تبدأ', card: 'البطاقة', of: 'من', focus: 'انظر إلى اليد', try: 'جرّبها الآن', tryText: 'قلّد الرسمة أمام مرآة أو مع صديق. بدّلا الأدوار ثم جرّبا بطاقة جديدة.',
      back: 'السابقة', next: 'التالية', sources: 'مصدر الإشارات وملاحظات للأهل',
      sourceText: 'أعدّت مبادرة «تمريض من أجل المجتمع» الرسومات والتمارين للأطفال. مراجعة أداء الإشارات مع شخص أصم متمكّن من لغة الإشارة الليبية والكلية ما زالت بانتظار التوثيق.',
      pages: 'صفحات عارض القاموس في هذا الدرس', set: 'مجموعة', wordGroups: 'اختر مجموعة الكلمات', overview: ['حرفًا', 'رقمًا', 'كلمة'],
      spelling: 'لنتهجَّ كلمة!', spellIntro: 'اختر كلمة أو اكتب كلمة قصيرة من حروف الدرس. جرّب آخر مثالين. أيّ حرف يأتي أوّلًا في كلّ كلمة؟', spellLabel: 'كلمة من ثمانية حروف أو أقل', spellButton: 'اعرض الإشارات', spellingError: 'اختر كلمة من 1 إلى 8 حروف من الأبجدية الأساسية.',
      sourceLink: 'القاموس الإشاري الليبي المصوّر', publisherLink: 'صفحة القاموس لدى الناشر', playNow: 'العب الآن', nextLesson: 'الدرس التالي',
      compare: {
        alphabet: {
          title: 'تحدّي حرفَي العين والغين',
          prompt: 'تمتد السبابة والوسطى إلى الجانب في الرسمين. أيّ رسم يمثّل حرف الغين؟',
          retry: 'انظر إلى الإبهام. في الغين يرتفع فوق الإصبعين الممدودين.',
          correct: 'أحسنت! الإبهام مرفوع في الغين (غ) ومطويّ في العين (ع).',
        },
        baTaTha: {
          title: 'عُدَّ الأصابع: ب، ت، ث',
          prompt: 'انظر إلى الأصابع المرفوعة في كلّ رسم. أيّ رسم يمثّل حرف الثاء؟',
          retry: 'ابحث عن ثلاثة أصابع مرفوعة ومتقاربة. جرّب رسمًا آخر.',
          correct: 'أحسنت! في الباء سبّابة مرفوعة، وفي التاء السبّابة والوسطى، وفي الثاء السبّابة والوسطى والبنصر.',
        },
        sinShin: {
          title: 'كيف نميّز السين والشين؟',
          prompt: 'ترتفع أربعة أصابع في الرسمين. أيّ رسم يمثّل حرف الشين؟',
          retry: 'انظر إلى الفراغات بين الأصابع. في الشين تتباعد الأصابع المرفوعة.',
          correct: 'أحسنت! تتباعد الأصابع الأربعة في الشين (ش) وتتقارب في السين (س).',
        },
        sinKaf: {
          title: 'أين الإبهام؟ السين والكاف',
          prompt: 'الأصابع الأربعة متقاربة في الرسمين. أيّ رسم يمثّل حرف الكاف (ك)؟',
          retry: 'انظر إلى الإبهام. ابحث عنه مطويًّا فوق وسط راحة اليد.',
          correct: 'أحسنت! في الكاف (ك) ينثني الإبهام فوق راحة اليد، وفي السين (س) يبقى بمحاذاة جانبها.',
        },
        raZay: {
          title: 'الراء أم الزاي؟',
          prompt: 'تبدأ كلمة «زيت» بحرف الزاي. أيّ رسم يمثّل الزاي (ز)؟ انظر إلى الأصابع المرفوعة.',
          retry: 'ابحث عن السبّابة والوسطى مرفوعتين معًا ومتقاربتين.',
          correct: 'أحسنت! في الزاي (ز) ترتفع السبّابة والوسطى متقاربتين. في الراء (ر) ترتفع السبّابة وحدها وينثني طرفها إلى الجانب.',
        },
        sadDad: {
          title: 'تحدّي حرفَي الصاد والضاد',
          prompt: 'الأصابع الأربعة مثنيّة في الرسمين. أيّ رسم يمثّل حرف الضاد؟',
          retry: 'انظر إلى الإبهام. في الضاد يمتدّ الإبهام مائلًا إلى الجانب.',
          correct: 'أحسنت! يمتدّ الإبهام إلى الجانب في الضاد (ض)، ويُطوى فوق الأصابع في الصاد (ص).',
        },
        faQaf: {
          title: 'الفاء أم القاف؟',
          prompt: 'تبدأ كلمة «قلم» بحرف القاف (ق). أيّ رسم يمثّل القاف؟ انظر إلى الأصابع التي تلتقي بالإبهام.',
          retry: 'ابحث عن السبّابة والوسطى معًا عند طرف الإبهام.',
          correct: 'أحسنت! في القاف (ق) تلتقي السبّابة والوسطى بالإبهام. في الفاء (ف) تلتقي السبّابة وحدها بالإبهام.',
        },
        lamMimYa: {
          title: 'أين الخنصر؟ تحدّي اللام والميم والياء',
          prompt: 'الخنصر هو أصغر أصابع اليد. أيّ رسم يمثّل حرف الياء (ي)؟',
          retry: 'ابحث عن يد يظهر فيها الخنصر والإبهام ممدودين ومتباعدين.',
          correct: 'أحسنت! في الياء (ي) يمتدّ الخنصر والإبهام. في الميم (م) يرتفع الخنصر والإبهام مطويّ. في اللام (ل) ترتفع السبّابة ويمتدّ الإبهام.',
        },
        numbers: {
          title: 'تحدّي الرقمين 2 و7',
          prompt: 'ترتفع السبابة والوسطى في الرسمين. أيّ رسم يمثّل 7؟',
          retry: 'جرّب الرسم الآخر. في إشارة 7 يرى زميلك راحة يدك.',
          correct: 'أحسنت! في إشارة 7 يرى زميلك راحة يدك، وفي إشارة 2 يرى ظهرها.',
        },
        sixEightNine: {
          title: 'أيّ إصبع يشير إلى أسفل؟',
          prompt: 'عدّ صديقك ستّ سيارات صغيرة. أيّ رسم يُظهر الرقم 6؟ لاحظ السبّابة والإبهام.',
          retry: 'ابحث عن سبّابة تشير إلى أسفل وإبهام ممدود إلى الجانب.',
          correct: 'أحسنت! في 6 تشير السبّابة إلى أسفل والإبهام إلى الجانب. في 8 تشير السبّابة والوسطى إلى أسفل. في 9 يشير الإبهام وحده إلى أسفل.',
        },
        fourFive: {
          title: 'أربع مكعّبات أم خمس؟',
          prompt: 'عددتَ خمسة مكعّبات. أيّ رسم يُظهر الرقم 5؟ انظر إلى الإبهام.',
          retry: 'ابحث عن الإبهام الممدود إلى الجانب.',
          correct: 'أحسنت! في الرقم 5 يمتدّ الإبهام إلى الجانب، وفي الرقم 4 يبقى مطويًّا. في الرسمين يرى صديقك ظهر اليد.',
        },
        threeTha: {
          title: 'الرقم 3 أم الحرف ث؟',
          prompt: 'في الرسمين ثلاثة أصابع مرفوعة. أيّ رسم يمثّل الرقم 3؟ ابحث عن الأظافر.',
          retry: 'جرّب الرسم الآخر. عندما يرى صديقك الأظافر، فهو يرى ظهر يدك.',
          correct: 'أحسنت! في الرقم 3 يرى صديقك ظهر اليد، والأصابع الثلاثة متباعدة قليلًا. في الحرف ث يرى راحة اليد، والأصابع الثلاثة متقاربة.',
        },
        tenTwenty: {
          title: 'عشرة أم عشرون؟',
          prompt: 'عددتَ 20 خرزة. أيّ رسم يُظهر إشارة 20؟ لاحظ الإصبعين الممدودين والسهم.',
          retry: 'ابحث عن السبّابة والوسطى مع سهم مقوّس.',
          correct: 'أحسنت! في 20 تمتدّ السبّابة والوسطى وتتحرّك اليد على القوس نحو يمينك. في 10 ترتفع السبّابة والخنصر ويظهر ظهر اليد.',
        },
        elevenTwelveEight: {
          title: 'الأصابع والسهم في 8 و11 و12',
          prompt: 'أيّ رسم يمثّل 12؟ لاحظ عدد الأصابع الممدودة وابحث عن السهم المقوّس.',
          retry: 'ابحث عن إصبعين ممدودين إلى الأمام مع سهم يصعد في قوس نحوك.',
          correct: 'أحسنت! في 12 تمتدّ السبّابة والوسطى إلى الأمام ثم ترتفع اليد مع السهم. في 11 تمتدّ السبّابة وحدها ويظهر السهم نفسه. في 8 يشير الإصبعان إلى أسفل.',
        },
        greetings: {
          title: 'أين أم متى؟',
          prompt: 'تريد أن تسأل عن موعد اللعب. أيُّ رسم يمثّل «متى؟»؟ ركّز على اللقطة رقم 1.',
          retry: 'جرّب الرسم الآخر. في «متى؟» تشير السبابة إلى معصم اليد اليسرى.',
          correct: 'أحسنت! تبدأ «متى؟» بالإشارة إلى المعصم، وتبدأ «أين؟» بوضع أطراف الأصابع على راحة اليد.',
        },
        meYou: {
          title: 'دوري أم دورك؟',
          prompt: 'حان دورك في اللعب. أيّ رسم يُظهر إشارة «أنا»؟ لاحظ اتجاه السهم.',
          retry: 'ابحث عن السهم الذي يتّجه نحو صدر الطفل في الرسم.',
          correct: 'أحسنت! في «أنا» تتّجه السبّابة نحو صدر من يؤدّي الإشارة. في «أنتَ» تتّجه إلى الأمام نحو الشخص الذي يتوجّه إليه بالكلام.',
        },
        whatHowMany: {
          title: 'ماذا أم كم؟',
          prompt: 'تريد معرفة عدد المكعّبات في العلبة. أيُّ رسم يُظهر إشارة «كم؟»؟ لاحظ الأصابع والسهم.',
          retry: 'ابحث عن السبّابة والإبهام الممدودين وسهم مقوّس يتّجه إلى أسفل نحو خطّ قصير.',
          correct: 'أحسنت! في «كم؟» تمتدّ السبّابة والإبهام وتتبع اليد السهم النازل. في «ماذا؟» يرتفع الخنصر أولًا، ثم تنفتح اليد في اللقطة الثانية.',
        },
        places: {
          title: 'داخل الصندوق أم خارجه؟',
          prompt: 'وضعتَ لعبتك داخل الصندوق. أيّ رسم يمثّل «داخل»؟ انظر إلى اتجاه السهم.',
          retry: 'في «داخل»، يشير السهم نحو الفراغ تحت اليد الثابتة. جرّب الرسم الآخر.',
          correct: 'أحسنت! في «داخل» تتحرّك اليد اليمنى نحو الفراغ تحت اليد اليسرى. في «خارج» تبتعد عنه.',
        },
        frontBehind: {
          title: 'الحقيبة أمام الباب أم خلفه؟',
          prompt: 'تركتَ حقيبتك خلف الباب. أيّ رسم يُظهر إشارة «خلف»؟ انظر إلى اليد المفتوحة.',
          retry: 'ابحث عن اليد اليمنى المفتوحة في الرسم الذي تكون فيه أقرب إلى جسم الطفل من قبضته اليسرى.',
          correct: 'أحسنت! في «خلف» تكون اليمنى المفتوحة أقرب إلى الجسم من اليسرى. في «أمام» تكون أبعد. تبقى اليسرى ثابتة عند علامة ⊗ في الرسمين.',
        },
        aboveBelow: {
          title: 'فوق الكرسي أم تحته؟',
          prompt: 'تدحرجت الكرة تحت الكرسي. أيّ رسم يمثّل كلمة «تحت»؟ قارن ارتفاع اليد اليمنى باليسرى.',
          retry: 'ابحث عن الرسم الذي فيه اليد اليمنى أسفل اليد اليسرى.',
          correct: 'أحسنت! في «تحت» تكون اليمنى أسفل اليسرى. في «فوق» تكون اليمنى أعلى اليسرى، وتبقى اليسرى ثابتة عند علامة ⊗.',
        },
        spoonJug: {
          title: 'إبريق أم ملعقة؟',
          prompt: 'ترى إبريق الماء على المائدة. أيّ رسم يُظهر إشارة «إبريق»؟ لاحظ اتجاه السهم المقوّس.',
          retry: 'ابحث عن السهم الذي ينزل نحو اليد اليسرى الثابتة عند علامة ⊗.',
          correct: 'أحسنت! في «إبريق» تتّجه القبضة اليمنى إلى أسفل نحو اليسرى الثابتة. في «ملعقة» تتّجه القبضة اليمنى إلى أعلى نحو الفم.',
        },
        cauliflowerBanana: {
          title: 'قرنبيط أم موز؟',
          prompt: 'أيّ رسم يُظهر إشارة «قرنبيط»؟ انظر إلى اليدين والأسهم.',
          retry: 'ابحث عن رسم فيه سهمان مقوّسان إلى أسفل، سهم لكلّ يد.',
          correct: 'أحسنت! في «قرنبيط» تتحرّك اليدان إلى أسفل. في «موز» تتحرّك اليمنى إلى أسفل وتبقى اليسرى ثابتة عند علامة ⊗.',
        },
        tallShort: {
          title: 'نبات طويل أم قصير؟',
          prompt: 'تريد أن تصف نباتًا طويلًا. أيّ رسم يُظهر إشارة «طويل»؟',
          retry: 'ابحث عن اليد بجانب الوجه والسهم المتّجه إلى أعلى.',
          correct: 'أحسنت! في «طويل» ترتفع اليد بجانب الوجه مع السهم. في «قصير» تكون اليد عند مستوى الصدر والأصابع مثنيّة قليلًا إلى الأمام.',
        },
        daily: {
          title: 'كرة التنس أم تنس الطاولة؟',
          prompt: 'يلعب صديقك تنس الطاولة. أيّ رسم يمثّل «تنس الطاولة»؟ ابحث عن علامة اليد الثابتة ⊗.',
          retry: 'ابحث عن اليد اليسرى الممدودة والثابتة عند علامة ⊗. جرّب الرسم الآخر.',
          correct: 'أحسنت! في «تنس الطاولة» تبقى اليسرى ثابتة وتتحرّك اليمنى إلى الأمام. في «كرة التنس» تتبع اليمنى سهمًا مقوّسًا إلى أسفل.',
        },
        secondMinute: {
          title: 'ثانية أم دقيقة؟',
          prompt: 'أيّ رسم يُظهر إشارة «ثانية»؟ لاحظ أين تكون اليد اليمنى في الرسمين.',
          retry: 'ابحث عن اليمنى فوق معصم اليد اليسرى.',
          correct: 'أحسنت! في «ثانية» تكون اليمنى فوق معصم اليسرى. في «دقيقة» تكون سبّابة اليمنى مثنيّة قرب الفم.',
        },
        sunsetIsha: {
          title: 'المغرب أم العشاء؟',
          prompt: 'تريد التعرّف على إشارة وقت العشاء. أيّ رسم يُظهرها؟ انظر إلى اليد اليمنى والسهم.',
          retry: 'ابحث عن أصابع اليمنى المتجمّعة تحت اليد اليسرى، وعن سهم يبدأ من نقطة ويتّجه إلى أسفل.',
          correct: 'أحسنت! في «العشاء» تبقى اليسرى ثابتة عند علامة ⊗ وتنزل اليمنى باتّجاه السهم. في «المغرب» تظهر اليمنى ممدودة تحت اليسرى شبه الأفقيّة.',
        },
        time: {
          title: 'السبت أم الخميس؟',
          prompt: 'موعد اللعب يوم السبت. أيّ رسم يمثّل «السبت»؟ انظر أين تشير السبّابة.',
          retry: 'في «السبت»، تشير السبّابة إلى الخدّ قرب الفم. جرّب الرسم الآخر.',
          correct: 'أحسنت! السبّابة قرب الفم في «السبت»، وقرب أعلى الأنف في «الخميس».',
        },
        redWhiteGreen: {
          title: 'إشارة الأبيض بين ثلاثة ألوان',
          prompt: 'اخترتَ ورقة بيضاء للرسم. أيّ رسم يمثّل «أبيض»؟ لاحظ موضع الإبهام والسبّابة.',
          retry: 'ابحث عن الإبهام والسبّابة المفتوحين على جانبي الذقن.',
          correct: 'أحسنت! في «أبيض» يحيط الإبهام والسبّابة بالذقن من الجانبين. في «أخضر» تمتدّ السبّابة والوسطى معًا تحت الذقن. وفي «أحمر» يشير السهم المتقطّع إلى حركة متكرّرة نحو الشفتين وبعيدًا عنهما.',
        },
        blueRed: {
          title: 'أزرق أم أحمر؟',
          prompt: 'تريد القلم الأزرق. أيّ رسم يُظهر إشارة «أزرق»؟ قارن السهمين عند الفم.',
          retry: 'ابحث عن سهم يبدأ عند نقطة وينتهي عند خطّ قصير.',
          correct: 'أحسنت! في «أزرق» تتّجه السبّابة من يسار الفم إلى يمينه حتى الخطّ القصير. في «أحمر» تقترب السبّابة من الشفتين وتبتعد عنهما أكثر من مرّة.',
        },
        colors: {
          title: 'بني أم رمادي؟',
          prompt: 'اختر رسم «رمادي». لدى هذا الرسم علامة F بجانب الخنصر.',
          retry: 'ابحث عن الخنصر المرفوع بجانب علامة F. جرّب الرسم الآخر.',
          correct: 'أحسنت! في «رمادي» يتحرّك الخنصر وحده وتبقى اليد ثابتة. في «بني» تتحرّك اليد بين الخطّين.',
        },
      },
      greetingsPracticeTitle: 'من أين يبدأ السؤال؟',
      greetingsPractice: 'افتح بطاقة «ماذا؟» في المجموعة الثالثة. ابحث عن الخنصر المرفوع في اللقطة الأولى. قارنها ببداية «أين؟» عند راحة اليد و«متى؟» عند المعصم. غطِّ اللقطة الثانية وجرّب تمييز السؤال من بدايته.',
      placesPracticeTitle: 'لعبتان ومسافتان',
      placesPractice: 'ضع لعبة بجانبك وأخرى أبعد. اختَر «قريب» للأولى و«بعيد» للثانية، وقارن طول السهم في الرسمين. ثم دلّ صديقك على كل لعبة بإشارة «هنا» أو «هناك». بدّل موضعي اللعبتين وجرّب من جديد.',
      dailyPracticeTitle: 'صندوق الألعاب',
      dailyPractice: 'تخيّل صندوق ألعاب مغلقًا. أي بطاقة تختار لتفتحه؟ وبعد وضع اللعبة داخله، أي بطاقة تختار؟ راجع «يفتح» و«يغلق» في المجموعة الثانية. أشر بإصبعك إلى نقطتي البداية في «يفتح»، وإلى مكان التقاء الأصابع في «يغلق».',
      feelingsPracticeTitle: 'قرب الصدر أم الرأس؟',
      feelingsPractice: 'افتح المجموعة السابعة وقارن «قلق» و«مرتبك». حدّد موضع اليدين في كلّ رسم، ثم تتبّع السهمين بإصبعك. في أيّ رسم تجد خطًّا قصيرًا عند رأس كلّ سهم؟ جرّبا الأدوار مع صديق: يعرض أحدكما إشارة، ويختار الآخر البطاقة المطابقة.',
      numberPracticeTitle: 'أيّ يد تبقى ثابتة؟',
      numberPractice: 'اختَر 16 من المجموعة الثالثة. حدّد اليد القريبة من علامة ⊗، ثم تتبَّع السهم. جرّب مع 17. في الإشارتين تبقى اليد اليسرى مفتوحة وثابتة على جانبها، وتتحرّك اليد اليمنى نحو يمينك.',
      tensPracticeTitle: 'أربعون أم خمسون؟',
      tensPractice: 'افتح المجموعة الرابعة وقارن 40 و50. في الرسمين تتبع اليد القوس نفسه. عدّ الأصابع الممدودة في كل رسم، ثم جرّب مع صديق أن يتعرّف على الرقم من وضع الإبهام.',
      pairedTensTitle: 'سبعون أم ثمانون؟',
      pairedTens: 'افتح المجموعة الخامسة وقارن اللقطة الأولى للعددين 70 و80. في أيّ رسم تتجه الإصبعان إلى أعلى؟ وفي أيّ رسم تتجهان إلى أسفل؟ تحقّق من إجابتك بقراءة وصف البطاقتين، ثم لاحظ كيف تنثني الإصبعان في اللقطة الثانية.',
      hundredsTitle: 'مئة أم مئتان؟',
      hundredsPractice: 'افتح 100 و200 في المجموعة الخامسة. عدّ الأصابع المرفوعة قرب الخدّ في اللقطة الأولى من كل بطاقة. أيّ بطاقة تبدأ بإصبعين؟ اقرأ وصفها ثم لاحظ أين تنثني الأطراف في اللقطة الثانية.',
      colourPairTitle: 'عند الخدّ أم تحت الذقن؟',
      colourPair: 'افتح «أخضر» في المجموعة الأولى و«بنفسجي» في المجموعة الثانية. ابحث عن السبّابة والوسطى في الرسمين. أيّ لون تُرى فيه الإصبعان عند الخدّ؟ اختر بطاقة ثم تحقّق من وصفها.',
      familyPracticeTitle: 'من أين تبدأ إشارة «جدّة»؟',
      familyPractice: 'افتح بطاقة «جدّة» في المجموعة الأولى. ابحث عن نقطة البداية قرب الصدغ، ثم تتبّع السهم. قارن اللقطة الثانية ببطاقة «جدّ». ما شكل اليد تحت الذقن في الرسمين؟',
      simIntro: 'اختر صورة الإشارة التي تناسب الموقف. يمكنك المحاولة أكثر من مرة.', step: 'الموقف', choose: 'اختر الإشارة رقم', correct: 'أحسنت! الإشارة هي', retry: 'حاول مرة أخرى. انظر إلى موضع اليد.', nextScene: 'الموقف التالي', finish: 'أنهِ اللعبة',
      done: 'أكملت يومًا مع الأصدقاء!', doneText: 'اختر إشارة أعجبتك وجرّبها مع شخص تحبّه.', replay: 'أعد المحاكاة',
    },
    en: {
      title: 'A Journey with Our Hands', subtitle: 'Learn Libyan Sign Language through play', intro: 'Look at the illustrated sign, try it yourself, and use it in the game and story.',
      lessons: 'Choose where to start', card: 'Card', of: 'of', focus: 'Look at the hand', try: 'Try it now', tryText: 'Copy the drawing in a mirror or with a friend. Swap roles and choose a new card.',
      back: 'Previous', next: 'Next', sources: 'Sign reference and notes for families',
      sourceText: 'Nursing for the Community made these illustrations and activities for children. Documented review of sign performance with a fluent Deaf Libyan Sign Language user and the Faculty is pending.',
      pages: 'Dictionary viewer pages for this lesson', set: 'Set', wordGroups: 'Choose a word group', overview: ['letters', 'numbers', 'words'],
      spelling: 'Let’s fingerspell a word!', spellIntro: 'Choose a word or enter a short word using the letters in this lesson. Try the last two examples. Which letter comes first in each word?', spellLabel: 'An Arabic word of up to eight letters', spellButton: 'Show the signs', spellingError: 'Choose a word of 1 to 8 letters from the basic Arabic alphabet.',
      sourceLink: 'Illustrated Libyan Sign Language dictionary', publisherLink: 'Dictionary page on the publisher’s website', playNow: 'Play now', nextLesson: 'Next lesson',
      compare: {
        alphabet: {
          title: 'The Ayn and Ghayn challenge',
          prompt: 'The index and middle fingers point to the side in both drawings. Which drawing shows Ghayn?',
          retry: 'Look at the thumb. For Ghayn, it sticks up above the two fingers.',
          correct: 'Well done! The thumb is raised for Ghayn and folded for Ayn.',
        },
        baTaTha: {
          title: 'Count the fingers: Ba, Ta, Tha',
          prompt: 'Look at the raised fingers in each drawing. Which drawing shows Tha?',
          retry: 'Look for three raised fingers close together. Try another drawing.',
          correct: 'Well done! Ba raises the index finger, Ta adds the middle finger, and Tha adds the ring finger.',
        },
        sinShin: {
          title: 'Fingers together or spread: Sin and Shin',
          prompt: 'Four fingers are raised in both drawings. Which drawing shows Shin?',
          retry: 'Look at the gaps between the fingers. For Shin, the raised fingers spread apart.',
          correct: 'Well done! The four raised fingers spread apart for Shin and stay close together for Sin.',
        },
        sinKaf: {
          title: 'Where is the thumb? Sin and Kaf',
          prompt: 'Four fingers are close together in both drawings. Which drawing shows Kaf?',
          retry: 'Look for the thumb folded across the middle of the palm.',
          correct: 'Well done! For Kaf, the thumb folds across the palm. For Sin, the thumb stays along the side of the hand.',
        },
        raZay: {
          title: 'Ra or Zay?',
          prompt: 'The Arabic word zayt (oil) starts with Zay. Which drawing shows Zay? Look at the raised fingers.',
          retry: 'Look for the index and middle fingers raised close together.',
          correct: 'Well done! For Zay, the index and middle fingers are raised close together. For Ra, only the index finger is raised and its tip bends to the side.',
        },
        sadDad: {
          title: 'The Sad and Dad challenge',
          prompt: 'Four fingers are curled in both drawings. Which drawing shows Dad?',
          retry: 'Look at the thumb. For Dad, it extends diagonally to the side.',
          correct: 'Well done! The thumb extends sideways for Dad and folds over the fingers for Sad.',
        },
        faQaf: {
          title: 'Fa or Qaf?',
          prompt: 'The Arabic word qalam (pen) starts with Qaf. Which drawing shows Qaf? Look at the fingers that meet the thumb.',
          retry: 'Look for both the index and middle fingers touching the thumb tip.',
          correct: 'Well done! For Qaf (ق), the index and middle fingers meet the thumb. For Fa (ف), only the index finger meets the thumb.',
        },
        lamMimYa: {
          title: 'Find the little finger: Lam, Mim and Ya',
          prompt: 'Your little finger is the smallest finger on your hand. Which drawing shows Ya?',
          retry: 'Look for the hand with the little finger and thumb stretched apart.',
          correct: 'Well done! In Ya (ي), the little finger and thumb are out. In Mim (م), the little finger is up and the thumb is folded. In Lam (ل), the index finger is up and the thumb is out.',
        },
        numbers: {
          title: 'The 2 and 7 challenge',
          prompt: 'The index and middle fingers are raised in both drawings. Which drawing shows 7?',
          retry: 'Try the other drawing. For 7, your partner sees your palm.',
          correct: 'Well done! For 7, your partner sees your palm. For 2, they see the back of your hand.',
        },
        sixEightNine: {
          title: 'Which finger points down?',
          prompt: 'Your friend counted six toy cars. Which drawing shows 6? Look at the index finger and thumb.',
          retry: 'Look for an index finger pointing down and a thumb sticking out to the side.',
          correct: 'Well done! For 6, the index finger points down and the thumb sticks out to the side. For 8, the index and middle fingers point down. For 9, only the thumb points down.',
        },
        fourFive: {
          title: 'Four blocks or five?',
          prompt: 'You counted five blocks. Which drawing shows the number 5? Look at the thumb.',
          retry: 'Look for the thumb sticking out to the side.',
          correct: 'Well done! For 5, the thumb sticks out to the side. For 4, it stays tucked in. In both drawings, your friend sees the back of the hand.',
        },
        threeTha: {
          title: 'The number 3 or the letter Tha?',
          prompt: 'Three fingers are raised in both drawings. Which drawing shows the number 3? Look for the fingernails.',
          retry: 'Try the other drawing. If your friend sees your fingernails, they see the back of your hand.',
          correct: 'Well done! For the number 3, your friend sees the back of your hand, with three fingers slightly apart. For the letter Tha (ث), they see your palm, with three fingers close together.',
        },
        tenTwenty: {
          title: 'Ten or twenty?',
          prompt: 'You counted 20 beads. Which drawing shows the sign for 20? Look at the two extended fingers and the arrow.',
          retry: 'Look for the index and middle fingers with a curved arrow.',
          correct: 'Well done! In 20, the index and middle fingers are extended and the hand moves in an arc towards your right. In 10, the index and little fingers point up and your partner sees the back of your hand.',
        },
        elevenTwelveEight: {
          title: 'Fingers and arrows in 8, 11 and 12',
          prompt: 'Which drawing shows 12? Count the fingers held out and look for the curved arrow.',
          retry: 'Look for two fingers pointing forwards and an arrow curving up towards you.',
          correct: 'Well done! For 12, the index and middle fingers point forwards, then the hand moves up along the arrow. For 11, only the index finger points forwards and the same arrow is shown. For 8, both fingers point down.',
        },
        greetings: {
          title: 'Where or when?',
          prompt: 'You want to ask when it’s time to play. Which drawing shows “When?” Look at panel 1.',
          retry: 'Try the other drawing. For “When?”, the index finger points at the left wrist.',
          correct: 'Well done! “When?” starts by pointing at the wrist. “Where?” starts with the fingertips on the palm.',
        },
        meYou: {
          title: 'My turn or your turn?',
          prompt: 'It is your turn to play. Which drawing shows the sign for “I / me”? Look at the arrow.',
          retry: 'Look for the arrow pointing towards the child’s chest.',
          correct: 'Well done! For “I / me”, the index finger moves towards the signer’s chest. For “You” (masculine), it moves forward towards the person being addressed.',
        },
        whatHowMany: {
          title: 'What or how many?',
          prompt: 'You want to know the number of blocks in the box. Which drawing shows “How many?” Look at the fingers and the arrow.',
          retry: 'Look for an extended index finger and thumb, and a curved arrow pointing down towards a short line.',
          correct: 'Well done! For “How many?”, the index finger and thumb are extended and the hand follows the downward arrow. For “What?”, the little finger is up first, then the hand opens in panel 2.',
        },
        places: {
          title: 'Inside or outside the box?',
          prompt: 'You put your toy inside the box. Which drawing shows “Inside”? Look at the direction of the arrow.',
          retry: 'For “Inside”, the arrow points towards the space under the still hand. Try the other drawing.',
          correct: 'Well done! For “Inside”, the right hand moves into the space under the left hand. For “Outside”, it moves away.',
        },
        frontBehind: {
          title: 'In front of the door or behind it?',
          prompt: 'You left your bag behind the door. Which drawing shows “Behind”? Look at the open hand.',
          retry: 'Find the drawing where the open right hand is closer to the child’s body than the left fist.',
          correct: 'Well done! For “Behind”, the open right hand is closer to the body than the left hand. For “In front”, it is farther away. In both drawings, the left hand stays still at the ⊗ mark.',
        },
        aboveBelow: {
          title: 'Above or below the chair?',
          prompt: 'The ball rolled under the chair. Which drawing shows “Below”? Compare the height of the right hand with the left.',
          retry: 'Look for the drawing with the right hand lower than the left.',
          correct: 'Well done! For “Below”, the right hand is under the left hand. For “Above”, the right hand is higher and the left hand stays still at the ⊗ mark.',
        },
        spoonJug: {
          title: 'Jug or spoon?',
          prompt: 'You see a water jug on the table. Which drawing shows the sign for “Jug”? Look at where the curved arrow points.',
          retry: 'Look for an arrow curving down towards the left hand, held still at the ⊗ mark.',
          correct: 'Well done! For “Jug”, the right fist moves down towards the still left hand. For “Spoon”, the right fist moves up towards the mouth.',
        },
        cauliflowerBanana: {
          title: 'Cauliflower or banana?',
          prompt: 'Which drawing shows the sign for “Cauliflower”? Look at both hands and the arrows.',
          retry: 'Look for two arrows curving down, one for each hand.',
          correct: 'Well done! In “Cauliflower”, both hands move down. In “Banana”, the right hand moves down and the left hand stays still at the ⊗ mark.',
        },
        tallShort: {
          title: 'A tall or a short plant?',
          prompt: 'You want to describe a tall plant. Which drawing shows the sign for “Tall”?',
          retry: 'Look for the hand beside the face and the arrow pointing up.',
          correct: 'Well done! For “Tall”, the hand moves up beside the face along the arrow. For “Short”, the hand is at chest level with the fingers bent slightly forwards.',
        },
        daily: {
          title: 'Tennis or table tennis?',
          prompt: 'Your friend is playing table tennis. Which drawing shows “Table tennis”? Look for the still-hand mark ⊗.',
          retry: 'Look for the flat left hand with the ⊗ mark. Try the other drawing.',
          correct: 'Well done! For “Table tennis”, the left hand stays still and the right hand moves forward. For “Tennis”, the right hand follows a curved arrow downwards.',
        },
        secondMinute: {
          title: 'A second or a minute?',
          prompt: 'Which drawing shows the sign for “Second”? Look at where the right hand is in both drawings.',
          retry: 'Look for the right hand above the left wrist.',
          correct: 'Well done! For “Second”, the right hand is above the left wrist. For “Minute”, the right index finger curves near the mouth.',
        },
        sunsetIsha: {
          title: 'Sunset or Isha?',
          prompt: 'Which drawing shows Isha, the night prayer time? Look at the right hand and the arrow.',
          retry: 'Look for the right fingertips grouped below the left hand, with an arrow pointing down from a dot.',
          correct: 'Well done! For Isha, the left hand stays still at the ⊗ mark and the right hand follows the arrow down. For Sunset, the right hand is extended below the almost horizontal left hand.',
        },
        time: {
          title: 'Saturday or Thursday?',
          prompt: 'Play time is on Saturday. Which drawing shows “Saturday”? Look where the index finger points.',
          retry: 'For “Saturday”, the index finger points to the cheek near the mouth. Try the other drawing.',
          correct: 'Well done! The index finger is near the mouth for “Saturday” and near the top of the nose for “Thursday”.',
        },
        redWhiteGreen: {
          title: 'Find White among three colours',
          prompt: 'You chose white paper for your drawing. Which picture shows “White”? Look at the thumb and index finger.',
          retry: 'Look for the thumb and index finger spread on either side of the chin.',
          correct: 'Well done! For “White”, the thumb and index finger are on either side of the chin. For “Green”, the index and middle fingers extend together under the chin. For “Red”, the dashed arrow shows repeated movement towards and away from the lips.',
        },
        blueRed: {
          title: 'Blue or red?',
          prompt: 'You want the blue pencil. Which drawing shows the sign for “Blue”? Compare the arrows at the mouth.',
          retry: 'Look for the arrow that starts at a dot and ends at a short line.',
          correct: 'Well done! In “Blue”, the index finger moves from the left side of the mouth to the short line on the right. In “Red”, the index finger moves towards and away from the lips more than once.',
        },
        colors: {
          title: 'Brown or grey?',
          prompt: 'Choose the drawing for “Grey”. It has an F mark next to the little finger.',
          retry: 'Look for the raised little finger beside the F mark. Try the other drawing.',
          correct: 'Well done! For “Grey”, only the little finger moves and the hand stays still. For “Brown”, the hand moves between the two lines.',
        },
      },
      greetingsPracticeTitle: 'How does the question start?',
      greetingsPractice: 'Open “What?” in Set 3. Find the raised little finger in the first panel. Compare it with “Where?”, which starts at the palm, and “When?”, which starts at the wrist. Cover the second panel and try to recognise each question from its first panel.',
      placesPracticeTitle: 'Two toys, two distances',
      placesPractice: 'Put one toy beside you and another farther away. Choose “Near” for the first and “Far” for the second. Compare the lengths of the arrows. Then show your partner where each toy is by signing “Here” or “There”. Swap the toys and try again.',
      dailyPracticeTitle: 'The toy box',
      dailyPractice: 'Imagine a closed toy box. Which card would you choose to open it? Which card would you choose after putting the toy inside? Check “Open” and “Close” in Set 2. Point to the two starting dots for “Open” and where the fingertips meet for “Close”.',
      feelingsPracticeTitle: 'Near the chest or the head?',
      feelingsPractice: 'Open Set 7 and compare “Worried” and “Confused”. Find where the hands are in each picture, then trace both arrows with a finger. Which drawing has a short line at each arrowhead? Take turns with a friend: one of you shows a sign and the other chooses the matching card.',
      numberPracticeTitle: 'Which hand stays still?',
      numberPractice: 'Choose 16 in Set 3. Find the hand beside the ⊗ mark, then follow the arrow. Try it with 17. In both signs, the open left hand stays still on its side and the right hand moves to your right.',
      tensPracticeTitle: 'Forty or fifty?',
      tensPractice: 'Open Set 4 and compare 40 and 50. The hand follows the same arc in both drawings. Count the extended fingers in each one, then see if a partner can tell which number you sign by looking at your thumb.',
      pairedTensTitle: 'Seventy or eighty?',
      pairedTens: 'Open Set 5 and compare panel 1 for 70 and 80. In which drawing do both fingers point up? In which do they point down? Check the card descriptions, then see how the fingers curl in panel 2.',
      hundredsTitle: 'One hundred or two hundred?',
      hundredsPractice: 'Open 100 and 200 in Set 5. Count the raised fingers beside the cheek in panel 1 of each card. Which card starts with two fingers? Read its description, then look at where the fingertips bend in panel 2.',
      colourPairTitle: 'At the cheek or beneath the chin?',
      colourPair: 'Open “Green” in Set 1 and “Purple” in Set 2. Find the index and middle fingers in both drawings. Which colour has both fingers at the cheek? Choose a card and check its description.',
      familyPracticeTitle: 'Where does “Grandmother” start?',
      familyPractice: 'Open the “Grandmother” card in Set 1. Find the starting dot beside the temple and follow the arrow. Compare the second panel with the “Grandfather” card. Which handshape do you see under the chin in both drawings?',
      simIntro: 'Choose the picture that fits the situation. You can try again.', step: 'Scene', choose: 'Choose sign', correct: 'Great work! The sign is', retry: 'Try again. Look at the position of the hand.', nextScene: 'Next scene', finish: 'Finish',
      done: 'You spent a day with friends!', doneText: 'Choose a sign you liked and try it with someone you know.', replay: 'Play again',
    },
  };

  const scenes = [
    { id: 'meet', title: ['بداية اليوم', 'The start of the day'], prompt: ['وصل صديقك. كيف تحيّيه بإشارة «السلام عليكم»؟', 'Your friend arrives. How do you sign “Peace be upon you”?'], choices: ['welcome', 'peace', 'thank-you'], answer: 'peace' },
    { id: 'picture', title: ['رسمة لك', 'A drawing for you'], prompt: ['قدّم لك صديقك رسمة جميلة. كيف تقول «شكرًا»؟', 'Your friend gives you a drawing. How do you say “thank you”?'], choices: ['here','thank-you','sleep'], answer: 'thank-you' },
    {
      id: 'a-guest',
      title: ['ضيف في البيت', 'A guest at home'],
      prompt: ['جاء شخص لزيارتكم في البيت. أيّ رسم يُظهر إشارة كلمة «ضيف»؟', 'Someone has come to visit you at home. Which drawing shows the sign for “Guest”?'],
      choices: ['neighbour', 'guest', 'gift'],
      answer: 'guest',
      retry: ['ابحث عن راحتين مفتوحتين إلى أعلى وسهمين نحو يسارك.', 'Look for two open palms facing up and two arrows pointing to your left.'],
      feedback: ['أحسنت! في «ضيف» تتّجه الراحتان نحو اليسار. في «هدية» تتحرّك اليدان المنحنيتان إلى الأمام. تبدأ «جار» بقبضة تتجه إلى يد مفتوحة ثابتة.', 'Well done! For “Guest”, the palms move to the left. For “Gift”, the curved hands move forward. “Neighbour” starts with a fist moving towards a still open hand.'],
    },
    {
      id: 'school-toilet',
      title: ['أين دورة المياه؟', 'Where is the toilet?'],
      prompt: ['تريد أن تسأل عن مكان دورة المياه في المدرسة. أيّ رسم يمثّل كلمة «دورة مياه»؟', 'You want to ask where the toilet is at school. Which drawing shows the sign for “Toilet”?'],
      choices: ['window', 'restroom', 'house'],
      answer: 'restroom',
      retry: ['ابحث عن الحلقة الصغيرة بين السبّابة والإبهام.', 'Look for the little ring made by the index finger and thumb.'],
      feedback: ['أحسنت! في «دورة مياه» ترسم السبّابة والإبهام حلقة صغيرة، وتظلّ الأصابع الثلاثة الباقية مرفوعة.', 'Well done! For “Toilet”, the index finger and thumb make a little ring and the other three fingers stay raised.'],
    },
    {
      id: 'reading',
      title: ['كتاب للقراءة', 'A book to read'],
      prompt: ['اخترت كتابًا لتقرأه مع صديقك. أيّ رسم يمثّل كلمة «كتاب»؟', 'You picked a book to read with your friend. Which drawing shows the sign for “Book”?'],
      choices: ['notebook', 'ruler', 'book'],
      answer: 'book',
      retry: ['ابحث عن يد واحدة مقوّسة بجانب الفم.', 'Look for one curved hand beside the mouth.'],
      feedback: ['أحسنت! في «كتاب» تظهر يد واحدة بجانب الفم، وفي «كرّاسة» تظهر الراحتان مفتوحتين إلى أعلى.', 'Well done! For “Book”, one hand is beside the mouth. For “Notebook”, both palms face up.'],
    },
    {
      id: 'eraser-at-school',
      title: ['ممحاة للكرّاسة', 'An eraser for the notebook'],
      prompt: ['تريد مسح خطّ بقلم الرصاص من كرّاستك. أيّ رسم يُظهر إشارة ممحاة القلم؟', 'You want to rub out a pencil line in your notebook. Which drawing shows the sign for a pencil eraser?'],
      choices: ['ruler', 'eraser', 'board-eraser'],
      answer: 'eraser',
      retry: ['انظر أين تتحرّك اليد اليمنى. في إشارة ممحاة القلم، تتحرّك السبّابة فوق راحة اليد اليسرى.', 'Look where the right hand moves. For the pencil eraser, the index finger moves across the left palm.'],
      feedback: ['أحسنت! السهم المتقطّع ذو الرأسين يعني حركة متكرّرة ذهابًا وإيابًا في الإشارتين. في «ممحاة» القلم تتحرّك السبّابة فوق راحة اليسرى. في «ممحاة سبّورة» تتحرّك قبضة خفيفة بجانب الوجه.', 'Well done! Both dashed double-headed arrows show repeated back-and-forth movement. For the pencil eraser, the index finger moves across the left palm. For the board eraser, a loose fist moves beside the face.'],
    },
    {
      id: 'thunder-at-school',
      title: ['صوت الرعد', 'A clap of thunder'],
      prompt: ['سمع صديقك صوت الرعد وهو في الصفّ وشعر بالخوف. أيّ رسم يُظهر إشارة «خائف»؟', 'Your friend hears thunder while in class and feels afraid. Which drawing shows the sign for “Afraid”?'],
      choices: ['happy', 'afraid'],
      answer: 'afraid',
      retry: ['ابحث عن إصبعين يشيران إلى راحة اليد اليسرى الثابتة عند علامة ⊗.', 'Look for two fingers pointing down towards the left palm, held still at the ⊗ mark.'],
      feedback: ['أحسنت! في «خائف» تبقى راحة اليسرى إلى أعلى، وتتحرّك السبّابة والوسطى اليمنيان ذهابًا وإيابًا فوقها. في «سعيد» تبتعد اليدان المفتوحتان نحو الجانبين.', 'Well done! For “Afraid”, the left palm stays facing up while the right index and middle fingers move back and forth above it. For “Happy”, the two open hands move out to the sides.'],
    },
    {
      id: 'snack',
      title: ['استراحة صغيرة', 'A short break'],
      prompt: ['عطشت بعد اللعب ورأيت كوبًا. أيّ رسم يمثّل كلمة «ماء»؟', 'You are thirsty after playing and see a cup. Which drawing shows the sign for “Water”?'],
      choices: ['drinking-cup', 'drink', 'water'],
      answer: 'water',
      retry: ['ابحث عن الإبهام الممدود وحده قرب طرف الفم. هذا هو شكل اليد في «ماء».', 'Look for the thumb extended on its own beside the mouth. That is the handshape for “Water”.'],
      feedback: ['أحسنت! في «ماء» يمتدّ الإبهام وحده قرب الفم. في «كوب» تظهر فرجة بين السبّابة والإبهام. وفي «يشرب» تتحرّك اليد المقوّسة نحو الفم.', 'Well done! For “Water”, only the thumb sticks out near the mouth. For “Cup”, there is a gap between the index finger and thumb. For “Drink”, the cupped hand moves towards the mouth.'],
    },
    {
      id: 'fruit',
      title: ['فاكهة في الاستراحة', 'Fruit at break time'],
      prompt: ['اختار صديقك ثمرة برتقال لوجبة الاستراحة. أيّ رسم يمثّل «برتقال»؟', 'Your friend chose an orange for their snack. Which drawing shows “Orange” as a fruit?'],
      choices: ['orange-colour', 'apple', 'orange-fruit'],
      answer: 'orange-fruit',
      retry: ['ابحث عن اليد الثابتة عند علامة ⊗ واليد الأخرى التي تتبع السهم إلى أسفل.', 'Look for one hand staying still at the ⊗ mark and the other following the arrow down.'],
      feedback: ['أحسنت! لإشارة ثمرة «برتقال» تبقى اليسرى ثابتة وتتبع اليمنى السهم إلى أسفل. وإشارة اللون «برتقالي» تُؤدّى بيد واحدة قرب الخدّ.', 'Well done! For the fruit “Orange”, the left hand stays still and the right follows the arrow down. The colour “Orange” uses one hand beside the cheek.'],
    },
    {
      id: 'potato-in-the-basket',
      title: ['بطاطا في السلّة', 'A potato in the basket'],
      prompt: ['في السلّة بطاطا وباذنجان. أيّ رسم يُظهر إشارة «بطاطا»؟', 'There is a potato and an aubergine in the basket. Which drawing shows the sign for “Potato”?'],
      choices: ['aubergine', 'potato', 'apple'],
      answer: 'potato',
      retry: ['ابحث عن سبّابة ممدودة فوق القبضة الثابتة وسهم ينتهي عند خطّ قصير.', 'Look for an extended index finger above a still fist, and an arrow that ends at a short line.'],
      feedback: ['أحسنت! في «بطاطا» تتّجه حركة اليمنى نحو الجسم حتى الخطّ. في «باذنجان» تبدأ اليمنى عند النقطة وتتحرّك إلى يمينك.', 'Well done! For “Potato”, the right hand moves back towards the body as far as the short line. For “Aubergine”, it starts at a dot and moves to your right.'],
    },
    {
      id: 'set-the-table',
      title: ['نجهّز المائدة', 'Let’s set the table'],
      prompt: ['وضع صديقك الطبق والشوكة على المائدة. بقيت الملعقة. أيّ رسم يُظهر إشارة «ملعقة»؟', 'Your friend has put a plate and a fork on the table. The spoon is missing. Which drawing shows the sign for “Spoon”?'],
      choices: ['table-fork', 'plate', 'spoon'],
      answer: 'spoon',
      retry: ['ابحث عن القبضة والسهم المقوّس نحو الفم.', 'Look for a fist and a curved arrow towards the mouth.'],
      feedback: ['أحسنت! في «ملعقة» تتّجه القبضة نحو الفم. في «شوكة» تشير الأصابع إلى راحة اليد الأخرى، وفي «طبق» يتقابل الإبهامان عند الخصر.', 'Well done! For “Spoon”, the fist moves towards the mouth. For “Fork”, the fingers point down towards the other palm. For “Plate”, the thumbs point towards each other at waist level.'],
    },
    {
      id: 'share-a-biscuit',
      title: ['نتقاسم البسكويت', 'Sharing a biscuit'],
      prompt: ['قسم صديقك قطعة بسكويت إلى نصفين. أيّ رسم يُظهر إشارة «يكسر»؟', 'Your friend snaps a biscuit in half. Which drawing shows the sign for “Break”?'],
      choices: ['open', 'break-apart', 'close'],
      answer: 'break-apart',
      retry: ['ابحث عن القبضتين والسهمين اللذين يبتعدان عن الوسط.', 'Look for two fists and two arrows pointing away from the middle.'],
      feedback: ['أحسنت! في «يكسر» تتباعد قبضتان. في «يفتح» تبتعد اليدان وهما مفتوحتان، وفي «يغلق» تلتقي أطراف الأصابع.', 'Well done! For “Break”, two fists move apart. For “Open”, open hands move apart. For “Close”, the fingertips meet.'],
    },
    {
      id: 'find-the-door',
      title: ['باب الغرفة', 'The room door'],
      prompt: ['وجدتَ مفتاحًا قرب باب الغرفة. أيّ رسم يُظهر إشارة «باب»؟', 'You found a key beside the room door. Which drawing shows the sign for “Door”?'],
      choices: ['key', 'window', 'door'],
      answer: 'door',
      retry: ['ابحث عن يد ثابتة عند علامة ⊗ ويد مفتوحة تتّبع قوسًا إلى أسفل.', 'Look for one hand held still at the ⊗ mark and an open hand following a downward arc.'],
      feedback: ['أحسنت! في «باب» تبقى اليسرى ثابتة، وفي «نافذة» تتحرّك اليدان إلى الجانبين، وفي «مفتاح» تتبّع قبضة واحدة القوس.', 'Well done! For “Door”, the left hand stays still. For “Window”, both hands move apart. For “Key”, one fist follows the arc.'],
    },
    {
      id: 'between-the-chairs',
      title: ['الكرة بين الكرسيين', 'The ball between the chairs'],
      prompt: ['توقّفت الكرة في المسافة بين كرسيين. أيّ رسم يُظهر إشارة كلمة «بين»؟', 'The ball stopped in the space between two chairs. Which drawing shows the sign for “Between”?'],
      choices: ['beside', 'between', 'around'],
      answer: 'between',
      retry: ['ابحث عن يد يسرى يظهر فيها الإبهام والخنصر ممدودين إلى أعلى.', 'Look for a raised thumb and little finger on the left hand.'],
      feedback: ['أحسنت! في «بين» يظهر إبهام اليسرى وخنصرها إلى أعلى. في «بجانب» تتّجه أصابع اليدين إلى أسفل، وفي «حول» تتبّع سبّابة اليمنى سهمًا دائريًا.', 'Well done! For “Between”, the left thumb and little finger point up. For “Beside”, the fingers of both hands point down. For “Around”, the right index finger follows a circular arrow.'],
    },
    {
      id: 'bench',
      title: ['المقعد القريب', 'The nearby bench'],
      prompt: ['وجدت مكانًا بجانبك لجلوس صديقك. أيّ رسم يمثّل «هنا»؟', 'There is a seat right beside you for your friend. Which drawing shows “Here”?'],
      choices: ['here', 'there', 'please'],
      answer: 'here',
      retry: ['ابحث عن السبّابة التي تشير إلى أسفل.', 'Look for the index finger pointing down.'],
      feedback: ['أحسنت! في «هنا» تشير السبّابة إلى أسفل، نحو المكان القريب منك.', 'Well done! For “Here”, the index finger points down towards the nearby spot.'],
    },
    {
      id: 'sunny',
      title: ['قبّعة للّعب في الخارج', 'A hat for playing outside'],
      prompt: ['ستخرجان للّعب في الشمس. أيّ رسم يمثّل كلمة «قبّعة»؟', 'You are going out to play in the sun. Which drawing shows the sign for “Hat”?'],
      choices: ['glasses', 'hat', 'clothes'],
      answer: 'hat',
      retry: ['ابحث عن اليد المفتوحة فوق الرأس.', 'Look for the open hand above the head.'],
      feedback: ['أحسنت! اليد فوق الرأس في «قبّعة»، وحول العين في «نظّارة طبية».', 'Well done! The hand is above the head for “Hat” and around the eye for “Glasses”.'],
    },
    {
      id: 'kite',
      title: ['الطائرة البعيدة', 'The faraway kite'],
      prompt: ['ترى طائرة ورقية بعيدة. أيّ رسم يمثّل «هناك»؟', 'You see a kite far away. Which drawing shows “There”?'],
      choices: ['here', 'please', 'there'],
      answer: 'there',
      retry: ['ابحث عن السهم المتّجه إلى الأمام نحو المكان البعيد.', 'Look for the arrow that points forward towards the distant spot.'],
      feedback: ['أحسنت! في «هناك» تتحرّك اليد إلى الأمام باتجاه السهم، وفي «هنا» تشير السبّابة إلى أسفل.', 'Well done! For “There”, the hand moves forward along the arrow. For “Here”, the index finger points down.'],
    },
    {
      id: 'color',
      title: ['طائرة بلون جميل', 'A colourful kite'],
      prompt: ['طائرتكما لونها أحمر. أي رسم يعني «أحمر»؟', 'Your kite is red. Which drawing signs “red”?'],
      choices: ['green', 'red', 'yellow'],
      answer: 'red',
      retry: ['ابحث عن سبّابة واحدة عند الشفتين وسهم متقطّع.', 'Look for one index finger at the lips and a dashed arrow.'],
      feedback: ['أحسنت! في «أحمر» تظهر سبّابة واحدة عند الشفتين. في «أخضر» تظهر السبّابة والوسطى معًا تحت الذقن.', 'Well done! For “Red”, one index finger is at the lips. For “Green”, the index and middle fingers are together beneath the chin.'],
    },
    {
      id: 'garden-cat',
      title: ['قطّة في الحديقة', 'A cat in the garden'],
      prompt: ['رأيت قطّة في الحديقة. أيّ رسم يمثّل كلمة «قطّة»؟', 'You see a cat in the garden. Which drawing shows “Cat”?'],
      choices: ['dog', 'cat', 'bird'],
      answer: 'cat',
      retry: ['ابحث عن حلقة قرب الفم وسهم يشير إلى الجانب.', 'Look for the ring beside the mouth and the arrow pointing to the side.'],
      feedback: ['أحسنت! في «قطّة» تتلامس السبّابة والإبهام، ثم تتبع اليد السهم إلى الجانب. في «عصفور» تبدو السبّابة والإبهام مثل منقار صغير.', 'Well done! For “Cat”, the index finger and thumb touch, then the hand follows the arrow to the side. For “Bird”, those two fingers look like a small beak.'],
    },
    {
      id: 'nurse-game',
      title: ['لعبة عيادة المدرسة', 'The school clinic game'],
      prompt: ['في لعبة عيادة المدرسة، سحب صديقك بطاقة كُتِب عليها «حمّى». أيّ رسم يمثّل هذه الكلمة؟', 'In a school clinic game, your friend draws a card that says “Fever”. Which drawing shows that sign?'],
      choices: ['face', 'fever', 'headache'],
      answer: 'fever',
      retry: ['ابحث عن اليد المفتوحة أمام الجبهة.', 'Look for the open hand across the forehead.'],
      feedback: ['أحسنت! في «حمّى» تكون اليد مفتوحة أمام الجبهة. تبدأ «صداع» بالسبّابة عند الصدغ، ثم تظهر اليد مفتوحة بجانب الوجه في اللقطة الثانية.', 'Well done! For “Fever”, the hand is open across the forehead. “Headache” starts with the index finger at the temple, then shows an open hand beside the face in panel 2.'],
    },
    {
      id: 'camel-in-the-story',
      title: ['جمل في الحكاية', 'A camel in the story'],
      prompt: ['تقرآن حكاية فيها جمل. أيّ رسم يُظهر إشارة «جمل»؟', 'You and your friend are reading a story with a camel in it. Which drawing shows the sign for “Camel”?'],
      choices: ['fish', 'duck', 'camel'],
      answer: 'camel',
      retry: ['ابحث عن اليد اليسرى تحت المرفق والسهم المستقيم أمام الوجه.', 'Look for the left hand under the elbow and the straight arrow in front of the face.'],
      feedback: ['أحسنت! في «جمل» تتحرّك اليد اليمنى إلى الأمام والخلف. في «سمك» يظهر سهم متموّج، وفي «بطّة» يظهر سهم متقطّع قرب الفم.', 'Well done! For “Camel”, the right hand moves forwards and back. “Fish” has a wavy arrow, and “Duck” has a dashed arrow near the mouth.'],
    },
    {
      id: 'before-play',
      title: ['دقيقة قبل اللعب', 'A minute before play'],
      prompt: ['بقيت دقيقة قبل أن تبدأ اللعبة. أيّ رسم يُظهر إشارة كلمة «دقيقة»؟', 'There’s one minute until the game starts. Which drawing shows the sign for “Minute”?'],
      choices: ['clock-time', 'minute', 'year'],
      answer: 'minute',
      retry: ['ابحث عن السبّابة المثنيّة قرب الفم في الرسم الذي لا يظهر فيه سهم.', 'Look for a bent index finger near the mouth in the drawing without an arrow.'],
      feedback: ['أحسنت! في «دقيقة» تظهر السبّابة قرب الفم، وفي «سنة» يُظهر السهم ابتعاد اليد عن الوجه.', 'Well done! The index finger is shown near the mouth for “Minute”. For “Year”, the arrow shows the hand moving away from the face.'],
    },
    {
      id: 'sunset-time',
      title: ['وقت المغرب', 'At sunset'],
      prompt: ['ترى الشمس تقترب من الأفق. أيّ رسم يُظهر إشارة «المغرب»؟', 'The sun is dropping towards the horizon. Which drawing shows the sign for “Sunset”?'],
      choices: ['noon', 'sunset', 'afternoon'],
      answer: 'sunset',
      retry: ['ابحث عن الرسم الذي تظهر فيه اليسرى شبه أفقيّة فوق اليمنى.', 'Look for the drawing with the left hand held almost horizontal above the right.'],
      feedback: ['أحسنت! في «المغرب» تكون اليسرى شبه أفقيّة. في «الظهر» تتجه أصابعها إلى أعلى، وفي «العصر» تميل نحو الوسط.', 'Well done! For “Sunset”, the left hand is almost horizontal. For “Noon”, its fingers point up. For “Afternoon”, they slant inwards.'],
    },
    { id: 'goodnight', title: ['حان وقت الراحة', 'Time to rest'], prompt: ['عاد صديقك إلى البيت وأراد أن ينام. ما إشارة «ينام»؟', 'Your friend came home and wanted to sleep. How do you sign “sleep”?'], choices: ['sleep','here','water'], answer: 'sleep' },
  ];

  function illustration(item) {
    return item.render(item.artId ?? item.id);
  }

  function name(item, english) {
    if (item.group === 'letters' && english) return `<span dir="rtl" lang="ar" data-keep-language>${esc(item.ar)}</span> <span>${esc(item.en)}</span>`;
    return esc(english ? item.en : item.ar);
  }

  function mascot(x, y, hair, shirt) {
    return `<g transform="translate(${x} ${y})" stroke="#263b54" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-41 55q3-33 41-33t41 33v23h-82z" fill="${shirt}"/>
      <path d="M-12 24q12 13 24 0l-3-12H-9z" fill="#df9c71"/>
      <circle cx="-28" cy="-1" r="6" fill="#e5a47e"/><circle cx="28" cy="-1" r="6" fill="#e5a47e"/>
      <path d="M-27-9q-1-29 27-29T27-9v11a27 27 0 0 1-54 0z" fill="#edb28a"/>
      <path d="M-28-6q-7-31 16-38 25-9 39 10 5 8 2 25-7-3-10-15-8 13-24 8-7 9-23 10z" fill="${hair}"/>
      <path d="M-12-1v2m24-2v2M-7 10q7 8 14 0" fill="none"/>
      <path d="M-28 60v17m56-17v17" fill="none" opacity=".5"/>
    </g>`;
  }

  function heroArt() {
    return `<svg viewBox="0 0 324 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M17 77Q13 47 52 38Q89 7 127 31Q158 10 190 31Q231 13 264 42Q309 49 307 85Q318 125 272 135Q246 152 205 138Q156 154 116 137Q74 154 41 128Q15 120 17 77Z" fill="#fff5c7" stroke="#e9cb7d" stroke-width="2"/>
      <path d="M54 50v18m-9-9h18M277 78v18m-9-9h18" stroke="#e07b5a" stroke-width="4" stroke-linecap="round"/>
      <path d="m144 45 13-4 6-13 8 12 14 2-9 10 3 14-13-6-12 8v-14z" fill="#f5b94b" stroke="#926e21" stroke-width="2"/>
      <path d="M49 130q110 16 223 0" fill="none" stroke="#d9bd77" stroke-width="4" stroke-linecap="round"/>
      ${mascot(109,61,'#4d3347','#78cabb')}${mascot(218,61,'#664438','#efa183')}
    </svg>`;
  }

  function sceneArt(id) {
    const props = {
      'potato-in-the-basket': '<path d="M129 105h69l-8 26h-53z" fill="#f8c477" stroke="#946237" stroke-width="2.5" stroke-linejoin="round"/><path d="M143 105q0-25 21-25t21 25" fill="none" stroke="#946237" stroke-width="2.5"/><ellipse cx="157" cy="104" rx="10" ry="7" fill="#c59158" stroke="#946237" stroke-width="1.5"/><ellipse cx="176" cy="103" rx="11" ry="6" fill="#7460a5"/>',
      'sunset-time': '<path d="M143 103a20 20 0 0 1 40 0z" fill="#efa183" stroke="#946237" stroke-width="2.5"/><path d="M128 104h70m-62 10h54m-42 10h31" fill="none" stroke="#946237" stroke-width="2.5" stroke-linecap="round"/>',
      'eraser-at-school': '<path d="M137 84h45v43h-45z" fill="#fff7d4" stroke="#486787" stroke-width="2.5"/><path d="M145 98h29m-29 8h29m-29 8h16" stroke="#946237" stroke-width="2" stroke-linecap="round"/><rect x="168" y="108" width="19" height="12" rx="3" transform="rotate(-18 178 114)" fill="#efa183" stroke="#946237" stroke-width="2"/>',
      meet: '<path d="M125 103h56l18 9-17 11h-56z" fill="#f8c477" stroke="#925d45" stroke-width="2"/><path d="M126 84h42m-29-9h29" stroke="#e98776" stroke-width="3" stroke-linecap="round"/>',
      picture: '<path d="M137 87h53v40h-53z" fill="#fff7d4"/><path d="m141 120 12-15 11 12 9-13 13 16z" fill="#69ae9d"/><circle cx="173" cy="99" r="5" fill="#f3ab49"/>',
      'a-guest': '<path d="M123 123h80m-63 0v13m47-13v13" fill="none" stroke="#946237" stroke-width="3" stroke-linecap="round"/><path d="M141 96h16l-2 22h-12zm29 0h16l-2 22h-12z" fill="#fff7d4" stroke="#486787" stroke-width="2"/>',
      'school-toilet': '<path d="M141 130V70h43v60z" fill="#c5dbf1" stroke="#486787" stroke-width="2.5"/><path d="M151 86h23v17h-23z" fill="#fff7d4" stroke="#486787" stroke-width="2"/><circle cx="175" cy="116" r="3" fill="#486787"/>',
      reading: '<path d="M126 85q19-7 35 2 16-9 35-2v36q-19-7-35 2-16-9-35-2z" fill="#fff7d4" stroke="#486787" stroke-width="2.5" stroke-linejoin="round"/><path d="M161 87v36m-28-26q10-3 21 2m14 0q12-5 21-2" fill="none" stroke="#486787" stroke-width="2" stroke-linecap="round"/>',
      'thunder-at-school': '<path d="M126 90q-2-12 12-15 3-15 19-15 15 0 19 13 18-2 21 12 3 13-11 16h-49q-11-1-11-11z" fill="#d0dbe9" stroke="#486787" stroke-width="2.5"/><path d="m166 96-10 17h10l-7 15 23-23h-13l6-9z" fill="#ffdb85" stroke="#946237" stroke-width="2" stroke-linejoin="round"/>',
      snack: '<path d="M127 108h67v14h-67z" fill="#e5b78a"/><path d="M151 76h32l-5 31h-22z" fill="#fff" stroke="#486787" stroke-width="2"/><path d="M153 88q7 3 15 0t13 0l-3 18h-22z" fill="#76c3dd"/>',
      fruit: '<path d="M126 110h73l-13 20h-47z" fill="#fff7d4" stroke="#486787" stroke-width="2.5"/><circle cx="162" cy="91" r="19" fill="#f4a64e" stroke="#9e542f" stroke-width="2.5"/><path d="M163 73q6-17 21-10-4 11-21 10z" fill="#6da471" stroke="#486e52" stroke-width="2"/>',
      'set-the-table': '<path d="M122 117h83" stroke="#946237" stroke-width="4" stroke-linecap="round"/><ellipse cx="164" cy="109" rx="24" ry="7" fill="#fff7d4" stroke="#486787" stroke-width="2.5"/><path d="M133 89v23m-6-23v8q6 8 12 0v-8" fill="none" stroke="#486787" stroke-width="2.5" stroke-linecap="round"/>',
      'share-a-biscuit': '<path d="M159 82a21 21 0 0 0 0 42l-3-10 5-7-4-10zM168 82l-2 14 5 11-6 8 3 9a21 21 0 0 0 0-42z" fill="#efbc7b" stroke="#946237" stroke-width="2.5" stroke-linejoin="round"/><path d="M151 95h1m-5 15h1m26-16h1m4 16h1" stroke="#946237" stroke-width="3.5" stroke-linecap="round"/>',
      'find-the-door': '<path d="M139 130V71h49v59z" fill="#efc98e" stroke="#946237" stroke-width="2.5"/><path d="M146 123V79h35v44" fill="none" stroke="#946237" stroke-width="2"/><circle cx="174" cy="103" r="3" fill="#946237"/>',
      'between-the-chairs': '<path d="M123 118V88h13v21h14v9zm54 0v-9h14V88h13v30z" fill="#efc98e" stroke="#946237" stroke-width="2.5" stroke-linejoin="round"/><path d="M126 118v9m20-9v9m35-9v9m20-9v9" stroke="#946237" stroke-width="2.5" stroke-linecap="round"/><circle cx="164" cy="117" r="10" fill="#76c3dd" stroke="#486787" stroke-width="2.5"/>',
      bench: '<path d="M127 112h74v13h-74zM138 126v13m52-13v13M132 110V95h65v15" fill="#f3ba69" stroke="#946237" stroke-width="3"/>',
      sunny: '<path d="M140 103q0-25 24-25t24 25l-8 12h-34z" fill="#efa183" stroke="#663d50" stroke-width="2.5"/><ellipse cx="164" cy="111" rx="33" ry="8" fill="#ffd178" stroke="#663d50" stroke-width="2.5"/>',
      kite: '<path d="m257 27 24 22-22 30-21-32z" fill="#e58873" stroke="#694f5e" stroke-width="2"/><path d="m257 27 2 52m-21-32 43 2m-22 30q-3 12 7 15t10 12" fill="none" stroke="#694f5e" stroke-width="2"/>',
      color: '<path d="m162 71 25 23-25 36-24-36z" fill="#d95e57" stroke="#71394b" stroke-width="2"/><path d="M162 71v60m-24-37h49m-25 36q17 0 25 12" fill="none" stroke="#823848" stroke-width="2"/>',
      'garden-cat': '<path d="M144 106V83l13 10a17 17 0 0 1 14 0l13-10v23q0 17-20 17t-20-17z" fill="#f4b271" stroke="#774a36" stroke-width="2.5" stroke-linejoin="round"/><path d="M153 106h2m18 0h2m-11 5v3m-11 0-15 2m37-2 15 2" stroke="#774a36" stroke-width="2.5" stroke-linecap="round"/>',
      'nurse-game': '<rect x="139" y="78" width="47" height="49" rx="7" fill="#fff7d4" stroke="#486787" stroke-width="2.5"/><path d="M157 91h11v7h7v10h-7v7h-11v-7h-7V98h7z" fill="#487c70"/>',
      'before-play': '<circle cx="163" cy="101" r="22" fill="#fff7d4" stroke="#486787" stroke-width="2.5"/><path d="M163 87v14l8 5" fill="none" stroke="#486787" stroke-width="3" stroke-linecap="round"/>',
      goodnight: '<path d="M168 29a17 17 0 1 0 8 32 17 17 0 0 1-8-32z" fill="#ffe085" stroke="#b08137" stroke-width="2"/><path d="M143 41v12m-6-6h12m44-13v10m-5-5h10" stroke="#eeb357" stroke-width="2.4" stroke-linecap="round"/>',
    };
    return `<svg viewBox="0 0 324 154" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="324" height="154" rx="22" fill="#eaf4df"/><path d="M0 135Q145 113 324 135v19H0z" fill="#d2e8c7"/>
      <circle cx="49" cy="35" r="17" fill="#f9ce68"/><path d="M104 44q8-12 19-4 14-10 22 4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      ${mascot(78,66,'#4d3347','#78cabb')}${mascot(id === 'kite' ? 174 : 250,66,'#664438','#efa183')}
      ${props[id === 'camel-in-the-story' ? 'reading' : id]}
    </svg>`;
  }

  function unitFor(id) {
    const key = Object.hasOwn(aliases, id) ? aliases[id] : id;
    return vocabulary.find(unit => unit.id === key) || units.find(unit => unit.id === key) || units[0];
  }

  function title(english) {
    return phrases[english ? 'en' : 'ar'].title;
  }

  function drawingCard(item, index, count, english, text) {
    return `<div class="sign-kids-view-current">
      <div class="sign-kids-figure" aria-hidden="true">${illustration(item)}</div>
      <div class="sign-kids-steps"><p class="sign-kids-count">${text.card} ${index + 1} ${text.of} ${count}</p>
        <h3>${name(item, english)}</h3><p><strong>${text.focus}</strong> ${esc(item.describe[english ? 1 : 0])}</p>
        <p><strong>${text.try}</strong> ${text.tryText}</p>
      </div>
    </div>`;
  }

  function deckSize(unit) {
    return unit.id === 'alphabet' || unit.id === 'colors' ? 7 : 6;
  }

  function wordNav(unit, language, text) {
    return `<nav class="sign-kids-word-nav" aria-label="${text.wordGroups}">${vocabulary.map(entry => `<a href="#sign-language=${entry.id}" ${entry === unit ? 'aria-current="page"' : ''}>${entry.titles[language]}</a>`).join('')}</nav>`;
  }

  function deckButtons(unit, active, text) {
    const size = deckSize(unit);
    return Array.from({ length: Math.ceil(unit.items.length / size) }, (_, index) => {
      const first = index * size;
      const last = Math.min(first + size, unit.items.length) - 1;
      const startLabel = unit.items[first].ar;
      const endLabel = unit.items[last].ar;
      const hasGaps = unit.id === 'numbers' && Number(endLabel) - Number(startLabel) !== last - first;
      const range = hasGaps ? unit.items.slice(first, last + 1).map(item => item.ar).join(' · ')
        : unit.kind === 'words' ? `${first + 1}–${last + 1}` : `${startLabel}–${endLabel}`;
      return `<button type="button" data-sign-kids-set="${first}" aria-pressed="${index === active}">${text.set} ${index + 1}<span dir="auto"${unit.id === 'alphabet' ? ' lang="ar" data-keep-language' : ''}>${range}</span></button>`;
    }).join('');
  }

  function tiles(unit, current, english) {
    const pageSize = deckSize(unit);
    const start = Math.floor(current / pageSize) * pageSize;
    return unit.items.slice(start, start + pageSize).map((item, local) => {
      const index = start + local;
      return `<button class="sign-kids-tile" type="button" data-sign-kids-item="${index}" aria-pressed="${index === current}">${name(item, english)}</button>`;
    }).join('');
  }

  function spelling(text) {
    return `<details class="sign-kids-note sign-kids-spelling"><summary>${text.spelling}</summary>
      <p>${text.spellIntro}</p><div class="sign-kids-spelling-examples">${['باب', 'قلم', 'ورد', 'بيت', 'زِرّ', 'رُزّ'].map(word => `<button type="button" lang="ar" dir="rtl" data-keep-language data-sign-kids-example="${word}">${word}</button>`).join('')}</div>
      <form id="signKidsSpellForm"><label for="signKidsSpellInput">${text.spellLabel}</label><div class="sign-kids-spelling-controls"><input id="signKidsSpellInput" type="text" dir="rtl" lang="ar" maxlength="16" autocomplete="off" spellcheck="false"><button>${text.spellButton}</button></div></form>
      <div id="signKidsSpellingResult" aria-live="polite"></div>
    </details>`;
  }

  function contrast(choices, english, text, exerciseId = 'signKidsContrast') {
    const questionId = `${exerciseId}Question`;
    return `<details class="sign-kids-note" id="${exerciseId}">
      <summary>${text.title}</summary>
      <p id="${questionId}">${text.prompt}</p>
      <div class="sign-kids-sim-options" role="group" aria-labelledby="${questionId}">
        ${choices.map(id => {
          const item = byId.get(id);
          return `<button type="button" data-sign-kids-contrast="${id}" aria-label="${esc(item.describe[english ? 1 : 0])}"><span aria-hidden="true">${illustration(item)}</span></button>`;
        }).join('')}
      </div>
      <p class="sign-kids-status" role="status"></p>
    </details>`;
  }

  function lesson(unit, english, text) {
    const language = english ? 1 : 0;
    const after = unit.kind === 'words' ? vocabulary[vocabulary.indexOf(unit) + 1] : units[units.indexOf(unit) + 1];
    const practice = {
      greetings: [text.greetingsPracticeTitle, text.greetingsPractice],
      places: [text.placesPracticeTitle, text.placesPractice],
      daily: [text.dailyPracticeTitle, text.dailyPractice],
      numbers: [text.numberPracticeTitle, text.numberPractice],
      family: [text.familyPracticeTitle, text.familyPractice],
      colors: [text.colourPairTitle, text.colourPair],
    }[unit.id];
    return `${unit.kind === 'words' ? wordNav(unit, language, text) : ''}<section class="sign-kids-stage" id="signKidsStage" aria-labelledby="signKidsLessonHeading">
      <h2 id="signKidsLessonHeading">${unit.titles[language]}</h2><p class="sign-kids-instruction">${unit.lead[language]}</p>
      ${unit.items.length > deckSize(unit) ? `<div class="sign-kids-decks" id="signKidsDecks">${deckButtons(unit, 0, text)}</div>` : ''}
      <div class="sign-kids-gallery" id="signKidsGallery" ${unit.kind !== 'words' ? 'data-sign-kids-compact' : ''} role="group" aria-label="${unit.titles[language]}">
        ${tiles(unit, 0, english)}
      </div>
      <div class="sign-kids-view" id="signKidsView" aria-live="polite">${drawingCard(unit.items[0], 0, unit.items.length, english, text)}</div>
      <div class="sign-kids-controls">
        <button type="button" id="signKidsBack" disabled>${text.back}</button><button type="button" id="signKidsNext">${text.next}</button>
      </div>
      ${unit.id === 'alphabet' ? spelling(text) : ''}
      ${comparisons[unit.id] ? contrast(comparisons[unit.id].choices, english, text.compare[unit.id]) : ''}
      ${unit.id === 'alphabet' ? alphabetComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'places' ? placeComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'colors' ? colourComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'time' ? timeComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'family' ? familyComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'greetings' ? greetingsComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${practice ? `<details class="sign-kids-note"><summary>${practice[0]}</summary><p>${practice[1]}</p></details>` : ''}
      ${unit.id === 'daily' ? contrast(tallShortComparison.choices, english, text.compare.tallShort, tallShortComparison.id) : ''}
      ${unit.id === 'daily' ? `<details class="sign-kids-note"><summary>${text.feelingsPracticeTitle}</summary><p>${text.feelingsPractice}</p></details>` : ''}
      ${unit.id === 'numbers' ? numberComparisons.map(({ id, textKey, choices }) => contrast(choices, english, text.compare[textKey], id)).join('') : ''}
      ${unit.id === 'numbers' ? `<details class="sign-kids-note"><summary>${text.tensPracticeTitle}</summary><p>${text.tensPractice}</p></details>
        <details class="sign-kids-note"><summary>${text.pairedTensTitle}</summary><p>${text.pairedTens}</p></details>
        <details class="sign-kids-note"><summary>${text.hundredsTitle}</summary><p>${text.hundredsPractice}</p></details>` : ''}
      <div class="sign-kids-actions">${after ? `<a href="#sign-language=${after.id}">${text.nextLesson} · ${after.titles[language]}</a>` : ''}<a href="#sign-language=game">${text.playNow}</a></div>
    </section>`;
  }

  function simulationRound(index, english, text) {
    const scene = scenes[index];
    const language = english ? 1 : 0;
    return `<div class="sign-kids-sim-stage">
      <div class="sign-kids-sim-character">${sceneArt(scene.id)}</div>
      <div class="sign-kids-sim-copy"><p class="sign-kids-count">${text.step} ${index + 1} ${text.of} ${scenes.length}</p>
      <h3 id="signKidsSimHeading" tabindex="-1" aria-describedby="signKidsSimPrompt">${scene.title[language]}</h3><p id="signKidsSimPrompt">${scene.prompt[language]}</p></div></div>
      <div class="sign-kids-sim-options">${scene.choices.map((id, choice) => {
        const item = byId.get(id);
        return `<button type="button" data-sign-kids-choice="${choice}" aria-label="${esc(`${text.choose} ${choice + 1}. ${item.describe[language]}`)}"><span aria-hidden="true">${illustration(item)}</span></button>`;
      }).join('')}</div>
      <p class="sign-kids-status" id="signKidsSimStatus" role="status"></p>
      <div class="sign-kids-controls"><button type="button" id="signKidsSimNext" hidden>${index === scenes.length - 1 ? text.finish : text.nextScene}</button></div>`;
  }

  function simulation(english, text) {
    return `<section class="sign-kids-stage sign-kids-sim"><h2>${units.at(-1).titles[english ? 1 : 0]}</h2><p>${text.simIntro}</p><div id="signKidsSimRound">${simulationRound(0, english, text)}</div></section>`;
  }

  function page(english, id) {
    const text = phrases[english ? 'en' : 'ar'];
    const language = english ? 1 : 0;
    const unit = unitFor(id);
    const content = unit.items ? lesson(unit, english, text)
      : unit.id === 'game' ? SignKidsGame.markup(english, items, [
        ['letters', units[0].titles[language]], ['numbers', units[1].titles[language]], ...vocabulary.map(entry => [entry.id, entry.titles[language]]),
      ]) : simulation(english, text);
    const references = unit.id === 'conversations' ? scenes.flatMap(scene => scene.choices.map(id => byId.get(id))) : [...(unit.items ?? [])];
    if (unit.id === 'numbers') references.push(...numberComparisons.flatMap(({ choices }) => choices.map(id => byId.get(id))));
    const pages = [...new Set(references.map(item => item.page).filter(Number.isInteger))].sort((a, b) => a - b);
    const totals = [letters.length, numberCards.length, wordCount];
    return `<div class="sign-kids">
      <section class="sign-kids-header" aria-labelledby="signKidsTitle">
        <div class="sign-kids-heading"><h1 id="signKidsTitle">${text.title}</h1><p><strong>${text.subtitle}</strong></p><p>${text.intro}</p>
          <ul class="sign-kids-overview">${totals.map((count, i) => `<li><strong>${count}</strong> ${text.overview[i]}</li>`).join('')}</ul></div>
        <div class="sign-kids-hero-art">${heroArt()}</div>
      </section>
      <nav class="sign-kids-nav" aria-label="${text.lessons}">${units.map(entry => `<a href="#sign-language=${entry.id}" ${entry.id === unit.id || (entry.id === 'greetings' && unit.kind === 'words') ? 'aria-current="step"' : ''}>${entry.titles[language]}</a>`).join('')}</nav>
      ${content}
      <details class="sign-kids-note"><summary>${text.sources}</summary><p>${text.sourceText}</p>${pages.length ? `<p>${text.pages} <bdi>${pages.join(' · ')}</bdi></p>` : ''}
        <p><a href="${dictionary}" target="_blank" rel="noopener noreferrer">${text.sourceLink} ↗</a></p>
        <a href="${publisher}" target="_blank" rel="noopener noreferrer">${text.publisherLink} ↗</a>
      </details>
    </div>`;
  }

  function bindLesson(main, unit, english, text) {
    const view = main.querySelector('#signKidsView');
    const stage = main.querySelector('#signKidsStage');
    const gallery = main.querySelector('#signKidsGallery');
    const sets = [...main.querySelectorAll('[data-sign-kids-set]')];
    const back = main.querySelector('#signKidsBack');
    const next = main.querySelector('#signKidsNext');
    let current = 0;
    function select(index) {
      const previousGroup = Math.floor(current / deckSize(unit));
      current = index;
      const group = Math.floor(current / deckSize(unit));
      if (group !== previousGroup) gallery.innerHTML = tiles(unit, current, english);
      gallery.querySelectorAll('[data-sign-kids-item]').forEach(tile => tile.setAttribute('aria-pressed', String(Number(tile.dataset.signKidsItem) === current)));
      sets.forEach((button, i) => button.setAttribute('aria-pressed', String(i === group)));
      view.innerHTML = drawingCard(unit.items[current], current, unit.items.length, english, text);
      back.disabled = current === 0;
      next.disabled = current === unit.items.length - 1;
    }
    stage.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const index = button.dataset.signKidsItem ?? button.dataset.signKidsSet;
      if (index !== undefined) select(Number(index));
    });
    back.addEventListener('click', () => select(current - 1));
    next.addEventListener('click', () => select(current + 1));
    if (unit.id === 'alphabet') {
      bindSpelling(main, english, text);
      alphabetComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    }
    if (unit.id === 'numbers') numberComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (unit.id === 'places') placeComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (unit.id === 'colors') colourComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (unit.id === 'time') timeComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (unit.id === 'daily') bindContrast(main, tallShortComparison.answer, text.compare.tallShort, tallShortComparison.id);
    if (unit.id === 'family') familyComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (unit.id === 'greetings') greetingsComparisons.forEach(({ id, textKey, answer }) => bindContrast(main, answer, text.compare[textKey], id));
    if (comparisons[unit.id]) bindContrast(main, comparisons[unit.id].answer, text.compare[unit.id]);
  }

  function bindContrast(main, answer, text, exerciseId = 'signKidsContrast') {
    const exercise = main.querySelector(`#${exerciseId}`);
    const status = exercise.querySelector('[role="status"]');
    exercise.addEventListener('click', event => {
      const choice = event.target.closest('[data-sign-kids-contrast]');
      if (!choice || choice.getAttribute('aria-disabled') === 'true') return;
      const correct = choice.dataset.signKidsContrast === answer;
      choice.classList.add(correct ? 'is-correct' : 'is-retry');
      choice.setAttribute('aria-disabled', 'true');
      status.textContent = correct ? text.correct : text.retry;
      if (correct) exercise.querySelectorAll('[data-sign-kids-contrast]').forEach(button => button.setAttribute('aria-disabled', 'true'));
    });
  }

  function bindSpelling(main, english, text) {
    const form = main.querySelector('#signKidsSpellForm');
    const input = main.querySelector('#signKidsSpellInput');
    const result = main.querySelector('#signKidsSpellingResult');
    function show() {
      const clean = input.value.normalize('NFC').replace(/[\u0640\u064b-\u065f\s]+/g, '');
      const requested = [...clean].map(letter => alphabetIndex.get(letter));
      if (!requested.length || requested.length > 8 || requested.some(item => !item)) {
        result.textContent = text.spellingError;
        return;
      }
      result.innerHTML = `<ol class="sign-kids-spelling-cards" dir="rtl">${requested.map(item => {
        const description = esc(item.describe[english ? 1 : 0]);
        return `<li><div role="img" aria-label="${description}">${illustration(item)}</div><strong>${name(item, english)}</strong></li>`;
      }).join('')}</ol>`;
    }
    form.addEventListener('submit', event => { event.preventDefault(); show(); });
    main.querySelectorAll('[data-sign-kids-example]').forEach(button => button.addEventListener('click', () => {
      input.value = button.dataset.signKidsExample;
      show();
    }));
  }

  function bindSimulation(main, english, text) {
    const round = main.querySelector('#signKidsSimRound');
    const language = english ? 1 : 0;
    let index = 0;
    function show(next) {
      index = next;
      round.innerHTML = simulationRound(index, english, text);
      round.querySelector('#signKidsSimHeading').focus();
    }
    round.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.id === 'signKidsSimReplay') { show(0); return; }
      if (button.id === 'signKidsSimNext') {
        if (index < scenes.length - 1) { show(index + 1); return; }
        round.innerHTML = `<div class="sign-kids-sim-finished"><div class="sign-kids-hero-art">${heroArt()}</div><h3>${text.done}</h3><p>${text.doneText}</p><div class="sign-kids-controls"><button type="button" id="signKidsSimReplay">${text.replay}</button></div></div>`;
        round.querySelector('#signKidsSimReplay').focus();
        return;
      }
      const scene = scenes[index];
      const choice = scene.choices[Number(button.dataset.signKidsChoice)];
      if (!choice) return;
      const status = round.querySelector('#signKidsSimStatus');
      if (choice !== scene.answer) {
        button.classList.add('is-retry');
        status.textContent = scene.retry?.[language] ?? text.retry;
        return;
      }
      button.classList.add('is-correct');
      const answer = byId.get(choice);
      status.textContent = scene.feedback?.[language] ?? `${text.correct} ${english ? answer.en : answer.ar}`;
      round.querySelectorAll('[data-sign-kids-choice]').forEach(option => { option.disabled = true; });
      const next = round.querySelector('#signKidsSimNext');
      next.hidden = false;
      next.focus();
    });
  }

  function bind(main, english, id) {
    const unit = unitFor(id);
    const text = phrases[english ? 'en' : 'ar'];
    if (unit.items) bindLesson(main, unit, english, text);
    else if (unit.id === 'game') SignKidsGame.bind(main, english, items, illustration, name);
    else bindSimulation(main, english, text);
  }

  return { page, title, bind };
})();
