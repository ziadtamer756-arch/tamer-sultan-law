/* ============================================================
   موقع المستشار تامر فتحي سلطان
   كل الإعدادات في مكان واحد تحت — تعديل رقم الواتساب أو رابط
   الفورم بيحصل من هنا بس.
   ============================================================ */
const CONFIG = {
  demo: false,
  // رقم واتساب المحامي بصيغة دولية من غير + أو أصفار
  whatsapp: '201022110446',
  // فورم جوجل اللي بيستقبل الاسم والرقم (الردود بتتحفظ في شيت خاص على حساب المكتب)
  formAction: 'https://docs.google.com/forms/d/e/1FAIpQLSed-XBDt_A_h51Cga326ngpAMr3_BlPNNwZDchddoRkUCoaLQ/formResponse',
  formName: 'entry.661313600',
  formPhone: 'entry.937906679',
  minFillMs: 3000,
  slots: ['18:00', '19:00', '20:00', '21:00'],
  visitorDays: 30
};

/* ---------- النصوص بالعربي والإنجليزي ---------- */
const I18N = {
  ar: {
    'meta.title': 'المستشار تامر فتحي سلطان | محامي — مركز الباجور، المنوفية',
    'meta.desc': 'المستشار تامر فتحي سلطان — محامي بخبرة أكثر من 22 سنة في مركز الباجور، المنوفية. قضايا جنائية وأحوال شخصية ومدنية، ومنازعات ضريبية وتأمينات. احجز استشارة أو تواصل واتساب.',
    'meta.ogtitle': 'المستشار تامر فتحي سلطان | محامي',
    'meta.ogdesc': 'استشارات قانونية وحجز مواعيد — تواصل واتساب أو احجز ميعاد أونلاين.',
    'brand.name': 'المستشار تامر فتحي سلطان',
    'brand.role': 'محامي',
    'brand.alt': 'المستشار تامر فتحي سلطان — محامي',
    'nav.label': 'القائمة الرئيسية',
    'nav.about': 'نبذة',
    'nav.quotes': 'مبادئ قانونية',
    'nav.practice': 'التخصصات',
    'nav.courts': 'المحاكم',
    'nav.services': 'الخدمات',
    'nav.hours': 'المواعيد',
    'nav.contact': 'تواصل',
    'nav.location': 'الموقع',
    'ui.langAria': 'تغيير اللغة',
    'ui.soundTitle': 'تشغيل/كتم النطق الصوتي',
    'ui.sound': 'الصوت',
    'ui.book': 'احجز ميعاد',
    'ui.menuAria': 'فتح القائمة',
    'ui.listen': 'اسمع',
    'ui.close': 'إغلاق',
    'hero.eyebrow': 'مكتب محاماة',
    'hero.sub': 'محامي — مركز الباجور، المنوفية',
    'hero.note': 'استشارات قانونية ومتابعة قضايا في الجنايات والأحوال الشخصية والمدنية، والمنازعات الضريبية والتأمينات.',
    'hero.wa': 'احجز على واتساب',
    'hero.book': 'احجز ميعاد',
    'theme.aria': 'لون الموقع',
    'theme.navy': 'كحلي',
    'theme.black': 'أسود',
    'theme.steel': 'رمادي غامق',
    'theme.sky': 'أزرق أفتح',
    'qa.call': 'اتصال',
    'qa.callBtn': '01022110446',
    'qa.wa': 'واتساب',
    'qa.waBtn': 'ابعت واتساب',
    'qa.msg': 'رسائل',
    'qa.msgBtn': 'إيميل المكتب',
    'hero.p1': 'أكثر من 22 سنة خبرة',
    'hero.p2': 'شبين الكوم والاستئناف والنقض',
    'hero.p3': 'استشارة مباشرة على واتساب',
    'about.eyebrow': 'نبذة',
    'about.title': 'عن المكتب',
    'about.p1': 'المستشار تامر فتحي سلطان، محامٍ من قرية كوم الضبع بمركز الباجور بمحافظة المنوفية، وله خبرة أكثر من 22 سنة في القضايا الجنائية والأحوال الشخصية والقضايا المدنية، إلى جانب المنازعات الضريبية ومنازعات التأمينات.',
    'about.p2': 'الفكرة بسيطة: تفهم موقفك القانوني بلغة واضحة، وتعرف خطوتك الجاية قبل ما تبدأ، وتتابع قضيتك أول بأول.',
    'about.c1': 'أكثر من 22 سنة خبرة',
    'about.c2': 'قضايا جنائية وأحوال شخصية ومدنية',
    'about.c3': 'منازعات ضريبية وتأمينات',
    'about.c4': 'ترافع أمام محاكم شبين الكوم والاستئناف والنقض',
    'about.cta': 'احجز استشارة',
    'quotes.eyebrow': 'مبادئ قانونية',
    'quotes.title': 'مبادئ عامة',
    'quotes.sub': 'جمل قانونية عامة، تقدر تسمعها بصوت مسموع من الزرار جنب كل جملة.',
    'q.tag': 'مبدأ قانوني',
    'q.tag2': 'قاعدة فقهية',
    'q1': 'الأصل براءة الذمة.',
    'q2': 'لا جريمة ولا عقوبة إلا بنص.',
    'q3': 'العقد شريعة المتعاقدين.',
    'q4': 'من استعجل الشيء قبل أوانه عوقب بحرمانه.',
    'practice.eyebrow': 'التخصصات',
    'practice.title': 'أنواع الخدمات القانونية',
    'practice.sub': 'البنود دي مبدئية — تتأكد وتتظبط من الأستاذ تامر.',
    'p1.t': 'القضايا الجنائية',
    'p1.d': 'الدفاع أمام المحاكم ومتابعة إجراءات التحقيق.',
    'p2.t': 'الأحوال الشخصية',
    'p2.d': 'قضايا الأسرة: نفقة، حضانة، طلاق، وميراث.',
    'p3.t': 'القضايا المدنية',
    'p3.d': 'المنازعات المدنية والمطالبات والتعويضات.',
    'p4.t': 'المنازعات الضريبية',
    'p4.d': 'الطعن على قرارات الضرائب وتسوية المنازعات.',
    'p5.t': 'التأمينات',
    'p5.d': 'منازعات التأمينات الاجتماعية والمعاشات.',
    'courts.eyebrow': 'المحاكم',
    'courts.title': 'الترافع أمام المحاكم',
    'courts.sub': 'بيشتغل في كل المحاكم، ودي أبرزها:',
    'courts.c1': 'محكمة شبين الكوم',
    'courts.c1d': 'الترافع في القضايا المدنية والجنائية والأحوال الشخصية.',
    'courts.c2': 'محاكم الاستئناف',
    'courts.c2d': 'الطعن على الأحكام أمام محكمة الاستئناف.',
    'courts.c3': 'محكمة النقض',
    'courts.c3d': 'الطعن بالنقض أمام محكمة النقض.',
    'services.eyebrow': 'الخدمات',
    'services.title': 'إيه اللي بنقدّمه',
    'services.sub': 'قايمة الخدمات مؤقتة لحد ما توصل التفاصيل.',
    'services.wa': 'واتساب',
    'nav.eservices': 'خدمات إلكترونية',
    'hours.eyebrow': 'المواعيد',
    'hours.title': 'مواعيد العمل',
    'hours.sub': 'الاستشارات والزيارات بموعد مسبق، والتفاصيل على واتساب.',
    'hours.row1th': 'مواعيد العمل',
    'hours.row1td': 'كل الأيام من 6 إلى 10 مساءً',
    'hours.row2th': 'الخميس',
    'hours.row2td': 'أجازة',
    'hours.row3th': 'الحجز',
    'hours.row3td': 'واتساب أو نموذج الموقع',
    'loc.eyebrow': 'الموقع',
    'loc.title': 'لوكيشن المكتب',
    'loc.sub': 'المكتب بجوار مسجد الفتوح في قرية كوم الضبع، مركز الباجور.',
    'loc.addr': 'قرية كوم الضبع، بجوار مسجد الفتوح، مركز الباجور، محافظة المنوفية',
    'loc.open': 'افتح على Google Maps',
    'contact.eyebrow': 'تواصل',
    'contact.title': 'بيانات التواصل',
    'contact.wa': 'واتساب',
    'contact.tel': 'تليفون',
    'contact.email': 'البريد الإلكتروني',
    'contact.addrLabel': 'العنوان',
    'contact.addr': 'قرية كوم الضبع، بجوار مسجد الفتوح، مركز الباجور، محافظة المنوفية',
    'contact.bookLabel': 'حجز ميعاد',
    'contact.bookValue': 'من الموقع أو واتساب',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'welcome.eyebrow': 'أهلاً بيك',
    'welcome.title': 'عرّفنا بنفسك',
    'welcome.sub': 'سيب اسمك ورقمك ونبقى على تواصل لو احتجت أي حاجة قانونية.',
    'welcome.okTitle': 'تم التسجيل ✓',
    'welcome.okThanks': 'شكراً',
    'welcome.okTail': '، وصلنا بياناتك.',
    'welcome.okCta': 'احجز ميعاد دلوقتي',
    'form.name': 'الاسم',
    'form.phone': 'رقم الموبايل',
    'form.namePh': 'اسمك الكريم',
    'form.consent': 'موافق إن اسمي ورقمي يتحفظوا للتواصل وحجز المواعيد فقط. البيانات بيشوفها مكتب المحامي بس، ومش بتتشارك مع أي طرف تاني.',
    'form.submit': 'تسجيل',
    'form.later': 'بعدين',
    'form.day': 'اليوم',
    'form.time': 'الساعة',
    'form.subject': 'موضوع الاستشارة',
    'form.subjectPh': 'اكتب باختصار موضوع الاستشارة',
    'booking.eyebrow': 'حجز ميعاد',
    'booking.title': 'احجز ميعاد استشارة',
    'booking.submit': 'تأكيد الحجز',
    'booking.fine': 'الحجز مبدئي لحد ما يتم التأكيد على واتساب.',
    'booking.okTitle': 'تم إرسال طلب الحجز ✓',
    'booking.okWa': 'أكّد على واتساب',
    'services.sub': 'اختار الخدمة اللي محتاجها، وهنكمّل معاك على واتساب المكتب.',
    'services.ask': 'اطلب الخدمة',
    's1.t': 'المستخرجات',
    's1.d': 'شهادات ومستخرجات رسمية.',
    's2.t': 'القضايا',
    's2.d': 'متابعة وتمثيل القضايا أمام المحاكم.',
    's3.t': 'تنظيم',
    's3.d': 'للتفاصيل كلّمنا على واتساب.',
    's4.t': 'خدمة تانية؟',
    's4.d': 'مش لاقي الخدمة اللي محتاجها؟ ابعتلنا على واتساب.',
    'es.eyebrow': 'خدمات إلكترونية',
    'es.title': 'اطلب خدمتك أونلاين',
    'es.sub': 'المستخرجات والقضايا وتنظيم — ابعت طلبك من هنا، والرسالة بتوصل للمكتب على واتساب جاهزة.',
    'es.l1': 'طلب مستخرج أو شهادة رسمية',
    'es.l2': 'متابعة قضية أو استشارة',
    'es.l3': 'طلب توكيل — وفيه خانة للرقم القومي',
    'es.cta': 'اطلب خدمة على واتساب',
    'es.note': 'الرسالة بتوصل للمكتب على واتساب 01022110446.',
    'svc.eyebrow': 'طلب خدمة',
    'svc.title': 'اطلب خدمة',
    'svc.sub': 'اختار الخدمة وسيب بياناتك، والرسالة هتتفتح على واتساب المكتب جاهزة للإرسال.',
    'svc.type': 'نوع الخدمة',
    'svc.o1': 'المستخرجات',
    'svc.o2': 'القضايا',
    'svc.o3': 'تنظيم',
    'svc.o4': 'توكيل',
    'svc.o5': 'خدمة تانية',
    'svc.nid': 'الرقم القومي',
    'svc.nidPh': '14 رقم',
    'svc.nidNote': 'الرقم القومي بيتبعت للمكتب في رسالة واتساب لتجهيز التوكيل، وبيستخدم للغرض ده فقط. مش بيتحفظ على الموقع ولا في أي قاعدة بيانات.',
    'svc.submit': 'افتح واتساب وابعت',
    'err.nid': 'الرقم القومي لازم يكون 14 رقم.',
    'msg.waOpen': 'افتح واتساب وابعت الرسالة للمكتب.',
    'wa.service': 'طلب خدمة من الموقع\nالخدمة: {service}\nالاسم: {name}\nالموبايل: {phone}',
    'wa.serviceNid': 'طلب خدمة من الموقع\nالخدمة: {service}\nالاسم: {name}\nالموبايل: {phone}\nالرقم القومي (لتجهيز التوكيل فقط): {nid}',
    'slot.choose': 'اختار الساعة',
    'err.name': 'اكتب اسمك من فضلك.',
    'err.phone': 'رقم الموبايل مش صح — اكتبه بالشكل 01xxxxxxxxx.',
    'err.consent': 'لازم توافق على حفظ البيانات.',
    'err.day': 'اختار اليوم.',
    'err.time': 'اختار الساعة.',
    'err.subject': 'اكتب موضوع الاستشارة.',
    'err.spam': 'جرّب تاني بعد لحظة.',
    'err.reg': 'حصلت مشكلة في التسجيل، جرّب تاني بعد شوية.',
    'err.booking': 'مشكلة في إرسال الحجز، جرّب تاني أو احجز على واتساب.',
    'msg.sending': 'جاري التسجيل...',
    'msg.submitting': 'جاري الإرسال...',
    'msg.soundOn': 'الصوت شغال',
    'msg.soundOff': 'الصوت مكتوم',
    'msg.muted': 'الصوت مكتوم — اضغط زرار «الصوت» فوق',
    'msg.noSpeech': 'المتصفح ده مش بيدعم النطق الصوتي',
    'msg.offline': 'التسجيل اتحفظ مبدئيًا على جهازك (الداتا لسه مش متوصلة).',
    'msg.offlineBooking': 'الطلب اتحفظ مبدئيًا (الداتا لسه مش متوصلة).',
    'wa.text': 'السلام عليكم مستشار تامر، عايز أحجز استشارة قانونية.',
    'wa.book': 'السلام عليكم مستشار تامر، أنا {name}. حجزت ميعاد استشارة يوم {day} الساعة {time}. الموضوع: {subject}.',
    'summary': '{name} — يوم {day} الساعة {time}'
  },
  en: {
    'meta.title': 'Counselor Tamer Fathy Sultan | Attorney at Law — Bagour, Menoufia',
    'meta.desc': 'Counselor Tamer Fathy Sultan, attorney at law with over 22 years of experience in Bagour, Menoufia. Criminal, family and civil cases, tax and social-insurance disputes. Book a consultation or message on WhatsApp.',
    'meta.ogtitle': 'Counselor Tamer Fathy Sultan | Attorney at Law',
    'meta.ogdesc': 'Legal consultations and appointment booking — WhatsApp or book online.',
    'brand.name': 'Counselor Tamer Fathy Sultan',
    'brand.role': 'Attorney at Law',
    'brand.alt': 'Counselor Tamer Fathy Sultan — Attorney at Law',
    'nav.label': 'Main menu',
    'nav.about': 'About',
    'nav.quotes': 'Principles',
    'nav.practice': 'Practice',
    'nav.courts': 'Courts',
    'nav.services': 'Services',
    'nav.hours': 'Hours',
    'nav.contact': 'Contact',
    'nav.location': 'Location',
    'ui.langAria': 'Switch language',
    'ui.soundTitle': 'Turn the spoken quotes on or off',
    'ui.sound': 'Sound',
    'ui.book': 'Book a visit',
    'ui.menuAria': 'Open menu',
    'ui.listen': 'Listen',
    'ui.close': 'Close',
    'hero.eyebrow': 'Law office',
    'hero.sub': 'Attorney at Law — Bagour, Menoufia',
    'hero.note': 'Legal consultations and case follow-up in criminal, family and civil matters, along with tax and social-insurance disputes.',
    'hero.wa': 'Book on WhatsApp',
    'hero.book': 'Book a visit',
    'theme.aria': 'Site colour',
    'theme.navy': 'Navy',
    'theme.black': 'Black',
    'theme.steel': 'Dark grey',
    'theme.sky': 'Lighter blue',
    'qa.call': 'Call',
    'qa.callBtn': '01022110446',
    'qa.wa': 'WhatsApp',
    'qa.waBtn': 'Send WhatsApp',
    'qa.msg': 'Messages',
    'qa.msgBtn': 'Office email',
    'hero.p1': 'Over 22 years of experience',
    'hero.p2': 'Shebin El-Kom, appeal and cassation courts',
    'hero.p3': 'Direct consultation on WhatsApp',
    'about.eyebrow': 'About',
    'about.title': 'About the office',
    'about.p1': 'Counselor Tamer Fathy Sultan is an attorney from Kom El-Dabaa village, Bagour, Menoufia, with over 22 years of experience in criminal, family and civil cases, as well as tax and social-insurance disputes.',
    'about.p2': 'The idea is simple: you understand where you stand in plain language, you know your next step before you start, and you follow your case as it moves.',
    'about.c1': 'Over 22 years of experience',
    'about.c2': 'Criminal, family and civil cases',
    'about.c3': 'Tax and social-insurance disputes',
    'about.c4': 'Appears before Shebin El-Kom, appeal and cassation courts',
    'about.cta': 'Book a consultation',
    'quotes.eyebrow': 'Legal principles',
    'quotes.title': 'General principles',
    'quotes.sub': 'General legal sayings you can hear read aloud from the button beside each one.',
    'q.tag': 'Legal principle',
    'q.tag2': 'Legal maxim',
    'q1': 'The presumption is innocence.',
    'q2': 'No crime and no punishment except by law.',
    'q3': 'The contract is the law of the parties.',
    'q4': 'Whoever rushes a thing before its time is punished by losing it.',
    'practice.eyebrow': 'Practice',
    'practice.title': 'Types of legal work',
    'practice.sub': 'These items are a first draft, to be confirmed with Mr. Tamer.',
    'p1.t': 'Criminal cases',
    'p1.d': 'Defence before the courts and follow-up of investigation proceedings.',
    'p2.t': 'Family law',
    'p2.d': 'Family cases: maintenance, custody, divorce and inheritance.',
    'p3.t': 'Civil cases',
    'p3.d': 'Civil disputes, claims and compensation.',
    'p4.t': 'Tax disputes',
    'p4.d': 'Challenging tax decisions and settling disputes.',
    'p5.t': 'Social insurance',
    'p5.d': 'Social-insurance and pension disputes.',
    'courts.eyebrow': 'Courts',
    'courts.title': 'Appearing before the courts',
    'courts.sub': 'The office works across the courts, including:',
    'courts.c1': 'Shebin El-Kom Court',
    'courts.c1d': 'Civil, criminal and family cases.',
    'courts.c2': 'Courts of Appeal',
    'courts.c2d': 'Appeals against judgments before the Court of Appeal.',
    'courts.c3': 'Court of Cassation',
    'courts.c3d': 'Cassation appeals before the Court of Cassation.',
    'services.eyebrow': 'Services',
    'services.title': 'What we offer',
    'services.sub': 'This list is provisional until the details are confirmed.',
    'services.wa': 'WhatsApp',
    'nav.eservices': 'E-services',
    'hours.eyebrow': 'Hours',
    'hours.title': 'Working hours',
    'hours.sub': 'Consultations and office visits are by appointment; details on WhatsApp.',
    'hours.row1th': 'Working hours',
    'hours.row1td': 'Every day, 6:00 to 10:00 pm',
    'hours.row2th': 'Thursday',
    'hours.row2td': 'Closed',
    'hours.row3th': 'Booking',
    'hours.row3td': 'WhatsApp or the site form',
    'loc.eyebrow': 'Location',
    'loc.title': 'Office location',
    'loc.sub': 'The office is next to Al-Futuh Mosque in Kom El-Dabaa village, Bagour.',
    'loc.addr': 'Kom El-Dabaa village, next to Al-Futuh Mosque, Bagour, Menoufia',
    'loc.open': 'Open in Google Maps',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Contact details',
    'contact.wa': 'WhatsApp',
    'contact.tel': 'Phone',
    'contact.email': 'Email',
    'contact.addrLabel': 'Address',
    'contact.addr': 'Kom El-Dabaa village, next to Al-Futuh Mosque, Bagour, Menoufia',
    'contact.bookLabel': 'Booking',
    'contact.bookValue': 'From the site or WhatsApp',
    'footer.rights': 'All rights reserved.',
    'welcome.eyebrow': 'Welcome',
    'welcome.title': 'Tell us who you are',
    'welcome.sub': 'Leave your name and number so we can reach you if you ever need legal help.',
    'welcome.okTitle': 'Registered ✓',
    'welcome.okThanks': 'Thank you',
    'welcome.okTail': ', we have your details.',
    'welcome.okCta': 'Book a visit now',
    'form.name': 'Name',
    'form.phone': 'Mobile number',
    'form.namePh': 'Your name',
    'form.consent': 'I agree that my name and number are stored only to contact me and book appointments. Only the law office sees them, and they are not shared with anyone else.',
    'form.submit': 'Register',
    'form.later': 'Later',
    'form.day': 'Day',
    'form.time': 'Time',
    'form.subject': 'Subject of the consultation',
    'form.subjectPh': 'Briefly describe the matter',
    'booking.eyebrow': 'Appointment',
    'booking.title': 'Book a consultation',
    'booking.submit': 'Confirm booking',
    'booking.fine': 'The booking is provisional until it is confirmed on WhatsApp.',
    'booking.okTitle': 'Booking request sent ✓',
    'booking.okWa': 'Confirm on WhatsApp',
    'services.sub': 'Choose the service you need and we will continue with you on the office WhatsApp.',
    'services.ask': 'Request this service',
    's1.t': 'Official extracts',
    's1.d': 'Certificates and official extracts.',
    's2.t': 'Cases',
    's2.d': 'Following up and representing cases before the courts.',
    's3.t': 'Organisation',
    's3.d': 'Message us on WhatsApp for the details.',
    's4.t': 'Something else?',
    's4.d': 'Cannot find the service you need? Message us on WhatsApp.',
    'es.eyebrow': 'E-services',
    'es.title': 'Request your service online',
    'es.sub': 'Extracts, cases and organisation — send your request here and it arrives at the office on WhatsApp, ready to send.',
    'es.l1': 'Request an official certificate or extract',
    'es.l2': 'Case follow-up or a consultation',
    'es.l3': 'Power of attorney — includes a national ID field',
    'es.cta': 'Request a service on WhatsApp',
    'es.note': 'The message goes to the office WhatsApp 01022110446.',
    'svc.eyebrow': 'Service request',
    'svc.title': 'Request a service',
    'svc.sub': 'Choose the service and leave your details; WhatsApp will open with the message ready to send.',
    'svc.type': 'Service',
    'svc.o1': 'Official extracts',
    'svc.o2': 'Cases',
    'svc.o3': 'Organisation',
    'svc.o4': 'Power of attorney',
    'svc.o5': 'Something else',
    'svc.nid': 'National ID number',
    'svc.nidPh': '14 digits',
    'svc.nidNote': 'The national ID is sent to the office in a WhatsApp message so the power of attorney can be prepared, and is used for that purpose only. It is not saved on the site or in any database.',
    'svc.submit': 'Open WhatsApp and send',
    'err.nid': 'The national ID must be 14 digits.',
    'msg.waOpen': 'Open WhatsApp and send the message to the office.',
    'wa.service': 'Service request from the website\nService: {service}\nName: {name}\nMobile: {phone}',
    'wa.serviceNid': 'Service request from the website\nService: {service}\nName: {name}\nMobile: {phone}\nNational ID (for the power of attorney only): {nid}',
    'slot.choose': 'Choose a time',
    'err.name': 'Please write your name.',
    'err.phone': 'That mobile number is not right — write it as 01xxxxxxxxx.',
    'err.consent': 'You need to agree to the data being stored.',
    'err.day': 'Choose a day.',
    'err.time': 'Choose a time.',
    'err.subject': 'Write the subject of the consultation.',
    'err.spam': 'Try again in a moment.',
    'err.reg': 'Something went wrong while registering. Try again shortly.',
    'err.booking': 'The booking could not be sent. Try again or book on WhatsApp.',
    'msg.sending': 'Registering...',
    'msg.submitting': 'Sending...',
    'msg.soundOn': 'Sound on',
    'msg.soundOff': 'Sound off',
    'msg.muted': 'Sound is off — tap the Sound button above',
    'msg.noSpeech': 'This browser does not support speech',
    'msg.offline': 'Saved on your device for now (the data link is not connected yet).',
    'msg.offlineBooking': 'Request saved for now (the data link is not connected yet).',
    'wa.text': 'Hello Counselor Tamer, I would like to book a legal consultation.',
    'wa.book': 'Hello Counselor Tamer, I am {name}. I booked a consultation on {day} at {time}. Subject: {subject}.',
    'summary': '{name} — {day} at {time}'
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

let lang = 'ar';
function t(key, vars) {
  const dict = I18N[lang] || I18N.ar;
  let s = dict[key] !== undefined ? dict[key] : (I18N.ar[key] !== undefined ? I18N.ar[key] : key);
  if (vars) Object.keys(vars).forEach(k => { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
  return s;
}

/* ---------- helpers ---------- */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function normalizePhone(raw) {
  let v = String(raw || '').replace(/[^\d+]/g, '');
  if (v.startsWith('+20')) v = '0' + v.slice(3);
  else if (v.startsWith('0020')) v = '0' + v.slice(4);
  else if (v.startsWith('20') && v.length === 12) v = '0' + v.slice(2);
  else if (v.startsWith('1') && v.length === 10) v = '0' + v;
  return v;
}
function validPhone(v) { return /^01[0125]\d{8}$/.test(v); }

function waLink(text) {
  return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text || t('wa.text'));
}

/* ---------- language ---------- */
function applyLang(next, persist) {
  lang = next === 'en' ? 'en' : 'ar';
  if (persist !== false) store.set('tfs_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-en', lang === 'en');
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
  $$('[data-i18n-attr]').forEach(el => {
    el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
      const i = pair.indexOf(':');
      if (i < 1) return;
      const attr = pair.slice(0, i).trim(), key = pair.slice(i + 1).trim();
      el.setAttribute(attr, t(key));
    });
  });
  document.title = t('meta.title');
  const lb = $('#langLabel');
  if (lb) lb.textContent = lang === 'ar' ? 'English' : 'العربية';
  const sel = $('#bTime');
  if (sel && sel.options.length) sel.options[0].textContent = t('slot.choose');
  wireLinks();
}

/* ---------- data send ---------- */
function sendData(params) {
  return new Promise((resolve) => {
    if (!CONFIG.formAction) { resolve({ ok: false, offline: true }); return; }
    const body = new URLSearchParams();
    body.append(CONFIG.formName, params.name || '');
    body.append(CONFIG.formPhone, params.phone || '');
    fetch(CONFIG.formAction, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    }).then(() => resolve({ ok: true })).catch(() => resolve({ ok: false, offline: true }));
  });
}

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  lastFocus = document.activeElement;
  const f = m.querySelector('form');
  if (f) f.dataset.openedAt = String(Date.now());
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const first = m.querySelector('input:not([type=hidden]):not(.hp), select, textarea');
  if (first) setTimeout(() => first.focus(), 120);
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
document.addEventListener('click', (e) => {
  const closer = e.target.closest('[data-close]');
  if (closer) { closeModal(closer.getAttribute('data-close')); return; }
  const svcOpener = e.target.closest('[data-open-service]');
  if (svcOpener) {
    e.preventDefault();
    const v = svcOpener.getAttribute('data-open-service');
    const sel = $('#svcType');
    if (sel && v && Array.from(sel.options).some(o => o.value === v)) sel.value = v;
    toggleNid();
    openModal('serviceModal');
    return;
  }
  const opener = e.target.closest('[data-open-booking]');
  if (opener) {
    e.preventDefault();
    $$('.modal.open').forEach(m => { if (m.id !== 'bookingModal') closeModal(m.id); });
    prepareBooking();
    openModal('bookingModal');
    return;
  }
  if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target.id);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') $$('.modal.open').forEach(m => closeModal(m.id));
});

/* ---------- speech (Web Speech API) ---------- */
let soundOn = store.get('tfs_sound') !== false;
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
function pickVoice(code) {
  if (!voices.length) loadVoices();
  const pref = code.slice(0, 2);
  if (pref === 'ar') {
    return voices.find(v => /^ar[-_]/i.test(v.lang) && /eg|egypt/i.test(v.lang + ' ' + v.name))
        || voices.find(v => /^ar[-_]/i.test(v.lang))
        || null;
  }
  return voices.find(v => new RegExp('^' + pref + '[-_]', 'i').test(v.lang)) || null;
}
function speak(text, btn) {
  if (!window.speechSynthesis) { toast(t('msg.noSpeech')); return; }
  if (!soundOn) { toast(t('msg.muted')); return; }
  window.speechSynthesis.cancel();
  const code = lang === 'ar' ? 'ar-EG' : 'en-US';
  const u = new SpeechSynthesisUtterance(text);
  u.lang = code;
  const v = pickVoice(code);
  if (v) u.voice = v;
  u.rate = lang === 'ar' ? 0.92 : 0.98; u.pitch = 1;
  $$('.speak-btn.playing').forEach(b => b.classList.remove('playing'));
  if (btn) btn.classList.add('playing');
  u.onend = () => { if (btn) btn.classList.remove('playing'); };
  u.onerror = () => { if (btn) btn.classList.remove('playing'); };
  window.speechSynthesis.speak(u);
}
function renderSound() {
  const el = $('#soundToggle');
  if (!el) return;
  el.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  const ico = $('#sndIco');
  if (ico) ico.textContent = soundOn ? '🔊' : '🔇';
}
$('#soundToggle') && $('#soundToggle').addEventListener('click', () => {
  soundOn = !soundOn;
  store.set('tfs_sound', soundOn);
  renderSound();
  if (!soundOn && window.speechSynthesis) window.speechSynthesis.cancel();
  toast(soundOn ? t('msg.soundOn') : t('msg.soundOff'));
});
$$('[data-speak-btn]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.quote');
    const txt = card ? card.querySelector('[data-speak]').textContent.trim() : '';
    speak(txt, btn);
  });
});

/* ---------- anti-spam ---------- */
function looksLikeSpam(formEl) {
  const hp = formEl.querySelector('[data-honeypot]');
  if (hp && hp.value.trim() !== '') return true;
  const opened = Number(formEl.dataset.openedAt || 0);
  if (opened && (Date.now() - opened) < CONFIG.minFillMs) return true;
  return false;
}

/* ---------- welcome capture ---------- */
const WELCOME_KEY = 'tfs_visitor_v1';
function maybeWelcome() {
  const saved = store.get(WELCOME_KEY);
  if (saved && saved.ts && (Date.now() - saved.ts) < CONFIG.visitorDays * 864e5) return;
  setTimeout(() => openModal('welcomeModal'), 900);
}
$('#welcomeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('#wName').value.trim();
  const phone = normalizePhone($('#wPhone').value);
  const consent = $('#wConsent').checked;
  const err = $('#welcomeError');
  err.textContent = '';
  if (name.length < 2) { err.textContent = t('err.name'); return; }
  if (!validPhone(phone)) { err.textContent = t('err.phone'); return; }
  if (!consent) { err.textContent = t('err.consent'); return; }
  if (looksLikeSpam($('#welcomeForm'))) { err.textContent = t('err.spam'); return; }
  const btn = $('#welcomeSubmit');
  btn.disabled = true; btn.textContent = t('msg.sending');
  let res = { ok: false };
  try {
    res = await sendData({ type: 'visit', name, phone, page: location.pathname, ua: navigator.userAgent.slice(0, 180) });
  } catch (ex) { res = { ok: false, error: 'network' }; }
  btn.disabled = false; btn.textContent = t('form.submit');
  if (res && res.ok) {
    store.set(WELCOME_KEY, { name, phone, ts: Date.now() });
    $('#welcomeName').textContent = name.split(' ')[0];
    $('#welcomeForm').hidden = true;
    $('#welcomeSuccess').hidden = false;
  } else if (res && res.offline) {
    store.set(WELCOME_KEY, { name, phone, ts: Date.now(), pending: true });
    $('#welcomeName').textContent = name.split(' ')[0];
    $('#welcomeForm').hidden = true;
    $('#welcomeSuccess').hidden = false;
    toast(t('msg.offline'));
  } else {
    err.textContent = t('err.reg');
  }
});

/* ---------- booking ---------- */
function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}
function prepareBooking() {
  const day = $('#bDay');
  if (day && !day.value) { day.min = todayISO(); day.value = todayISO(); }
  const sel = $('#bTime');
  if (sel && !sel.options.length) {
    sel.innerHTML = '<option value="">' + t('slot.choose') + '</option>' +
      CONFIG.slots.map(s => '<option value="' + s + '">' + s + '</option>').join('');
  }
  const saved = store.get(WELCOME_KEY);
  if (saved) {
    if (!$('#bName').value && saved.name) $('#bName').value = saved.name;
    if (!$('#bPhone').value && saved.phone) $('#bPhone').value = saved.phone;
  }
}
$('#bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const day = $('#bDay').value;
  const time = $('#bTime').value;
  const name = $('#bName').value.trim();
  const phone = normalizePhone($('#bPhone').value);
  const subject = $('#bSubject').value.trim();
  const err = $('#bookingError');
  err.textContent = '';
  if (!day) { err.textContent = t('err.day'); return; }
  if (!time) { err.textContent = t('err.time'); return; }
  if (name.length < 2) { err.textContent = t('err.name'); return; }
  if (!validPhone(phone)) { err.textContent = t('err.phone'); return; }
  if (subject.length < 3) { err.textContent = t('err.subject'); return; }
  if (looksLikeSpam($('#bookingForm'))) { err.textContent = t('err.spam'); return; }
  const btn = $('#bookingSubmit');
  btn.disabled = true; btn.textContent = t('msg.submitting');
  let res = { ok: false };
  try {
    res = await sendData({ type: 'booking', name, phone, day, time, subject, page: location.pathname });
  } catch (ex) { res = { ok: false, error: 'network' }; }
  btn.disabled = false; btn.textContent = t('booking.submit');
  if (res && (res.ok || res.offline)) {
    $('#bookingForm').hidden = true;
    $('#bookingSuccess').hidden = false;
    $('#bookingSummary').textContent = t('summary', { name: name, day: day, time: time });
    $('#bookingWa').href = waLink(t('wa.book', { name: name, day: day, time: time, subject: subject }));
    if (res.offline) toast(t('msg.offlineBooking'));
  } else {
    err.textContent = t('err.booking');
  }
});

/* ---------- service request (goes to WhatsApp only, nothing stored) ---------- */
const SVC_KEYS = { 'المستخرجات': 'svc.o1', 'القضايا': 'svc.o2', 'تنظيم': 'svc.o3', 'توكيل': 'svc.o4', 'خدمة تانية': 'svc.o5' };
function toggleNid() {
  const wrap = $('#svcNidWrap'), type = $('#svcType'), nid = $('#svcNid');
  if (!wrap || !type) return;
  const isPOA = type.value === 'توكيل';
  wrap.hidden = !isPOA;
  if (nid && !isPOA) nid.value = '';
}
$('#svcType') && $('#svcType').addEventListener('change', toggleNid);

$('#serviceForm') && $('#serviceForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const type = $('#svcType').value;
  const name = $('#svcName').value.trim();
  const phone = normalizePhone($('#svcPhone').value);
  const nidEl = $('#svcNid');
  const nid = nidEl ? nidEl.value.replace(/\D/g, '') : '';
  const err = $('#svcError');
  err.textContent = '';
  if (name.length < 2) { err.textContent = t('err.name'); return; }
  if (!validPhone(phone)) { err.textContent = t('err.phone'); return; }
  const isPOA = type === 'توكيل';
  if (isPOA && !/^\d{14}$/.test(nid)) { err.textContent = t('err.nid'); return; }
  const label = t(SVC_KEYS[type] || 'svc.o5');
  const msg = isPOA
    ? t('wa.serviceNid', { service: label, name: name, phone: phone, nid: nid })
    : t('wa.service', { service: label, name: name, phone: phone });
  window.open(waLink(msg), '_blank', 'noopener');
  if (nidEl) nidEl.value = '';
  $('#serviceForm').reset();
  toggleNid();
  closeModal('serviceModal');
  toast(t('msg.waOpen'));
});

/* ---------- colour themes ---------- */
const THEMES = ['navy', 'black', 'steel', 'sky'];
function applyTheme(name, persist) {
  const th = THEMES.indexOf(name) === -1 ? 'navy' : name;
  document.body.setAttribute('data-theme', th);
  $$('[data-theme-btn]').forEach(b => {
    b.setAttribute('aria-pressed', b.getAttribute('data-theme-btn') === th ? 'true' : 'false');
  });
  if (persist !== false) store.set('tfs_theme', th);
}
$$('[data-theme-btn]').forEach(b => {
  b.addEventListener('click', () => applyTheme(b.getAttribute('data-theme-btn')));
});

/* ---------- links, nav, animations ---------- */
function wireLinks() {
  const link = waLink();
  ['waHero', 'waStrip', 'waContact', 'waFab', 'waES'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = link;
  });
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
}

$('#langToggle') && $('#langToggle').addEventListener('click', () => {
  applyLang(lang === 'ar' ? 'en' : 'ar');
  const sel = $('#bTime');
  if (sel) sel.selectedIndex = 0;
});

const navToggle = $('#navToggle'), nav = $('#nav');
navToggle && navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle && navToggle.setAttribute('aria-expanded', 'false');
}));

const header = $('.site-header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;
$$('[data-reveal]').forEach(el => { io ? io.observe(el) : el.classList.add('in'); });

/* ---------- boot ---------- */
const savedTheme = store.get('tfs_theme');
applyTheme(savedTheme || 'navy', false);
const savedLang = store.get('tfs_lang');
applyLang(savedLang === 'en' ? 'en' : 'ar', false);
renderSound();
wireLinks();
prepareBooking();
maybeWelcome();
