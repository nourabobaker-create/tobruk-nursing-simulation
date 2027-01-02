const SignKidsCommunityArt = (() => {
  const palette = {
    ink: '#20394d', skin: '#efb281', detail: '#9e5b49', ears: '#dd966d', shirt: '#7460a5',
    seam: '#594685', hair: '#493b54', motion: '#186b64', steady: '#526379',
  };

  function card(id, topic, page, ar, en, arabicCue, englishCue) {
    return { id, group: 'community', topic, ar, en, describe: [arabicCue, englishCue], page };
  }

  // PDF viewer page numbers, one greater than the printed page numbers.
  const items = [
    card('near', 'place', 231, 'قريب', 'Near',
      'ثبّت قبضتك اليسرى قرب صدرك. اجعل يدك اليمنى على جانبها، بالإبهام إلى أعلى والأصابع الأربعة متقاربة. حرّك اليمنى قليلًا إلى الأمام.',
      'Keep your left fist still near your chest. Hold your right hand on its side with the thumb up and the four fingers together. Move it a short way forward.'),
    card('far', 'place', 231, 'بعيد', 'Far',
      'ثبّت قبضتك اليسرى قرب صدرك. اجعل يدك اليمنى على جانبها، بالإبهام إلى أعلى والأصابع الأربعة متقاربة. مدّ اليمنى إلى الأمام مسافة أطول من إشارة «قريب».',
      'Keep your left fist still near your chest. Hold your right hand on its side with the thumb up and the four fingers together. Reach farther forward than for “Near”.'),
    card('above', 'place', 232, 'فوق', 'Above',
      'اجعل راحتي يديك للأسفل. ثبّت اليسرى أمامك، وضع اليمنى أعلى منها مع ترك مسافة بينهما.',
      'Face both palms down. Hold your left hand steady in front of you and place the right one above it, leaving a gap.'),
    card('below', 'place', 232, 'تحت', 'Below',
      'ضع كفك اليمنى أسفل اليسرى أمام صدرك، مع توجيه راحتي اليدين إلى الأسفل.',
      'Place your right hand below your left in front of your chest, with both palms facing down.'),
    card('beside', 'place', 232, 'بجانب', 'Beside',
      'اجعل أصابع اليدين تتدلّى إلى الأسفل. ثبّت يسراك، وقرّب اليمنى منها من الجانب.',
      'Let the fingers of both hands point down. Keep your left hand still and move your right hand in beside it.'),
    card('around', 'place', 233, 'حول', 'Around',
      'اثنِ أصابع يسراك وارفع إبهامها. أبقِ اليسرى ثابتة عند علامة ⊗. وجّه سبّابة اليمنى إلى أسفل وحرّكها في دائرة حول الإبهام الأيسر.',
      'Curl the fingers of your left hand and point its thumb up. Keep the left hand still at the ⊗ mark. Point your right index finger down and circle it around your left thumb.'),
    card('in-front', 'place', 231, 'أمام', 'In front',
      'اثنِ أصابع يدك اليسرى وثبّتها عند علامة ⊗. ارفع يدك اليمنى مفتوحة والأصابع إلى أعلى، وضعها أمام اليسرى، أبعد عن جسمك.',
      'Curl the fingers of your left hand and hold it still at the ⊗ mark. Hold your open right hand upright in front of it, farther from your body.'),
    card('behind', 'place', 231, 'خلف', 'Behind',
      'اثنِ أصابع يدك اليسرى وثبّتها عند علامة ⊗. ارفع يدك اليمنى مفتوحة والأصابع إلى أعلى، وضعها خلف اليسرى، أقرب إلى جسمك.',
      'Curl the fingers of your left hand and hold it still at the ⊗ mark. Hold your open right hand upright behind it, closer to your body.'),
    card('inside', 'place', 232, 'داخل', 'Inside',
      'ثبّت يدك اليسرى وراحتها إلى أسفل. حرّك يدك اليمنى بأصابعها المتقاربة نحو الفراغ تحت أصابع اليسرى. اتّبع السهم.',
      'Hold your left hand still, palm down. Move your right hand with the fingers together into the space under your left fingers. Follow the arrow.'),
    card('outside', 'place', 232, 'خارج', 'Outside',
      'ثبّت يدك اليسرى وراحتها إلى أسفل. أبعد يدك اليمنى بأصابعها المتقاربة عن الفراغ تحت اليسرى. اتّبع السهم.',
      'Hold your left hand still, palm down. Move your right hand with the fingers together away from the space under your left hand. Follow the arrow.'),
    card('right-side', 'place', 231, 'يمين', 'Right',
      'اثنِ أصابع يدك اليمنى وأبقِها ثابتة عند علامة ⊗. ضع أصابع اليسرى فوق معصم اليمنى كما في الرسم.',
      'Curl the fingers of your right hand and keep it still at the ⊗ mark. Lay the fingers of your left hand over your right wrist as shown.'),
    card('left-side', 'place', 231, 'يسار', 'Left',
      'اثنِ أصابع يدك اليسرى وأبقِها ثابتة عند علامة ⊗. ضع أصابع اليمنى فوق معصم اليسرى كما في الرسم.',
      'Curl the fingers of your left hand and keep it still at the ⊗ mark. Lay the fingers of your right hand over your left wrist as shown.'),
    card('house', 'place', 45, 'بيت', 'House',
      'ثبّت يدك اليسرى مفتوحة والأصابع إلى أعلى. قرّب قبضة اليمنى منها في اتجاه السهم.',
      'Keep your left hand open and still with its fingers pointing up. Move your right fist towards it along the arrow.'),
    card('window', 'place', 45, 'نافذة', 'Window',
      'ارفع يديك مفتوحتين وراحتاهما إلى الأمام. ابدأ متقاربًا عند النقطتين، ثم باعد بين يديك في اتجاه السهمين.',
      'Raise both open hands with the palms facing forward. Start close together at the two dots, then move your hands apart along the arrows.'),
    card('restroom', 'place', 49, 'دورة مياه', 'Toilet',
      'المس طرف سبّابة اليمنى بطرف الإبهام لتصنع حلقة. ارفع الأصابع الثلاثة الباقية وفرّق بينها، ووجّه راحة اليد إلى الأمام.',
      'Touch your right index fingertip to your thumb to make a ring. Raise and spread the other three fingers, with the palm facing forward.'),
    card('room', 'place', 45, 'غرفة', 'Room',
      'اقبض يديك أمام صدرك. ابدأ عند النقطتين، ثم باعد بين قبضتيك وأنزلهما على امتداد الخطّين.',
      'Hold both hands in fists in front of your chest. Start at the two dots, move your fists apart and then lower them along the two lines.'),
    card('chair', 'place', 49, 'كرسي', 'Chair',
      'افتح يدك اليسرى واجعل أصابعها تتّجه إلى أعلى. اثنِ معصم اليمنى واجعل أطراف أصابعها تلامس أسفل راحة اليسرى.',
      'Hold your left hand open with its fingers pointing up. Bend your right wrist so the right fingertips touch the lower part of your left palm.'),
    card('pillow', 'place', 46, 'وسادة', 'Pillow',
      'افتح يديك والأصابع متقاربة. قرّب يدك اليسرى من خدّك الأيمن، وضع اليمنى بمحاذاتها مع ترك فراغ بينهما. أمل رأسك نحو اليسرى.',
      'Open both hands with their fingers together. Bring your left hand beside your right cheek and hold the right hand parallel to it, leaving a gap. Tilt your head towards the left hand.'),
    card('door', 'place', 45, 'باب', 'Door',
      'ثبّت يدك اليسرى مثنيّة الأصابع عند علامة ⊗. اجعل راحة اليمنى المفتوحة نحو من أمامك والأصابع إلى أعلى. حرّك اليمنى على امتداد القوس إلى أسفل حتى الخطّ القصير.',
      'Keep your curled left hand still at the ⊗ mark. Hold your open right palm towards your partner with the fingers pointing up. Move your right hand down along the arc to the short line.'),
    card('key', 'place', 52, 'مفتاح', 'Key',
      'اقبض يدك اليمنى قبضة خفيفة قرب الخصر. اتّبع القوس إلى يمينك حتى الخطّ القصير، كما في الرسم.',
      'Make a loose right fist near your waist. Follow the arc to your right until you reach the short line, as shown.'),
    card('between', 'place', 232, 'بين', 'Between',
      'ارفع الإبهام والخنصر في يدك اليسرى واثنِ الأصابع الثلاثة الباقية. ضع يدك اليمنى مثنيّة الأصابع قرب طرف الخنصر الأيسر، كما في الرسم.',
      'Raise your left thumb and little finger and curl the other three fingers. Hold your right hand with the fingers curled beside the tip of your left little finger, as shown.'),
    card('today', 'time', 179, 'اليوم', 'Today',
      'مدّ إبهام اليمنى وخنصرها، واثنِ الأصابع الثلاثة الباقية، ثم حرّك اليد إلى الأسفل.',
      'Extend the thumb and little finger of your right hand, fold the three middle fingers, then lower the hand.'),
    card('tomorrow', 'time', 179, 'غدًا', 'Tomorrow',
      'ارفع إبهام اليمنى مع ثني بقية الأصابع. حرّك اليد بقوس صغير إلى الأمام بعيدًا عن الوجه.',
      'Raise the right thumb with the other fingers folded. Move the hand in a small arc forwards, away from your face.'),
    card('yesterday', 'time', 179, 'أمس', 'Yesterday',
      'ارفع إبهام اليمنى مع ثني بقية الأصابع. حرّك اليد بقوس صغير عائدًا نحو وجهك.',
      'Raise the right thumb with the other fingers folded. Move the hand in a small arc back towards your face.'),
    card('week', 'time', 179, 'أسبوع', 'Week',
      'اقبض يدك اليسرى أمام صدرك، وأبقِها ثابتة عند علامة ⊗. مدّ سبّابة اليمنى نحو أسفل معصم اليسرى باتّجاه السهم.',
      'Hold your left hand in a fist in front of your chest. Keep it still at the ⊗ mark. Move your right index finger towards the underside of the left wrist, following the arrow.'),
    card('saturday', 'time', 180, 'السبت', 'Saturday',
      'اثنِ أصابع يدك اليمنى واترك السبّابة ممدودة. وجّه طرفها إلى خدّك الأيمن قرب زاوية الفم.',
      'Curl the fingers of your right hand and keep your index finger extended. Point its tip at your right cheek, near the corner of your mouth.'),
    card('sunday', 'time', 180, 'الأحد', 'Sunday',
      'ضع يدك اليمنى أمام صدرك وظهرها إلى أعلى. مدّ السبّابة والوسطى معًا نحو يسارك، مع انحناء خفيف عند الطرفين.',
      'Hold your right hand in front of your chest with the back of your hand up. Extend the index and middle fingers together towards your left, with the tips slightly bent.'),
    card('monday', 'time', 180, 'الاثنين', 'Monday',
      'ارفع يدك اليمنى أمام منتصف وجهك. اجمع الأصابع المفتوحة ووجّهها إلى أعلى، بحيث يرى من أمامك حافة اليد.',
      'Raise your right hand in front of the middle of your face. Keep the open fingers together and pointing up, with the edge of the hand towards your partner.'),
    card('tuesday', 'time', 180, 'الثلاثاء', 'Tuesday',
      'ضع يدك اليمنى أمام صدرك وراحتها إلى أعلى. وجّه السبّابة نحو يسارك وإلى أعلى قليلًا، كما في الرسم.',
      'Hold your right hand in front of your chest with the palm up. Point your index finger across to your left and slightly upwards, as shown.'),
    card('wednesday', 'time', 180, 'الأربعاء', 'Wednesday',
      'اجعل يديك أمام الخصر ومتباعدتين قليلًا، وراحتاهما إلى أعلى. اثنِ أصابع اليدين كما في الرسم.',
      'Hold both hands a little apart in front of your waist with the palms up. Curl the fingers of both hands as shown.'),
    card('thursday', 'time', 181, 'الخميس', 'Thursday',
      'اثنِ أصابع يدك اليمنى واترك السبّابة ممدودة. قرّب طرفها من الجزء العلوي من جانب أنفك الأيمن.',
      'Curl the fingers of your right hand and keep your index finger extended. Bring its tip to the upper right side of your nose.'),
    card('friday', 'time', 181, 'الجمعة', 'Friday',
      'قرّب طرفَي السبّابة والإبهام في يدك اليمنى. ارفع اليد حتى يصبح الطرفان تحت ذقنك، كما في الرسم.',
      'Bring the tips of your right index finger and thumb together. Raise your hand so the two tips are just below your chin, as shown.'),
    card('clock-time', 'time', 180, 'الوقت', 'Time',
      'اثنِ أصابع يدك اليسرى واجعل ظهرها إلى أعلى. ضع طرف سبّابة اليمنى المثنيّ على ظهر المعصم الأيسر.',
      'Curl the fingers of your left hand with the back of that hand facing up. Rest the bent tip of your right index finger on the back of your left wrist.'),
    card('minute', 'time', 184, 'دقيقة', 'Minute',
      'اثنِ سبّابة اليمنى كخطّاف صغير وقرّبها من فمك مع ترك فراغ. أبقِ بقية الأصابع مثنيّة كما في الرسم.',
      'Curve your right index finger like a small hook. Hold it near your mouth with a gap. Keep the other fingers curled as shown.'),
    card('year', 'time', 178, 'سنة', 'Year',
      'ابدأ بسبّابة اليمنى مثنيّة قرب فمك عند النقطة، وبقية الأصابع مثنيّة. أبعد اليد عن وجهك باتّجاه السهم.',
      'Start with your right index finger curved near your mouth at the dot, with the other fingers curled. Move your hand away from your face along the arrow.'),
    card('time-second', 'time', 184, 'ثانية', 'Second',
      'اثنِ أصابع اليسرى واجعل ظهرها إلى أعلى. ضع يدك اليمنى فوق معصم اليسرى واترك فراغًا بين إبهام اليمنى وسبّابتها كما في الرسم.',
      'Curl the fingers of your left hand with its back facing up. Hold your right hand over your left wrist, leaving a gap between the right thumb and index finger as shown.'),
    card('noon', 'time', 177, 'الظهر', 'Noon',
      'ارفع يدك اليسرى مفتوحة والأصابع إلى أعلى وراحتها نحو من أمامك. ضع أطراف أصابع اليمنى المتقاربة عند قاعدة راحة اليسرى.',
      'Hold your left hand open, fingers up and palm facing your partner. Place your right fingertips together at the base of your left palm.'),
    card('afternoon', 'time', 177, 'العصر', 'Afternoon',
      'ضع أطراف أصابع اليمنى عند قاعدة اليسرى كما في الرسم. أمِل أصابع اليسرى نحو الوسط، بحيث تكون يدك اليسرى مائلة فوق اليمنى.',
      'Place your right fingertips at the base of your left hand as shown. Angle the left fingers inwards so the left hand slants above the right.'),
    card('sunset', 'time', 177, 'المغرب', 'Sunset',
      'اجعل يدك اليسرى مفتوحة وشبه أفقيّة فوق اليمنى. وجّه أطراف أصابع اليدين نحو بعضهما، كما في الرسم.',
      'Hold your open left hand almost horizontal above your right. Point the fingertips of the two hands towards each other, as shown.'),
    card('isha', 'time', 177, 'العشاء', 'Isha (night prayer time)',
      'مدّ يدك اليسرى أفقيًا أمام صدرك وراحتها إلى أسفل. أبقِها ثابتة عند علامة ⊗. اجمع أطراف أصابع اليمنى إلى أعلى تحت اليسرى، وأنزل اليمنى من النقطة في اتجاه السهم.',
      'Hold your left hand flat in front of your chest, palm down. Keep it still at the ⊗ mark. Bring your right fingertips together pointing up below your left hand. Move the right hand down from the dot, following the arrow.'),
    card('black', 'colors', 227, 'أسود', 'Black',
      'قرّب قبضة يدك اليمنى من جانب الوجه وحرّكها حوله في دائرة باتجاه السهم.',
      'Bring your right fist beside your face and move it in a circle in the direction of the arrow.'),
    card('brown', 'colors', 227, 'بني', 'Brown',
      'ارفع سبّابة اليمنى بجانب الخد الأيمن وأبقِ الأصابع الأخرى مثنية. حرّك اليد صعودًا ونزولًا بين الخطّين القصيرين.',
      'Raise your right index finger beside your right cheek and keep the other fingers curled. Move your hand up and down between the two short lines.'),
    card('blue', 'colors', 227, 'أزرق', 'Blue',
      'اثنِ طرف سبّابة اليمنى قرب مستوى الشفتين، واطوِ باقي الأصابع. اتبع السهم من النقطة عند يسار فمك حتى الخطّ القصير عند يمينه.',
      'Curve the tip of your right index finger at lip level and fold the other fingers. Follow the arrow from the dot at the left side of your mouth to the short line on the right.'),
    card('red', 'colors', 228, 'أحمر', 'Red',
      'وجّه طرف سبّابة اليمنى نحو الشفتين. كرّر تقريب السبّابة من الشفتين وإبعادها قليلًا باتّباع السهم المتقطّع ذي الرأسين.',
      'Point the tip of your right index finger towards your lips. Move your index finger a little towards and away from your lips repeatedly, following the dashed double-headed arrow.'),
    card('white', 'colors', 228, 'أبيض', 'White',
      'افتح الإبهام والسبّابة من يدك اليمنى على جانبي الذقن، مع ثني باقي الأصابع.',
      'Spread the right thumb and index finger on either side of your chin and curl the other fingers.'),
    card('green', 'colors', 228, 'أخضر', 'Green',
      'مدّ السبّابة والوسطى من يدك اليمنى معًا بشكل أفقي تحت ذقنك، نحو يسارك. اثنِ باقي الأصابع.',
      'Extend your right index and middle fingers together horizontally beneath your chin, pointing towards your left. Curl the other fingers.'),
    card('yellow', 'colors', 228, 'أصفر', 'Yellow',
      'قرّب طرفي الإبهام والسبّابة من بعضهما بجانب الخد الأيمن، ثم افتح الفرجة بينهما كما في اللقطة الثانية.',
      'Bring the right thumb and index finger tips close together beside your right cheek. Then open the gap between them as shown in the second drawing.'),
    card('pink', 'colors', 227, 'وردي', 'Pink',
      'ضع أطراف أصابع يدك اليمنى على خدّك الأيمن والأصابع متقاربة. حرّك اليد في دائرة صغيرة باتجاه السهم.',
      'Put the fingertips of your right hand against your right cheek, keeping them close together. Move the hand in a small circle along the arrow.'),
    card('grey', 'colors', 227, 'رمادي', 'Grey',
      'ارفع سبّابة اليمنى ووسطاها وخنصرها. اثنِ البنصر تحت الإبهام. أبقِ اليد ثابتة وحرّك الخنصر وحده صعودًا ونزولًا عند علامة F.',
      'Raise your right index, middle and little fingers. Fold the ring finger under your thumb. Keep your hand still and move only the little finger up and down at the F mark.'),
    card('orange-colour', 'colors', 229, 'برتقالي', 'Orange',
      'ارفع يدك اليمنى قرب خدّك الأيمن، مع تفريق الأصابع وثنيها قليلًا. حرّك اليد ذهابًا وإيابًا على القوس المتقطّع.',
      'Hold your right hand beside your right cheek with the fingers spread and slightly curved. Move the hand back and forth along the dashed arc.'),
    card('silver', 'colors', 229, 'فضّي', 'Silver',
      'اثنِ أصابع يدك اليمنى واترك السبّابة أعلى اليد وطرفها منحنيًا. أبقِ اليد ثابتة وحرّك السبّابة وحدها صعودًا ونزولًا عند علامة F.',
      'Curl the fingers of your right hand, leaving the index finger above the hand with its tip bent. Keep the hand still and move only the index finger up and down at the F mark.'),
    card('purple', 'colors', 227, 'بنفسجي', 'Purple',
      'ضع طرفَي السبّابة والوسطى من يدك اليمنى عند خدّك الأيمن قرب الأنف. في اللقطة الثانية اجعل ساعدك أقرب إلى الأفقي، مع بقاء الطرفين عند الخدّ.',
      'Place the tips of your right index and middle fingers at your right cheek near your nose. In panel 2, bring your forearm closer to horizontal, keeping the two fingertips at your cheek.'),
  ];

  function sleeve(start, elbow, wrist) {
    const line = `M${start} Q${elbow} ${wrist}`;
    return `<path d="${line}" fill="none" stroke="${palette.ink}" stroke-width="26" stroke-linecap="round"/>
      <path d="${line}" fill="none" stroke="${palette.shirt}" stroke-width="21" stroke-linecap="round"/>`;
  }

  function body(x) {
    return `<g transform="translate(${x} 0)" stroke="${palette.ink}" stroke-width="2.8" stroke-linejoin="round">
      <path d="M-47 211v-59q0-21 21-29l15-4h22l15 4q21 8 21 29v59z" fill="${palette.shirt}"/>
      <path d="M-11 105v16q11 12 22 0v-16z" fill="${palette.ears}"/>
      <path d="M14 158h16v11q-8 7-16 0z" fill="#fee099"/>
      <path d="M-30 171v37m62-30v30" fill="none" stroke="${palette.seam}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }

  function face(x, mode = 'front') {
    const features = mode === 'side' ? `
      <path d="M28 19q4 16-7 28l-12 7q-2 16-18 16l-12-4-5-12-9-3q-4-2 0-6l8-9 1-15q4-23 28-22 20 1 24 20z" fill="${palette.skin}"/>
      <path d="M29 31q-18-4-18-18-15 9-38 11-6-16 9-25Q8-28 26-1q11 9 3 32z" fill="${palette.hair}"/>
      <path d="M-23 34q5-4 10 0m-15 25q4 2 8 0M7 37q11-8 11 3 0 7-9 9" fill="none" stroke-linecap="round"/>
      <circle cx="-18" cy="40" r="2.5" fill="${palette.ink}" stroke="none"/>` : `
      <path d="M-29 30q-13-9-12 3 0 12 14 14m56-17q13-9 12 3 0 12-14 14" fill="${palette.ears}"/>
      <path d="M-28 25q0-34 28-34t28 34v16q0 27-28 31-28-4-28-31z" fill="${palette.skin}"/>
      <path d="M-29 29q-7-16 3-30 11-17 31-15 14-2 22 8 11 10 3 33-7-3-9-14-12 8-28 2-8 10-22 16z" fill="${palette.hair}"/>
      <path d="M-18 34q4-3 9-1m19 0q4-2 9 1m-19 7-2 8h4m-9 8q7 5 14 0" fill="none" stroke-linecap="round"/>
      <circle cx="-13" cy="39" r="2.3" fill="${palette.ink}" stroke="none"/><circle cx="14" cy="39" r="2.3" fill="${palette.ink}" stroke="none"/>`;
    return `<g transform="translate(${x} 42)" stroke="${palette.ink}" stroke-width="2.35" stroke-linejoin="round">${features}</g>`;
  }

  const poses = {
    openRing: ['M-9 6L-13-11Q-16-18-22-24L-32-35Q-35-40-31-43t8 2l11 11-6-23q-1-6 4-7t7 5l7 21v-27q0-6 5-6t6 7l2 21q4-13 14-11 12 2 11 14 0 10-9 14 0 10-6 16L9 6z M25-43q-5 1-5 6 0 6 5 7 6 0 7-6 0-6-7-7z', 'M-12-28q6 3 10 9m7-15q0 8 5 11'],
    foldedRing: ['M-10 6l-5-16-9-25q-2-6 3-8 5-2 7 4l7 14q1-6 7-5l2-23q1-6 6-5 5 1 4 7l-1 25 5-27q1-6 6-5 5 1 4 7l-4 33q0 13-9 18L9 6z', 'M-7-25q3 2 8 9m8-5 7 5m-6 10q-4-5-11-6l-5-3q-4-4 0-7 4-3 9 1l8 5'],
    curvedSpread: ['M-8 7l-6-13q-8-6-11-15l-4-12q-1-6 4-7 5-1 7 5l4 11 1-18q1-6 6-6 5 1 4 7l-1 17 6-18q2-5 7-4 5 2 3 7L8-22l8-12q3-5 8-2 4 3 0 8l-8 14 9-6q5-3 8 1 3 5-2 8l-11 8q-4 6-11 8v4z', 'M-10-21q8 3 13 12m0-16q7 2 8 7'],
    closePair: ['M-9 6l-4-15q-10-11-5-22 2-4 7-4 1-4 6-6l4-12q4-7 10-5 4 2 3 6 4-3 7 0 2 2 0 7l-6 18q5-3 8 1 3 4-1 10l-6 9-4 13z', 'M-11-34l4 6m2-11 5 8m10-21-6 17m-13 18q7 3 15-4'],
    palmFist: ['M-11 6l-5-13q-10-7-10-15 1-6 7-5 0-8 7-8 4-1 7 4 5-6 12-3 3 1 4 5 7-4 12 1 4 5 0 13-3 9-12 13l-3 8z', 'M-18-25l6 7m7-12 4 9m11-6 3 8m-24 7q10 5 20 0'],
    chinPinch: ['M-10 6l-4-14q-6-8-5-18 0-4 5-5 1-5 6-6l8 1 9-13q3-4 7-2 4 2 2 6l-4 12 4-5q5-4 8-1 3 4-1 9l-7 9q0 12-7 17l-4 10z', 'M-12-29l8 4m-3-11 7 4m13-1q-4 9-12 10'],
    point: ['M-8 3l-3-14q-2-10 2-15l4-6 2-22q1-5 5-5 4 0 4 5l-1 23q7-3 9 4 7-2 9 5 6 0 6 7 0 10-8 14l-6 5z', 'M7-28l3 7m5-4 3 8m5-3 1 6'],
    bentPoint: ['M-9 5l-4-17q-5-14-4-26 1-11 9-18l9-6q5-3 8 1 3 4-2 7l-7 5q-5 4-5 12l-1 8 7-4q5-3 8 2 5-1 8 5 6 0 7 7 2 9-6 16l-5 8z', 'M-9-43q3-1 7 0m8 14 3 6m6-3 2 6m5-3 1 5m-29 7q7 3 14 0'],
    flat: ['M-9 3l-2-17-4-16q-1-5 3-6 3-1 5 3l2 9-2-25q0-5 4-5t4 4l1 21 1-23q0-4 4-4 4 0 4 4l-1 22 3-22q1-5 5-4 4 1 3 6l-2 21 3-13q1-5 5-4 4 1 3 6l-4 23q-2 12-11 16l-5 7z', 'M1-30l1 8m8-8v8m9-8-1 9'],
    thumbUpEdge: ['M5 8q-10 2-17 0l-16-5q-6-2-5-7 0-3 5-3l-5-3q-6-3-4-8 1-3 6-2l-3-4q-3-4 1-7 3-2 8 0l-1-2q-2-4 2-6 3-2 8 1l6 3-3-11q-2-8 4-10 6-1 9 7l5 14q9 5 11 13 3 12-3 22L9 8Z', 'M-27-7q9 3 18 1m-22-14q9 5 20 4m-14-15q7 5 15 6m10-10q4 6 4 12'],
    fist: ['M-8 6l-4-17q-2-11 4-17l7-6q6-4 10 1 5-3 9 1 5-2 9 3 5 0 6 7 1 13-8 20l-7 8z', 'M-1-27q6 1 8 6m3-10 4 9m5-8 4 9m-27 3q7 6 14 3'],
    thumb: ['M-9 6l-3-16q-3-11 2-19 4-6 9-5 4-4 9-1 5-3 10 1l4-15q2-6 7-4 5 2 4 8l-3 22q-2 14-12 22l-3 7z', 'M-3-28l1 7m9-9 2 8m8-8 2 8m-26 4q7 4 14 3'],
    shaka: ['M-7 6l-7-16-10-14-5-12q-2-6 3-8 5-2 8 4l6 12 7-8q4-4 9 0 5-4 10 0 5-2 9 4l9-12q4-5 8-2 4 3 1 8l-9 20-14 17-2 6z', 'M-8-26q2 4 7 6m3-13q1 6 5 10m7-10q1 5 5 9m-25 6q8 8 17 10'],
    uprightThumbLittle: ['M-8 6l-4-14q-8-6-11-15l-4-24q-1-5 3-6 5-1 6 5l4 17 4-6q5-6 11-2 4-6 10-1 6-4 11 0l1-12q1-6 6-5 5 1 4 7l-1 20q-1 14-12 21l-5 10z', 'M-10-33q2 7 8 7m4-12q2 6 8 6m4-10q2 6 7 6m-29 16q8 8 16 7'],
    split: ['M-9 6l-4-17-11-10q-4-4-1-8 3-4 8-2l9 7 9-31q2-5 7-4 5 1 3 7l-7 25q8-4 12 3 7-2 10 5 5 1 4 8-1 10-11 15l-5 4z', 'M-4-19q6-5 13-7m5 3 4 8m6-5 2 7'],
    pinch: ['M-8 6l-4-16q-3-11 3-20l10-12q4-3 10-2l10 3q5 3 4 7-2 4-7 2l-8-2-5 6 11 3q9 3 7 10-2 6-9 5l-5 10-1 6z', 'M8-15q-1-8 4-10m-12 7q1-7 6-11'],
    hook: ['M-9 6l-3-18q-2-10 3-18l7-12 13-11q4-4 8 0 3 4-1 8l-10 8-5 10 13-5q5-2 8 3 2 4-2 8l-7 5-1 11-4 11z', 'M3-22q3-5 9-6m-14 17 9-4'],
  };

  function hand(type, x, y, angle = 0, mirror = false, scale = 1, width = 1) {
    const [outline, creases] = poses[type];
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${(mirror ? -scale : scale) * width} ${scale})">
      <path d="${outline}" fill="${palette.skin}"${type === 'openRing' ? ' fill-rule="evenodd"' : ''} stroke="${palette.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="${creases}" fill="none" stroke="${palette.detail}" stroke-width="1.65" stroke-linecap="round"/>
    </g>`;
  }

  function head(x, y, tilt, color = palette.motion) {
    return `<path d="M-11-6 0 0l-11 6" transform="translate(${x} ${y}) rotate(${tilt})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function move(path, x, y, tilt, repeat = false) {
    return `<path d="${path}" fill="none" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round"${repeat ? ' stroke-dasharray="4 4"' : ''}/>${head(x, y, tilt)}`;
  }

  function stationary(x, y) {
    return `<g transform="translate(${x} ${y})" stroke="${palette.steady}" stroke-width="2">
      <circle r="8" fill="#f7f4fb"/><path d="m-3.5-3.5 7 7m0-7-7 7"/>
    </g>`;
  }

  function distance(far) {
    const wrist = far ? 72 : 122;
    const start = far ? 151 : 156;
    return `${body(209)}${face(201, 'side')}${sleeve('184 139', far ? '147 162' : '153 180', `${wrist} 151`)}
      ${hand('thumbUpEdge', wrist, 151, -7, false, .83)}${sleeve('228 140', '243 183', '189 157')}${hand('fist', 190, 157, -65, true, .68)}
      ${stationary(194, 170)}${move(`M${start} 139 H${wrist + 13}`, wrist + 13, 139, 180)}`;
  }

  function aboveBelow(above) {
    const x = above ? 190 : 151;
    const right = above ? [111, 121] : [109, 160];
    const left = above ? [162, 160] : [161, 127];
    return `${body(x)}${face(x, above ? 'side' : 'front')}
      ${sleeve(`${x - 33} 139`, `${x - 54} 184`, right.join(' '))}${hand('flat', ...right, above ? 82 : 102, false, .68, .57)}
      ${sleeve(`${x + 31} 146`, `${x + 52} 180`, left.join(' '))}${hand('flat', ...left, -82, true, .68, .57)}
      ${above ? stationary(left[0] + 13, left[1] + 13) : ''}`;
  }

  function beside() {
    return `${body(151)}${face(151)}${sleeve('118 139', '97 163', '112 145')}${sleeve('184 139', '206 163', '175 145')}
      ${hand('flat', 111, 145, 178, false, .66)}${hand('flat', 175, 145, 187, true, .66)}
      ${stationary(175, 152)}${move('M126 162h31', 157, 162, 0)}`;
  }

  function around() {
    return `${body(153)}${face(153)}${sleeve('115 139', '94 138', '111 129')}${hand('point', 110, 128, 162, false, .77)}
      ${sleeve('187 143', '208 192', '170 187')}${hand('thumb', 170, 184, -8, true, .72)}${stationary(173, 193)}
      ${move('M179 144c39 6 37 36-3 39-44 5-55-22-33-37h11', 154, 146, 0)}`;
  }

  function frontBack(inFront) {
    const rightX = inFront ? 109 : 145;
    const leftX = inFront ? 157 : 112;
    return `${body(207)}${face(199, 'side')}
      ${sleeve('181 139', '153 187', `${rightX} 147`)}${hand('flat', rightX, 147, -16, false, .89, inFront ? .51 : .76)}
      ${sleeve('227 143', '197 184', `${leftX} 151`)}${hand('fist', leftX, 151, -29, true, .77)}
      ${stationary(leftX + 4, 151)}`;
  }

  function insideOutside(inside) {
    const rightX = inside ? 124 : 103;
    const leftX = inside ? 203 : 220;
    return `${body(151)}${face(151)}
      ${sleeve('183 142', '232 177', `${leftX} 138`)}${hand('flat', leftX, 138, -82, true, .79, .65)}
      ${sleeve('118 138', '84 165', `${rightX} 150`)}${hand('flat', rightX, 150, 105, false, .84, .78)}
      ${stationary(leftX + 7, 151)}
      ${inside ? move('M151 177l38 5', 189, 182, 7) : move('M171 179h-33', 138, 179, 180)}`;
  }

  function directionSide(left) {
    const pose = `${body(205)}${face(199, 'side')}
      ${sleeve('174 139', '157 183', '111 162')}${hand('fist', 110, 162, -75, false, .78)}
      ${sleeve('233 142', '222 195', '146 166')}${hand('flat', 147, 166, -73, true, .74, .7)}
      ${stationary(95, 155)}`;
    return left ? `<g transform="translate(300 0) scale(-1 1)">${pose}</g>` : pose;
  }

  function house() {
    return `${body(150)}${face(150)}
      ${sleeve('115 147', '89 174', '107 152')}${hand('fist', 107, 150, -8, false, .81)}
      ${sleeve('183 147', '210 177', '177 151')}${hand('flat', 177, 149, 18, true, .91, .57)}
      ${stationary(180, 153)}${move('M126 129h34', 160, 129, 0)}`;
  }

  function window() {
    return `${body(150)}${face(150)}
      ${sleeve('115 145', '75 175', '84 155')}${hand('flat', 84, 153, -6, false, .91)}
      ${sleeve('185 145', '225 175', '216 155')}${hand('flat', 216, 153, 6, true, .91)}
      ${move('M137 140H82', 82, 140, 180)}${move('M163 140h55', 218, 140, 0)}
      <circle cx="137" cy="140" r="4" fill="${palette.motion}"/><circle cx="163" cy="140" r="4" fill="${palette.motion}"/>`;
  }

  function door() {
    return `${body(150)}${face(150)}
      ${sleeve('184 145', '205 192', '177 170')}${hand('fist', 175, 170, -45, true, 1)}
      ${sleeve('116 145', '86 179', '122 165')}${hand('flat', 124, 163, 11, false, 1.1)}
      ${stationary(175, 148)}${move('M110 117q-8 18 17 39', 127, 156, 43)}
      <path d="M121 165l14-7" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round"/>`;
  }

  function key() {
    return `${body(180)}${face(175, 'side')}${sleeve('142 146', '124 186', '103 171')}
      ${hand('fist', 103, 171, -83, false, .83)}
      ${move('M106 153C103 122 53 118 53 157', 53, 157, 90)}
      <path d="M42 166h22" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round"/>`;
  }

  function between() {
    return `${body(150)}${face(150)}
      ${sleeve('186 141', '206 193', '174 184')}${hand('uprightThumbLittle', 174, 182, 0, false, .90)}
      ${sleeve('115 143', '89 177', '119 135')}${hand('fist', 119, 135, 104, false, .86)}`;
  }

  function restroom() {
    return `${body(178)}${face(178)}${sleeve('142 144', '80 177', '99 132')}
      ${hand('openRing', 99, 131, -8, false, .95)}`;
  }

  function room() {
    return `${body(150)}${face(150)}
      ${sleeve('117 144', '84 170', '89 180')}${hand('fist', 89, 179, 5, false, .85)}
      ${sleeve('183 144', '216 170', '211 180')}${hand('fist', 211, 179, -5, true, .85)}
      <path d="M142 131H90v33m68-33h52v33" fill="none" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="142" cy="131" r="4" fill="${palette.motion}"/><circle cx="158" cy="131" r="4" fill="${palette.motion}"/>`;
  }

  function chair() {
    return `${body(150)}${face(150)}
      ${sleeve('183 143', '212 188', '188 161')}${hand('flat', 188, 161, 14, true, .9)}
      ${sleeve('119 145', '83 195', '140 166')}${hand('flat', 140, 166, 76, false, .78, .61)}`;
  }

  function pillow() {
    return `${body(161)}<g transform="rotate(-16 161 94)">${face(161)}</g>
      ${sleeve('120 147', '88 198', '91 151')}${hand('flat', 91, 151, -35, false, .9, .64)}
      ${sleeve('194 144', '187 201', '133 120')}${hand('flat', 133, 120, -35, true, .88, .64)}`;
  }

  function today() {
    return `${body(164)}${face(164)}${sleeve('127 139', '90 162', '91 128')}${hand('shaka', 91, 128, -2, false, .83)}
      ${move('M89 96v57', 89, 153, 90)}`;
  }

  function dayOffset(tomorrow) {
    return `${body(179)}${face(178, 'side')}${sleeve('146 142', '88 175', '95 143')}${hand('thumb', 95, 143, 6, false, .8)}
      ${tomorrow ? move('M125 96q-15-12-42-6', 83, 90, 166) : move('M93 86q13-9 36 3', 129, 89, 15)}`;
  }

  function week() {
    return `${body(153)}${face(153)}
      ${sleeve('188 139', '204 176', '161 137')}${hand('fist', 161, 137, -53, true, .73)}
      ${sleeve('115 140', '92 183', '121 166')}${hand('point', 121, 165, 75, false, .73)}
      ${stationary(160, 132)}${move('M201 178l-30-21', 171, 157, -145)}`;
  }

  function saturday() {
    return `${body(156)}${face(156)}${sleeve('119 141', '73 166', '93 125')}
      ${hand('point', 93, 125, 56, false, .83)}`;
  }

  function sunday() {
    return `${body(150)}${face(150)}${sleeve('113 140', '80 199', '113 172')}
      ${hand('closePair', 113, 172, 69, false, .92)}`;
  }

  function monday() {
    return `${body(151)}${face(151)}${sleeve('113 140', '107 190', '139 109')}
      ${hand('flat', 139, 109, 18, false, .87, .44)}`;
  }

  function tuesday() {
    return `${body(150)}${face(150)}${sleeve('113 140', '81 200', '126 175')}
      ${hand('point', 126, 175, 65, true, .91)}`;
  }

  function wednesday() {
    return `${body(150)}${face(150)}
      ${sleeve('113 140', '84 179', '101 189')}${hand('palmFist', 101, 189, -18, false, .82)}
      ${sleeve('187 140', '216 179', '199 189')}${hand('palmFist', 199, 189, 18, true, .82)}`;
  }

  function thursday() {
    return `${body(179)}${face(172, 'side')}${sleeve('144 142', '89 169', '103 113')}
      ${hand('point', 103, 113, 53, false, .82)}`;
  }

  function friday() {
    return `${body(151)}${face(151)}${sleeve('116 141', '92 175', '133 151')}
      ${hand('chinPinch', 133, 151, 10, false, .79)}`;
  }

  function clockTime() {
    return `${body(150)}${face(150)}
      ${sleeve('186 140', '212 182', '145 177')}${hand('fist', 145, 177, -82, true, .84)}
      ${sleeve('114 140', '81 173', '101 150')}${hand('bentPoint', 100, 150, 111, false, .84)}`;
  }

  function second() {
    return `${body(150)}${face(150)}
      ${sleeve('188 143', '216 172', '173 169')}${hand('fist', 173, 170, -122, true, .91)}
      ${sleeve('111 143', '83 198', '116 167')}${hand('hook', 115, 167, 66, false, .91)}`;
  }

  function timeOfDay(leftAngle) {
    return `${body(150)}${face(150)}
      ${sleeve('116 144', '91 201', '133 171')}${hand('flat', 133, 170, 69, false, .94, .55)}
      ${sleeve('186 144', '214 192', '182 153')}${hand('flat', 182, 153, leftAngle, false, .95, leftAngle === 0 ? 1 : .55)}`;
  }

  function isha() {
    return `${body(150)}${face(150)}
      ${sleeve('186 144', '218 188', '185 134')}${hand('flat', 185, 134, -88, true, .97, .51)}
      ${sleeve('116 144', '98 207', '135 198')}
      <path d="M126 198Q122 190 129 184L143 173Q146 170 148 173Q152 171 153 176Q159 176 158 183Q159 191 151 196L140 202Z"
        fill="${palette.skin}" stroke="${palette.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M136 190Q144 183 148 175M143 191Q150 185 153 178"
        fill="none" stroke="${palette.detail}" stroke-width="1.65" stroke-linecap="round"/>
      ${stationary(207, 154)}
      <circle cx="147" cy="141" r="3.4" fill="${palette.motion}"/>
      ${move('M147 141V167', 147, 169, 90)}`;
  }

  function timeByMouth(isYear) {
    const wrist = isYear ? 91 : 123;
    return `${body(187)}${face(181, 'side')}${sleeve('150 142', '104 199', `${wrist} 153`)}
      ${hand('bentPoint', wrist, 153, 12, false, .86)}
      ${isYear ? `${move('M149 101l-36 7', 113, 108, 169)}<circle cx="149" cy="101" r="3.4" fill="${palette.motion}"/>` : ''}`;
  }

  function black() {
    return `${body(158)}${face(158)}${sleeve('118 140', '79 167', '87 133')}${hand('fist', 86, 131, -14, false, .76)}
      ${move('M110 103C92 79 105 37 146 33c74-7 83 80 9 81', 155, 114, 178)}`;
  }

  function brown() {
    return `${body(171)}${face(169)}${sleeve('134 145', '94 175', '119 142')}${hand('point', 119, 142, 4, true, .77)}
      ${move('M101 83v45', 101, 128, 90, true)}${head(101, 83, -90)}
      <path d="M93 79h16m-16 53h16" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round"/>`;
  }

  function red() {
    return `${body(186)}${face(181, 'side')}${sleeve('145 143', '107 184', '118 133')}${hand('point', 117, 134, 30, false, .72)}
      ${move('M91 96h47', 138, 96, 0, true)}${head(91, 96, 180)}`;
  }

  function blue() {
    return `${body(161)}${face(161)}${sleeve('119 140', '93 176', '125 144')}
      ${hand('bentPoint', 125, 146, 12, false, .76, 1)}
      ${move('M181 101h-38', 143, 101, 180)}<circle cx="181" cy="101" r="3.4" fill="${palette.motion}"/>
      <path d="M139 94v14" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round"/>`;
  }

  function white() {
    return `${body(151)}${face(151)}${sleeve('115 143', '105 174', '145 147')}${hand('split', 144, 147, 26, false, .88)}`;
  }

  function green() {
    return `${body(151)}${face(151)}${sleeve('115 145', '91 150', '117 119')}${hand('closePair', 117, 119, 74, false, .83)}`;
  }

  function purple() {
    const frame = (shift, wristX, wristY, angle) => `<g transform="translate(${shift} 45) scale(.64)">
      ${body(110)}${face(110)}
      ${sleeve('74 143', '40 153', `${wristX} ${wristY}`)}
      ${hand('closePair', wristX, wristY, angle, false, .87)}
    </g>`;
    return `${frame(15, 57, 128, 39)}${frame(155, 43, 113, 63)}
      <circle cx="71" cy="32" r="13" fill="#e0ecde"/><circle cx="211" cy="32" r="13" fill="#e0ecde"/>
      <text x="71" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${palette.ink}">1</text>
      <text x="211" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${palette.ink}">2</text>`;
  }

  function yellow() {
    const frame = (shift, pose) => `<g transform="translate(${shift} 45) scale(.64)">${body(92)}${face(91)}
      ${sleeve('54 144', '21 171', '38 132')}${hand(pose, 39, 132, 13, false, .95)}</g>`;
    return `${frame(21, 'pinch')}${frame(161, 'hook')}
      <circle cx="71" cy="32" r="13" fill="#e0ecde"/><circle cx="211" cy="32" r="13" fill="#e0ecde"/>
      <g fill="${palette.ink}" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif" font-weight="700"><text x="71" y="37">1</text><text x="211" y="37">2</text></g>
      ${move('M124 128h32', 156, 128, 0)}`;
  }

  function pink() {
    return `${body(165)}${face(165)}${sleeve('127 142', '85 172', '108 134')}
      ${hand('flat', 108, 134, 39, true, .91)}
      ${move('M126 94a21 18 0 1 1-20 13', 106, 107, -66)}`;
  }

  function fingerMotion(x, y) {
    return `<path transform="translate(${x} ${y})" d="M0 0v28m-4-21 4-7 4 7m-8 14 4 7 4-7"
      fill="none" stroke="${palette.motion}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="${x - 15}" y="${y + 8}" fill="${palette.ink}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700">F</text>`;
  }

  function grey() {
    return `${body(174)}${face(174)}${sleeve('137 140', '79 179', '101 133')}
      ${hand('foldedRing', 101, 133, 8, false, .96)}${fingerMotion(70, 82)}`;
  }

  function orange() {
    return `${body(174)}${face(174)}${sleeve('137 142', '82 176', '99 134')}
      ${hand('curvedSpread', 99, 134, 15, false, .96)}
      ${move('M65 109q33 48 69-1', 134, 108, -55, true)}${head(65, 109, -114)}`;
  }

  function silver() {
    return `${body(174)}${face(174)}${sleeve('137 140', '79 179', '99 137')}
      ${hand('bentPoint', 99, 137, 0, false, .92)}${fingerMotion(74, 77)}`;
  }

  const scenes = {
    near: () => distance(false), far: () => distance(true), above: () => aboveBelow(true), below: () => aboveBelow(false),
    'in-front': () => frontBack(true), behind: () => frontBack(false),
    inside: () => insideOutside(true), outside: () => insideOutside(false),
    'right-side': () => directionSide(false), 'left-side': () => directionSide(true), house, window, restroom, room, chair, pillow, door, key, between,
    beside, around, today, tomorrow: () => dayOffset(true), yesterday: () => dayOffset(false), week,
    saturday, sunday, monday, tuesday, wednesday, thursday, friday,
    'clock-time': clockTime, minute: () => timeByMouth(false), year: () => timeByMouth(true), 'time-second': second,
    noon: () => timeOfDay(0), afternoon: () => timeOfDay(-49), sunset: () => timeOfDay(-84), isha,
    black, brown, blue, red, white, green, yellow, pink, grey, 'orange-colour': orange, silver, purple,
  };

  function render(id) {
    if (!Object.hasOwn(scenes, id)) return '';
    return `<svg class="sign-kids-community-art" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">
      <rect x="2" y="2" width="296" height="216" rx="22" fill="#f4f0fb" stroke="#d3c5e9" stroke-width="2"/>
      <circle cx="42" cy="38" r="14" fill="#ffdb85"/><circle cx="270" cy="60" r="7" fill="#96cdc0"/>
      <path d="M26 173h21m-10-10v20m223-153h20m-10-10v20" fill="none" stroke="#c1addc" stroke-width="2.5" stroke-linecap="round"/>
      ${scenes[id]()}
    </svg>`;
  }

  return { items, render };
})();
