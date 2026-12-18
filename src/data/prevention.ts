import { PreventionItem } from '../types/health';

export const preventionData: PreventionItem[] = [
  {
    id: 'hand-hygiene',
    category: 'hygiene',
    title: {
      en: 'Hand & Respiratory Hygiene',
      te: 'చేతులు & శ్వాసకోశ పరిశుభ్రత',
      hi: 'हाथ और श्वसन स्वच्छता',
    },
    description: {
      en: 'Reduce viral and bacterial transmission in everyday settings.',
      te: 'రోజువారీ జీవితంలో వైరల్ మరియు బ్యాక్టీరియా వ్యాప్తిని తగ్గించండి.',
      hi: 'दैनिक जीवन में वायरल और बैक्टीरियल संक्रमण के फैलाव को कम करें।',
    },
    steps: {
      en: [
        'Wash hands with soap and clean water for at least 20 seconds.',
        'Cover mouth and nose with a tissue or elbow when coughing or sneezing.',
        'Avoid touching eyes, nose, and mouth with unwashed hands.',
      ],
      te: [
        'కనీసం 20 సెకన్ల పాటు సబ్బు మరియు శుభ్రమైన నీటితో చేతులు కడుక్కోండి.',
        'దగ్గేటప్పుడు లేదా తుమ్మేటప్పుడు మోచేయి లేదా టిష్యూతో కప్పుకోండి.',
        'చేతులు కడుక్కోకుండా కళ్ళు, ముక్కు మరియు నోటిని తాకవద్దు.',
      ],
      hi: [
        'कम से कम 20 सेकंड तक साबुन और साफ पानी से हाथ धोएँ।',
        'खांसते या छींकते समय मुंह और नाक को कोहनी या टिशू से ढकें।',
        'बिना धुले हाथों से आंख, नाक और मुंह को छूने से बचें।',
      ],
    },
  },
  {
    id: 'vector-control',
    category: 'vector',
    title: {
      en: 'Mosquito & Vector Control',
      te: 'దోమల నియంత్రణ & రక్షణ',
      hi: 'मच्छर और वेक्टर नियंत्रण',
    },
    description: {
      en: 'Prevent dengue, malaria, and chikungunya by eliminating breeding sites.',
      te: 'దోమల పెంపక కేంద్రాలను తొలగించి డెంగ్యూ, మలేరియాను నివారించండి.',
      hi: 'प्रजनन स्थलों को समाप्त कर डेंगू और मलेरिया से बचाव करें।',
    },
    steps: {
      en: [
        'Empty and scrub water storage containers, flower pots, and coolers weekly.',
        'Use window mesh screens and sleep under bed nets in high-risk areas.',
        'Wear protective, light-colored clothing during dawn and dusk.',
      ],
      te: [
        'నీటి తొట్టెలు, పూల కుండీలు మరియు కూలర్లను వారానికి ఒకసారి శుభ్రం చేయండి.',
        'కిటికీలకు మెష్ స్క్రీన్లు మరియు దోమతెరలు వాడండి.',
        'ఉదయం మరియు సాయంత్రం వేళల్లో శరీరాన్ని కప్పే దుస్తులు ధరించండి.',
      ],
      hi: [
        'हर सप्ताह पानी के बर्तन, गमले और कूलर खाली कर साफ करें।',
        'खिड़कियों पर जाली लगवाएँ और मच्छरदानी का प्रयोग करें।',
        'सुबह और शाम के समय पूरे शरीर को ढकने वाले कपड़े पहनें।',
      ],
    },
  },
  {
    id: 'safe-water-nutrition',
    category: 'nutrition',
    title: {
      en: 'Safe Water & Balanced Nutrition',
      te: 'శుభ్రమైన నీరు & సమతుల్య ఆహారం',
      hi: 'सुरक्षित जल और संतुलित पोषण',
    },
    description: {
      en: 'Strengthen immunity and prevent waterborne digestive illnesses.',
      te: 'రోగనిరోధక శక్తిని పెంచి నీటి ద్వారా వచ్చే వ్యాధులను అరికట్టండి.',
      hi: 'रोग प्रतिरोधक क्षमता बढ़ाएँ और जलजनित रोगों से बचें।',
    },
    steps: {
      en: [
        'Drink boiled, filtered, or properly treated water—especially during monsoon.',
        'Include seasonal vegetables, fruits, whole grains, and adequate protein daily.',
        'Limit excess added sugar, ultra-processed snacks, and high-sodium foods.',
      ],
      te: [
        'ముఖ్యంగా వర్షాకాలంలో కాచి చల్లార్చిన లేదా ఫిల్టర్ చేసిన నీటిని త్రాగండి.',
        'ప్రతిరోజూ తాజా కూరగాయలు, పండ్లు మరియు తృణధాన్యాలు తీసుకోండి.',
        'చక్కెర మరియు ఉప్పు అధికంగా ఉండే ఆహారాన్ని తగ్గించండి.',
      ],
      hi: [
        'विशेष रूप से मानसून में उबला या फ़िल्टर किया हुआ पानी पिएँ।',
        'दैनिक आहार में मौसमी सब्जियाँ, फल, साबुत अनाज और प्रोटीन शामिल करें।',
        'अतिरिक्त चीनी और अधिक नमक वाले खाद्य पदार्थों को सीमित करें।',
      ],
    },
  },
  {
    id: 'preventive-screening',
    category: 'screening',
    title: {
      en: 'Routine Health Screenings',
      te: 'సాధారణ ఆరోగ్య పరీక్షలు',
      hi: 'नियमित स्वास्थ्य जाँच',
    },
    description: {
      en: 'Detect chronic conditions like hypertension and diabetes early.',
      te: 'బీపీ మరియు మధుమేహం వంటి దీర్ఘకాలిక సమస్యలను ముందుగానే గుర్తించండి.',
      hi: 'उच्च रक्तचाप और मधुमेह जैसी बीमारियों का समय पर पता लगाएँ।',
    },
    steps: {
      en: [
        'Check blood pressure regularly, especially if over age 30 or with family history.',
        'Schedule annual fasting blood sugar and lipid profile checks as advised.',
        'Keep adult and childhood vaccination records up to date.',
      ],
      te: [
        '30 ఏళ్లు దాటినవారు లేదా కుటుంబ చరిత్ర ఉన్నవారు క్రమం తప్పకుండా బీపీ పరీక్షించుకోండి.',
        'వైద్యుల సలహా మేరకు సంవత్సరానికి ఒకసారి షుగర్ మరియు కొలెస్ట్రాల్ పరీక్షలు చేయించుకోండి.',
        'టీకాల రికార్డులను ఎప్పటికప్పుడు అప్‌డేట్‌గా ఉంచుకోండి.',
      ],
      hi: [
        'नियमित रूप से ब्लड प्रेशर की जाँच कराएँ, विशेषकर 30 वर्ष से अधिक उम्र में।',
        'सालाना ब्लड शुगर और कोलेस्ट्रॉल की जाँच करवाएँ।',
        'टीकाकरण रिकॉर्ड को अद्यतन रखें।',
      ],
    },
  },
];
