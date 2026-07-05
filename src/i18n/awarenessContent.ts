export interface AwarenessItem {
  title: string;
  intro: string;
  tips: string[];
  remember: string;
}

export const awarenessImages = [
  'https://images.pexels.com/photos/5998470/pexels-photo-5998470.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5938461/pexels-photo-5938461.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/6620993/pexels-photo-6620993.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3845459/pexels-photo-3845459.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export const awarenessItemsEn: AwarenessItem[] = [
  {
    title: 'Wash Hands & Stay Clean',
    intro: 'Clean hands are the first line of defense against infections that spread through touch.',
    tips: [
      'Wash hands with soap for at least 20 seconds before eating and after using the toilet',
      'Use clean water and dry hands with a clean towel or air dry',
      'Avoid touching your eyes, nose, and mouth with unwashed hands',
      'Keep nails trimmed and bathing areas clean',
    ],
    remember: 'Hand hygiene prevents diarrhoea, flu, and many skin infections in children and adults.',
  },
  {
    title: 'What You Should Avoid',
    intro: 'Simple daily choices reduce the risk of catching and spreading illness in your home and community.',
    tips: [
      'Avoid close contact with sick people—keep a safe distance when someone has fever or cough',
      'Do not share towels, cups, spoons, or personal items with someone who is unwell',
      'Avoid crowded places when you feel sick or during local outbreaks',
      'Do not ignore worsening symptoms hoping they will pass on their own',
    ],
    remember: 'Protecting others when you are sick is just as important as protecting yourself.',
  },
  {
    title: 'Cover Mouth & Block Germs',
    intro: 'Coughs and sneezes spread germs through the air and on surfaces others may touch.',
    tips: [
      'Cover your mouth and nose with a tissue or inner elbow when you cough or sneeze',
      'Throw used tissues in a closed bin and wash hands immediately',
      'Wear a clean mask in crowded or poorly ventilated spaces when advised',
      'Open windows for fresh air when someone at home has a cold or cough',
    ],
    remember: 'One uncovered cough can spread infection to family members in the same room.',
  },
  {
    title: 'Managing Fever at Home',
    intro: 'Fever is often the body fighting infection. Most mild fevers can be managed safely with rest and care.',
    tips: [
      'Rest in a cool, comfortable place and drink plenty of clean water or ORS',
      'Sponge the forehead and body with lukewarm water—avoid cold baths on very high fever',
      'Eat light, easy-to-digest food like khichdi, soup, or fruits if appetite allows',
      'Check temperature regularly and note if fever lasts more than 3 days',
    ],
    remember: 'Seek urgent care if fever is very high, causes confusion, fits, or breathing difficulty.',
  },
  {
    title: 'Safe Food, Water & Rest',
    intro: 'Good nutrition and hydration help the body recover faster and stay strong against illness.',
    tips: [
      'Drink boiled or filtered water, especially during monsoon and hot seasons',
      'Eat freshly cooked food; avoid stale or uncovered street food when unwell',
      'Include fruits, vegetables, and dal for vitamins and energy',
      'Get enough sleep—7–8 hours for adults, more for children when recovering',
    ],
    remember: 'Dehydration from fever or diarrhoea is dangerous—offer small sips of fluids often.',
  },
  {
    title: 'When to See a Doctor',
    intro: 'Home care helps many common problems, but some signs need professional attention without delay.',
    tips: [
      'Fever above 103°F (39.4°C) or lasting more than 3 days in adults or children',
      'Severe chest pain, difficulty breathing, or blue lips and fingertips',
      'Persistent vomiting, blood in stool, or unable to keep fluids down',
      'Sudden weakness on one side, slurred speech, or loss of consciousness',
    ],
    remember: 'When in doubt, visit your nearest health centre—it is always better to check early.',
  },
];

export const awarenessItemsHi: AwarenessItem[] = [
  {
    title: 'हाथ धोएं और साफ रहें',
    intro: 'साफ हाथ छूने से फैलने वाले संक्रमण से बचाव की पहली रक्षा हैं।',
    tips: [
      'खाने से पहले और शौच के बाद कम से कम 20 सेकंड साबुन से हाथ धोएं',
      'साफ पानी का उपयोग करें और साफ तौलिए से या हवा में सुखाएं',
      'बिना धोए हाथों से आंख, नाक और मुंह न छुएं',
      'नाखून छोटे रखें और नहाने की जगह साफ रखें',
    ],
    remember: 'हाथ की सफाई से दस्त, फ्लू और कई त्वचा संक्रमण बचे रहते हैं।',
  },
  {
    title: 'किन बातों से बचें',
    intro: 'रोजमर्रा के साधारण फैसले घर और समुदाय में बीमारी फैलने का जोखिम कम करते हैं।',
    tips: [
      'बीमार लोगों से दूर रहें—बुखार या खांसी हो तो सुरक्षित दूरी बनाए रखें',
      'बीमार व्यक्ति के साथ तौलिया, कप, चम्मच या निजी सामान साझा न करें',
      'बीमार महसूस करते समय या स्थानीय महामारी के दौरान भीड़-भाड़ वाली जगहों से बचें',
      'बिगड़ते लक्षणों को नज़रअंदाज न करें कि अपने आप ठीक हो जाएंगे',
    ],
    remember: 'जब आप बीमार हों तो दूसरों की रक्षा करना उतना ही जरूरी है जितना अपनी।',
  },
  {
    title: 'मुंह ढकें, कीटाणु रोकें',
    intro: 'खांसी और छींक से कीटाणु हवा और सतहों पर फैलते हैं जिन्हें दूसरे छू सकते हैं।',
    tips: [
      'खांसते या छींकते समय मुंह और नाक टिशू या कोहनी के अंदर से ढकें',
      'इस्तेमाल किया टिशू बंद डिब्बे में डालें और तुरंत हाथ धोएं',
      'भीड़ या कम हवादार जगहों में सलाह मिलने पर साफ मास्क पहनें',
      'घर में किसी को सर्दी-खांसी हो तो खिड़कियां खोलकर ताजी हवा दें',
    ],
    remember: 'एक बिना ढके खांसी से एक कमरे में रहने वाले परिवार को संक्रमण फैल सकता है।',
  },
  {
    title: 'घर पर बुखार की देखभाल',
    intro: 'बुखार अक्सर शरीर का संक्रमण से लड़ना होता है। हल्का बुखार आराम और देखभाल से संभाला जा सकता है।',
    tips: [
      'ठंडी, आरामदायक जगह पर आराम करें और पर्याप्त साफ पानी या ORS पिएं',
      'माथे और शरीर पर गुनगुने पानी से स्पंज करें—बहुत तेज बुखार पर ठंडे पानी से नहाने से बचें',
      'हल्का, आसानी से पचने वाला खाना खाएं जैसे खिचड़ी, सूप या फल',
      'तापमान नियमित जांचें और देखें कि बुखार 3 दिन से अधिक तो नहीं',
    ],
    remember: 'बहुत तेज बुखार, भ्रम, दौरे या सांस की तकलीफ हो तो तुरंत चिकित्सा सहायता लें।',
  },
  {
    title: 'सुरक्षित भोजन, पानी और आराम',
    intro: 'अच्छा पोषण और हाइड्रेशन शरीर को जल्दी ठीक होने और मजबूत रहने में मदद करता है।',
    tips: [
      'उबला या फ़िल्टर किया पानी पिएं, विशेषकर मानसून और गर्मी में',
      'ताजा पका खाना खाएं; बीमार होने पर बास या खुला सड़क का खाना न खाएं',
      'विटामिन और ऊर्जा के लिए फल, सब्जी और दाल शामिल करें',
      'पर्याप्त नींद लें—बड़ों को 7–8 घंटे, ठीक होते बच्चों को और अधिक',
    ],
    remember: 'बुखार या दस्त से निर्जलीकरण खतरनाक है—बार-बार थोड़ा-थोड़ा पानी दें।',
  },
  {
    title: 'डॉक्टर कब दिखाएं',
    intro: 'घरेलू देखभाल कई सामान्य समस्याओं में मदद करती है, लेकिन कुछ संकेत तुरंत ध्यान मांगते हैं।',
    tips: [
      '103°F (39.4°C) से ऊपर बुखार या बच्चों/बड़ों में 3 दिन से अधिक बुखार',
      'तेज सीने में दर्द, सांस फूलना, या होंठ/उंगलियां नीली पड़ना',
      'लगातार उल्टी, मल में खून, या पानी न रुकना',
      'एक तरफ अचानक कमजोरी, बोलने में कठिनाई, या होश खोना',
    ],
    remember: 'संदेह हो तो नजदीकी स्वास्थ्य केंद्र जाएं—जल्दी जांच कराना हमेशा बेहतर है।',
  },
];
