import { Language } from '../types/health';

export interface TranslationBundle {
  brandName: string;
  nav: {
    home: string;
    chat: string;
    diseases: string;
    prevention: string;
    dashboard: string;
    about: string;
    language: string;
    loginRegister: string;
    logout: string;
  };
  hero: {
    badge: string;
    heading: string;
    description: string;
    askButton: string;
    exploreButton: string;
    statDiseases: string;
    statLanguages: string;
    statTriage: string;
    statAvailable: string;
  };
  features: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
  };
  disclaimer: {
    title: string;
    text: string;
  };
  chat: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    quickPromptsTitle: string;
    quickPrompts: string[];
    welcome: string;
    pipelineTitle: string;
    riskLabel: string;
    selfCareTitle: string;
    seekHelpTitle: string;
    matchedConditionsTitle: string;
    riskLevels: {
      low: string;
      moderate: string;
      urgent: string;
    };
  };
  diseases: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    symptomsLabel: string;
    preventionLabel: string;
    seekHelpLabel: string;
    causesLabel: string;
    saveButton: string;
    savedButton: string;
    askAboutButton: string;
  };
  prevention: {
    title: string;
    subtitle: string;
    markDone: string;
    completed: string;
    progressLabel: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    savedDiseases: string;
    preventionProgress: string;
    recentChecks: string;
    noChecks: string;
    noSaved: string;
    alertsTitle: string;
    alerts: {
      title: string;
      detail: string;
      level: 'info' | 'warning';
    }[];
  };
  about: {
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    pillarsTitle: string;
    pillars: string[];
  };
  auth: {
    loginTitle: string;
    registerTitle: string;
    nameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    loginBtn: string;
    registerBtn: string;
    switchToRegister: string;
    switchToLogin: string;
    signedInAs: string;
  };
}

export const translations: Record<Language, TranslationBundle> = {
  en: {
    brandName: 'HealthAI',
    nav: {
      home: 'Home',
      chat: 'Chat Assistant',
      diseases: 'Diseases',
      prevention: 'Prevention',
      dashboard: 'Dashboard',
      about: 'About',
      language: 'Language',
      loginRegister: 'Login / Register',
      logout: 'Logout',
    },
    hero: {
      badge: 'Public Health Education & Symptom Awareness',
      heading: 'AI-Powered Public Health Awareness',
      description:
        'Understand symptoms, learn prevention strategies, and make informed decisions about when to seek professional care.',
      askButton: 'Ask AI Health Assistant',
      exploreButton: 'Explore Diseases',
      statDiseases: 'Curated Conditions',
      statLanguages: 'Languages (EN / TE / HI)',
      statTriage: 'Risk Awareness Levels',
      statAvailable: '24/7 Educational Access',
    },
    features: {
      title: 'Main Features',
      subtitle: 'Trusted public health tools designed for clarity, speed, and accessibility.',
      items: [
        { title: 'AI Health Assistant', desc: 'Get instant health information.' },
        { title: 'Symptom Awareness', desc: 'Understand your symptoms.' },
        { title: 'Disease Information', desc: 'Learn about common diseases.' },
        { title: 'Prevention Guidance', desc: 'Get simple tips for better health.' },
        { title: 'Risk Awareness', desc: 'Know when to seek medical help.' },
        { title: 'Multilingual Support', desc: 'English, Telugu and Hindi.' },
      ],
    },
    howItWorks: {
      title: 'How It Works',
      subtitle: 'Five transparent steps from your question to actionable awareness.',
      steps: [
        { title: 'Ask a Question.', desc: 'Describe your symptom, disease query, or prevention question.' },
        { title: 'AI Understands Your Query.', desc: 'Natural language matching identifies intent and key symptoms.' },
        { title: 'Trusted Information is Retrieved.', desc: 'Curated public health guidance is fetched from our knowledge base.' },
        { title: 'Risk Awareness is Performed.', desc: 'Red-flag indicators are checked to highlight care urgency.' },
        { title: 'You Receive a Helpful Response.', desc: 'Clear self-care tips, warning signs, and next steps appear.' },
      ],
    },
    disclaimer: {
      title: 'Important Disclaimer',
      text: 'This platform provides health information for awareness and education. It does not diagnose diseases or replace professional medical advice.',
    },
    chat: {
      title: 'AI Health Assistant',
      subtitle: 'Ask about symptoms, common illnesses, or when to visit a doctor.',
      placeholder: 'Describe a symptom or ask a health question (e.g., high fever with body aches)...',
      send: 'Ask HealthAI',
      quickPromptsTitle: 'Try a sample question',
      quickPrompts: [
        'I have fever and severe joint pain for 2 days',
        'Persistent dry cough and mild shortness of breath',
        'How can I prevent dengue and malaria at home?',
        'Frequent thirst, fatigue, and blurred vision',
      ],
      welcome:
        'Hello! I am the HealthAI Assistant. Ask me about symptoms, diseases, or prevention tips in English, Telugu, or Hindi. Remember, I provide educational awareness and not a medical diagnosis.',
      pipelineTitle: 'How HealthAI Processed Your Query',
      riskLabel: 'Risk Awareness Level',
      selfCareTitle: 'Prevention & General Care Tips',
      seekHelpTitle: 'When to Seek Medical Help',
      matchedConditionsTitle: 'Related Conditions for Awareness',
      riskLevels: {
        low: 'Low Risk – Monitor & Self-Care',
        moderate: 'Moderate Risk – Consult a Doctor Soon',
        urgent: 'Urgent – Seek Immediate Medical Attention',
      },
    },
    diseases: {
      title: 'Disease Information Encyclopedia',
      subtitle: 'Learn about causes, symptoms, prevention, and warning signs for common conditions.',
      searchPlaceholder: 'Search diseases or symptoms...',
      allCategories: 'All Categories',
      symptomsLabel: 'Common Symptoms',
      preventionLabel: 'Prevention Strategies',
      seekHelpLabel: 'When to Seek Medical Help',
      causesLabel: 'Overview & Causes',
      saveButton: 'Bookmark',
      savedButton: 'Bookmarked',
      askAboutButton: 'Ask AI About This',
    },
    prevention: {
      title: 'Prevention Guidance',
      subtitle: 'Simple daily habits and public health practices for healthier living.',
      markDone: 'Mark as Practiced',
      completed: 'Practiced',
      progressLabel: 'Prevention Habits Practiced',
    },
    dashboard: {
      title: 'Public Health Awareness Dashboard',
      subtitle: 'Track your saved conditions, practiced prevention habits, and recent symptom checks.',
      savedDiseases: 'Bookmarked Diseases',
      preventionProgress: 'Prevention Habits',
      recentChecks: 'Recent Symptom & Risk Checks',
      noChecks: 'No symptom checks yet. Try asking the AI Health Assistant!',
      noSaved: 'No bookmarked diseases yet. Explore the Diseases page to save topics.',
      alertsTitle: 'Seasonal Public Health Advisories',
      alerts: [
        {
          title: 'Monsoon Vector-Borne Prevention',
          detail: 'Eliminate standing water around homes weekly to reduce Aedes and Anopheles mosquito breeding.',
          level: 'warning',
        },
        {
          title: 'Hydration & Heat Safety',
          detail: 'Drink clean, boiled or filtered water regularly and avoid peak afternoon sun exposure.',
          level: 'info',
        },
      ],
    },
    about: {
      title: 'About HealthAI',
      subtitle: 'Bridging the gap between complex medical jargon and everyday public health awareness.',
      missionTitle: 'Our Mission',
      missionBody:
        'HealthAI empowers communities with accessible, multilingual health education. By combining structured symptom awareness, trusted disease information, and clear risk-triage guidance, we help people make informed decisions about self-care and timely medical consultations.',
      pillarsTitle: 'Core Principles',
      pillars: [
        'Clarity over complexity: easy-to-understand language for every household.',
        'Safety first: transparent red-flag risk awareness and prominent medical disclaimers.',
        'Inclusive access: native support for English, Telugu, and Hindi.',
      ],
    },
    auth: {
      loginTitle: 'Welcome Back to HealthAI',
      registerTitle: 'Create Your HealthAI Account',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      loginBtn: 'Sign In',
      registerBtn: 'Create Account',
      switchToRegister: 'New to HealthAI? Create an account',
      switchToLogin: 'Already have an account? Sign in',
      signedInAs: 'Signed in as',
    },
  },
  te: {
    brandName: 'HealthAI',
    nav: {
      home: 'హోమ్',
      chat: 'చాట్ అసిస్టెంట్',
      diseases: 'వ్యాధులు',
      prevention: 'నివారణ',
      dashboard: 'డ్యాష్‌బోర్డ్',
      about: 'గురించి',
      language: 'భాష',
      loginRegister: 'లాగిన్ / రిజిస్టర్',
      logout: 'లాగ్ అవుట్',
    },
    hero: {
      badge: 'ప్రజా ఆరోగ్య అవగాహన & లక్షణాల సమాచారం',
      heading: 'AI-ఆధారిత ప్రజా ఆరోగ్య అవగాహన',
      description:
        'లక్షణాలను అర్థం చేసుకోండి, నివారణ వ్యూహాలను నేర్చుకోండి మరియు ఎప్పుడు వైద్య సహాయం తీసుకోవాలో సరైన నిర్ణయాలు తీసుకోండి.',
      askButton: 'AI హెల్త్ అసిస్టెంట్‌ను అడగండి',
      exploreButton: 'వ్యాధులను చూడండి',
      statDiseases: 'ముఖ్య వ్యాధులు',
      statLanguages: 'భాషలు (EN / TE / HI)',
      statTriage: 'ప్రమాద స్థాయిలు',
      statAvailable: '24/7 ఆరోగ్య సమాచారం',
    },
    features: {
      title: 'ప్రధాన ఫీచర్లు',
      subtitle: 'స్పష్టత, వేగం మరియు అందరికీ అందుబాటులో ఉండే ప్రజా ఆరోగ్య సాధనాలు.',
      items: [
        { title: 'AI హెల్త్ అసిస్టెంట్', desc: 'తక్షణ ఆరోగ్య సమాచారాన్ని పొందండి.' },
        { title: 'లక్షణాల అవగాహన', desc: 'మీ లక్షణాలను అర్థం చేసుకోండి.' },
        { title: 'వ్యాధుల సమాచారం', desc: 'సాధారణ వ్యాధుల గురించి తెలుసుకోండి.' },
        { title: 'నివారణ మార్గదర్శనం', desc: 'మెరుగైన ఆరోగ్యం కోసం సులభమైన చిట్కాలు.' },
        { title: 'ప్రమాద అవగాహన', desc: 'ఎప్పుడు వైద్య సహాయం తీసుకోవాలో తెలుసుకోండి.' },
        { title: 'బహుభాషా మద్దతు', desc: 'ఇంగ్లీష్, తెలుగు మరియు హిందీ.' },
      ],
    },
    howItWorks: {
      title: 'ఇది ఎలా పనిచేస్తుంది',
      subtitle: 'మీ ప్రశ్న నుండి ఉపయోగకరమైన అవగాహన వరకు ఐదు సులభ దశలు.',
      steps: [
        { title: 'ప్రశ్న అడగండి.', desc: 'మీ లక్షణం, వ్యాధి లేదా నివారణ సందేహాన్ని నమోదు చేయండి.' },
        { title: 'AI మీ ప్రశ్నను అర్థం చేసుకుంటుంది.', desc: 'కీలక లక్షణాలు మరియు అవసరాన్ని గుర్తిస్తుంది.' },
        { title: 'నమ్మకమైన సమాచారం పొందబడుతుంది.', desc: 'ఆరోగ్య డేటాబేస్ నుండి సరైన సమాచారం సేకరించబడుతుంది.' },
        { title: 'ప్రమాద అవగాహన చేయబడుతుంది.', desc: 'అత్యవసర సంకేతాలు ఉన్నాయో లేదో తనిఖీ చేస్తుంది.' },
        { title: 'మీరు సహాయక సమాధానం పొందుతారు.', desc: 'నివారణ చిట్కాలు మరియు తదుపరి చర్యలు చూపబడతాయి.' },
      ],
    },
    disclaimer: {
      title: 'ముఖ్యమైన గమనిక (Disclaimer)',
      text: 'ఈ ప్లాట్‌ఫారమ్ అవగాహన మరియు విద్య కోసం ఆరోగ్య సమాచారాన్ని అందిస్తుంది. ఇది వ్యాధులను నిర్ధారించదు లేదా వైద్య సలహాకు ప్రత్యామ్నాయం కాదు.',
    },
    chat: {
      title: 'AI హెల్త్ అసిస్టెంట్',
      subtitle: 'లక్షణాలు, సాధారణ వ్యాధులు లేదా వైద్యుడిని ఎప్పుడు సంప్రదించాలో అడగండి.',
      placeholder: 'మీ లక్షణం లేదా ఆరోగ్య ప్రశ్నను ఇక్కడ టైప్ చేయండి...',
      send: 'అడగండి',
      quickPromptsTitle: 'నమూనా ప్రశ్నను ప్రయత్నించండి',
      quickPrompts: [
        'నాకు 2 రోజులుగా జ్వరం మరియు కీళ్ల నొప్పులు ఉన్నాయి',
        'నిరంతర పొడి దగ్గు మరియు శ్వాస తీసుకోవడంలో ఇబ్బంది',
        'డెంగ్యూ మరియు మలేరియా నివారణ ఎలా చేయాలి?',
        'ఎక్కువ దాహం, అలసట మరియు చూపు మసకబారడం',
      ],
      welcome:
        'నమస్కారం! నేను HealthAI అసిస్టెంట్‌ను. ఇంగ్లీష్, తెలుగు లేదా హిందీలో లక్షణాలు, వ్యాధులు లేదా నివారణ చిట్కాల గురించి అడగండి.',
      pipelineTitle: 'HealthAI మీ ప్రశ్నను ఎలా విశ్లేషించింది',
      riskLabel: 'ప్రమాద అవగాహన స్థాయి',
      selfCareTitle: 'నివారణ & సాధారణ జాగ్రత్తలు',
      seekHelpTitle: 'వైద్య సహాయం ఎప్పుడు తీసుకోవాలి',
      matchedConditionsTitle: 'సంబంధిత వ్యాధుల సమాచారం',
      riskLevels: {
        low: 'తక్కువ ప్రమాదం – గమనించండి & జాగ్రత్తలు తీసుకోండి',
        moderate: 'మధ్యస్థ ప్రమాదం – త్వరలో వైద్యుడిని సంప్రదించండి',
        urgent: 'అత్యవసరం – వెంటనే వైద్య సహాయం తీసుకోండి',
      },
    },
    diseases: {
      title: 'వ్యాధుల సమాచార కోశం',
      subtitle: 'సాధారణ వ్యాధుల కారణాలు, లక్షణాలు, నివారణ మరియు హెచ్చరిక సంకేతాలను తెలుసుకోండి.',
      searchPlaceholder: 'వ్యాధులు లేదా లక్షణాలను శోధించండి...',
      allCategories: 'అన్ని వర్గాలు',
      symptomsLabel: 'సాధారణ లక్షణాలు',
      preventionLabel: 'నివారణ పద్ధతులు',
      seekHelpLabel: 'వైద్య సహాయం ఎప్పుడు తీసుకోవాలి',
      causesLabel: 'అవలోకనం & కారణాలు',
      saveButton: 'సేవ్ చేయండి',
      savedButton: 'సేవ్ చేయబడింది',
      askAboutButton: 'AI ని అడగండి',
    },
    prevention: {
      title: 'నివారణ మార్గదర్శనం',
      subtitle: 'మెరుగైన ఆరోగ్యం కోసం రోజువారీ సులభమైన అలవాట్లు.',
      markDone: 'అభ్యాసం చేసినట్లు గుర్తించండి',
      completed: 'పూర్తయింది',
      progressLabel: 'పాటించిన నివారణ అలవాట్లు',
    },
    dashboard: {
      title: 'ప్రజా ఆరోగ్య అవగాహన డ్యాష్‌బోర్డ్',
      subtitle: 'మీరు సేవ్ చేసిన వ్యాధులు, నివారణ అలవాట్లు మరియు ఇటీవలి తనిఖీలను చూడండి.',
      savedDiseases: 'సేవ్ చేసిన వ్యాధులు',
      preventionProgress: 'నివారణ అలవాట్లు',
      recentChecks: 'ఇటీవలి లక్షణాల తనిఖీలు',
      noChecks: 'ఇంకా తనిఖీలు లేవు. AI హెల్త్ అసిస్టెంట్‌ను అడగండి!',
      noSaved: 'ఇంకా సేవ్ చేసిన వ్యాధులు లేవు.',
      alertsTitle: 'సీజనల్ ప్రజా ఆరోగ్య సూచనలు',
      alerts: [
        {
          title: 'దోమల ద్వారా వచ్చే వ్యాధుల నివారణ',
          detail: 'ఇంటి చుట్టూ నీరు నిల్వ ఉండకుండా చూసుకోండి.',
          level: 'warning',
        },
        {
          title: 'నీరు & వేసవి జాగ్రత్తలు',
          detail: 'శుభ్రమైన, కాచి చల్లార్చిన నీరు త్రాగండి.',
          level: 'info',
        },
      ],
    },
    about: {
      title: 'HealthAI గురించి',
      subtitle: 'సంక్లిష్టమైన వైద్య పదాలను సాధారణ ప్రజలకు సులభంగా అర్థమయ్యేలా అందించడం.',
      missionTitle: 'మా లక్ష్యం',
      missionBody:
        'HealthAI బహుభాషా ఆరోగ్య విద్య ద్వారా సమాజాన్ని శక్తివంతం చేస్తుంది. లక్షణాల అవగాహన మరియు నివారణ మార్గదర్శనం అందిస్తుంది.',
      pillarsTitle: 'ప్రధాన సూత్రాలు',
      pillars: [
        'సులభమైన భాషలో స్పష్టమైన సమాచారం.',
        'భద్రతకు ప్రాధాన్యత మరియు స్పష్టమైన వైద్య గమనికలు.',
        'ఇంగ్లీష్, తెలుగు మరియు హిందీ భాషలలో మద్దతు.',
      ],
    },
    auth: {
      loginTitle: 'HealthAI లోకి స్వాగతం',
      registerTitle: 'కొత్త HealthAI ఖాతాను సృష్టించండి',
      nameLabel: 'పూర్తి పేరు',
      emailLabel: 'ఇమెయిల్ చిరునామా',
      passwordLabel: 'పాస్‌వర్డ్',
      loginBtn: 'లాగిన్ చేయండి',
      registerBtn: 'ఖాతా సృష్టించండి',
      switchToRegister: 'ఖాతా లేదా? కొత్తది సృష్టించండి',
      switchToLogin: 'ఇప్పటికే ఖాతా ఉందా? లాగిన్ చేయండి',
      signedInAs: 'లాగిన్ అయినవారు',
    },
  },
  hi: {
    brandName: 'HealthAI',
    nav: {
      home: 'होम',
      chat: 'चैट असिस्टेंट',
      diseases: 'रोग',
      prevention: 'रोकथाम',
      dashboard: 'डैशबोर्ड',
      about: 'हमारे बारे में',
      language: 'भाषा',
      loginRegister: 'लॉगिन / रजिस्टर',
      logout: 'लॉग आउट',
    },
    hero: {
      badge: 'सार्वजनिक स्वास्थ्य शिक्षा एवं लक्षण जागरूकता',
      heading: 'AI-संचालित सार्वजनिक स्वास्थ्य जागरूकता',
      description:
        'लक्षणों को समझें, रोकथाम की रणनीतियाँ सीखें और पेशेवर चिकित्सा सहायता लेने के समय के बारे में सही निर्णय लें।',
      askButton: 'AI हेल्थ असिस्टेंट से पूछें',
      exploreButton: 'रोगों के बारे में जानें',
      statDiseases: 'प्रमुख रोग',
      statLanguages: 'भाषाएँ (EN / TE / HI)',
      statTriage: 'जोखिम जागरूकता स्तर',
      statAvailable: '24/7 शैक्षिक पहुँच',
    },
    features: {
      title: 'मुख्य विशेषताएँ',
      subtitle: 'स्पष्टता, गति और सुलभता के लिए डिज़ाइन किए गए सार्वजनिक स्वास्थ्य उपकरण।',
      items: [
        { title: 'AI हेल्थ असिस्टेंट', desc: 'तुरंत स्वास्थ्य जानकारी प्राप्त करें।' },
        { title: 'लक्षण जागरूकता', desc: 'अपने लक्षणों को समझें।' },
        { title: 'रोग जानकारी', desc: 'सामान्य रोगों के बारे में जानें।' },
        { title: 'रोकथाम मार्गदर्शन', desc: 'बेहतर स्वास्थ्य के लिए सरल सुझाव।' },
        { title: 'जोखिम जागरूकता', desc: 'जानें कि चिकित्सा सहायता कब लेनी है।' },
        { title: 'बहुभाषी समर्थन', desc: 'अंग्रेजी, तेलुगु और हिंदी।' },
      ],
    },
    howItWorks: {
      title: 'यह कैसे काम करता है',
      subtitle: 'आपके प्रश्न से लेकर उपयोगी जागरूकता तक पाँच सरल चरण।',
      steps: [
        { title: 'प्रश्न पूछें।', desc: 'अपना लक्षण, रोग या रोकथाम से जुड़ा प्रश्न दर्ज करें।' },
        { title: 'AI आपका प्रश्न समझता है।', desc: 'प्रमुख लक्षणों और उद्देश्य की पहचान की जाती है।' },
        { title: 'विश्वसनीय जानकारी प्राप्त होती है।', desc: 'ज्ञान आधार से सटीक स्वास्थ्य मार्गदर्शन लिया जाता है।' },
        { title: 'जोखिम जागरूकता की जाती है।', desc: 'चेतावनी संकेतों की जाँच कर गंभीरता बताई जाती है।' },
        { title: 'आपको उपयोगी उत्तर मिलता है।', desc: 'रोकथाम के उपाय और अगले कदम दिखाए जाते हैं।' },
      ],
    },
    disclaimer: {
      title: 'महत्वपूर्ण अस्वीकरण (Disclaimer)',
      text: 'यह प्लेटफ़ॉर्म जागरूकता और शिक्षा के लिए स्वास्थ्य जानकारी प्रदान करता है। यह रोगों का निदान नहीं करता है और न ही पेशेवर चिकित्सा सलाह का विकल्प है।',
    },
    chat: {
      title: 'AI हेल्थ असिस्टेंट',
      subtitle: 'लक्षणों, सामान्य बीमारियों या डॉक्टर से मिलने के समय के बारे में पूछें।',
      placeholder: 'कोई लक्षण या स्वास्थ्य प्रश्न लिखें (जैसे, तेज बुखार और शरीर में दर्द)...',
      send: 'HealthAI से पूछें',
      quickPromptsTitle: 'उदाहरण प्रश्न आज़माएँ',
      quickPrompts: [
        'मुझे 2 दिनों से बुखार और जोड़ों में तेज दर्द है',
        'लगातार सूखी खांसी और सांस लेने में हल्की दिक्कत',
        'घर पर डेंगू और मलेरिया से बचाव कैसे करें?',
        'बार-बार प्यास लगना, थकान और धुंधली दृष्टि',
      ],
      welcome:
        'नमस्ते! मैं HealthAI असिस्टेंट हूँ। अंग्रेजी, तेलुगु या हिंदी में लक्षणों, रोगों या रोकथाम के बारे में पूछें। यह केवल शैक्षिक जागरूकता के लिए है।',
      pipelineTitle: 'HealthAI ने आपके प्रश्न को कैसे संसाधित किया',
      riskLabel: 'जोखिम जागरूकता स्तर',
      selfCareTitle: 'रोकथाम और सामान्य देखभाल सुझाव',
      seekHelpTitle: 'चिकित्सा सहायता कब लें',
      matchedConditionsTitle: 'जागरूकता के लिए संबंधित स्थितियाँ',
      riskLevels: {
        low: 'कम जोखिम – निगरानी और स्व-देखभाल',
        moderate: 'मध्यम जोखिम – जल्द डॉक्टर से मिलें',
        urgent: 'अत्यावश्यक – तुरंत चिकित्सा सहायता लें',
      },
    },
    diseases: {
      title: 'रोग जानकारी विश्वकोश',
      subtitle: 'सामान्य रोगों के कारण, लक्षण, रोकथाम और चेतावनी संकेतों के बारे में जानें।',
      searchPlaceholder: 'रोग या लक्षण खोजें...',
      allCategories: 'सभी श्रेणियाँ',
      symptomsLabel: 'सामान्य लक्षण',
      preventionLabel: 'रोकथाम के उपाय',
      seekHelpLabel: 'चिकित्सा सहायता कब लें',
      causesLabel: 'विवरण और कारण',
      saveButton: 'बुकमार्क करें',
      savedButton: 'बुकमार्क किया गया',
      askAboutButton: 'AI से पूछें',
    },
    prevention: {
      title: 'रोकथाम मार्गदर्शन',
      subtitle: 'बेहतर स्वास्थ्य के लिए सरल दैनिक आदतें और सार्वजनिक स्वास्थ्य अभ्यास।',
      markDone: 'अभ्यास के रूप में चिह्नित करें',
      completed: 'अभ्यास किया गया',
      progressLabel: 'अभ्यास की गई रोकथाम आदतें',
    },
    dashboard: {
      title: 'सार्वजनिक स्वास्थ्य जागरूकता डैशबोर्ड',
      subtitle: 'अपने सहेजे गए रोग, रोकथाम की आदतें और हाल के लक्षण जाँच देखें।',
      savedDiseases: 'बुकमार्क किए गए रोग',
      preventionProgress: 'रोकथाम आदतें',
      recentChecks: 'हाल की लक्षण और जोखिम जाँच',
      noChecks: 'अभी तक कोई जाँच नहीं। AI हेल्थ असिस्टेंट से पूछें!',
      noSaved: 'अभी तक कोई बुकमार्क किया गया रोग नहीं।',
      alertsTitle: 'मौसमी सार्वजनिक स्वास्थ्य सलाह',
      alerts: [
        {
          title: 'मच्छर जनित रोगों से बचाव',
          detail: 'घर के आसपास पानी जमा न होने दें ताकि डेंगू और मलेरिया के मच्छर न पनपें।',
          level: 'warning',
        },
        {
          title: 'हाइड्रेशन और स्वच्छ जल',
          detail: 'नियमित रूप से स्वच्छ, उबला या फ़िल्टर किया हुआ पानी पिएँ।',
          level: 'info',
        },
      ],
    },
    about: {
      title: 'HealthAI के बारे में',
      subtitle: 'जटिल चिकित्सा शब्दों और रोज़मर्रा की स्वास्थ्य जागरूकता के बीच की दूरी को पाटना।',
      missionTitle: 'हमारा मिशन',
      missionBody:
        'HealthAI सुलभ, बहुभाषी स्वास्थ्य शिक्षा के माध्यम से समुदायों को सशक्त बनाता है ताकि लोग समय पर सही स्वास्थ्य निर्णय ले सकें।',
      pillarsTitle: 'मुख्य सिद्धांत',
      pillars: [
        'सरल और स्पष्ट भाषा में विश्वसनीय जानकारी।',
        'सुरक्षा सर्वप्रथम: स्पष्ट जोखिम चेतावनी और चिकित्सा अस्वीकरण।',
        'अंग्रेजी, तेलुगु और हिंदी में समावेशी पहुँच।',
      ],
    },
    auth: {
      loginTitle: 'HealthAI में आपका स्वागत है',
      registerTitle: 'अपना HealthAI खाता बनाएँ',
      nameLabel: 'पूरा नाम',
      emailLabel: 'ईमेल पता',
      passwordLabel: 'पासवर्ड',
      loginBtn: 'साइन इन करें',
      registerBtn: 'खाता बनाएँ',
      switchToRegister: 'नए उपयोगकर्ता हैं? खाता बनाएँ',
      switchToLogin: 'पहले से खाता है? साइन इन करें',
      signedInAs: 'लॉगिन किया गया',
    },
  },
};
