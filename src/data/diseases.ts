import { DiseaseInfo } from '../types/health';

export const diseasesData: DiseaseInfo[] = [
  {
    id: 'influenza',
    category: 'respiratory',
    name: {
      en: 'Seasonal Influenza (Flu)',
      te: 'సీజనల్ ఇన్‌ఫ్లుఎంజా (ఫ్లూ)',
      hi: 'मौसमी इन्फ्लुएंजा (फ्लू)',
    },
    summary: {
      en: 'A contagious viral respiratory infection affecting the nose, throat, and lungs.',
      te: 'ముక్కు, గొంతు మరియు ఊపిరితిత్తులను ప్రభావితం చేసే వైరల్ శ్వాసకోశ ఇన్ఫెక్షన్.',
      hi: 'नाक, गले और फेफड़ों को प्रभावित करने वाला एक संक्रामक वायरल श्वसन संक्रमण।',
    },
    causes: {
      en: 'Caused by Influenza A and B viruses, spread through respiratory droplets when coughing or sneezing.',
      te: 'దగ్గు లేదా తుమ్ముల ద్వారా వ్యాపించే ఇన్‌ఫ్లుఎంజా A మరియు B వైరస్‌ల వల్ల వస్తుంది.',
      hi: 'इन्फ्लुएंजा A और B वायरस के कारण होता है, जो खांसने या छींकने से फैलता है।',
    },
    symptoms: {
      en: ['Sudden fever or chills', 'Dry cough & sore throat', 'Body aches and fatigue', 'Runny or stuffy nose'],
      te: ['అకస్మాత్తుగా జ్వరం లేదా చలి', 'పొడి దగ్గు & గొంతు నొప్పి', 'ఒళ్లు నొప్పులు మరియు అలసట', 'ముక్కు కారడం'],
      hi: ['अचानक बुखार या ठंड लगना', 'सूखी खांसी और गले में खराश', 'शरीर में दर्द और थकान', 'नाक बहना या बंद होना'],
    },
    prevention: {
      en: ['Get an annual flu vaccination', 'Wash hands frequently with soap', 'Cover coughs and sneezes', 'Stay hydrated and rest when unwell'],
      te: ['ప్రతి సంవత్సరం ఫ్లూ టీకా తీసుకోండి', 'సబ్బుతో తరచుగా చేతులు కడుక్కోండి', 'దగ్గేటప్పుడు నోరు కప్పుకోండి'],
      hi: ['वार्षिक फ्लू टीकाकरण करवाएँ', 'साबुन से बार-बार हाथ धोएँ', 'खांसते समय मुंह ढकें'],
    },
    whenToSeekHelp: {
      en: ['Difficulty breathing or shortness of breath', 'Persistent chest pain', 'High fever lasting more than 3 days'],
      te: ['శ్వాస తీసుకోవడంలో ఇబ్బంది', 'ఛాతీ నొప్పి', '3 రోజులకు పైగా అధిక జ్వరం'],
      hi: ['सांस लेने में कठिनाई', 'सीने में लगातार दर्द', '3 दिनों से अधिक तेज बुखार'],
    },
    defaultRisk: 'low',
    keywords: ['flu', 'influenza', 'fever', 'cough', 'cold', 'sore throat', 'జ్వరం', 'దగ్గు', 'बुखार', 'खांसी'],
  },
  {
    id: 'dengue',
    category: 'vector-borne',
    name: {
      en: 'Dengue Fever',
      te: 'డెంగ్యూ జ్వరం',
      hi: 'डेंगू बुखार',
    },
    summary: {
      en: 'A mosquito-borne viral illness common in tropical and subtropical regions.',
      te: 'దోమల ద్వారా వ్యాపించే వైరల్ జ్వరం, ముఖ్యంగా వర్షాకాలంలో ఎక్కువగా కనిపిస్తుంది.',
      hi: 'मच्छरों से फैलने वाली एक वायरल बीमारी जो उष्णकटिबंधीय क्षेत्रों में आम है।',
    },
    causes: {
      en: 'Transmitted by the bite of infected Aedes aegypti mosquitoes that breed in clean standing water.',
      te: 'నిల్వ ఉన్న శుభ్రమైన నీటిలో పెరిగే ఈడిస్ ఈజిప్టి దోమ కుట్టడం వల్ల వ్యాపిస్తుంది.',
      hi: 'साफ जमा पानी में पनपने वाले संक्रमित एडीज एजिप्टी मच्छर के काटने से फैलता है।',
    },
    symptoms: {
      en: ['High fever (up to 40°C / 104°F)', 'Severe headache & pain behind eyes', 'Severe joint and muscle pain', 'Skin rash'],
      te: ['అధిక జ్వరం', 'కళ్ల వెనుక తీవ్రమైన తలనొప్పి', 'తీవ్రమైన కీళ్ల మరియు కండరాల నొప్పి', 'చర్మంపై దద్దుర్లు'],
      hi: ['तेज बुखार', 'आंखों के पीछे तेज सिरदर्द', 'जोड़ों और मांसपेशियों में तेज दर्द', 'त्वचा पर चकत्ते'],
    },
    prevention: {
      en: ['Empty standing water containers weekly', 'Use mosquito nets and repellents', 'Wear long-sleeved clothing'],
      te: ['ఇంటి చుట్టూ నీరు నిల్వ లేకుండా చూడండి', 'దోమతెరలు మరియు రిపెల్లెంట్లు వాడండి', 'పొడవాటి దుస్తులు ధరించండి'],
      hi: ['हर हफ्ते जमा पानी के बर्तन खाली करें', 'मच्छरदानी और रिपेलेंट का उपयोग करें', 'पूरी बाजू के कपड़े पहनें'],
    },
    whenToSeekHelp: {
      en: ['Severe abdominal pain or persistent vomiting', 'Bleeding gums or nosebleeds', 'Rapid breathing or extreme drowsiness'],
      te: ['తీవ్రమైన కడుపు నొప్పి లేదా వాంతులు', 'చిగుళ్ళు లేదా ముక్కు నుండి రక్తస్రావం', 'తీవ్రమైన నీరసం'],
      hi: ['पेट में तेज दर्द या लगातार उल्टी', 'मसूड़ों या नाक से खून आना', 'तेज सांस या अत्यधिक सुस्ती'],
    },
    defaultRisk: 'moderate',
    keywords: ['dengue', 'mosquito', 'joint pain', 'rash', 'platelets', 'డెంగ్యూ', 'కీళ్ల నొప్పులు', 'डेंगू', 'जोड़ों'],
  },
  {
    id: 'malaria',
    category: 'vector-borne',
    name: {
      en: 'Malaria',
      te: 'మలేరియా',
      hi: 'मलेरिया',
    },
    summary: {
      en: 'A preventable and treatable parasitic disease transmitted by Anopheles mosquitoes.',
      te: 'అనాఫిలిస్ దోమల ద్వారా వ్యాపించే పరాన్నజీవి వ్యాధి.',
      hi: 'एनोफिलीज मच्छरों द्वारा फैलने वाला एक परजीवी रोग।',
    },
    causes: {
      en: 'Caused by Plasmodium parasites transmitted through the bite of infected female Anopheles mosquitoes.',
      te: 'ప్లాస్మోడియం పరాన్నజీవి వల్ల ఆడ అనాఫిలిస్ దోమ కాటు ద్వారా వస్తుంది.',
      hi: 'संक्रमित मादा एनोफिलीज मच्छर के काटने से प्लास्मोडियम परजीवी के कारण होता है।',
    },
    symptoms: {
      en: ['Cyclical fever with chills and shivering', 'Profuse sweating', 'Headache and nausea', 'Fatigue'],
      te: ['చలితో కూడిన జ్వరం మరియు వణుకు', 'అధిక చెమటలు', 'తలనొప్పి మరియు వికారం'],
      hi: ['कंपकंपी और ठंड के साथ बुखार', 'अत्यधिक पसीना आना', 'सिरदर्द और मतली'],
    },
    prevention: {
      en: ['Sleep under insecticide-treated bed nets', 'Eliminate stagnant water puddles', 'Use window screens and repellents'],
      te: ['దోమతెరల కింద నిద్రించండి', 'నీటి గుంటలు లేకుండా చూడండి'],
      hi: ['कीटनाशक-उपचारित मच्छरदानी में सोएँ', 'ठहरे हुए पानी को हटाएँ'],
    },
    whenToSeekHelp: {
      en: ['Confusion or seizures', 'Yellowing of eyes/skin (jaundice)', 'Dark urine or severe weakness'],
      te: ['గందరగోళం లేదా మూర్ఛ', 'కళ్లు పసుపు రంగులోకి మారడం', 'తీవ్రమైన బలహీనత'],
      hi: ['भ्रम या दौरे पड़ना', 'आंखों या त्वचा का पीला पड़ना', 'गहरा पेशाब या गंभीर कमजोरी'],
    },
    defaultRisk: 'moderate',
    keywords: ['malaria', 'chills', 'shivering', 'mosquito', 'మలేరియా', 'చలి జ్వరం', 'मलेरिया', 'कंपकंपी'],
  },
  {
    id: 'diabetes',
    category: 'chronic',
    name: {
      en: 'Type 2 Diabetes Awareness',
      te: 'టైప్ 2 మధుమేహం (డయాబెటిస్)',
      hi: 'टाइप 2 मधुमेह (डायबिटीज)',
    },
    summary: {
      en: 'A chronic condition affecting how the body regulates and processes blood sugar (glucose).',
      te: 'శరీరం రక్తంలో చక్కెర (గ్లూకోజ్) స్థాయిలను నియంత్రించే విధానాన్ని ప్రభావితం చేసే దీర్ఘకాలిక స్థితి.',
      hi: 'एक दीर्घकालिक स्थिति जो प्रभावित करती है कि शरीर रक्त शर्करा (ग्लूकोज) को कैसे नियंत्रित करता है।',
    },
    causes: {
      en: 'Insulin resistance combined with genetics, sedentary lifestyle, and excess body weight.',
      te: 'ఇన్సులిన్ నిరోధకత, జన్యుపరమైన కారణాలు మరియు శారీరక శ్రమ లేకపోవడం.',
      hi: 'इंसुलिन प्रतिरोध, आनुवंशिकी, और निष्क्रिय जीवनशैली के कारण होता है।',
    },
    symptoms: {
      en: ['Increased thirst and frequent urination', 'Unexplained fatigue', 'Blurred vision', 'Slow-healing cuts'],
      te: ['ఎక్కువ దాహం మరియు తరచుగా మూత్రవిసర్జన', 'కారణం లేని అలసట', 'చూపు మసకబారడం'],
      hi: ['अधिक प्यास और बार-बार पेशाब आना', 'बिना कारण थकान', 'धुंधली दृष्टि', 'घाव धीरे भरना'],
    },
    prevention: {
      en: ['Maintain a balanced high-fiber diet', 'Exercise 30 minutes daily', 'Limit sugary drinks and refined carbs', 'Regular blood glucose screening'],
      te: ['సమతుల్య ఆహారం తీసుకోండి', 'రోజూ 30 నిమిషాలు వ్యాయామం చేయండి', 'చక్కెర పానీయాలు తగ్గించండి'],
      hi: ['संतुलित फाइबर युक्त आहार लें', 'रोज़ाना 30 मिनट व्यायाम करें', 'मीठे पेय कम करें'],
    },
    whenToSeekHelp: {
      en: ['Fruity-smelling breath with nausea', 'Sudden vision loss or numbness in feet', 'Extreme dizziness or confusion'],
      te: ['వికారం మరియు తీవ్ర తలతిరగడం', 'పాదాలలో తిమ్మిరి', 'అకస్మాత్తుగా చూపు తగ్గడం'],
      hi: ['मतली के साथ सांस में फल जैसी गंध', 'पैरों में सुन्नपन', 'अचानक चक्कर या भ्रम'],
    },
    defaultRisk: 'low',
    keywords: ['diabetes', 'sugar', 'glucose', 'thirst', 'urination', 'blurred vision', 'మధుమేహం', 'దాహం', 'मधुमेह', 'प्यास'],
  },
  {
    id: 'hypertension',
    category: 'chronic',
    name: {
      en: 'Hypertension (High Blood Pressure)',
      te: 'అధిక రక్తపోటు (బీపీ)',
      hi: 'उच्च रक्तचाप (हाई बीपी)',
    },
    summary: {
      en: 'Persistently elevated force of blood against artery walls, often called a "silent" condition.',
      te: 'ధమనుల గోడలపై రక్త ఒత్తిడి నిరంతరం ఎక్కువగా ఉండే స్థితి.',
      hi: 'धमनियों की दीवारों के खिलाफ रक्त का लगातार उच्च दबाव।',
    },
    causes: {
      en: 'High sodium intake, chronic stress, obesity, genetics, and lack of physical activity.',
      te: 'ఎక్కువ ఉప్పు తీసుకోవడం, ఒత్తిడి, ఊబకాయం మరియు వ్యాయామం లేకపోవడం.',
      hi: 'अधिक नमक का सेवन, तनाव, मोटापा और शारीरिक गतिविधि की कमी।',
    },
    symptoms: {
      en: ['Often has no noticeable symptoms', 'Morning headaches', 'Dizziness or nosebleeds in severe spikes'],
      te: ['చాలా సార్లు లక్షణాలు కనిపించవు', 'ఉదయం తలనొప్పి', 'తీవ్రమైన స్థితిలో తలతిరగడం'],
      hi: ['अक्सर कोई स्पष्ट लक्षण नहीं होते', 'सुबह सिरदर्द', 'गंभीर स्थिति में चक्कर आना'],
    },
    prevention: {
      en: ['Reduce salt intake (<5g/day)', 'Eat potassium-rich fruits & vegetables', 'Manage stress and monitor BP regularly'],
      te: ['ఉప్పు వాడకం తగ్గించండి', 'పండ్లు మరియు కూరగాయలు ఎక్కువగా తీసుకోండి', 'క్రమం తప్పకుండా బీపీ పరీక్షించుకోండి'],
      hi: ['नमक का सेवन कम करें', 'फल और सब्जियाँ खाएँ', 'नियमित रूप से बीपी की जाँच कराएँ'],
    },
    whenToSeekHelp: {
      en: ['BP reading above 180/120 mmHg', 'Chest pain or tightness', 'Sudden weakness on one side of body'],
      te: ['బీపీ 180/120 కంటే ఎక్కువగా ఉండటం', 'ఛాతీ నొప్పి', 'శరీరంలో ఒక వైపు బలహీనత'],
      hi: ['बीपी 180/120 से ऊपर होना', 'सीने में दर्द', 'शरीर के एक तरफ अचानक कमजोरी'],
    },
    defaultRisk: 'moderate',
    keywords: ['blood pressure', 'bp', 'hypertension', 'headache', 'chest pain', 'బీపీ', 'రక్తపోటు', 'रक्तचाप', 'बीपी'],
  },
  {
    id: 'asthma',
    category: 'respiratory',
    name: {
      en: 'Asthma',
      te: 'ఆస్తమా (ఉబ్బసం)',
      hi: 'अस्थमा (दमा)',
    },
    summary: {
      en: 'A chronic airway condition causing inflammation, narrowing, and extra mucus production.',
      te: 'శ్వాసనాళాలు వాచి, సన్నబడటం వల్ల శ్వాస తీసుకోవడం కష్టమయ్యే దీర్ఘకాలిక స్థితి.',
      hi: 'एक दीर्घकालिक वायुमार्ग स्थिति जिसमें श्वसन नलिकाओं में सूजन और संकुचन होता है।',
    },
    causes: {
      en: 'Triggered by allergens (dust, pollen), air pollution, cold air, smoke, or respiratory infections.',
      te: 'దుమ్ము, పుప్పొడి, వాయు కాలుష్యం, పొగ లేదా చల్లని గాలి వల్ల ప్రేరేపించబడుతుంది.',
      hi: 'धूल, पराग, वायु प्रदूषण, धुएं या ठंडी हवा से ट्रिगर होता है।',
    },
    symptoms: {
      en: ['Wheezing sound when breathing', 'Shortness of breath', 'Chest tightness', 'Nighttime coughing'],
      te: ['శ్వాస తీసుకునేటప్పుడు గురక శబ్దం', 'శ్వాస ఆడకపోవడం', 'ఛాతీ బిగుతుగా అనిపించడం'],
      hi: ['सांस लेते समय घरघराहट', 'सांस की तकलीफ', 'सीने में जकड़न', 'रात में खांसी'],
    },
    prevention: {
      en: ['Identify and avoid known triggers', 'Keep living spaces dust-free', 'Follow prescribed inhaler plans'],
      te: ['ట్రిగ్గర్‌లను గుర్తించి దూరంగా ఉండండి', 'ఇంటిని దుమ్ము లేకుండా ఉంచండి'],
      hi: ['ट्रिगर पहचानें और उनसे बचें', 'घर को धूल-मुक्त रखें'],
    },
    whenToSeekHelp: {
      en: ['Severe difficulty speaking due to breathlessness', 'Lips or fingernails turning bluish', 'Rescue inhaler provides no relief'],
      te: ['మాట్లాడలేనంత శ్వాస ఇబ్బంది', 'పెదవులు నీలంగా మారడం', 'ఇన్హేలర్ పనిచేయకపోవడం'],
      hi: ['सांस फूलने से बोलने में कठिनाई', 'होंठ या नाखून नीले पड़ना', 'इनहेलर से राहत न मिलना'],
    },
    defaultRisk: 'moderate',
    keywords: ['asthma', 'wheezing', 'breath', 'shortness of breath', 'inhaler', 'ఆస్తమా', 'శ్వాస', 'अस्थमा', 'सांस'],
  },
  {
    id: 'gastroenteritis',
    category: 'waterborne',
    name: {
      en: 'Acute Gastroenteritis',
      te: 'గ్యాస్ట్రోఎంటరైటిస్ (వాంతులు & విరేచనాలు)',
      hi: 'तीव्र गैस्ट्रोएंटेराइटिस (पेट का संक्रमण)',
    },
    summary: {
      en: 'Inflammation of the stomach and intestines, commonly caused by contaminated food or water.',
      te: 'కలుషిత ఆహారం లేదా నీటి వల్ల కడుపు మరియు ప్రేగులలో వచ్చే ఇన్ఫెక్షన్.',
      hi: 'दूषित भोजन या पानी के कारण पेट और आंतों में सूजन।',
    },
    causes: {
      en: 'Viral (norovirus, rotavirus) or bacterial infections from unsafe water or poor food hygiene.',
      te: 'అపరిశుభ్ర నీరు లేదా ఆహారం ద్వారా వచ్చే వైరల్ లేదా బ్యాక్టీరియల్ ఇన్ఫెక్షన్లు.',
      hi: 'असुरक्षित पानी या भोजन से होने वाले वायरल या बैक्टीरियल संक्रमण।',
    },
    symptoms: {
      en: ['Watery diarrhea', 'Nausea and vomiting', 'Abdominal cramps', 'Mild fever'],
      te: ['నీళ్ల విరేచనాలు', 'వికారం మరియు వాంతులు', 'కడుపు నొప్పి'],
      hi: ['पानी जैसे दस्त', 'मतली और उल्टी', 'पेट में मरोड़'],
    },
    prevention: {
      en: ['Drink boiled or purified water', 'Wash hands before eating', 'Eat freshly cooked food'],
      te: ['కాచి చల్లార్చిన నీరు త్రాగండి', 'తినే ముందు చేతులు కడుక్కోండి'],
      hi: ['उबला या शुद्ध पानी पिएँ', 'खाने से पहले हाथ धोएँ'],
    },
    whenToSeekHelp: {
      en: ['Signs of severe dehydration (dry mouth, no urine for 8+ hrs)', 'Blood in stool', 'Unable to keep fluids down for 24 hours'],
      te: ['తీవ్రమైన డీహైడ్రేషన్', 'మలంలో రక్తం', '24 గంటల పాటు నీరు త్రాగలేకపోవడం'],
      hi: ['गंभीर निर्जलीकरण के संकेत', 'मल में खून आना', '24 घंटे तक तरल पदार्थ न पच पाना'],
    },
    defaultRisk: 'low',
    keywords: ['diarrhea', 'vomiting', 'stomach', 'dehydration', 'ors', 'వాంతులు', 'విరేచనాలు', 'दस्त', 'उल्टी'],
  },
  {
    id: 'migraine',
    category: 'neurological',
    name: {
      en: 'Migraine',
      te: 'మైగ్రేన్ (పార్శ్వపు నొప్పి)',
      hi: 'माइग्रेन (आधाशीशी)',
    },
    summary: {
      en: 'A neurological condition characterized by recurring moderate-to-severe throbbing headaches.',
      te: 'తరచుగా వచ్చే తీవ్రమైన తలనొప్పి, సాధారణంగా తల ఒక వైపున వస్తుంది.',
      hi: 'एक न्यूरोलॉजिकल स्थिति जिसमें बार-बार मध्यम से तेज धड़कने वाला सिरदर्द होता है।',
    },
    causes: {
      en: 'Linked to sensory triggers, sleep disruption, dehydration, stress, and hormonal shifts.',
      te: 'నిద్ర లేకపోవడం, డీహైడ్రేషన్, ఒత్తిడి మరియు కాంతి/శబ్దాల వల్ల వస్తుంది.',
      hi: 'नींद की कमी, निर्जलीकरण, तनाव और तेज रोशनी से जुड़ा होता है।',
    },
    symptoms: {
      en: ['Throbbing pain on one side of head', 'Sensitivity to light and sound', 'Nausea', 'Visual aura'],
      te: ['తల ఒక వైపు తీవ్రమైన నొప్పి', 'వెలుతురు మరియు శబ్దాలకు సున్నితత్వం', 'వికారం'],
      hi: ['सिर के एक तरफ तेज दर्द', 'रोशनी और आवाज से संवेदनशीलता', 'मतली'],
    },
    prevention: {
      en: ['Maintain consistent sleep schedule', 'Stay hydrated throughout the day', 'Track and avoid personal triggers'],
      te: ['సమయానికి నిద్రపోండి', 'రోజంతా తగినంత నీరు త్రాగండి'],
      hi: ['नियमित नींद का समय रखें', 'दिन भर पर्याप्त पानी पिएँ'],
    },
    whenToSeekHelp: {
      en: ['Sudden "thunderclap" worst headache of life', 'Headache with fever, stiff neck, or confusion', 'Weakness or slurred speech'],
      te: ['అకస్మాత్తుగా భరించలేని తలనొప్పి', 'జ్వరం మరియు మెడ బిగుసుకుపోవడం', 'మాట తడబడటం'],
      hi: ['अचानक जीवन का सबसे तेज सिरदर्द', 'बुखार या गर्दन में अकड़न के साथ सिरदर्द', 'बोलने में कठिनाई'],
    },
    defaultRisk: 'low',
    keywords: ['migraine', 'headache', 'aura', 'light sensitivity', 'తలనొప్పి', 'మైగ్రేన్', 'सिरदर्द', 'माइग्रेन'],
  },
];
