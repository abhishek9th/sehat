export type TopicItem = {
  color: string;
  en_title: string;
  hi_title: string;
  en_desc: string;
  hi_desc: string;
  en_detail: string;
  hi_detail: string;
  icon: 'symptoms' | 'diseases' | 'medicines' | 'vaccination' | 'pregnancy' | 'child' | 'nutrition' | 'hygiene';
};

export const tickerItems = [
  {
    en: 'Wash hands with soap for 20 seconds before eating.',
    hi: 'खाना खाने से पहले 20 सेकंड तक साबुन से हाथ धोएं।',
  },
  {
    en: "Complete your child's vaccination schedule on time.",
    hi: 'अपने बच्चे का टीकाकरण समय पर पूरा कराएं।',
  },
  {
    en: 'Drink boiled or filtered water to avoid diarrhoea.',
    hi: 'दस्त से बचने के लिए उबला या फिल्टर किया पानी पिएं।',
  },
  {
    en: 'Pregnant women should get at least 4 ANC checkups.',
    hi: 'गर्भवती महिलाओं को कम से कम 4 प्रसवपूर्व जांच करानी चाहिए।',
  },
  {
    en: 'Never skip meals — eat a balanced plate every day.',
    hi: 'भोजन न छोड़ें — हर दिन संतुलित थाली खाएं।',
  },
];

export const topics: TopicItem[] = [
  {
    color: '#eaf7ef',
    icon: 'symptoms',
    en_title: 'Symptoms',
    hi_title: 'लक्षण',
    en_desc: 'Learn what body signs mean and when to see a doctor.',
    hi_desc: 'जानें शरीर के संकेतों का क्या मतलब है और कब डॉक्टर को दिखाएं।',
    en_detail:
      'Fever, cough, body ache, or weakness for more than 2–3 days should be checked by a health worker or doctor. Note when it started and any other signs.',
    hi_detail:
      'यदि बुखार, खांसी, बदन दर्द या कमजोरी 2–3 दिन से ज़्यादा रहे तो स्वास्थ्यकर्मी या डॉक्टर को दिखाएं। यह भी याद रखें कि यह कब शुरू हुआ।',
  },
  {
    color: '#fff2e6',
    icon: 'diseases',
    en_title: 'Common Diseases',
    hi_title: 'आम बीमारियाँ',
    en_desc: 'Simple facts on malaria, dengue, TB, diabetes and more.',
    hi_desc: 'मलेरिया, डेंगू, टीबी, डायबिटीज जैसी बीमारियों की सरल जानकारी।',
    en_detail:
      'Malaria and dengue spread through mosquito bites — use nets and remove stagnant water. TB spreads through air; complete the full course of medicine even if you feel better.',
    hi_detail:
      'मलेरिया और डेंगू मच्छर के काटने से फैलते हैं — मच्छरदानी का उपयोग करें और रुका हुआ पानी हटाएं। टीबी हवा से फैलती है; ठीक महसूस होने पर भी पूरी दवा का कोर्स लें।',
  },
  {
    color: '#eaf7ef',
    icon: 'medicines',
    en_title: 'Medicines',
    hi_title: 'दवाइयाँ',
    en_desc: 'How to take medicines safely and avoid misuse.',
    hi_desc: 'दवाइयाँ सुरक्षित तरीके से कैसे लें और गलत उपयोग से कैसे बचें।',
    en_detail:
      'Always take medicine as told by a qualified doctor or pharmacist. Never share prescription medicines with others or stop antibiotics early.',
    hi_detail:
      'हमेशा योग्य डॉक्टर या फार्मासिस्ट के बताए अनुसार ही दवा लें। पर्ची वाली दवाएं किसी और को न दें और एंटीबायोटिक बीच में न रोकें।',
  },
  {
    color: '#fff2e6',
    icon: 'vaccination',
    en_title: 'Vaccination',
    hi_title: 'टीकाकरण',
    en_desc: 'Track key immunisation milestones for children.',
    hi_desc: 'बच्चों के लिए ज़रूरी टीकाकरण की जानकारी।',
    en_detail:
      'BCG, OPV, and Hepatitis B are given at birth; DPT and Measles follow at set intervals. Keep the vaccination card safe and visit the nearest health centre on schedule.',
    hi_detail:
      'जन्म के समय बीसीजी, ओपीवी और हेपेटाइटिस बी दिए जाते हैं; डीपीटी और खसरा तय समय पर दिए जाते हैं। टीकाकरण कार्ड सुरक्षित रखें और समय पर नज़दीकी केंद्र जाएं।',
  },
  {
    color: '#eaf7ef',
    icon: 'pregnancy',
    en_title: 'Pregnancy Care',
    hi_title: 'गर्भावस्था देखभाल',
    en_desc: 'Antenatal checkups, nutrition, and danger signs.',
    hi_desc: 'प्रसवपूर्व जांच, पोषण और खतरे के संकेत।',
    en_detail:
      'Get at least 4 antenatal checkups, take iron-folic acid tablets, and eat extra nutritious food. Seek immediate care for bleeding, severe headache, or reduced baby movement.',
    hi_detail:
      'कम से कम 4 प्रसवपूर्व जांच कराएं, आयरन-फोलिक एसिड की गोलियां लें और पोषक भोजन ज़्यादा लें। रक्तस्राव, तेज़ सिरदर्द या बच्चे की हलचल कम होने पर तुरंत डॉक्टर से मिलें।',
  },
  {
    color: '#fff2e6',
    icon: 'child',
    en_title: 'Child Health',
    hi_title: 'बाल स्वास्थ्य',
    en_desc: 'Growth, feeding, and common childhood illnesses.',
    hi_desc: 'विकास, आहार और बचपन की आम बीमारियाँ।',
    en_detail:
      'Breastfeed exclusively for the first 6 months. Watch for fast breathing, persistent diarrhoea, or refusal to feed — these need urgent medical attention.',
    hi_detail:
      'पहले 6 महीने केवल स्तनपान कराएं। तेज़ सांस, लगातार दस्त या दूध न पीना — इन पर तुरंत डॉक्टर से मिलें।',
  },
  {
    color: '#eaf7ef',
    icon: 'nutrition',
    en_title: 'Nutrition',
    hi_title: 'पोषण',
    en_desc: 'Eating well with locally available foods.',
    hi_desc: 'स्थानीय रूप से उपलब्ध भोजन से अच्छा पोषण।',
    en_detail:
      'Fill half your plate with vegetables and fruit, add dal, milk, or eggs for protein, and use iodised salt. Avoid too much oil, sugar, and packaged snacks.',
    hi_detail:
      'थाली का आधा हिस्सा सब्ज़ी-फल से भरें, प्रोटीन के लिए दाल, दूध या अंडा लें और आयोडीन युक्त नमक इस्तेमाल करें। अधिक तेल, चीनी और पैकेट वाले नाश्ते से बचें।',
  },
  {
    color: '#fff2e6',
    icon: 'hygiene',
    en_title: 'Hygiene',
    hi_title: 'स्वच्छता',
    en_desc: 'Handwashing, safe water, and clean surroundings.',
    hi_desc: 'हाथ धोना, सुरक्षित पानी और स्वच्छ वातावरण।',
    en_detail:
      'Wash hands with soap before eating and after using the toilet. Use a covered toilet, keep drinking water covered, and dispose of waste away from water sources.',
    hi_detail:
      'खाने से पहले और शौच के बाद साबुन से हाथ धोएं। ढके हुए शौचालय का उपयोग करें, पीने का पानी ढककर रखें और कचरे को पानी के स्रोत से दूर फेंकें।',
  },
];

export const galleryItems = [
  {
    kind: 'handwash' as const,
    en_title: '5 Steps of Handwashing',
    hi_title: 'हाथ धोने के 5 चरण',
    en_desc:
      'Wet, soap, scrub for 20 seconds, rinse, and air-dry — every time before eating.',
    hi_desc:
      'गीला करें, साबुन लगाएं, 20 सेकंड रगड़ें, धोएं और सुखाएं — खाने से पहले हर बार।',
  },
  {
    kind: 'vaccine' as const,
    en_title: 'Vaccination Timeline',
    hi_title: 'टीकाकरण समयरेखा',
    en_desc: 'Follow the government schedule from birth to 5 years for full protection.',
    hi_desc:
      'पूर्ण सुरक्षा के लिए जन्म से 5 वर्ष तक सरकारी टीकाकरण अनुसूची का पालन करें।',
  },
  {
    kind: 'diet' as const,
    en_title: 'Balanced Diet Plate',
    hi_title: 'संतुलित थाली',
    en_desc:
      'Half vegetables and fruit, quarter grains, quarter protein like dal, egg, or milk.',
    hi_desc:
      'आधी थाली सब्ज़ी-फल, चौथाई अनाज, चौथाई दाल, अंडा या दूध जैसा प्रोटीन।',
  },
];

export const helplineNumbers = [
  { number: '108', en: 'Ambulance / Emergency', hi: 'एम्बुलेंस / आपातकाल' },
  { number: '104', en: 'Health Helpline', hi: 'स्वास्थ्य हेल्पलाइन' },
  { number: '1075', en: 'COVID-19 Helpline', hi: 'कोविड-19 हेल्पलाइन' },
  { number: '102', en: 'Pregnancy / Child Ambulance', hi: 'प्रसव / शिशु एम्बुलेंस' },
];

export const chipTopics = [
  { en: 'Fever', hi: 'बुखार' },
  { en: 'Vaccination', hi: 'टीकाकरण' },
  { en: 'Pregnancy care', hi: 'गर्भावस्था देखभाल' },
  { en: 'Handwashing', hi: 'हाथ धोना' },
];

export const landingCopy = {
  en: {
    eyebrow: 'Community Health, Simplified',
    heroLine1: "I'm here to help you with trusted health information",
    heroLine2: 'in simple language.',
    lead: 'Ask SehatDost about symptoms, common diseases, medicines, vaccination, pregnancy care, child health, nutrition, and hygiene — anytime, anywhere.',
    askCta: 'Ask a Health Question',
    exploreCta: 'Explore Topics',
    statTopics: 'Health Topics Covered',
    statLangs: 'Languages — English & Hindi',
    statSupport: 'Chatbot Support',
    topicsHeading: 'Health Topics You Can Ask About',
    topicsSub: 'Tap any card to learn the basics in simple words.',
    learnMore: 'Learn more ▾',
    galleryHeading: 'Healthcare Awareness at a Glance',
    gallerySub: 'Simple visuals that spread the message faster than words.',
    helplineHeading: 'In an emergency, call these free numbers',
    helplineSub: 'Available across India, 24 hours a day.',
    footerDisclaimer:
      'SehatDost gives general health awareness information in simple language. It is not a substitute for diagnosis or treatment by a qualified doctor. In an emergency, please call 108.',
    footerBottom: '© 2026 SehatDost — Trusted Health Information for Everyone.',
    chatSubtitle: 'Rural health awareness helper',
    chatWelcome:
      "Hi, I'm SehatDost, an AI assistant. Ask me anything in your own words about symptoms, diseases, medicines, vaccination, pregnancy, child health, nutrition, or hygiene.",
    chatPlaceholder: 'Type your question...',
    chatSend: 'Send',
    chatTyping: 'SehatDost is typing…',
    chatOffline:
      "Sorry, I couldn't reach the server right now. Please contact your nearest ASHA worker or health centre, or call 108 in an emergency.",
  },
  hi: {
    eyebrow: 'सामुदायिक स्वास्थ्य, आसान भाषा में',
    heroLine1: 'मैं आपकी विश्वसनीय स्वास्थ्य जानकारी में मदद के लिए यहाँ हूँ',
    heroLine2: 'सरल भाषा में।',
    lead: 'लक्षण, आम बीमारियाँ, दवाइयाँ, टीकाकरण, गर्भावस्था देखभाल, बाल स्वास्थ्य, पोषण और स्वच्छता के बारे में सेहतदोस्त से कभी भी, कहीं भी पूछें।',
    askCta: 'स्वास्थ्य प्रश्न पूछें',
    exploreCta: 'विषय देखें',
    statTopics: 'स्वास्थ्य विषय शामिल',
    statLangs: 'भाषाएं — अंग्रेज़ी और हिंदी',
    statSupport: 'चैटबॉट सहायता',
    topicsHeading: 'स्वास्थ्य विषय जिनके बारे में आप पूछ सकते हैं',
    topicsSub: 'सरल शब्दों में जानकारी पाने के लिए किसी भी कार्ड पर टैप करें।',
    learnMore: 'और जानें ▾',
    galleryHeading: 'एक नज़र में स्वास्थ्य जागरूकता',
    gallerySub: 'सरल चित्र जो शब्दों से ज़्यादा तेज़ी से संदेश फैलाते हैं।',
    helplineHeading: 'आपातकाल में इन मुफ़्त नंबरों पर कॉल करें',
    helplineSub: 'पूरे भारत में, दिन के 24 घंटे उपलब्ध।',
    footerDisclaimer:
      'सेहतदोस्त सरल भाषा में सामान्य स्वास्थ्य जागरूकता जानकारी देता है। यह किसी योग्य डॉक्टर द्वारा जांच या इलाज का विकल्प नहीं है। आपातकाल में कृपया 108 पर कॉल करें।',
    footerBottom: '© 2026 सेहतदोस्त — सभी के लिए विश्वसनीय स्वास्थ्य जानकारी।',
    chatSubtitle: 'ग्रामीण स्वास्थ्य जागरूकता सहायक',
    chatWelcome:
      'नमस्ते! मैं सेहतदोस्त हूं, एक AI सहायक। मुझसे लक्षण, बीमारी, दवाई, टीकाकरण, गर्भावस्था, बाल स्वास्थ्य, पोषण या स्वच्छता के बारे में अपने शब्दों में कुछ भी पूछें।',
    chatPlaceholder: 'अपना सवाल लिखें...',
    chatSend: 'भेजें',
    chatTyping: 'सेहतदोस्त लिख रहा है…',
    chatOffline:
      'माफ़ कीजिए, अभी सर्वर से जुड़ नहीं पा रहा हूं। कृपया नज़दीकी आशा कार्यकर्ता, स्वास्थ्य केंद्र से संपर्क करें, या आपातकाल में 108 पर कॉल करें।',
  },
};
