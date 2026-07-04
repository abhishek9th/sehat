export type Language = 'en' | 'hi';

export interface ServiceTranslation {
  title: string;
  description: string;
  details: string;
  highlights: string[];
  importantInfo: string;
}

export interface Translations {
  hero: {
    healthInfo: string;
    tagline: string;
    paragraph: string;
  };
  services: {
    heading: string;
    learnMore: string;
    showLess: string;
    importantLabel: string;
  };
  serviceItems: ServiceTranslation[];
  footer: {
    tagline: string;
    mission: string;
    disclaimer: string;
    freeForAll: string;
    copyright: string;
  };
  desktop: {
    paragraph: string;
  };
  chat: {
    welcome: string;
    thinking: string;
    assistantSubtitle: string;
    placeholder: string;
    connectionError: string;
    backToServices: string;
    sendMessage: string;
    openChat: string;
  };
  assistant: {
    emergency: string;
    doctorRecommended: string;
    homeCareSufficient: string;
    severity: string;
    possibleConditions: string;
    prevention: string;
    homeCare: string;
    doctorVisit: string;
    emergencyLabel: string;
    yes: string;
    no: string;
    severityLevels: Record<string, string>;
  };
  language: {
    switchLabel: string;
  };
  notification: {
    appName: string;
    message: string;
  };
  pageTitle: string;
}

const serviceItemsEn: ServiceTranslation[] = [
  {
    title: 'Cardiology',
    description: 'Comprehensive heart care with state-of-the-art diagnostic and treatment options.',
    details:
      'Heart health awareness helps you recognize early warning signs such as chest discomfort, shortness of breath, and unusual fatigue. Simple habits like regular blood pressure checks, balanced nutrition, and daily movement can significantly reduce long-term cardiovascular risk.',
    highlights: ['Blood pressure monitoring', 'Heart-healthy diet tips', 'When to seek urgent care'],
    importantInfo:
      'Chest pain with sweating, nausea, or pain spreading to the arm or jaw needs immediate emergency care—do not wait. Adults over 40 should check blood pressure at least once a year.',
  },
  {
    title: 'Neurology',
    description: 'Expert neurological care for brain and nervous system conditions.',
    details:
      'Neurological awareness covers headaches, dizziness, memory changes, and nerve-related symptoms. Quality sleep, stress management, and hydration support brain health, while persistent or sudden symptoms should be evaluated by a specialist.',
    highlights: ['Migraine & headache guidance', 'Stroke warning signs', 'Brain health habits'],
    importantInfo:
      'Use FAST for stroke: Face drooping, Arm weakness, Speech difficulty—Time to call emergency services immediately. Sudden severe headache unlike any before also needs urgent care.',
  },
  {
    title: 'Orthopedics',
    description: 'Advanced bone and joint care with minimally invasive techniques.',
    details:
      'Bone and joint awareness focuses on injury prevention, posture, and mobility. Stretching, strengthening exercises, and safe lifting techniques help protect knees, back, and shoulders—especially with age or physical work.',
    highlights: ['Joint pain prevention', 'Safe exercise tips', 'Fracture & sprain care'],
    importantInfo:
      'For fresh injuries, remember RICE: Rest, Ice, Compression, Elevation. See a doctor if the joint looks deformed, you cannot bear weight, or pain and swelling worsen after 48 hours.',
  },
  {
    title: 'Ophthalmology',
    description: 'Complete eye care services from routine exams to complex surgeries.',
    details:
      'Eye health awareness includes regular vision checks, screen-time breaks, and protection from UV light. Blurred vision, eye pain, or sudden vision loss need prompt medical attention to prevent complications.',
    highlights: ['Digital eye strain relief', 'Vision check reminders', 'Protecting eyes outdoors'],
    importantInfo:
      'Sudden vision loss, flashes of light, or many new floaters can signal a serious eye emergency—seek care the same day. Adults 40+ should have a complete eye exam every 1–2 years.',
  },
  {
    title: 'Pediatrics',
    description: 'Specialized care for infants, children, and adolescents.',
    details:
      'Child health awareness supports vaccination schedules, nutrition, growth monitoring, and fever management at home. Parents can learn when mild illness can be managed safely and when a pediatric visit is necessary.',
    highlights: ['Immunization awareness', 'Child nutrition basics', 'Fever & hydration guidance'],
    importantInfo:
      'Follow your local immunization schedule on time—vaccines prevent life-threatening diseases. In infants and young children, signs of dehydration (very dry mouth, no tears, sunken eyes) need urgent medical attention.',
  },
  {
    title: 'General Medicine',
    description: 'Primary care services for all your health needs and concerns.',
    details:
      'General medicine covers everyday health—from seasonal flu and allergies to diabetes and hypertension awareness. Regular checkups, honest symptom tracking, and preventive screening remain the foundation of long-term wellness.',
    highlights: ['Routine checkup guidance', 'Common illness care', 'Preventive health habits'],
    importantInfo:
      'Annual health checkups help catch diabetes, hypertension, and anemia early—especially after age 40. Persistent fever beyond 3 days, unexplained weight loss, or breathlessness at rest should be evaluated by a doctor.',
  },
];

const serviceItemsHi: ServiceTranslation[] = [
  {
    title: 'हृदय रोग',
    description: 'आधुनिक निदान और उपचार विकल्पों के साथ व्यापक हृदय देखभाल।',
    details:
      'हृदय स्वास्थ्य जागरूकता आपको सीने में असुविधा, सांस फूलना और असामान्य थकान जैसे शुरुआती लक्षण पहचानने में मदद करती है। नियमित रक्तचाप जांच, संतुलित आहार और रोजाना गतिविधि जैसी साधारण आदतें दीर्घकालिक हृदय जोखिम को काफी कम कर सकती हैं।',
    highlights: ['रक्तचाप की निगरानी', 'हृदय-स्वस्थ आहार सुझाव', 'तुरंत देखभाल कब लें'],
    importantInfo:
      'पसीना, मितली या हाथ/जबड़े तक फैलने वाले सीने के दर्द के लिए तुरंत आपातकालीन देखभाल जरूरी है—इंतजार न करें। 40+ उम्र के वयस्कों को साल में कम से कम एक बार रक्तचाप जांचना चाहिए।',
  },
  {
    title: 'न्यूरोलॉजी',
    description: 'मस्तिष्क और तंत्रिका तंत्र की स्थितियों के लिए विशेषज्ञ न्यूरोलॉजिकल देखभाल।',
    details:
      'न्यूरोलॉजिकल जागरूकता में सिरदर्द, चक्कर, याददाश्त में बदलाव और तंत्रिका से जुड़े लक्षण शामिल हैं। अच्छी नींद, तनाव प्रबंधन और हाइड्रेशन मस्तिष्क स्वास्थ्य को सहारा देते हैं, जबकि लगातार या अचानक लक्षणों के लिए विशेषज्ञ से मिलना चाहिए।',
    highlights: ['माइग्रेन और सिरदर्द मार्गदर्शन', 'स्ट्रोक चेतावनी संकेत', 'मस्तिष्क स्वास्थ्य की आदतें'],
    importantInfo:
      'स्ट्रोक के लिए FAST याद रखें: Face (चेहरा झुकना), Arm (हाथ की कमजोरी), Speech (बोलने में कठिनाई)—Time (तुरंत आपातकालीन सेवा बुलाएं)। पहले से अलग अचानक तेज सिरदर्द भी तुरंत देखभाल मांगता है।',
  },
  {
    title: 'ऑर्थोपेडिक्स',
    description: 'न्यूनतम हस्तक्षेप वाली तकनीकों के साथ उन्नत हड्डी और जोड़ देखभाल।',
    details:
      'हड्डी और जोड़ जागरूकता चोट की रोकथाम, सही मुद्रा और गतिशीलता पर केंद्रित है। खिंचाव, मजबूत करने वाले व्यायाम और सुरक्षित उठाने की तकनीकें घुटने, पीठ और कंधों की रक्षा करती हैं—विशेषकर उम्र या शारीरिक काम के साथ।',
    highlights: ['जोड़ों के दर्द की रोकथाम', 'सुरक्षित व्यायाम सुझाव', 'फ्रैक्चर और मोच की देखभाल'],
    importantInfo:
      'नई चोट पर RICE याद रखें: Rest (आराम), Ice (बर्फ), Compression (दबाव), Elevation (उठाकर रखना)। जोड़ टेढ़ा दिखे, वजन न उठा पाएं, या 48 घंटे बाद दर्द/सूजन बढ़े तो डॉक्टर से मिलें।',
  },
  {
    title: 'नेत्र विज्ञान',
    description: 'नियमित जांच से जटिल सर्जरी तक पूर्ण नेत्र देखभाल सेवाएं।',
    details:
      'नेत्र स्वास्थ्य जागरूकता में नियमित दृष्टि जांच, स्क्रीन से ब्रेक और UV से सुरक्षा शामिल है। धुंधली दृष्टि, आंख में दर्द या अचानक दृष्टि हानि को तुरंत चिकित्सा ध्यान देना चाहिए।',
    highlights: ['डिजिटल आंख थकान से राहत', 'दृष्टि जांच अनुस्मारक', 'बाहर आंखों की सुरक्षा'],
    importantInfo:
      'अचानक दृष्टि हानि, रोशनी की चमक, या कई नए धब्बे गंभीर नेत्र आपातकाल का संकेत हो सकते हैं—उसी दिन देखभाल लें। 40+ वयस्कों को हर 1–2 साल में पूर्ण नेत्र जांच करानी चाहिए।',
  },
  {
    title: 'बाल रोग',
    description: 'शिशुओं, बच्चों और किशोरों के लिए विशेष देखभाल।',
    details:
      'बाल स्वास्थ्य जागरूकता टीकाकरण अनुसूची, पोषण, विकास निगरानी और घर पर बुखार प्रबंधन का समर्थन करती है। माता-पिता सीख सकते हैं कि हल्की बीमारी घर पर सुरक्षित रूप से संभाली जा सकती है और बाल रोग विशेषज्ञ कब जरूरी है।',
    highlights: ['टीकाकरण जागरूकता', 'बाल पोषण की बुनियाद', 'बुखार और हाइड्रेशन मार्गदर्शन'],
    importantInfo:
      'स्थानीय टीकाकरण अनुसूची समय पर पूरी करें—टीके जानलेवा बीमारियों से बचाते हैं। शिशुओं में निर्जलीकरण (बहुत सूखा मुंह, आंसू न आना, धंसी आंखें) के लिए तुरंत चिकित्सा ध्यान जरूरी है।',
  },
  {
    title: 'सामान्य चिकित्सा',
    description: 'आपकी सभी स्वास्थ्य जरूरतों और चिंताओं के लिए प्राथमिक देखभाल सेवाएं।',
    details:
      'सामान्य चिकित्सा रोजमर्रा के स्वास्थ्य को कवर करती है—मौसमी फ्लू और एलर्जी से लेकर मधुमेह और उच्च रक्तचाप जागरूकता तक। नियमित जांच, ईमानदार लक्षण ट्रैकिंग और निवारक स्क्रीनिंग दीर्घकालिक स्वास्थ्य की नींव हैं।',
    highlights: ['नियमित जांच मार्गदर्शन', 'सामान्य बीमारी की देखभाल', 'निवारक स्वास्थ्य आदतें'],
    importantInfo:
      'सालाना स्वास्थ्य जांच मधुमेह, उच्च रक्तचाप और खून की कमी को जल्दी पकड़ने में मदद करती है—विशेषकर 40+ उम्र में। 3 दिन से अधिक बुखार, बिना कारण वजन घटना, या आराम पर सांस फूलना डॉक्टर से जांच कराएं।',
  },
];

export const translations: Record<Language, Translations> = {
  en: {
    hero: {
      healthInfo: 'Health Information',
      tagline: 'Should Be Accessible to Everyone.',
      paragraph:
        'Ask questions using text, voice, or images and receive simple, easy-to-understand health awareness and preventive guidance—completely free. Whether you are unsure about common symptoms, looking for home care tips, or want to know when to visit a doctor, Sehat Dost helps you make informed decisions with clear, reliable information in everyday language—anytime, anywhere.',
    },
    services: {
      heading: 'Comprehensive Healthcare Solutions',
      learnMore: 'Learn More',
      showLess: 'Show Less',
      importantLabel: 'Good to know',
    },
    serviceItems: serviceItemsEn,
    footer: {
      tagline: 'Your trusted health awareness companion',
      mission: 'Free healthcare guidance for every family, in simple everyday language.',
      disclaimer:
        'Sehat Dost provides general health awareness only. It does not diagnose, prescribe, or replace a qualified doctor.',
      freeForAll: 'Free · For everyone · Made for rural India',
      copyright: '© 2026 Sehat Dost. All rights reserved.',
    },
    desktop: {
      paragraph:
        'Healthcare and health awareness are the foundation of a stronger, healthier society. When people understand their health, recognize early warning signs, and adopt preventive habits, they live longer and better lives. Accessible health information empowers every individual—regardless of background or income—to make informed decisions, reduce risks, and seek timely care before small concerns become serious conditions. Regular checkups, vaccination, nutrition, mental well-being, and understanding common illnesses all play a vital role in keeping communities safe and resilient. In many parts of the world, preventable diseases still take lives simply because reliable health guidance is out of reach. By making healthcare knowledge free, simple, and available in everyday language, we help families protect themselves, support one another, and build a future where good health is a right, not a privilege. Awareness is not just knowledge; it is the first step toward dignity, prevention, and well-being for all.',
    },
    chat: {
      welcome:
        'Hello! I am Sehat Dost. Ask me any health awareness or preventive care question in simple language.',
      thinking: 'Sehat Dost is thinking...',
      assistantSubtitle: 'Health chat assistant',
      placeholder: 'Type your health question...',
      connectionError: 'Unable to connect to Sehat Dost. Please try again.',
      backToServices: 'Back to services',
      sendMessage: 'Send message',
      openChat: 'Open chat',
    },
    assistant: {
      emergency:
        '⚠ This may require immediate medical attention. Please visit the nearest hospital or call emergency services.',
      doctorRecommended: 'A doctor visit is recommended for this concern.',
      homeCareSufficient: 'Home care may be sufficient, but monitor your symptoms closely.',
      severity: 'Severity',
      possibleConditions: 'Possible Conditions',
      prevention: 'Prevention',
      homeCare: 'Home Care',
      doctorVisit: 'Doctor Visit',
      emergencyLabel: 'Emergency',
      yes: 'Yes',
      no: 'No',
      severityLevels: {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
      },
    },
    language: {
      switchLabel: 'Switch to Hindi',
    },
    notification: {
      appName: 'Sehat Dost',
      message: 'Be aware of dengue !!',
    },
    pageTitle: 'Sehat Dost - Healthcare Awareness',
  },
  hi: {
    hero: {
      healthInfo: 'स्वास्थ्य जानकारी',
      tagline: 'सभी के लिए सुलभ होनी चाहिए।',
      paragraph:
        'टेक्स्ट, आवाज या तस्वीरों के जरिए सवाल पूछें और सरल, समझने में आसान स्वास्थ्य जागरूकता और निवारक मार्गदर्शन पाएं—बिल्कुल मुफ्त। चाहे आप सामान्य लक्षणों के बारे में अनिश्चित हों, घरेलू देखभाल के सुझाव चाहते हों, या जानना चाहते हों कि डॉक्टर के पास कब जाएं, Sehat Dost आपको स्पष्ट, विश्वसनीय जानकारी के साथ सही फैसले लेने में मदद करता है—कभी भी, कहीं भी।',
    },
    services: {
      heading: 'व्यापक स्वास्थ्य समाधान',
      learnMore: 'और जानें',
      showLess: 'कम दिखाएं',
      importantLabel: 'जानना जरूरी',
    },
    serviceItems: serviceItemsHi,
    footer: {
      tagline: 'आपका भरोसेमंद स्वास्थ्य जागरूकता साथी',
      mission: 'हर परिवार के लिए मुफ्त स्वास्थ्य मार्गदर्शन, सरल रोजमर्रा की भाषा में।',
      disclaimer:
        'Sehat Dost केवल सामान्य स्वास्थ्य जागरूकता देता है। यह निदान, दवा लिखना, या योग्य डॉक्टर की जगह नहीं लेता।',
      freeForAll: 'मुफ्त · सभी के लिए · ग्रामीण भारत के लिए',
      copyright: '© 2026 Sehat Dost. सर्वाधिकार सुरक्षित।',
    },
    desktop: {
      paragraph:
        'स्वास्थ्य सेवा और स्वास्थ्य जागरूकता एक मजबूत, स्वस्थ समाज की नींव हैं। जब लोग अपने स्वास्थ्य को समझते हैं, शुरुआती चेतावनी संकेत पहचानते हैं और निवारक आदतें अपनाते हैं, तो वे लंबा और बेहतर जीवन जीते हैं। सुलभ स्वास्थ्य जानकारी हर व्यक्ति को—पृष्ठभूमि या आय की परवाह किए बिना—सूचित निर्णय लेने, जोखिम कम करने और छोटी चिंताओं के गंभीर होने से पहले समय पर देखभाल लेने का अधिकार देती है। नियमित जांच, टीकाकरण, पोषण, मानसिक स्वास्थ्य और सामान्य बीमारियों की समझ समुदायों को सुरक्षित और मजबूत रखने में महत्वपूर्ण भूमिका निभाती है। दुनिया के कई हिस्सों में, रोकथाम योग्य बीमारियां अभी भी जान लेती हैं क्योंकि विश्वसनीय स्वास्थ्य मार्गदर्शन पहुंच से बाहर है। स्वास्थ्य ज्ञान को मुफ्त, सरल और रोजमर्रा की भाषा में उपलब्ध कराकर, हम परिवारों को खुद की रक्षा करने, एक-दूसरे का सहारा बनने और ऐसे भविष्य की नींव रखने में मदद करते हैं जहां अच्छा स्वास्थ्य विशेषाधिकार नहीं, अधिकार है। जागरूकता केवल ज्ञान नहीं; यह गरिमा, रोकथाम और सभी के कल्याण की ओर पहला कदम है।',
    },
    chat: {
      welcome:
        'नमस्ते! मैं Sehat Dost हूं। मुझसे सरल भाषा में कोई भी स्वास्थ्य जागरूकता या निवारक देखभाल का सवाल पूछें।',
      thinking: 'Sehat Dost सोच रहा है...',
      assistantSubtitle: 'स्वास्थ्य चैट सहायक',
      placeholder: 'अपना स्वास्थ्य सवाल लिखें...',
      connectionError: 'Sehat Dost से कनेक्ट नहीं हो पाया। कृपया फिर से कोशिश करें।',
      backToServices: 'सेवाओं पर वापस',
      sendMessage: 'संदेश भेजें',
      openChat: 'चैट खोलें',
    },
    assistant: {
      emergency:
        '⚠ इसके लिए तुरंत चिकित्सा ध्यान की जरूरत हो सकती है। कृपया नजदीकी अस्पताल जाएं या आपातकालीन सेवाओं को कॉल करें।',
      doctorRecommended: 'इस समस्या के लिए डॉक्टर से मिलने की सलाह दी जाती है।',
      homeCareSufficient: 'घरेलू देखभाल पर्याप्त हो सकती है, लेकिन अपने लक्षणों पर नजर रखें।',
      severity: 'गंभीरता',
      possibleConditions: 'संभावित स्थितियां',
      prevention: 'रोकथाम',
      homeCare: 'घरेलू देखभाल',
      doctorVisit: 'डॉक्टर से मिलें',
      emergencyLabel: 'आपातकाल',
      yes: 'हां',
      no: 'नहीं',
      severityLevels: {
        low: 'कम',
        medium: 'मध्यम',
        high: 'अधिक',
      },
    },
    language: {
      switchLabel: 'Switch to English',
    },
    notification: {
      appName: 'Sehat Dost',
      message: 'डेंगू से सावधान रहें !!',
    },
    pageTitle: 'Sehat Dost - स्वास्थ्य जागरूकता',
  },
};
