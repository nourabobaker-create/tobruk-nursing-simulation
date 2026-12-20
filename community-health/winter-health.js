/* Bilingual winter-health guide; publication dates are recorded separately in the update feed. */
(() => {
  'use strict';
  const R = window.COMMUNITY_V2;
  const english = window.CommunityEnglishText ||= {};
  const pair = (ar, en) => {
    english[ar] = en;
    return ar;
  };
  const who = 'winterColdWHO2026';
  const nhs = 'hypothermiaNHS';
  const cdc = 'hypothermiaCDC2026';
  const id = 'cold-weather-hypothermia';

  Object.assign(R.sources, {
    [who]: ['WHO', pair('حماية الصحة في الشتاء داخل المنزل وخارجه، 30 نوفمبر 2026', 'Protecting health in winter indoors and outdoors, 30 November 2026'), 'https://www.who.int/japan/news/detail/30-11-2026-how-to-safeguard-your-health-during-winter---indoors-and-outdoors'],
    [nhs]: ['NHS', pair('انخفاض حرارة الجسم: العلامات والتصرف الأولي', 'Hypothermia: signs and immediate action'), 'https://www.nhs.uk/conditions/hypothermia/'],
    [cdc]: ['CDC', pair('الوقاية من انخفاض حرارة الجسم، 25 أغسطس 2026', 'Preventing hypothermia, 25 August 2026'), 'https://www.cdc.gov/winter-weather/prevention/']
  });

  R.extra.push({
    id,
    cat: 'environment',
    alsoCats: ['aid'],
    title: pair('البرد وانخفاض حرارة الجسم: دفّئ بأمان واطلب المساعدة', 'Cold weather and hypothermia: warm safely and seek help'),
    audience: pair('الأسر والأطفال وكبار السن ومقدمو الرعاية', 'Families, children, older adults and caregivers'),
    hook: pair('الارتعاش مع التشوش أو الكلام المتثاقل ليس بردًا عاديًا؛ قد يكون طارئًا.', 'Shivering with confusion or slurred speech is not ordinary cold; it may be an emergency.'),
    emergencyFirst: true,
    emergencyNotice: pair(
      'إذا اشتبهتم بانخفاض حرارة الجسم، انقلوا الشخص إلى مكان دافئ ومحمي واطلبوا تقييمًا طبيًا عاجلًا، ورتّبوا نقلًا آمنًا إلى الحوادث والطوارئ بمركز طبرق الطبي. لا تؤخروا المساعدة بحثًا عن قراءة ميزان الحرارة، ولا تجعلوا المصاب يقود بنفسه.',
      'If you suspect hypothermia, move the person into a warm, sheltered place, seek urgent medical assessment and arrange safe transport to the emergency department at Tobruk Medical Center. Do not delay help while looking for a thermometer, and do not let the affected person drive.'
    ),
    about: pair(
      'انخفاض حرارة الجسم هبوط خطير في حرارة الجسم، وقد يحدث بعد البقاء في البرد أو البلل أو السقوط في ماء بارد، وأحيانًا داخل منزل بارد. الرضع وكبار السن وذوو الأمراض المزمنة أو محدودية الحركة أكثر عرضة.',
      'Hypothermia is a dangerous fall in body temperature. It can follow prolonged cold exposure, wet clothing or immersion in cold water, and can also happen inside a cold home. Babies, older adults and people with chronic illness or limited mobility are at greater risk.'
    ),
    symptoms: [
      pair('ارتعاش مستمر، جلد بارد أو شاحب، تعب شديد، نعاس أو تشوش، كلام متثاقل، بطء التنفس أو ضعف التناسق والحركة.', 'Persistent shivering, cold or pale skin, extreme tiredness, drowsiness or confusion, slurred speech, slow breathing, or poor coordination.'),
      pair('قد يكون الرضيع باردًا عند اللمس، رخوًا أو هادئًا ونعسانًا على غير المعتاد، ويرفض الرضاعة. لا تنتظروا الارتعاش عند الرضيع.', 'A baby may feel cold, be floppy, unusually quiet or sleepy, and refuse feeds. Do not wait for a baby to shiver.')
    ],
    actions: [
      pair('انقلوا الشخص برفق إلى الداخل أو إلى مكان محمي، وانزعوا الملابس المبتلة واستبدلوها بطبقات جافة. غطّوا الجسم والرأس ببطانية أو منشفة جافة.', 'Move the person gently indoors or into shelter. Remove wet clothing and replace it with dry layers. Cover the body and head with a blanket or dry towel.'),
      pair('ابقوا معه وتحدثوا إليه. يمكن إعطاء شراب دافئ غير كحولي وطعام سكري فقط إذا كان يقظًا تمامًا وقادرًا على البلع؛ لا تعطوا فاقد الوعي شيئًا بالفم.', 'Stay with the person and keep talking to them. Give a warm non-alcoholic drink and sugary food only if they are fully awake and can swallow; give nothing by mouth to an unconscious person.'),
      pair('إذا كان لا يستجيب ولا يتنفس طبيعيًا في مكان آمن، ابدأوا الإنعاش واطلبوا من شخص آخر ترتيب المساعدة العاجلة.', 'If the person is unresponsive and not breathing normally in a safe place, start CPR and ask someone else to arrange urgent help.')
    ],
    prevention: [
      pair('ارتدوا طبقات جافة وغطوا الرأس واليدين والقدمين، وقللوا البقاء الطويل في البرد. غيّروا الملابس والجوارب المبتلة سريعًا، وخذوا فترات راحة في مكان دافئ.', 'Wear dry layers and cover the head, hands and feet. Limit prolonged cold exposure, change wet clothes and socks promptly, and take breaks in a warm place.'),
      pair('تفقدوا الرضع وكبار السن ومن يعيش وحده أو لديه مرض مزمن خلال الليالي الباردة. اجعلوا الغرفة دافئة بقدر آمن وممكن، مع تهوية مناسبة وتدفئة لا تنتج دخانًا أو غازات داخلية.', 'Check babies, older adults, people living alone and those with chronic conditions during cold nights. Keep rooms safely and adequately warm, with suitable ventilation and heating that does not create indoor smoke or fumes.'),
      pair('إذا استُخدم ميزان حرارة للغرفة، تشير نصيحة WHO للبيئات المعتدلة والأبرد إلى 18°م على الأقل كمرجع متوازن، وقد يحتاج الرضع وكبار السن وبعض المرضى إلى دفء أكبر. لا تستخدموا فرن الطبخ أو الفحم أو جهازًا غير مخصص للتدفئة.', 'If a room thermometer is used, WHO advice for temperate and colder settings cites at least 18°C as a balanced reference, while babies, older adults and some people with illness may need more warmth. Do not use a cooking oven, charcoal or equipment not designed for heating.')
    ],
    treatment: pair('يحتاج الاشتباه بانخفاض حرارة الجسم إلى تقييم وعلاج في المستشفى. قد يراقب الفريق القلب والتنفس ويستخدم وسائل تدفئة وسوائل دافئة بحسب الشدة.', 'Suspected hypothermia needs hospital assessment and treatment. The team may monitor the heart and breathing and use warming measures and warmed fluids according to severity.'),
    avoid: pair('لا تضع المصاب في حمام ساخن، ولا تستخدم قربة ماء ساخن أو مصباح تدفئة مباشرًا، ولا تفرك الذراعين أو الساقين، ولا تعطِ الكحول. التسخين الشديد والمفاجئ قد يضر.', 'Do not put the person in a hot bath, use a hot-water bottle or direct heat lamp, rub the arms or legs, or give alcohol. Sudden intense heating can cause harm.'),
    warning: pair('الاشتباه بانخفاض حرارة الجسم طارئ، خصوصًا مع التشوش أو النعاس الشديد أو بطء التنفس أو فقد الوعي، أو إذا كان المصاب رضيعًا. اطلبوا المساعدة الطبية العاجلة حتى لو بدأ يبدو أفضل بعد التدفئة الأولية.', 'Suspected hypothermia is an emergency, especially with confusion, marked drowsiness, slow breathing or unconsciousness, or when the affected person is a baby. Seek urgent medical help even if the person begins to look better after initial warming.'),
    scene: pair('عاد رجل مسن بملابس مبتلة وكان يرتعش ويتكلم ببطء. نقلته الأسرة إلى غرفة دافئة، نزعت الملابس المبتلة وغطته بطبقات جافة، وبقيت معه ورتبت نقله العاجل دون حمام ساخن أو تدليك.', 'An older man returns in wet clothing, shivering and speaking slowly. His family moves him into a warm room, removes the wet clothes, covers him with dry layers, stays with him and arranges urgent transport without a hot bath or massage.'),
    question: [
      pair('شخص بارد ومرتبك وملابسه مبتلة. ما التصرف الأول الأنسب؟', 'A person is cold and confused in wet clothes. What is the best first action?'),
      [
        pair('حمام شديد السخونة', 'A very hot bath'),
        pair('مكان محمي وملابس جافة وطلب مساعدة عاجلة', 'Shelter, dry clothing and urgent help'),
        pair('تدليك الذراعين والساقين بقوة', 'Rub the arms and legs vigorously')
      ],
      1
    ],
    learningSections: [{
      title: pair('قبل ليلة باردة', 'Before a cold night'),
      body: pair('تفقدوا وسيلة التدفئة والتهوية، وجهزوا طبقات وبطانيات جافة، واتفقوا من سيتواصل مع كبير السن أو من يعيش وحده. راجعوا أيضًا دليل أول أكسيد الكربون إذا كانت التدفئة تعتمد على الوقود.', 'Check heating and ventilation, prepare dry layers and blankets, and agree who will contact an older person or someone living alone. Also read the carbon monoxide guide if heating uses fuel.'),
      sources: [who, cdc]
    }],
    art: 'air',
    tags: ['environment', 'home', 'family', 'child', 'older'],
    related: ['carbon-monoxide-home', 'home-accident-safety', 'clean-air', 'adult-cpr'],
    sourceChecked: '2026-12-20',
    sources: [who, nhs, cdc],
    sectionSources: {
      about: [who, nhs, cdc], symptoms: [who, nhs, cdc], actions: [nhs, cdc],
      prevention: [who, cdc], treatment: [nhs], avoid: [nhs, cdc],
      warning: [nhs, cdc], scene: [nhs]
    }
  });

  R.searchAliases[id] = 'برد البرد شتاء الشتاء انخفاض حرارة الجسم هيبوثيرميا ارتعاش رجفة ملابس مبتلة تدفئة كبار السن رضيع hypothermia cold weather winter shivering';
  R.healthHubs.find(hub => hub.key === 'accidents')?.ids.unshift(id);
  for (const relatedId of ['carbon-monoxide-home', 'home-accident-safety', 'clean-air']) {
    const topic = R.extra.find(article => article.id === relatedId);
    if (topic) (topic.related ||= []).unshift(id);
  }
})();
