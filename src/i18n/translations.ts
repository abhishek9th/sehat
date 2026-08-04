import type { AwarenessItem } from './awarenessContent';
import { awarenessItemsEn, awarenessItemsHi } from './awarenessContent';

export type Language = 'en' | 'hi';

export interface Translations {
  hero: {
    healthInfo: string;
    tagline: string;
    paragraph: string;
  };
  services: {
    heading: string;
    rememberLabel: string;
  };
  awarenessItems: AwarenessItem[];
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
      rememberLabel: 'Remember',
    },
    awarenessItems: awarenessItemsEn,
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
    pageTitle: 'SEHATDOST — सेहतदोस्त | Trusted Health Information',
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
      rememberLabel: 'याद रखें',
    },
    awarenessItems: awarenessItemsHi,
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
    pageTitle: 'SEHATDOST — सेहतदोस्त | विश्वसनीय स्वास्थ्य जानकारी',
  },
};
