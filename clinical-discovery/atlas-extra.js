/* Atlas 0.2: chapter definitions, source links and recognition equipment. */
window.ATLAS_CATS={
 tools:['Clinical tools','الأدوات التمريضية','forceps','Identify common bedside and procedure tools.','تعرّف إلى أدوات السرير والإجراءات الشائعة.'],
 devices:['Medical devices','الأجهزة الطبية','monitor','Recognise displays, connections and uses.','تعرّف إلى الأجهزة وشاشاتها واستخداماتها.'],
 mobility:['Moving & transferring','تحريك المريض ونقله','wheelchair','Transfer aids, mobility and handling safety.','وسائل الحركة والنقل وسلامة التعامل.'],
 dressings:['Dressings','الضمادات','foam','Materials, purposes and what differs.','المواد والاستخدامات والفروق بينها.'],
 wounds:['Wound recognition','التعرّف إلى الجروح','incision','Illustrated appearances and observations.','رسوم توضيحية وملاحظات تساعد على الفهم.'],
 medicines:['Medicines & forms','الأدوية وأشكالها','vial','Purposes, handling and documentation.','الأغراض والتعامل والتوثيق.'],
 charts:['Charts & records','السجلات والنماذج','chart','Realistic examples with field explanations.','أمثلة واقعية مع شرح حقولها.'],
 handover:['Nurse-to-nurse handover','تسليم الشفت واستلامه','handover','Worked reports across different settings.','أمثلة تسليم واستلام في أقسام مختلفة.'],
 boards:['Boards & notes','السبورات والملاحظات','board','Bedside, tasks, instructions and your notes.','سبورة السرير والمهام والتعليمات وملاحظاتك.'],
 emergency:['Emergency nursing','تمريض الطوارئ','crash-cart','Triage, assessment and emergency equipment.','الفرز والتقييم وتجهيزات الطوارئ.'],
 intensive:['Intensive care','العناية المشددة','ventilator','The ICU bed space, devices and daily care.','سرير العناية وأجهزته والعناية اليومية.'],
 cardiac:['Cardiac care','العناية بالقلب','heart-monitor','Monitoring, cardiac observations and recovery.','المراقبة والملاحظات القلبية والتعافي.'],
 firstaid:['First aid','الإسعافات الأولية','firstaid','Adult first responses; not paediatric algorithms.','الاستجابة الأولى للبالغين؛ ليست مسارات الأطفال.'],
 homecare:['Home & residential care','التمريض المنزلي ودور الرعاية','home','Visits, carers and continuity of care.','الزيارات ومقدمو الرعاية واستمراريتها.'],
 hospice:['Hospice & palliative care','الرعاية التلطيفية · Hospice','comfort','Comfort, dignity and support for the family.','الراحة والكرامة ودعم المريض وأسرته.']
};
Object.assign(window.ATLAS_SOURCES,{
 cauti:['CDC · Urinary catheter and drainage safety','https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html'],
 ngSafety:['HSSIB · Nasogastric tube placement safety','https://www.hssib.org.uk/patient-safety-investigations/placement-of-nasogastric-tubes/investigation-report/'],
 handling:['HSE · Moving and handling equipment','https://www.hse.gov.uk/healthservices/moving-handling/moving-handling-equipment.htm'],
 handlingRisk:['HSE · Individual moving and handling assessment','https://www.hse.gov.uk/healthservices/moving-handling/manage-the-risk.htm'],
 lifting:['FDA · Patient lift and sling safety','https://www.fda.gov/medical-devices/general-hospital-devices-and-supplies/patient-lifts'],
 movingHome:['NHS · Moving and handling someone safely','https://www.nhs.uk/social-care-and-support/practical-tips-if-you-care-for-someone/how-to-move-lift-and-handle-someone-else/'],
 handlingRCN:['Royal College of Nursing · Moving and handling','https://www.rcn.org.uk/Get-Help/RCN-advice/moving-and-handling'],
 bedside:['AHRQ · Nurse bedside shift report','https://www.ahrq.gov/patient-safety/patients-families/engagingfamilies/strategy3/index.html'],
 communication:['AHRQ · Communicating to improve quality','https://www.ahrq.gov/patient-safety/patients-families/engagingfamilies/strategy2/index.html'],
 residential:['AHRQ · Communicating a change in a resident’s condition','https://www.ahrq.gov/patient-safety/settings/long-term-care/resource/facilities/ltc/mod2sess2.html'],
 emergencyWHO:['WHO · Emergency Care Toolkit','https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/emergency-care-toolkit'],
 bec:['WHO–ICRC · Basic Emergency Care','https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/bec'],
 abcde:['Resuscitation Council UK · ABCDE approach','https://www.resus.org.uk/library/abcde-approach'],
 icu:['NHS · Intensive care','https://www.nhs.uk/tests-and-treatments/intensive-care/'],
 icuFamily:['Chelsea and Westminster Hospital · ICU guide','https://www.chelwest.nhs.uk/your-visit/patient-leaflets/icu/intensive-care-unit-icu-information-for-family-and-friends'],
 icuTech:['Mid Cheshire Hospitals · Critical care equipment','https://www.mcht.nhs.uk/our-services/critical-care/technology-and-equipment'],
 icuBundle:['SCCM · ICU Liberation A–F bundle','https://sccm.org/clinical-resources/iculiberation-home/abcdef-bundles'],
 icuUpdates:['SCCM · Adult and paediatric critical care resources','https://sccm.org/clinical-resources/iculiberation-home'],
 ccu:['Royal Cornwall Hospitals · Coronary Care Unit','https://royalcornwallhospitals.nhs.uk/wards/coronary-care-unit/'],
 telemetry:['Chelsea and Westminster Hospital · Cardiac monitoring','https://www.chelwest.nhs.uk/your-visit/patient-leaflets/medicine-services/cardiac-monitoring'],
 cath:['East Kent Hospitals · Cardiac catheterisation','https://leaflets.ekhuft.nhs.uk/cardiac-catheterisation/html/'],
 rehabilitation:['NHS · Cardiac recovery and rehabilitation','https://www.nhs.uk/conditions/coronary-heart-disease/recovery/'],
 firstaid2025:['Resuscitation Council UK · First aid guidelines 2025','https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines'],
 bls2025:['Resuscitation Council UK · Adult basic life support 2025','https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines'],
 choking:['American Red Cross · Choking first aid','https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking'],
 bleeding:['American Red Cross · Life-threatening external bleeding','https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external'],
 burns:['NHS · Burns and scalds','https://www.nhs.uk/conditions/burns-and-scalds/'],
 seizure:['American Red Cross · Seizures','https://www.redcross.org/take-a-class/resources/learn-first-aid/seizures'],
 stroke:['NHS · Stroke symptoms','https://www.nhs.uk/conditions/stroke/symptoms/'],
 anaphylaxis:['NHS · Anaphylaxis','https://www.nhs.uk/conditions/anaphylaxis/'],
 poisoning:['NHS · Poisoning','https://www.nhs.uk/conditions/poisoning/'],
 homePlan:['NICE · Person-centred home care planning','https://www.nice.org.uk/guidance/qs123/chapter/quality-statement-1-person-centred-planning'],
 homeNICE:['NICE · Home care for older people','https://www.nice.org.uk/guidance/ng21'],
 lone:['HSE · Managing the risks of lone working','https://www.hse.gov.uk/lone-working/employer/manage-the-risks-of-working-alone.htm'],
 ipc:['CDC · Core infection prevention in all care settings','https://www.cdc.gov/infection-control/hcp/core-practices/index.html'],
 palliative:['WHO · Palliative care','https://www.who.int/news-room/fact-sheets/detail/palliative-care'],
 hospice:['NHS · Hospice care','https://www.nhs.uk/tests-and-treatments/end-of-life-care/where-you-can-have-care/hospice-care/'],
 hospiceHome:['NHS · End of life care at home','https://www.nhs.uk/tests-and-treatments/end-of-life-care/where-you-can-have-care/care-at-home/'],
 dying:['NICE · Care of dying adults in the last days of life','https://www.nice.org.uk/guidance/ng31/chapter/recommendations'],
 hydration:['NICE · Hydration in the last days of life','https://www.nice.org.uk/guidance/qs144/chapter/quality-statement-4-hydration'],
 compassionate:['Marie Curie · Professional end of life care guidance','https://www.mariecurie.org.uk/professionals/palliative-care-knowledge-zone/national-guidelines-end-of-life']
});
window.ATLAS_EXTRA=[];
window.atlasAdd=(id,cat,title,art,about,use,notice,parts,refs,extra={})=>window.ATLAS_EXTRA.push({id,cat,title,art,about,use,notice,parts,refs,...extra});
const add=window.atlasAdd;
add('iv-cannula','tools','Peripheral IV cannula|القنية الوريدية الطرفية','cannula','A short flexible catheter placed into a peripheral vein.|قسطرة قصيرة مرنة توضع داخل وريد طرفي.','Provides access for prescribed fluids or medicines.|توفر وصولًا لإعطاء السوائل أو الأدوية الموصوفة.','The introducer needle is removed after placement; the flexible catheter remains. Colour does not replace reading the size. Pain, swelling and leakage need assessment.|تُزال إبرة الإدخال وتبقى القسطرة المرنة. لا يغني اللون عن قراءة المقاس. يحتاج الألم والتورم والتسرّب إلى تقييم.','Hub · flexible catheter · optional wings/port|وصلة · قسطرة مرنة · أجنحة/منفذ حسب النوع',['iv']);
add('venous-tourniquet','tools','Venepuncture tourniquet|رباط سحب الدم','tourniquet','A temporary band used during suitable vein-access procedures.|رباط مؤقت يستخدم في إجراءات الوصول الوريدي المناسبة.','Makes superficial veins easier to identify for a trained practitioner.|يساعد الممارس المدرّب على التعرف إلى الأوردة السطحية.','This is NOT the haemorrhage-control tourniquet used for life-threatening bleeding. Release and remove according to the procedure; do not leave it forgotten.|ليس هو عاصبة إيقاف النزف المهدد للحياة. يُرخى ويُزال وفق الإجراء؛ ولا يُترك منسيًا.','Band · buckle or release|رباط · مشبك أو وسيلة تحرير',['iv']);
add('giving-set','tools','IV giving set|طقم التسريب الوريدي','giving-set','Tubing connecting a compatible fluid container to the intended IV system.|أنبوب يصل عبوة سائل متوافقة بالنظام الوريدي المقصود.','Carries the prescribed infusion; some sets are designed for pumps or particular fluids.|ينقل التسريب الموصوف؛ وتخصص بعض الأطقم للمضخات أو لسوائل معينة.','Check set type, sterility, connections and pump compatibility. Drop factors differ: do not assume every drop equals the same volume.|تحقق من النوع والتعقيم والوصلات والتوافق مع المضخة. تختلف عوامل التقطير؛ فلا تفترض تساوي حجم كل قطرة.','Spike · drip chamber · tubing · clamp · connector|سن توصيل · حجرة تقطير · أنبوب · مشبك · وصلة',['iv']);
add('stopcock','tools','Three-way stopcock|محبس ثلاثي الاتجاهات','stopcock','A connector with a control handle and three ports.|وصلة لها مقبض تحكم وثلاثة منافذ.','Controls connections in an appropriate infusion system.|للتحكم في الاتصالات ضمن نظام تسريب مناسب.','Trace the line and read markings; do not guess flow direction. Unused ports require the approved closure. Manipulation can introduce air or contamination.|تتبّع الخط واقرأ العلامات ولا تخمّن اتجاه الجريان. تُغلق المنافذ غير المستخدمة بالطريقة المعتمدة. قد يسبب العبث دخول هواء أو تلوث.','Ports · handle · markings|منافذ · مقبض · علامات',['iv','ipc']);
add('kidney-dish','tools','Kidney dish|طبق كلوي','kidney-dish','A curved, kidney-shaped tray; reusable or disposable versions exist.|وعاء مقوّس بشكل الكلية، منه القابل لإعادة الاستخدام ومنه أحادي الاستخدام.','Holds suitable small items or collected material during a procedure.|لحمل أدوات صغيرة مناسبة أو مواد تجمع أثناء الإجراء.','A tray is not sterile simply because it is metal. Keep clean and contaminated workflows separate; it is not a sharps container.|لا يكون الوعاء معقمًا لمجرد أنه معدني. افصل النظيف عن الملوث؛ وهو ليس حاوية أدوات حادة.','Curved rim · basin|حافة مقوسة · حوض',['sterile','ipc']);
add('specimen-pot','tools','Specimen container|وعاء العينة','specimen-pot','A container chosen for a particular laboratory sample.|عبوة تختار بحسب نوع العينة المخبرية.','Contains and transports the correctly identified specimen.|لحفظ العينة الصحيحة التعريف ونقلها.','Check test, container and preservative requirements. Label according to policy at collection, never by bed number alone; use the correct transport packaging.|تحقق من الفحص والوعاء ومتطلبات المادة الحافظة. عرّف العينة وقت جمعها وفق السياسة، لا برقم السرير وحده؛ واستخدم تغليف النقل المناسب.','Lid · label area · container|غطاء · موضع الملصق · وعاء',['doc','ipc']);
add('urine-bag','tools','Urinary drainage bag|كيس تصريف البول','urine-bag','A graduated collection bag connected to the intended urinary drainage system.|كيس جمع مدرّج يتصل بنظام تصريف البول المقصود.','Collects urine and helps measure output over a recorded interval.|لجمع البول والمساعدة في قياس الخارج خلال فترة مسجلة.','Keep the bag below bladder level and off the floor; avoid kinks and unnecessary disconnections. A bag reading without a time interval is incomplete information.|يبقى أسفل مستوى المثانة وبعيدًا عن الأرض؛ وتُتجنب الالتواءات والفصل غير الضروري. القراءة دون فترة زمنية معلومة غير مكتملة.','Inlet tubing · graduated bag · outlet|أنبوب دخول · كيس مدرّج · مخرج',['cauti']);
add('urinary-catheter','tools','Indwelling urinary catheter|قسطرة بولية مستقرة','catheter','A tube draining the bladder; common designs include a retention balloon.|أنبوب يصرف المثانة؛ ومن أنواعه الشائعة ما يحتوي بالون تثبيت.','Used for an appropriate assessed indication, not simply for convenience.|يستخدم لداعٍ مناسب بعد التقييم، لا لمجرد تسهيل العمل.','Insertion and balloon handling require training and the correct product instructions. Review ongoing need, comfort and drainage; never pull against an inflated balloon.|يتطلب الإدخال والتعامل مع البالون تدريبًا وتعليمات المنتج. تُراجع الحاجة والراحة والتصريف؛ ولا تُسحب ضد بالون منتفخ.','Drainage lumen · balloon channel · connector|قناة تصريف · قناة بالون · وصلة',['cauti','device']);
add('feeding-tube','tools','Enteral feeding tube|أنبوب تغذية معوية','feeding-tube','A tube intended for delivery to the digestive tract, not a vein.|أنبوب مخصص للجهاز الهضمي وليس للوريد.','Provides prescribed enteral feeding, fluid or suitable medication via the approved route.|لإعطاء التغذية أو السوائل أو الدواء المناسب بالطريق المعوي المصرح.','Correct placement must be confirmed by the approved method before use. Do not use air-auscultation alone to confirm a nasogastric tube or connect enteral equipment to an IV line.|يجب التحقق من الموضع بالطريقة المعتمدة قبل الاستخدام. لا تعتمد على سماع الهواء وحده لتأكيد الأنبوب الأنفي المعدي، ولا توصله بخط وريدي.','Tube markings · enteral connector · fixation|علامات الأنبوب · وصلة معوية · تثبيت',['ngSafety']);
add('yankauer','tools','Yankauer suction tip|رأس شفط يانكاور','yankauer','A rigid suction tip usually recognised by its curved shape and enlarged end.|رأس شفط صلب، غالبًا مقوّس وذو نهاية متسعة.','Removes accessible oral secretions during appropriately supervised care.|لإزالة إفرازات فموية يمكن الوصول إليها أثناء العناية المناسبة.','It differs from a flexible suction catheter. Depth, suction and duration follow training and local policy; avoid traumatic or blind insertion.|يختلف عن قسطرة الشفط المرنة. يتبع العمق والضغط والمدة التدريب والسياسة؛ ويُتجنب الإدخال الرضّي أو الأعمى.','Tip · handle · suction connection|رأس · مقبض · وصلة شفط',['bec','device']);
add('haemostat','tools','Haemostatic forceps|ملقط مرقئ','clamp','A ring-handled instrument with a locking mechanism and jaws.|أداة بحلقات للأصابع وآلية قفل وفكّين.','Clamps appropriate tissue or material in a trained procedure.|يمسك أو يغلق نسيجًا أو مادة مناسبة ضمن إجراء مدرّب عليه.','Not a universal clamp for every tube: clamping the wrong line can cause harm. Tip shape, teeth and length vary.|ليس مشبكًا عامًا لكل أنبوب؛ فقد يضر إغلاق الخط الخطأ. تختلف الأطراف والأسنان والأطوال.','Finger rings · ratchet · jaws|حلقات · مسنن قفل · فكّان',['sterile']);
add('needle-holder','tools','Needle holder|ماسك إبرة الخياطة','needle-holder','A locking instrument with short, firm jaws designed for a suture needle.|أداة مقفلة ذات فكّين قصيرين متينين لإمساك إبرة الخياطة.','Controls a suture needle in a trained suturing procedure.|للتحكم بإبرة الخياطة أثناء إجراء مدرّب عليه.','It can resemble a haemostat but has a different working tip. Identify instruments before preparing a tray; sharps precautions still apply.|قد يشبه الملقط المرقئ لكن طرفه العامل مختلف. تعرّف إلى الأدوات قبل تجهيز الصينية؛ وتظل احتياطات الأدوات الحادة لازمة.','Short jaws · hinge · locking handles|فكّان قصيران · مفصل · مقبضان مقفلان',['sterile']);
add('wheelchair','mobility','Wheelchair|كرسي متحرك','wheelchair','A wheeled seat supporting mobility for an appropriately assessed person.|مقعد ذو عجلات يساعد شخصًا قُيّمت احتياجاته على الحركة.','Seated transport and independent or assisted movement.|للنقل جلوسًا والحركة الذاتية أو بالمساعدة.','Match size and support to the person. For transfers follow the brake and footplate instructions; footplates are not steps to stand on.|يلائم المقاس والدعم احتياجات الشخص. اتبع تعليمات الفرامل ومسندي القدم أثناء الانتقال؛ فالمسندان ليسا درجتين للوقوف.','Brakes · seat · armrests · footplates|فرامل · مقعد · مسندا ذراع · مسندا قدم',['handling','movingHome']);
add('stretcher','mobility','Stretcher / trolley|نقالة بعجلات','stretcher','A mobile surface for transporting a person lying down.|سطح متحرك لنقل الشخص مستلقيًا.','Transport between care areas with the assessed staff and equipment.|للنقل بين مناطق الرعاية بالفريق والتجهيزات المحددة بالتقييم.','Check capacity, securing arrangements, brakes, rails and route. Protect lines and drains; handing over equipment is part of handing over the patient.|افحص الحمولة ووسائل التأمين والفرامل والحواجز والمسار. احمِ الخطوط والمصارف؛ وتسليم التجهيزات جزء من تسليم المريض.','Mattress · rails · wheels · brakes|مرتبة · حواجز · عجلات · فرامل',['handlingRisk']);
add('slide-sheet','mobility','Slide sheet|ملاءة انزلاق','slide-sheet','A low-friction handling aid, sometimes used as a pair of layers.|وسيلة منخفضة الاحتكاك، وقد تستخدم بطبقتين.','Helps reposition a person without dragging skin across the bed.|تساعد على تغيير وضع الشخص دون جر جلده على السرير.','It is not a lifting sling. Use the assessed method and number of helpers; remove or retain only as the product and care plan specify.|ليست حمالة رفع. اتبع الطريقة وعدد المساعدين المحددين؛ وتُزال أو تترك فقط وفق تعليمات المنتج والخطة.','Low-friction layers · edge or handles by model|طبقات منخفضة الاحتكاك · حواف أو مقابض حسب النوع',['handling','handlingRCN']);
add('transfer-board','mobility','Transfer board|لوح انتقال','transfer-board','A rigid or semi-rigid bridge for a specified transfer task.|جسر صلب أو شبه صلب لمهمة انتقال محددة.','Assists selected lateral or seated transfers using an appropriate board type.|يساعد في انتقالات جانبية أو جلوسية مختارة بالنوع المناسب.','Seated and full-length lateral boards differ. Assess the gap, support surfaces, capacity and ability to assist; never improvise a bridge from furniture.|يختلف لوح الجلوس عن اللوح الجانبي الطويل. قيّم الفجوة والسطحين والحمولة وقدرة الشخص على المساعدة؛ ولا ترتجل جسرًا من الأثاث.','Board surface · ends · handholds if fitted|سطح اللوح · طرفان · فتحات إمساك إن وجدت',['handling','movingHome']);
add('patient-hoist','mobility','Patient hoist|رافعة المريض','hoist','A powered or manual lifting device used with compatible supports.|جهاز رفع كهربائي أو يدوي يعمل بوسائل دعم متوافقة.','Transfers a person when the assessment identifies a hoist as appropriate.|ينقل الشخص عندما يحدد التقييم ملاءمة الرافعة.','Training, weight limits and the approved sling combination are essential. Brake use differs by hoist; never assume all lifting equipment is operated alike.|يلزم التدريب وحدود الوزن وتوافق الحمالة المعتمد. تختلف تعليمات الفرامل؛ فلا تفترض تشابه تشغيل كل معدات الرفع.','Base · mast · boom · spreader bar · controls|قاعدة · عمود · ذراع · عارضة تعليق · تحكم',['lifting']);
add('patient-sling','mobility','Hoist sling|حمالة الرافعة','sling','A fabric support shaped for a particular patient, task and lift.|دعامة نسيجية مصممة لشخص ومهمة ورافعة محددة.','Supports the body during an assessed assisted transfer.|تدعم الجسم أثناء الانتقال بالمساعدة وفق التقييم.','No sling fits every hoist. Check approved compatibility, size, seams and attachment points; do not use a damaged sling.|لا تناسب الحمالة كل رافعة. تحقق من التوافق والمقاس والخياطة ونقاط التعليق؛ ولا تستخدم التالفة.','Body panel · leg supports · loops or clips|لوحة دعم الجسم · دعم الساقين · حلقات أو مشابك',['lifting']);
add('standing-aid','mobility','Standing transfer aid|وسيلة مساعدة على الوقوف','standing-aid','An aid for selected people who can participate in the required standing movement.|وسيلة لأشخاص مختارين يستطيعون المشاركة في حركة الوقوف المطلوبة.','Assists an assessed sit-to-stand or short transfer.|تساعد في النهوض من الجلوس أو الانتقال القصير بعد التقييم.','Not suitable for everyone unable to walk. Weight-bearing ability, cognition, symptoms and device criteria must be assessed before use.|لا تناسب كل من يتعذر عليه المشي. تُقيّم القدرة على تحمل الوزن والإدراك والأعراض وشروط الجهاز قبل الاستخدام.','Foot base · knee support · hand grips|قاعدة قدمين · دعم الركبتين · مقابض',['handlingRisk','handling']);
add('transfer-belt','mobility','Transfer / gait belt|حزام المساعدة على الانتقال','transfer-belt','A belt providing an approved handhold during selected assisted movement.|حزام يوفر موضع إمساك مناسبًا خلال حركات مختارة بالمساعدة.','Supports guidance and balance when individually indicated.|للمساعدة في التوجيه والتوازن عندما يناسب الشخص.','Not a lifting strap and not a restraint. Check suitability around wounds, tubes and abdominal conditions; do not hoist someone by the belt.|ليس حزام رفع ولا وسيلة تقييد. تحقق من الملاءمة مع الجروح والأنابيب وحالات البطن؛ ولا ترفع الشخص به.','Belt · buckle · designated grips|حزام · مشبك · مقابض مخصصة',['handlingRisk','handlingRCN']);
window.ATLAS_SOURCES.walkingFrameSafety = [
  'Worcestershire Acute Hospitals NHS Trust · Safety information for patients using a walking aid',
  'https://www.worcsacute.nhs.uk/leaflets/safety-information-for-patients-using-a-walking-aid/'
];
add(
  'walking-frame', 'mobility', 'Walking frame|إطار مساعدة على المشي', 'walking-frame-pair',
  'Two frames stand in the skills lab. Their handgrips look alike. Which frame has front wheels? Trace all four legs down to the floor before choosing.|في معمل المهارات إطاران للمشي تتشابه مقابضهما. أيّ إطار له عجلتان أماميتان؟ تتبّع أرجل كل إطار حتى الأرض قبل الإجابة.',
  'A walking frame provides support during walking. The clinician assesses which type and height suit the person. When standing from a chair, follow the technique taught by the clinical team.|يوفّر الإطار دعمًا أثناء المشي. يقيّم المختص نوع الإطار وارتفاعه المناسبين للشخص. وعند النهوض من الكرسي، تُتّبع الطريقة التي يعلّمها الفريق السريري.',
  'A has a rubber tip on each of its four legs. On B, the two legs joined by the front crossbar end in wheels. The two rear legs still have rubber tips. In a practice handover, describe B as a front-wheeled walking frame.|ينتهي كلٌّ من أرجل الإطار A الأربع بطرف مطاطي. في الإطار B تنتهي الرجلان اللتان يصل بينهما العارض الأمامي بعجلتين، بينما للرجلين الخلفيتين طرفان مطاطيان. عند التسليم في المعمل يمكنك وصف B بأنه إطار مشي بعجلتين أماميتين.',
  'A · Non-wheeled frame. B · Front-wheeled frame. Ferrule means the rubber tip at the foot of a leg. If a tip is split or a handle is loose, set the frame aside and tell your supervisor.|A · إطار دون عجلات. B · إطار بعجلتين أماميتين. كلمة ferrule تعني الطرف المطاطي أسفل الرجل. إذا وجدتَ طرفًا مشقوقًا أو مقبضًا مرتخيًا، فضع الإطار جانبًا وأبلغ مشرفك.',
  ['walkingFrameSafety'], {checked: '30 Dec 2026|30 ديسمبر 2026', related: ['single-point-cane']}
);
add('profiling-bed','mobility','Adjustable profiling bed|سرير قابل لتعديل الوضع والارتفاع','adjustable-bed','A bed with adjustable height and sections.|سرير يمكن تعديل ارتفاعه وأجزاء سطحه.','Supports positioning, comfort and safer access for care.|يساعد على تغيير الوضع والراحة والوصول الآمن أثناء العناية.','Keep controls and lines safe. Rails require individual assessment; they are not a universal fall-prevention solution and can create entrapment risk.|احمِ وحدات التحكم والخطوط. تحتاج الحواجز تقييمًا فرديًا؛ فهي ليست حلًا عامًا لمنع السقوط وقد تسبب خطر الانحشار.','Height control · backrest · knee section · brakes|تحكم الارتفاع · مسند ظهر · جزء الركبتين · فرامل',['handling','handlingRisk']);

window.ATLAS_SOURCES.peakFlowNHS = ['NHS · Peak flow test', 'https://www.nhs.uk/tests-and-treatments/peak-flow-test/'];
add(
  'peak-flow-meter', 'devices', 'Peak flow meter|مقياس ذروة جريان الزفير', 'peak-flow-meter',
  'Find the mouthpiece, then follow the numbered scale to the sliding pointer. This handheld meter measures the fastest flow of air during a forceful exhalation.|ابحث عن قطعة الفم، ثم تتبّع التدريج المرقّم حتى تصل إلى المؤشر المنزلق. يقيس هذا الجهاز المحمول أعلى معدل لتدفّق الهواء أثناء الزفير بقوة.',
  'Peak expiratory flow (PEF) is recorded in litres per minute (L/min). People with asthma may use a series of readings to monitor changes over time.|تُسجَّل ذروة جريان الزفير باللتر في الدقيقة (L/min). وقد يستخدم المصابون بالربو سلسلة من القراءات لمتابعة التغيّر بمرور الوقت.',
  'Fictional example: three valid blows give 380, 400 and 390 L/min. Record 400 L/min, the highest of the three. The drawing shows the pointer after the second blow. A single score has to be interpreted in the context of the person’s usual readings.|مثال افتراضي: أعطت ثلاث نفخات صحيحة 380 ثم 400 ثم 390 لترًا/دقيقة. سجّل 400 لتر/دقيقة، فهي أعلى القراءات الثلاث. يبيّن الرسم موضع المؤشر بعد النفخة الثانية. تُفسَّر القراءة في ضوء قراءات الشخص المعتادة.',
  'Mouthpiece at the narrow end · numbered scale · triangular pointer resting at 400 L/min. An inhaler delivers medicine, while this meter measures airflow.|قطعة الفم عند الطرف الضيق · تدريج مرقّم · مؤشر مثلث عند 400 لتر/دقيقة. يوصل جهاز الاستنشاق الدواء، أما هذا المقياس فيقيس تدفّق الهواء.',
  ['peakFlowNHS'], {checked: '7 Dec 2026|7 ديسمبر 2026', related: ['inhaler']}
);

window.ATLAS_SOURCES.incentiveSpirometryMSK = [
  'Memorial Sloan Kettering Cancer Center · How to use your incentive spirometer',
  'https://www.mskcc.org/cancer-care/patient-education/how-use-your-incentive-spirometer'
];
add(
  'volume-incentive-spirometer', 'devices',
  'Volume-oriented incentive spirometer|مقياس التنفس التحفيزي الحجمي', 'volume-incentive-spirometer',
  'Follow the tube from the mouthpiece to the upright chamber. During a slow, deep breath in, the piston rises along a scale marked in millilitres (mL).|تتبّع الأنبوب من قطعة الفم إلى الحجرة القائمة. عند أخذ شهيق بطيء وعميق يرتفع المكبس على طول تدريج بالملليلتر (مل).',
  'The device gives visual feedback during deep-breathing exercises, for example during recovery after surgery. The main scale shows the volume of air breathed in. The smaller side indicator gives feedback on the speed of inhalation.|يساعد الجهاز الشخص على متابعة شهيقه بصريًا أثناء تمارين التنفس العميق، مثل التمارين خلال التعافي بعد الجراحة. يُظهر التدريج الرئيسي حجم الهواء المستنشَق، ويبيّن المؤشر الجانبي الصغير سرعة الشهيق.',
  'In the fictional example, which volume did the person reach? Follow the top edge of the green piston to the scale: 1000 mL. The orange triangular marker points to a practice goal of 1500 mL. The achieved volume for this breath is 1000 mL.|في المثال الافتراضي، ما الحجم الذي بلغه الشخص؟ تتبّع الحافة العليا للمكبس الأخضر حتى التدريج فتجد 1000 مل. تشير العلامة البرتقالية المثلثة إلى هدف التمرين في هذا المثال وهو 1500 مل. إذن الحجم الذي تحقق في هذا الشهيق هو 1000 مل.',
  'Recognise the piston, adjustable marker and flow indicator. Compare the two devices by direction and unit: this spirometer shows inhaled volume in mL. A peak flow meter shows peak expiratory flow in L/min.|تعرّف إلى المكبس والعلامة القابلة للضبط ومؤشر التدفّق. وللتمييز بين الجهازين، لاحظ اتجاه النفس ووحدة القياس. يعرض هذا المقياس حجم الشهيق بالملليلتر، ويعرض مقياس ذروة جريان الزفير أقصى تدفّق أثناء الزفير باللتر في الدقيقة.',
  ['incentiveSpirometryMSK', 'peakFlowNHS'],
  {checked: '12 Dec 2026|12 ديسمبر 2026', related: ['peak-flow-meter']}
);

window.ATLAS_SOURCES.medicineCupAAP = [
  'American Academy of Pediatrics · How to Use Liquid Medicines for Children',
  'https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Using-Liquid-Medicines.aspx'
];
add(
  'graduated-medicine-cup', 'tools', 'Graduated oral medicine cup|كوب قياس الدواء الفموي المدرّج', 'graduated-medicine-cup',
  'Look for the mL symbol and the scale on the side of the small cup. Which line meets the surface of the water in the drawing?|ابحث عن رمز الملليلتر (mL) والتدريج على جانب الكوب الصغير. أيّ خط يلتقي بسطح الماء في الرسم؟',
  'The cup measures a volume of liquid medicine for oral use. Match the measuring tool supplied with the medicine to the directions on its label. Set the cup on a flat surface to check the level.|يُستخدم الكوب لقياس حجم من دواء سائل يؤخذ عن طريق الفم. استخدم أداة القياس المرفقة بالدواء وتحقّق من وحدة القياس في تعليمات العبوة. ضع الكوب على سطح مستوٍ لتقرأ مستوى السائل.',
  'In this practice example, water reaches the short line halfway between 10 and 15 mL. Those labelled lines are 5 mL apart. Half the interval is 2.5 mL, so the cup contains 12.5 mL of water.|في هذا المثال التدريبي يصل الماء إلى الخط القصير في منتصف المسافة بين علامتَي 10 و15 مل. الفرق بينهما 5 مل، ونصف الفرق 2.5 مل. إذن يحتوي الكوب على 12.5 مل من الماء.',
  'Locate the numbered lines first, then count the spaces between them. This cup has two equal spaces between consecutive numbers. On a different cup, check its markings before reading the volume.|حدّد الخطوط المرقّمة أولًا، ثم عُدّ المسافات بينها. في الكوب المرسوم مسافتان متساويتان بين كل رقمين متتاليين. عند قراءة كوب آخر، تحقّق من تدريجه قبل تحديد الحجم.',
  ['medicineCupAAP'], {checked: '14 Dec 2026|14 ديسمبر 2026', related: ['oral-liquid']}
);

window.ATLAS_SOURCES.walkingStickWWL = [
  'Wrightington, Wigan and Leigh NHS Foundation Trust · Safety Guide to Walking Sticks (PDF)',
  'https://www.wwl.nhs.uk/media/.leaflets/6949295b01f208.07685346.pdf'
];
add(
  'single-point-cane', 'mobility', 'Single-point walking stick|عصا المشي ذات القاعدة المفردة', 'single-point-cane',
  'Follow the stick from its handgrip down the single shaft to the rubber tip that contacts the floor. The two circles show enlarged views of the underside of two tips. Which one shows wear?|تتبّع العصا من المقبض على امتداد العمود حتى الطرف المطاطي الذي يلامس الأرض. تُظهر الدائرتان السطح السفلي لطرفين مطاطيين بعد تكبيره. أيّهما تبدو عليه علامة تآكل؟',
  'A walking stick can help a person balance while walking. The clinician providing it assesses the support needed and fits its height to that person.|تساعد عصا المشي الشخص على حفظ توازنه أثناء المشي. يقيّم المختص الذي يوفّر العصا مقدار الدعم المطلوب ويضبط ارتفاعها بما يناسب الشخص.',
  'In this fictional equipment check, A has visible grooves. On B the tread has worn smooth, which can allow the stick to slip. In practice, tell your supervisor about B and arrange for the tip to be checked before the stick is used.|في تمرين الفحص الافتراضي تظهر أخاديد واضحة في الطرف A. أمّا الطرف B فتآكل نقشه وأصبح أملس، ما قد يسمح بانزلاق العصا. في التدريب العملي، أبلغ المشرف بما لاحظته في الطرف B ليُفحص قبل استخدام العصا.',
  'Handgrip · shaft · rubber tip (ferrule). Inspect the tip where it touches the floor. Also look along the shaft for cracks or splits.|مقبض اليد · عمود العصا · الطرف المطاطي (ferrule). تفحّص سطح الطرف الملامس للأرض، ثم افحص عمود العصا بحثًا عن شقوق أو تصدّعات.',
  ['walkingStickWWL'], {checked: '16 Dec 2026|16 ديسمبر 2026', related: ['walking-frame']}
);

add(
  'jp-bulb-drain', 'devices', 'Jackson-Pratt bulb drain|مصرف جاكسون–برات الجراحي', 'jp-bulb-drain',
  'Trace the flexible tube (1) to the soft collection bulb (2). The stopper (3) closes a separate opening on the bulb. Which part holds the fluid that appears in the drain record?|تتبّع الأنبوب المرن (1) حتى تصل إلى خزان التجميع اللّيّن (2). تُغلق السدادة (3) فتحةً أخرى في الخزان. أيّ جزء يجمع السائل الذي يظهر حجمه في سجل المصرف؟',
  'A Jackson-Pratt (JP) drain carries fluid from a surgical site through the tube into the bulb. The bulb is the collection chamber. When it is compressed and the stopper is in place, it provides gentle suction.|ينتقل السائل من موضع الجراحة عبر أنبوب مصرف جاكسون–برات (JP) إلى الخزان. والخزان هو حجرة تجميع السائل. وعندما يكون مضغوطًا وتكون السدادة في مكانها، يتولّد شفط لطيف.',
  'In a skills lab you see two bulbs, labelled A and B. The record says “B, 6 mL”. Trace the tube of the bulb labelled B and identify its collection chamber. The entry belongs to that drain alone. Open the linked record to see how each bulb’s readings are handed over.|في معمل المهارات خزانان يحملان الرمزين A وB. في السجل قيد «B، 6 مل». تتبّع أنبوب الخزان ذي الرمز B وحدّد حجرة التجميع فيه. يخصّ هذا القياس المصرف B وحده. افتح السجل المرتبط بالبطاقة لترى كيف تُبلَّغ قراءات كل مصرف عند تسليم المناوبة.',
  '1 · Flexible drainage tube. 2 · Compressible collection bulb. 3 · Stopper on the emptying port.|1 · أنبوب التصريف المرن. 2 · خزان تجميع قابل للضغط. 3 · سدادة فتحة التفريغ.',
  ['jpDrainMSK'], {checked: '20 Dec 2026|20 ديسمبر 2026', related: ['chart-surgical-drain-output']}
);

window.ATLAS_SOURCES.otoscopyMedline = [
  'MedlinePlus Medical Encyclopedia · Otoscopic exam of the ear',
  'https://medlineplus.gov/ency/imagepages/8991.htm'
];
add(
  'otoscope', 'tools', 'Otoscope|منظار الأذن', 'otoscope',
  'On a skills-lab tray, you see an instrument with a handle, a lighted head and a cone-shaped tip. Which end faces the ear, and where does the examiner look?|على صينية الأدوات في معمل المهارات أداة ذات مقبض ورأس مضيء وطرف مخروطي. أيّ طرف يتجه نحو الأذن، ومن أيّ جهة ينظر الفاحص؟',
  'An otoscope lets the examiner look at the ear canal and the eardrum (tympanic membrane). Light travels through the open tip to illuminate the area being viewed.|يُتيح منظار الأذن للفاحص رؤية القناة السمعية الخارجية وطبلة الأذن (الغشاء الطبلي). يمر الضوء عبر فتحة الطرف المخروطي ليضيء الموضع الذي ينظر إليه الفاحص.',
  'In the drawing, follow the cone (1) to its narrow opening. This end faces the ear. On the opposite side of the head is the viewing window (2), where the examiner looks. The handle (3) supports the head.|تتبّع المخروط (1) في الرسم حتى فتحته الضيّقة. هذا الطرف يتجه نحو الأذن. على الجانب المقابل من رأس المنظار توجد نافذة الرؤية (2) التي ينظر منها الفاحص. ويحمل المقبض (3) رأس المنظار.',
  '1 · Ear speculum (cone-shaped tip). 2 · Viewing window. 3 · Handle. The word speculum on this instrument refers to the cone alone.|1 · قمع الأذن (الطرف المخروطي). 2 · نافذة الرؤية. 3 · المقبض. تشير كلمة speculum في هذا الجهاز إلى القمع وحده.',
  ['otoscopyMedline'], {checked: '22 Dec 2026|22 ديسمبر 2026'}
);

window.ATLAS_SOURCES.spacerSussex = [
  'University Hospitals Sussex NHS Foundation Trust · Metered dose inhalers with an aerochamber spacer',
  'https://www.uhsussex.nhs.uk/resources/inhaler-technique-metered-dose-inhalers-with-aerochamber-spacer/'
];
add(
  'inhaler-spacer', 'devices', 'Inhaler spacer|حجرة المباعدة للبخّاخ', 'inhaler-spacer',
  'On a skills-lab tray, a pressurised metered-dose inhaler sits beside a hollow chamber. Both have a mouthpiece. When the two devices are paired, which mouthpiece faces the person?|على صينية الأدوات في معمل المهارات بخّاخ مضغوط محدّد الجرعة وبجواره حجرة مجوّفة. لكلٍّ منهما قطعة فم. عند توصيلهما، أيّ قطعة فم تتجه نحو الشخص؟',
  'A compatible metered-dose inhaler releases a spray into the spacer. The chamber holds the spray briefly so the person can breathe the medicine in through the mouthpiece at its far end.|يطلق البخّاخ محدّد الجرعة المتوافق رذاذ الدواء داخل حجرة المباعدة. تحتفظ الحجرة بالرذاذ فترة قصيرة ليتمكّن الشخص من استنشاقه عبر قطعة الفم في طرفها المقابل.',
  'Trace the route in the drawing. The inhaler mouthpiece (1) fits into the opening in the back of the spacer (2). The person breathes through the spacer mouthpiece (3). The gap in the drawing shows where the two pieces join.|تتبّع المسار في الرسم. تدخل قطعة فم البخّاخ (1) في فتحة التوصيل خلف حجرة المباعدة (2). ويستنشق الشخص الدواء عبر قطعة فم الحجرة (3). تظهر مسافة صغيرة في الرسم لتوضيح موضع اتصال القطعتين.',
  '1 · Inhaler mouthpiece. 2 · Inhaler port on the chamber. 3 · Spacer mouthpiece. Open the related inhaler card to identify the medicine canister.|1 · قطعة فم البخّاخ. 2 · فتحة توصيل البخّاخ بالحجرة. 3 · قطعة فم حجرة المباعدة. انتقل إلى بطاقة البخّاخ للتعرّف إلى عبوة الدواء.',
  ['spacerSussex'], {checked: '24 Dec 2026|24 ديسمبر 2026', related: ['inhaler']}
);

window.ATLAS_SOURCES.penlightOpenRN = [
  'Open RN · Nursing Skills, 2nd ed., 6.5 Assessing Cranial Nerves',
  'https://wtcs.pressbooks.pub/nursingskills/chapter/6-5-assessing-cranial-nerves/'
];
add(
  'exam-penlight', 'tools', 'Examination penlight|مصباح الفحص القلمي', 'exam-penlight',
  'On the skills-lab tray is a slim lamp with a pocket clip. Which end sends light towards the eye?|على صينية معمل المهارات مصباح رفيع مزوّد بمشبك جيب. من أيّ طرف يخرج الضوء نحو العين؟',
  'The nurse uses the penlight to observe how each pupil responds when light reaches one eye. The lamp supplies the light. The nurse observes and records the response.|يستخدم الممرّض المصباح لملاحظة استجابة كلّ حدقة عندما يضيء إحدى العينين. يوفّر المصباح الضوء، ويلاحظ الممرّض الاستجابة ويدوّنها.',
  'In a fictional demonstration the instructor illuminates the right eye. Both pupils become smaller. Constriction of the right pupil is the direct response. Constriction of the left pupil is the consensual response. Which response would be direct if the instructor illuminated the left eye instead? The left pupil’s constriction.|في عرض افتراضي أضاء المدرّب العين اليمنى فتضيّقت الحدقتان. تضيّق الحدقة اليمنى هو الاستجابة المباشرة، وتضيّق اليسرى هو الاستجابة التوافقية. لو أضاء المدرّب العين اليسرى، فأيّ استجابة تُسمّى مباشرة؟ تضيّق الحدقة اليسرى.',
  '1 · Lamp opening, where the light emerges. 2 · Barrel, held in the hand. 3 · Pocket clip. Follow the beam from the opening at 1.|1 · فتحة المصباح التي يخرج منها الضوء. 2 · جسم المصباح الذي تمسكه اليد. 3 · مشبك الجيب. تتبّع شعاع الضوء بدءًا من الفتحة عند الرقم 1.',
  ['penlightOpenRN'], {checked: '28 Dec 2026|28 ديسمبر 2026', related: ['chart-neuro']}
);

window.ATLAS_SOURCES.oralSyringeCW = [
  "Children’s Wisconsin · How to Read a Syringe",
  "https://childrenswi.org/teaching-sheet/ed-services/how-to-read-a-syringe"
];
add(
  'oral-syringe', 'tools', 'Oral measuring syringe|المحقنة الفموية المدرّجة', 'oral-syringe',
  'In the skills lab, a 5 mL oral syringe contains coloured water. How much water does the drawing show?|في معمل المهارات محقنة فموية سعتها 5 مل تحتوي على ماء ملوّن. ما حجم الماء الظاهر في الرسم؟',
  'An oral syringe measures liquid to be given by mouth. The barrel carries the volume scale in millilitres (mL). Check the unit and the spacing of the marks on the syringe in front of you.|تُستخدم المحقنة الفموية لقياس السوائل التي تُعطى عن طريق الفم. على أسطوانتها تدريج للحجم بالمليلتر (mL). تحقّق من الوحدة وقيمة المسافة بين العلامات على المحقنة التي أمامك.',
  'Find 2 and 3 on the scale. The short mark halfway between them is 2.5 mL. The straight edge of the dark stopper nearest the tip lines up with that mark, so the syringe holds 2.5 mL of water. The 5 mL mark shows its capacity.|حدّد الرقمين 2 و3 على التدريج. تشير العلامة القصيرة في منتصف المسافة بينهما إلى 2.5 مل. تنطبق الحافة المستقيمة للسدادة الداكنة الأقرب إلى فوهة المحقنة على هذه العلامة، فيكون حجم الماء 2.5 مل. أمّا علامة 5 مل فتبيّن سعة المحقنة.',
  'Tip · graduated barrel · plunger. Follow the plunger rod from the thumb rest to the dark stopper inside the barrel. On this model, read the edge that touches the water.|فوهة · أسطوانة مدرّجة · مكبس. تتبّع ساق المكبس من مسند الإبهام إلى السدادة الداكنة داخل الأسطوانة. في هذا النموذج تُقرأ العلامة عند الحافة الملامسة للماء.',
  ['oralSyringeCW'], {checked: '1 Jan 2027|1 يناير 2027', related: ['graduated-medicine-cup']}
);
