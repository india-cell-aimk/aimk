export interface BilingualText {
  en: string;
  ta: string;
  hi?: string;
}

export interface PolicyPillar {
  id: string;
  number: string;
  iconKey: 'GraduationCap' | 'HeartPulse' | 'Sprout' | 'Briefcase' | 'Scale' | 'Users';
  title: BilingualText;
  shortTitle: BilingualText;
  intro: BilingualText;
  summary: BilingualText;
  objectives: BilingualText[];
  focusAreas: BilingualText[];
  commitments: BilingualText[];
}

export interface ZoneInfo {
  id: 'north' | 'south' | 'east' | 'west' | 'central' | 'northeast';
  name: BilingualText;
  states: BilingualText;
  coordinationNote: BilingualText;
}

export interface CommitteeUnit {
  id: string;
  unitName: BilingualText;
  zoneId: ZoneInfo['id'];
  zoneName: BilingualText;
  coverageScope: BilingualText;
  coordinationDesk: BilingualText;
  status: BilingualText;
}

export interface NewsArticle {
  slug: string;
  category: 'National Updates' | 'Organisation' | 'Policy' | 'Official Announcements' | 'Public Outreach';
  categoryTa: string;
  statusTag: BilingualText;
  headline: BilingualText;
  summary: BilingualText;
  body: BilingualText[];
  hasAuthenticVisual: boolean;
}

export interface OfficialStatement {
  id: string;
  documentCode: string;
  category: 'Charter' | 'Policy' | 'Leadership' | 'Organisation';
  categoryTa: string;
  dateLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  fullText: BilingualText[];
}

export interface EventCategorySpec {
  id: string;
  title: BilingualText;
  description: BilingualText;
}

export interface GalleryItem {
  id: string;
  category: 'Official Identity' | 'National Programmes' | 'Leadership' | 'Public Outreach';
  categoryTa: string;
  title: BilingualText;
  caption: BilingualText;
  src?: string;
  placeholderNote?: BilingualText;
}

export interface SocialChannel {
  id: string;
  platform: string;
  handle: string;
  description: BilingualText;
  url?: string;
  verifiedNote: BilingualText;
}

export const PARTY_IDENTITY = {
  englishName: 'Ahilaindiyarmakkalkatchi',
  shortName: 'AIMK',
  tamilName: 'அகில இந்தியர் மக்கள் கட்சி',
  hindiName: 'अखिल इन्दियर मक्कल कच्ची',
  leaderName: 'PMK Senthilkumar',
  leaderTitle: {
    en: 'Party Leader & National President',
    ta: 'கட்சித் தலைவர் மற்றும் தேசியத் தலைவர்',
    hi: 'पार्टी नेता एवं राष्ट्रीय अध्यक्ष',
  },
  secretariatLocation: {
    en: 'New Delhi & Chennai',
    ta: 'புது தில்லி மற்றும் சென்னை',
    hi: 'नई दिल्ली एवं चेन्नई',
  },
  secretariatEmail: 'secretariat@ahilaindiyarmakkalkatchi.org',
  pressEmail: 'press@ahilaindiyarmakkalkatchi.org',
  githubUrl: 'https://github.com/india-cell-aimk',
  portalDomain: 'https://aimk.in',
  heroHeading: {
    en: 'People First. Progress Together.',
    ta: 'மக்களே முதன்மை. ஒன்றாக முன்னேற்றம்.',
    hi: 'जनता सर्वोपरि। साथ मिलकर प्रगति।',
  },
  heroDescription: {
    en: 'An all-India political organisation committed to constitutional values, responsible governance, equal opportunity and the welfare of citizens across every State and Union Territory.',
    ta: 'அரசியலமைப்பு விழுமியங்கள், பொறுப்பான ஆட்சி, சம வாய்ப்பு மற்றும் நாட்டின் அனைத்து மாநிலங்கள் மற்றும் யூனியன் பிரதேச மக்களின் நலனுக்காக அர்ப்பணிக்கப்பட்ட அகில இந்திய அரசியல் இயக்கம்.',
    hi: 'संवैधानिक मूल्यों, उत्तरदायी शासन, समान अवसर तथा प्रत्येक राज्य और केंद्र शासित प्रदेश के नागरिकों के कल्याण के लिए प्रतिबद्ध एक अखिल भारतीय राजनीतिक संगठन।',
  },
  visionQuote: {
    en: 'To foster a democratic India where public institutions work with integrity, rural and urban economies grow in balance, and every family enjoys equal access to education, healthcare, clean water and dignified livelihood.',
    ta: 'பொது நிறுவனங்கள் நேர்மையுடன் செயல்படும், கிராமப்புற மற்றும் நகர்ப்புற பொருளாதாரங்கள் சமச்சீராக வளரும், மேலும் ஒவ்வொரு குடும்பமும் கல்வி, சுகாதாரம், தூய குடிநீர் மற்றும் கண்ணியமான வாழ்வாதாரத்தை சமமாகப் பெறும் ஜனநாயக இந்தியாவை உருவாக்குவது.',
    hi: 'एक ऐसे लोकतांत्रिक भारत का निर्माण करना जहाँ सार्वजनिक संस्थाएँ ईमानदारी से कार्य करें, ग्रामीण और शहरी अर्थव्यवस्थाएँ संतुलित रूप से बढ़ें, और प्रत्येक परिवार को शिक्षा, स्वास्थ्य सेवा, स्वच्छ पेयजल और सम्मानजनक आजीविका समान रूप से प्राप्त हो।',
  },
  missionQuote: {
    en: 'To strengthen participatory democracy through active constituency committees, evidence-based public policy and accountable grassroots institutions.',
    ta: 'செயல்பாட்டுடைய தொகுதி குழுக்கள், ஆதார அடிப்படையிலான பொதுக் கொள்கைகள் மற்றும் பொறுப்புக்கூறும் அடித்தள ஜனநாயக அமைப்புகள் மூலம் பங்கேற்பு ஜனநாயகத்தை வலுப்படுத்துவது.',
    hi: 'सक्रिय निर्वाचन क्षेत्र समितियों, साक्ष्य-आधारित जन नीतियों और जवाबदेह जमीनी संस्थाओं के माध्यम से सहभागी लोकतंत्र को सशक्त बनाना।',
  },
  leaderQuote: {
    en: 'Our commitment is simple and unwavering: honest administration, dignified livelihoods, and respectful representation for every citizen across India.',
    ta: 'நமது உறுதிமொழி எளிமையானதும் உறுதியானதும் ஆகும்: நேர்மையான நிர்வாகம், கண்ணியமான வாழ்வாதாரம் மற்றும் இந்தியாவின் ஒவ்வொரு குடிமகனுக்கும் மரியாதையான பிரதிநிதித்துவம்.',
    hi: 'हमारी प्रतिबद्धता सरल और अडिग है: ईमानदार प्रशासन, सम्मानजनक आजीविका और भारत के प्रत्येक नागरिक का सम्मानजनक प्रतिनिधित्व।',
  },
};

export const FLAG_SYMBOLISM = [
  {
    id: 'sky-blue',
    colorHex: '#55A9DC',
    title: { en: 'Sky Blue Band', ta: 'வானநீலப் பட்டை' },
    meaning: {
      en: 'Opportunity, knowledge, peace and national unity across all regions and communities.',
      ta: 'அனைத்துப் பகுதிகள் மற்றும் சமூகங்களுக்கிடையே வாய்ப்பு, அறிவு, அமைதி மற்றும் தேசிய ஒற்றுமை.',
    },
  },
  {
    id: 'black',
    colorHex: '#191919',
    title: { en: 'Black Band', ta: 'கருப்புப் பட்டை' },
    meaning: {
      en: 'Equality, human dignity and resolute opposition to discrimination and institutional unfairness.',
      ta: 'சமத்துவம், மனித கண்ணியம் மற்றும் பாகுபாடு, அநீதி ஆகியவற்றிற்கு எதிரான உறுதிப்பாடு.',
    },
  },
  {
    id: 'red',
    colorHex: '#C83943',
    title: { en: 'Red Band', ta: 'சிவப்புப் பட்டை' },
    meaning: {
      en: 'Civic courage and the vital contribution of workers, farmers and youth in building the nation.',
      ta: 'தேசத்தைக் கட்டியெழுப்புவதில் தொழிலாளர்கள், விவசாயிகள் மற்றும் இளைஞர்களின் குடிமைத் துணிச்சல் மற்றும் பங்களிப்பு.',
    },
  },
  {
    id: 'emblem',
    colorHex: '#142D4E',
    title: { en: 'India Map & Thiruvalluvar', ta: 'இந்திய வரைபடம் & திருவள்ளுவர்' },
    meaning: {
      en: 'National unity integrated with ethical governance and the universal wisdom of the Thirukkural.',
      ta: 'நெறிமுறை ஆட்சி மற்றும் திருக்குறளின் உலகளாவிய ஞானத்துடன் இணைந்த தேசிய ஒற்றுமை.',
    },
  },
];

export const POLICY_PILLARS: PolicyPillar[] = [
  {
    id: 'education',
    number: '01',
    iconKey: 'GraduationCap',
    title: { en: 'Education & Youth Development', ta: 'கல்வி மற்றும் இளைஞர் மேம்பாடு' },
    shortTitle: { en: 'Education', ta: 'கல்வி' },
    intro: {
      en: 'Modernising public education, improving government schools, strengthening digital literacy, promoting STEM education, scholarships and vocational opportunities.',
      ta: 'பொதுக் கல்வியை நவீனமயமாக்கல், அரசுப் பள்ளிகளை மேம்படுத்துதல், டிஜிட்டல் எழுத்தறிவு, STEM கல்வி, உதவித்தொகைகள் மற்றும் தொழிற்கல்வி வாய்ப்புகளை வலுப்படுத்துதல்.',
    },
    summary: {
      en: 'Accessible, equitable public education from foundational schooling to higher technical training across urban and rural India.',
      ta: 'நகர்ப்புறம் மற்றும் கிராமப்புறம் முழுவதும் அடிப்படைப் பள்ளி முதல் உயர் தொழில்நுட்பப் பயிற்சி வரை சமமான பொதுக் கல்வி.',
    },
    objectives: [
      {
        en: 'Raise classroom quality and infrastructure across public government schools.',
        ta: 'அரசுப் பள்ளிகளின் வகுப்பறைத் தரம் மற்றும் அடிப்படை வசதிகளை உயர்த்துதல்.',
      },
      {
        en: 'Expand multilingual & digital literacy alongside hands-on STEM laboratories.',
        ta: 'பன்மொழி மற்றும் டிஜிட்டல் எழுத்தறிவுடன் செயல்முறை STEM ஆய்வகங்களை விரிவுபடுத்துதல்.',
      },
      {
        en: 'Support transparent scholarship access and skill-linked vocational pathways for youth.',
        ta: 'இளைஞர்களுக்கு வெளிப்படையான கல்வி உதவித்தொகை மற்றும் திறன்சார் தொழிற்பயிற்சி வழிகளை ஆதரித்தல்.',
      },
    ],
    focusAreas: [
      { en: 'Government School Modernisation', ta: 'அரசுப் பள்ளி நவீனமயமாக்கல்' },
      { en: 'Digital Literacy & STEM Access', ta: 'டிஜிட்டல் எழுத்தறிவு & STEM கல்வி' },
      { en: 'Scholarships & Vocational Training', ta: 'உதவித்தொகை & தொழிற்பயிற்சி' },
    ],
    commitments: [
      {
        en: 'Prioritising equitable educational infrastructure across rural, semi-urban and urban districts.',
        ta: 'கிராமப்புற, புறநகர் மற்றும் நகர்ப்புற மாவட்டங்களில் சமமான கல்வி கட்டமைப்பிற்கு முன்னுரிமை.',
      },
    ],
  },
  {
    id: 'healthcare',
    number: '02',
    iconKey: 'HeartPulse',
    title: { en: 'Universal Primary Healthcare', ta: 'அனைவருக்கும் ஆரம்ப சுகாதாரம்' },
    shortTitle: { en: 'Healthcare', ta: 'சுகாதாரம்' },
    intro: {
      en: 'Improving public healthcare infrastructure, primary health centres, district hospitals, maternal care, affordable medicines and accessible diagnostics.',
      ta: 'பொது சுகாதார கட்டமைப்பு, ஆரம்ப சுகாதார நிலையங்கள், மாவட்ட மருத்துவமனைகள், தாய்மை பராமரிப்பு, குறைந்த விலை மருந்துகள் மற்றும் பரிசோதனை வசதிகளை மேம்படுத்துதல்.',
    },
    summary: {
      en: 'Dependable, preventive and affordable public healthcare delivered close to every community.',
      ta: 'ஒவ்வொரு சமூகத்திற்கும் அருகிலேயே நம்பகமான, தடுப்பு சார்ந்த மற்றும் மலிவு விலை பொது சுகாதார சேவை.',
    },
    objectives: [
      {
        en: 'Strengthen Primary Health Centres (PHCs) and District Hospital emergency readiness.',
        ta: 'ஆரம்ப சுகாதார நிலையங்கள் மற்றும் மாவட்ட மருத்துவமனைகளின் அவசர சிகிச்சைத் திறனை வலுப்படுத்துதல்.',
      },
      {
        en: 'Prioritise maternal, infant and community preventive healthcare programmes.',
        ta: 'தாய்-சேய் நலன் மற்றும் சமூக தடுப்பு சுகாதாரத் திட்டங்களுக்கு முன்னுரிமை அளித்தல்.',
      },
      {
        en: 'Ensure essential medicines and reliable diagnostic services remain affordable for households.',
        ta: 'அத்தியாவசிய மருந்துகள் மற்றும் பரிசோதனை சேவைகள் குடும்பங்களுக்கு மலிவாகக் கிடைப்பதை உறுதி செய்தல்.',
      },
    ],
    focusAreas: [
      { en: 'Primary Health Centres & District Hospitals', ta: 'ஆரம்ப சுகாதார நிலையங்கள் & மாவட்ட மருத்துவமனைகள்' },
      { en: 'Maternal & Preventive Care', ta: 'தாய்மை & தடுப்பு மருத்துவம்' },
      { en: 'Essential Medicines & Diagnostics', ta: 'அத்தியாவசிய மருந்துகள் & பரிசோதனைகள்' },
    ],
    commitments: [
      {
        en: 'Advocating strengthened public health staffing, clean clinical facilities and transparent hospital service standards.',
        ta: 'பொது சுகாதாரப் பணியாளர் வலிமை, தூய மருத்துவ வசதிகள் மற்றும் வெளிப்படையான மருத்துவ சேவை தரநிலைகளை வலியுறுத்துதல்.',
      },
    ],
  },
  {
    id: 'agriculture',
    number: '03',
    iconKey: 'Sprout',
    title: { en: 'Farmers & Water Security', ta: 'விவசாயிகள் மற்றும் நீர் பாதுகாப்பு' },
    shortTitle: { en: 'Agriculture', ta: 'வேளாண்மை' },
    intro: {
      en: 'Supporting farmers, fair procurement, irrigation development, water conservation, river and lake restoration and agricultural infrastructure.',
      ta: 'விவசாயிகளுக்கு ஆதரவு, நியாயமான கொள்முதல், நீர்ப்பாசன மேம்பாடு, நீர் பாதுகாப்பு, ஆறு-ஏரி மீட்பு மற்றும் வேளாண் கட்டமைப்புகளை வலுப்படுத்துதல்.',
    },
    summary: {
      en: 'Safeguarding agricultural livelihoods through remunerative procurement and sustainable watershed management.',
      ta: 'நியாயமான கொள்முதல் மற்றும் நிலையான நீர்வள மேலாண்மை மூலம் விவசாயிகளின் வாழ்வாதாரத்தைப் பாதுகாத்தல்.',
    },
    objectives: [
      {
        en: 'Ensure fair, timely agricultural procurement and transparent market mechanisms.',
        ta: 'விவசாய விளைபொருட்களுக்கு நியாயமான, உரிய நேர கொள்முதல் மற்றும் வெளிப்படையான சந்தை அமைப்புகளை உறுதி செய்தல்.',
      },
      {
        en: 'Restore lakes, traditional tanks, rivers and rural irrigation canal networks.',
        ta: 'ஏரிகள், குளங்கள், ஆறுகள் மற்றும் கிராமப்புற நீர்ப்பாசன கால்வாய்களை மீட்டெடுத்தல்.',
      },
      {
        en: 'Expand rural storage, post-harvest cold chains and cooperative farmer support.',
        ta: 'கிராமப்புற சேமிப்புக் கிடங்குகள், குளிர்பதன சங்கிலிகள் மற்றும் கூட்டுறவு விவசாய ஆதரவை விரிவுபடுத்துதல்.',
      },
    ],
    focusAreas: [
      { en: 'Fair Procurement & Price Stability', ta: 'நியாயமான கொள்முதல் & விலை நிலைத்தன்மை' },
      { en: 'River, Lake & Canal Restoration', ta: 'ஆறு, ஏரி & கால்வாய் மீட்பு' },
      { en: 'Storage & Rural Infrastructure', ta: 'சேமிப்பு & கிராமப்புற கட்டமைப்பு' },
    ],
    commitments: [
      {
        en: 'Treating water security and farmer income stability as foundational national priorities.',
        ta: 'நீர் பாதுகாப்பையும் விவசாயிகளின் வருமான நிலைத்தன்மையையும் அடிப்படைத் தேசிய முன்னுரிமைகளாகக் கருதுதல்.',
      },
    ],
  },
  {
    id: 'employment',
    number: '04',
    iconKey: 'Briefcase',
    title: { en: 'Employment & MSME Development', ta: 'வேலைவாய்ப்பு மற்றும் MSME மேம்பாடு' },
    shortTitle: { en: 'Employment & MSMEs', ta: 'வேலைவாய்ப்பு' },
    intro: {
      en: 'Encouraging employment opportunities, small businesses, startups, artisans, local industries and balanced regional economic development.',
      ta: 'வேலைவாய்ப்புகள், சிறு தொழில்கள், புத்தொழில்கள், கைவினைஞர்கள், உள்ளூர் தொழில்கள் மற்றும் சமச்சீர் பிராந்திய பொருளாதார வளர்ச்சியை ஊக்குவித்தல்.',
    },
    summary: {
      en: 'Generating dignified local employment by empowering MSMEs, artisans and regional industrial ecosystems.',
      ta: 'MSME நிறுவனங்கள், கைவினைஞர்கள் மற்றும் பிராந்திய தொழில்துறைகளை வலுப்படுத்தி கண்ணியமான உள்ளூர் வேலைவாய்ப்புகளை உருவாக்குதல்.',
    },
    objectives: [
      {
        en: 'Reduce compliance friction and credit bottlenecks for micro, small and medium enterprises.',
        ta: 'குறு, சிறு மற்றும் நடுத்தர நிறுவனங்களுக்கான நடைமுறைச் சிக்கல்கள் மற்றும் கடன் தடைகளைக் குறைத்தல்.',
      },
      {
        en: 'Support regional startups, traditional artisans and district-level manufacturing clusters.',
        ta: 'பிராந்திய புத்தொழில்கள், பாரம்பரிய கைவினைஞர்கள் மற்றும் மாவட்ட அளவிலான தொழில் தொகுப்புகளை ஆதரித்தல்.',
      },
      {
        en: 'Align workforce training with emerging technical and regional employment needs.',
        ta: 'வளர்ந்து வரும் தொழில்நுட்ப மற்றும் பிராந்திய வேலைவாய்ப்புத் தேவைகளுக்கு ஏற்ப திறன் பயிற்சிகளை இணைத்தல்.',
      },
    ],
    focusAreas: [
      { en: 'MSME Credit & Ease of Operation', ta: 'MSME கடன் & எளிய செயல்பாடு' },
      { en: 'Artisans & Local Industries', ta: 'கைவினைஞர்கள் & உள்ளூர் தொழில்கள்' },
      { en: 'Balanced Regional Growth', ta: 'சமச்சீர் பிராந்திய வளர்ச்சி' },
    ],
    commitments: [
      {
        en: 'Fostering economic opportunity across every district so youth do not have to uproot their families for livelihood.',
        ta: 'இளைஞர்கள் வாழ்வாதாரத்திற்காகக் குடும்பத்தை விட்டு இடம்பெயர வேண்டியதில்லாத வகையில் ஒவ்வொரு மாவட்டத்திலும் பொருளாதார வாய்ப்புகளை உருவாக்குதல்.',
      },
    ],
  },
  {
    id: 'governance',
    number: '05',
    iconKey: 'Scale',
    title: { en: 'Transparent Governance', ta: 'வெளிப்படையான நல்லாட்சி' },
    shortTitle: { en: 'Governance', ta: 'நல்லாட்சி' },
    intro: {
      en: 'Promoting accountable public institutions, transparent administration, accessible citizen services and ethical governance.',
      ta: 'பொறுப்புக்கூறும் பொது நிறுவனங்கள், வெளிப்படையான நிர்வாகம், எளிதில் அணுகக்கூடிய குடிமக்கள் சேவைகள் மற்றும் நெறிமுறை ஆட்சியை மேம்படுத்துதல்.',
    },
    summary: {
      en: 'Upholding constitutional ethics, predictable public service delivery and institutional integrity.',
      ta: 'அரசியலமைப்பு நெறிமுறைகள், உறுதியான பொதுச் சேவை வழங்கல் மற்றும் நிறுவன நேர்மையைப் பேணுதல்.',
    },
    objectives: [
      {
        en: 'Strengthen citizen charter accountability and clear administrative timelines for public services.',
        ta: 'பொதுச் சேவைகளுக்கான குடிமக்கள் சாசனப் பொறுப்புக்கூறல் மற்றும் தெளிவான கால வரம்புகளை வலுப்படுத்துதல்.',
      },
      {
        en: 'Promote zero-tolerance ethical standards in public office and statutory compliance.',
        ta: 'பொதுப் பதவிகளில் நேர்மைத் தரநிலைகளையும் சட்ட விதிமுறைப் பின்பற்றலையும் உறுதியாக ஊக்குவித்தல்.',
      },
      {
        en: 'Improve civic grievance redressal mechanisms connecting citizens directly with public institutions.',
        ta: 'குடிமக்களைப் பொது நிறுவனங்களுடன் நேரடியாக இணைக்கும் குறைதீர்ப்பு அமைப்புகளை மேம்படுத்துதல்.',
      },
    ],
    focusAreas: [
      { en: 'Accountable Public Institutions', ta: 'பொறுப்புக்கூறும் பொது நிறுவனங்கள்' },
      { en: 'Citizen Service Accessibility', ta: 'குடிமக்கள் சேவை அணுகல்' },
      { en: 'Ethical Administration', ta: 'நெறிமுறை நிர்வாகம்' },
    ],
    commitments: [
      {
        en: 'Operating internal party governance with transparent charter structures and constitutional fidelity.',
        ta: 'வெளிப்படையான சாசன அமைப்புகள் மற்றும் அரசியலமைப்பு விசுவாசத்துடன் கட்சி நிர்வாகத்தை நடத்துதல்.',
      },
    ],
  },
  {
    id: 'social-justice',
    number: '06',
    iconKey: 'Users',
    title: { en: 'Women & Social Justice', ta: 'மகளிர் நலன் மற்றும் சமூக நீதி' },
    shortTitle: { en: 'Women & Social Justice', ta: 'சமூக நீதி' },
    intro: {
      en: "Supporting women's safety, equal opportunities, social dignity, senior citizen welfare and inclusive development.",
      ta: 'பெண்களின் பாதுகாப்பு, சம வாய்ப்புகள், சமூக கண்ணியம், மூத்த குடிமக்கள் நலன் மற்றும் அனைவரையும் உள்ளடக்கிய வளர்ச்சியை ஆதரித்தல்.',
    },
    summary: {
      en: 'Protecting dignity, personal safety and equal civic representation across every section of society.',
      ta: 'சமூகத்தின் அனைத்துப் பிரிவுகளிலும் கண்ணியம், பாதுகாப்பு மற்றும் சமமான குடிமைப் பிரதிநிதித்துவத்தைப் பாதுகாத்தல்.',
    },
    objectives: [
      {
        en: 'Advance workplace and public-space safety alongside economic self-reliance for women.',
        ta: 'பணியிடம் மற்றும் பொது இடங்களில் பெண்களின் பாதுகாப்பையும் பொருளாதாரத் தன்னிறைவையும் முன்னெடுத்தல்.',
      },
      {
        en: 'Safeguard social dignity and oppose caste, gender or regional discrimination in all forms.',
        ta: 'சமூக கண்ணியத்தைப் பாதுகாத்து சாதி, பாலின அல்லது பிராந்தியப் பாகுபாடுகளை முழுமையாக எதிர்த்தல்.',
      },
      {
        en: 'Strengthen community welfare support systems for senior citizens and vulnerable households.',
        ta: 'மூத்த குடிமக்கள் மற்றும் நலிவடைந்த குடும்பங்களுக்கான சமூக நல ஆதரவு அமைப்புகளை வலுப்படுத்துதல்.',
      },
    ],
    focusAreas: [
      { en: "Women's Safety & Representation", ta: 'பெண்கள் பாதுகாப்பு & பிரதிநிதித்துவம்' },
      { en: 'Dignity & Anti-Discrimination', ta: 'கண்ணியம் & சமத்துவம்' },
      { en: 'Senior Citizen Welfare', ta: 'மூத்த குடிமக்கள் நலன்' },
    ],
    commitments: [
      {
        en: 'Championing inclusive policy frameworks rooted in fairness, equality and social harmony.',
        ta: 'நியாயம், சமத்துவம் மற்றும் சமூக நல்லிணக்கத்தில் வேரூன்றிய அனைவரையும் உள்ளடக்கிய கொள்கைகளை முன்னெடுத்தல்.',
      },
    ],
  },
];

export const ORGANISATION_HIERARCHY = [
  {
    level: '01',
    title: { en: 'National Leadership', ta: 'தேசியத் தலைமை' },
    description: {
      en: 'Guided by Party Leader & National President PMK Senthilkumar to set national direction and constitutional standards.',
      ta: 'கட்சித் தலைவர் மற்றும் தேசியத் தலைவர் PMK செந்தில்குமார் தலைமையில் தேசிய திசையும் அரசியலமைப்புத் தரநிலைகளும் வழிநடத்தப்படுகின்றன.',
    },
  },
  {
    level: '02',
    title: { en: 'National Executive Committee', ta: 'தேசிய செயற்குழு' },
    description: {
      en: 'Highest national policy body responsible for national resolutions, charter governance and strategic coordination.',
      ta: 'தேசியத் தீர்மானங்கள், சாசன நிர்வாகம் மற்றும் ஒருங்கிணைப்பிற்கான உயர்மட்ட தேசியக் கொள்கை அமைப்பு.',
    },
  },
  {
    level: '03',
    title: { en: 'State & Union Territory Committees', ta: 'மாநில மற்றும் யூனியன் பிரதேச குழுக்கள்' },
    description: {
      en: 'Framework for coordinating regional policy priorities and organisational growth across India’s States and UTs.',
      ta: 'இந்தியாவின் மாநிலங்கள் மற்றும் யூனியன் பிரதேசங்களில் பிராந்தியக் கொள்கை மற்றும் அமைப்பு வளர்ச்சியை ஒருங்கிணைக்கும் கட்டமைப்பு.',
    },
  },
  {
    level: '04',
    title: { en: 'District Committees', ta: 'மாவட்டக் குழுக்கள்' },
    description: {
      en: 'Designed to connect state direction with civic grievances, municipal and panchayat outreach and member verification.',
      ta: 'மாநில வழிகாட்டுதலை மக்கள் குறைதீர்ப்பு, நகராட்சி மற்றும் ஊராட்சித் தொடர்புகளுடன் இணைக்கும் மாவட்ட அமைப்பு.',
    },
  },
  {
    level: '05',
    title: { en: 'Constituency Committees', ta: 'தொகுதி குழுக்கள்' },
    description: {
      en: 'Parliamentary and Assembly constituency framework aligning local public priorities with national policy.',
      ta: 'மக்களவை மற்றும் சட்டமன்றத் தொகுதி அளவில் உள்ளூர் மக்கள் தேவைகளைத் தேசியக் கொள்கையுடன் இணைக்கும் கட்டமைப்பு.',
    },
  },
  {
    level: '06',
    title: { en: 'Local Organisational Units', ta: 'உள்ளூர் அமைப்பு அலகுகள்' },
    description: {
      en: 'Ward, panchayat and community listening structures serving households at the neighbourhood level.',
      ta: 'வார்டு மற்றும் ஊராட்சி அளவில் குடும்பங்களின் குரல்களைக் கேட்கும் அடித்தள அமைப்புகள்.',
    },
  },
];

export const GEOGRAPHICAL_ZONES: ZoneInfo[] = [
  {
    id: 'north',
    name: { en: 'North India', ta: 'வட இந்தியா' },
    states: {
      en: 'Delhi (NCT), Uttar Pradesh, Uttarakhand, Punjab, Haryana, Himachal Pradesh, Chandigarh, Jammu & Kashmir, Ladakh',
      ta: 'தில்லி, உத்தரப் பிரதேசம், உத்தரகாண்ட், பஞ்சாப், ஹரியானா, இமாச்சலப் பிரதேசம், சண்டிகர், ஜம்மு-காஷ்மீர், லடாக்',
    },
    coordinationNote: {
      en: 'Coordinated through the Central Secretariat Liaison Framework in New Delhi.',
      ta: 'புது தில்லியில் உள்ள மத்திய செயலகத் தொடர்பு கட்டமைப்பு வழியாக ஒருங்கிணைக்கப்படுகிறது.',
    },
  },
  {
    id: 'south',
    name: { en: 'South India', ta: 'தென் இந்தியா' },
    states: {
      en: 'Tamil Nadu, Puducherry, Karnataka, Kerala, Andhra Pradesh, Telangana, Lakshadweep',
      ta: 'தமிழ்நாடு, புதுச்சேரி, கர்நாடகா, கேரளா, ஆந்திரப் பிரதேசம், தெலங்கானா, லட்சத்தீவு',
    },
    coordinationNote: {
      en: 'Coordinated alongside the Chennai Secretariat Office and State Framework Desks.',
      ta: 'சென்னை செயலக அலுவலகம் மற்றும் மாநில கட்டமைப்பு பிரிவுகளுடன் ஒருங்கிணைக்கப்படுகிறது.',
    },
  },
  {
    id: 'west',
    name: { en: 'West India', ta: 'மேற்கு இந்தியா' },
    states: {
      en: 'Maharashtra, Goa, Gujarat, Rajasthan, Dadra & Nagar Haveli and Daman & Diu',
      ta: 'மகாராஷ்டிரா, கோவா, குஜராத், ராஜஸ்தான், தாத்ரா நகர் ஹவேலி மற்றும் தாமன் தியூ',
    },
    coordinationNote: {
      en: 'Regional organisational framework open for verified district and citizen coordination.',
      ta: 'அங்கீகரிக்கப்பட்ட மாவட்ட மற்றும் குடிமக்கள் ஒருங்கிணைப்பிற்கான பிராந்தியக் கட்டமைப்பு.',
    },
  },
  {
    id: 'central',
    name: { en: 'Central India', ta: 'மத்திய இந்தியா' },
    states: {
      en: 'Madhya Pradesh, Chhattisgarh',
      ta: 'மத்தியப் பிரதேசம், சத்தீஸ்கர்',
    },
    coordinationNote: {
      en: 'Focused on rural water security, agriculture and tribal-rural civic engagement frameworks.',
      ta: 'கிராமப்புற நீர் பாதுகாப்பு, வேளாண்மை மற்றும் குடிமைப் பங்கேற்பு கட்டமைப்புகளில் கவனம்.',
    },
  },
  {
    id: 'east',
    name: { en: 'East India', ta: 'கிழக்கு இந்தியா' },
    states: {
      en: 'West Bengal, Bihar, Jharkhand, Odisha, Andaman & Nicobar Islands',
      ta: 'மேற்கு வங்காளம், பீகார், ஜார்க்கண்ட், ஒடிசா, அந்தமான் நிக்கோபார் தீவுகள்',
    },
    coordinationNote: {
      en: 'Regional liaison framework supporting MSME employment, skills and agricultural outreach.',
      ta: 'MSME வேலைவாய்ப்பு, திறன் மேம்பாடு மற்றும் வேளாண் தொடர்புகளுக்கான பிராந்தியக் கட்டமைப்பு.',
    },
  },
  {
    id: 'northeast',
    name: { en: 'North-East India', ta: 'வடகிழக்கு இந்தியா' },
    states: {
      en: 'Assam, Meghalaya, Manipur, Tripura, Mizoram, Nagaland, Arunachal Pradesh, Sikkim',
      ta: 'அசாம், மேகாலயா, மணிப்பூர், திரிபுரா, மிசோரம், நாகாலாந்து, அருணாச்சலப் பிரதேசம், சிக்கிம்',
    },
    coordinationNote: {
      en: 'Zonal outreach framework anchored in equitable infrastructure and youth development.',
      ta: 'சமமான கட்டமைப்பு மற்றும் இளைஞர் மேம்பாட்டில் வேரூன்றிய மண்டல தொடர்பு கட்டமைப்பு.',
    },
  },
];

export const COMMITTEE_DIRECTORY: CommitteeUnit[] = [
  {
    id: 'central-secretariat',
    unitName: {
      en: 'Central Secretariat & National Executive Desk',
      ta: 'மத்திய செயலகம் மற்றும் தேசிய செயற்குழு',
    },
    zoneId: 'north',
    zoneName: { en: 'North India', ta: 'வட இந்தியா' },
    coverageScope: {
      en: 'All-India National Coordination (New Delhi & Chennai)',
      ta: 'அகில இந்திய தேசிய ஒருங்கிணைப்பு (புது தில்லி & சென்னை)',
    },
    coordinationDesk: { en: 'secretariat@ahilaindiyarmakkalkatchi.org', ta: 'secretariat@ahilaindiyarmakkalkatchi.org' },
    status: { en: 'Active Central Secretariat', ta: 'செயல்பாட்டில் உள்ள மத்திய செயலகம்' },
  },
  {
    id: 'south-tn-puducherry',
    unitName: {
      en: 'Tamil Nadu & Puducherry State Framework',
      ta: 'தமிழ்நாடு மற்றும் புதுச்சேரி மாநில கட்டமைப்பு',
    },
    zoneId: 'south',
    zoneName: { en: 'South India', ta: 'தென் இந்தியா' },
    coverageScope: {
      en: 'State, District & Constituency Coordination Framework',
      ta: 'மாநில, மாவட்ட மற்றும் தொகுதி ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Chennai Secretariat Liaison', ta: 'சென்னை செயலகத் தொடர்பு' },
    status: { en: 'Secretariat Liaison Open', ta: 'செயலகத் தொடர்பு திறந்துள்ளது' },
  },
  {
    id: 'south-karnataka-kerala',
    unitName: {
      en: 'Karnataka & Kerala Coordination Framework',
      ta: 'கர்நாடகா மற்றும் கேரளா ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    zoneId: 'south',
    zoneName: { en: 'South India', ta: 'தென் இந்தியா' },
    coverageScope: {
      en: 'Southern States Regional Desk Framework',
      ta: 'தென் மாநிலங்கள் பிராந்தியக் கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
  {
    id: 'south-ap-telangana',
    unitName: {
      en: 'Andhra Pradesh & Telangana Coordination Framework',
      ta: 'ஆந்திரப் பிரதேசம் மற்றும் தெலங்கானா ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    zoneId: 'south',
    zoneName: { en: 'South India', ta: 'தென் இந்தியா' },
    coverageScope: {
      en: 'Telugu States Regional Desk Framework',
      ta: 'தெலுங்கு மாநிலங்கள் பிராந்தியக் கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
  {
    id: 'north-delhi-up-punjab',
    unitName: {
      en: 'North India States Coordination Framework',
      ta: 'வட இந்திய மாநிலங்கள் ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    zoneId: 'north',
    zoneName: { en: 'North India', ta: 'வட இந்தியா' },
    coverageScope: {
      en: 'Delhi (NCT), Uttar Pradesh, Uttarakhand, Punjab & Haryana Framework',
      ta: 'தில்லி, உத்தரப் பிரதேசம், உத்தரகாண்ட், பஞ்சாப் & ஹரியானா கட்டமைப்பு',
    },
    coordinationDesk: { en: 'New Delhi Liaison Desk', ta: 'புது தில்லி தொடர்பு பிரிவு' },
    status: { en: 'Secretariat Liaison Open', ta: 'செயலகத் தொடர்பு திறந்துள்ளது' },
  },
  {
    id: 'west-maharashtra-gujarat',
    unitName: {
      en: 'West India Regional Framework',
      ta: 'மேற்கு இந்தியா பிராந்தியக் கட்டமைப்பு',
    },
    zoneId: 'west',
    zoneName: { en: 'West India', ta: 'மேற்கு இந்தியா' },
    coverageScope: {
      en: 'Maharashtra, Goa, Gujarat & Rajasthan Coordination Framework',
      ta: 'மகாராஷ்டிரா, கோவா, குஜராத் & ராஜஸ்தான் ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
  {
    id: 'central-mp-chhattisgarh',
    unitName: {
      en: 'Central India Regional Framework',
      ta: 'மத்திய இந்தியா பிராந்தியக் கட்டமைப்பு',
    },
    zoneId: 'central',
    zoneName: { en: 'Central India', ta: 'மத்திய இந்தியா' },
    coverageScope: {
      en: 'Madhya Pradesh & Chhattisgarh Coordination Framework',
      ta: 'மத்தியப் பிரதேசம் & சத்தீஸ்கர் ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
  {
    id: 'east-wb-bihar-odisha',
    unitName: {
      en: 'East India Regional Framework',
      ta: 'கிழக்கு இந்தியா பிராந்தியக் கட்டமைப்பு',
    },
    zoneId: 'east',
    zoneName: { en: 'East India', ta: 'கிழக்கு இந்தியா' },
    coverageScope: {
      en: 'West Bengal, Bihar, Jharkhand & Odisha Coordination Framework',
      ta: 'மேற்கு வங்காளம், பீகார், ஜார்க்கண்ட் & ஒடிசா ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
  {
    id: 'northeast-states',
    unitName: {
      en: 'North-East India Regional Framework',
      ta: 'வடகிழக்கு இந்தியா பிராந்தியக் கட்டமைப்பு',
    },
    zoneId: 'northeast',
    zoneName: { en: 'North-East India', ta: 'வடகிழக்கு இந்தியா' },
    coverageScope: {
      en: 'Eight North-Eastern States Coordination Framework',
      ta: 'எட்டு வடகிழக்கு மாநிலங்கள் ஒருங்கிணைப்பு கட்டமைப்பு',
    },
    coordinationDesk: { en: 'Central Secretariat Registry', ta: 'மத்திய செயலகப் பதிவு' },
    status: { en: 'Organisational Framework — Verification Pending', ta: 'அமைப்பு கட்டமைப்பு — உறுதிப்படுத்தல் நிலுவையில்' },
  },
];

export const NATIONAL_BODIES = [
  {
    code: '01',
    title: { en: 'National Executive Committee', ta: 'தேசிய செயற்குழு' },
    description: {
      en: 'Formulates national policy resolutions, guides all-India public programmes and ratifies state committee charters.',
      ta: 'தேசியக் கொள்கைத் தீர்மானங்களை உருவாக்கி, அகில இந்திய மக்கள் திட்டங்களை வழிநடத்தி மாநிலக் குழு சாசனங்களை அங்கீகரிக்கிறது.',
    },
  },
  {
    code: '02',
    title: { en: 'Central Secretariat & Treasury', ta: 'மத்திய செயலகம் மற்றும் கருவூலம்' },
    description: {
      en: 'Oversees statutory compliance, official registry records, institutional correspondence and administrative governance.',
      ta: 'சட்ட விதிமுறைப் பின்பற்றல், அதிகாரப்பூர்வப் பதிவுகள் மற்றும் நிர்வாகப் பொறுப்புகளை நிர்வகிக்கிறது.',
    },
  },
  {
    code: '03',
    title: { en: 'National Communications & Media Board', ta: 'தேசிய தகவல் தொடர்பு மற்றும் ஊடக வாரியம்' },
    description: {
      en: 'Maintains verified official press verification, policy briefs, digital portal standards and public announcements.',
      ta: 'அதிகாரப்பூர்வ செய்தி உறுதிப்படுத்தல், கொள்கை அறிக்கைகள் மற்றும் டிஜிட்டல் தளம் சார்ந்த தகவல்களை வழங்குகிறது.',
    },
  },
];

export const PARTY_WINGS = [
  {
    id: 'youth',
    title: { en: 'Youth & Student Wing', ta: 'இளைஞர் மற்றும் மாணவர் அணி' },
    description: {
      en: 'Championing digital literacy, STEM & vocational pathways, fair scholarships and youth civic engagement.',
      ta: 'டிஜிட்டல் எழுத்தறிவு, STEM மற்றும் தொழிற்பயிற்சி, கல்வி உதவித்தொகை மற்றும் இளைஞர் குடிமைப் பங்கேற்பை முன்னெடுக்கிறது.',
    },
  },
  {
    id: 'women',
    title: { en: "Women's Empowerment Wing", ta: 'மகளிர் மேம்பாட்டு அணி' },
    description: {
      en: 'Focused on public safety, dignity, equal civic representation and economic self-reliance for women.',
      ta: 'பெண்களின் பாதுகாப்பு, கண்ணியம், சம பிரதிநிதித்துவம் மற்றும் பொருளாதாரத் தன்னிறைவில் கவனம் செலுத்துகிறது.',
    },
  },
  {
    id: 'farmers',
    title: { en: 'Farmers & Rural Wing', ta: 'விவசாயிகள் மற்றும் கிராமப்புற அணி' },
    description: {
      en: 'Advocating fair agricultural procurement, irrigation and water restoration, and resilient rural infrastructure.',
      ta: 'நியாயமான வேளாண் கொள்முதல், நீர்ப்பாசன மற்றும் நீர்வள மீட்பு, கிராமப்புறக் கட்டமைப்பு ஆகியவற்றிற்காகப் பணியாற்றுகிறது.',
    },
  },
  {
    id: 'india-cell',
    title: { en: 'India Cell & Digital Wing', ta: 'இந்தியா செல் மற்றும் டிஜிட்டல் அணி' },
    description: {
      en: 'Developing transparent civic information architecture, verified digital portals and nationwide coordination links.',
      ta: 'வெளிப்படையான குடிமக்கள் தகவல் அமைப்புகள் மற்றும் அங்கீகரிக்கப்பட்ட டிஜிட்டல் தளங்களைப் பராமரிக்கிறது.',
    },
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'official-national-portal-charter',
    category: 'Official Announcements',
    categoryTa: 'அதிகாரப்பூர்வ அறிவிப்புகள்',
    statusTag: { en: 'Official Portal Edition', ta: 'அதிகாரப்பூர்வ இணையதளப் பதிப்பு' },
    headline: {
      en: 'Ahilaindiyarmakkalkatchi (AIMK) Establishes Redesigned National Institutional Portal',
      ta: 'அகில இந்தியர் மக்கள் கட்சி (AIMK) மறுவடிவமைக்கப்பட்ட தேசிய அதிகாரப்பூர்வ இணையதளம்',
    },
    summary: {
      en: 'Under the direction of Party Leader PMK Senthilkumar, the official portal presents the party constitution, policy pillars, organisational framework and verified Secretariat channels.',
      ta: 'கட்சித் தலைவர் PMK செந்தில்குமார் அவர்களின் வழிகாட்டுதலில், கட்சி சாசனம், கொள்கைத் தூண்கள், அமைப்பு கட்டமைப்பு மற்றும் செயலகத் தொடர்புகளை இந்த அதிகாரப்பூர்வ தளம் வழங்குகிறது.',
    },
    body: [
      {
        en: 'Ahilaindiyarmakkalkatchi (AIMK) operates with a singular institutional principle: clear, accountable communication between national leadership and citizens across every State and Union Territory.',
        ta: 'அகில இந்தியர் மக்கள் கட்சி (AIMK) நாட்டின் அனைத்து மாநிலங்கள் மற்றும் யூனியன் பிரதேச மக்களுக்கும் தேசியத் தலைமைக்கும் இடையே தெளிவான, பொறுப்பான தகவல் தொடர்பைப் பேணுகிறது.',
      },
      {
        en: 'The official national portal consolidates the Vision & Mission charter, the Six Pillars for an Equitable India, the six-tier organisational structure and direct contact pathways to the Central Secretariat in New Delhi & Chennai.',
        ta: 'இந்த தேசியத் தளம் நோக்கம் மற்றும் இலக்கு சாசனம், சமத்துவ இந்தியாவிற்கான ஆறு கொள்கைத் தூண்கள், ஆறு நிலை அமைப்பு கட்டமைப்பு மற்றும் புது தில்லி-சென்னை மத்திய செயலகத் தொடர்பு வழிகளை ஒருங்கிணைக்கிறது.',
      },
    ],
    hasAuthenticVisual: true,
  },
  {
    slug: 'six-pillars-national-policy-charter',
    category: 'Policy',
    categoryTa: 'கொள்கை',
    statusTag: { en: 'Policy Framework Brief', ta: 'கொள்கைக் கட்டமைப்பு அறிக்கை' },
    headline: {
      en: 'Six Pillars for an Equitable India: Comprehensive Public Policy Framework',
      ta: 'சமத்துவ இந்தியாவிற்கான ஆறு தூண்கள்: விரிவான பொதுக் கொள்கைக் கட்டமைப்பு',
    },
    summary: {
      en: 'An integrated national charter prioritising Education, Universal Primary Healthcare, Farmers & Water Security, MSMEs, Transparent Governance and Women & Social Justice.',
      ta: 'கல்வி, ஆரம்ப சுகாதாரம், விவசாயிகள் & நீர் பாதுகாப்பு, MSME வேலைவாய்ப்பு, வெளிப்படையான ஆட்சி மற்றும் மகளிர்-சமூக நீதி ஆகியவற்றை முன்னிறுத்தும் தேசிய சாசனம்.',
    },
    body: [
      {
        en: 'AIMK approaches national development through balanced rural and urban progress. Rather than fragmented short-term measures, the Six Pillars establish interconnected civic priorities covering schooling, primary health centres, irrigation lakes, local industry, public ethics and dignity.',
        ta: 'கிராமப்புற மற்றும் நகர்ப்புற வளர்ச்சியைச் சமநிலையில் கொண்டு செல்வதே AIMK-வின் அணுகுமுறையாகும். கல்வி, ஆரம்ப சுகாதாரம், நீர்வள மீட்பு, உள்ளூர் தொழில், நேர்மையான நிர்வாகம் மற்றும் சமூக கண்ணியம் ஆகிய ஆறு தூண்கள் ஒன்றோடொன்று இணைந்தவை.',
      },
    ],
    hasAuthenticVisual: false,
  },
  {
    slug: 'national-organisational-six-zone-framework',
    category: 'Organisation',
    categoryTa: 'அமைப்பு',
    statusTag: { en: 'Organisational Structure', ta: 'அமைப்பு கட்டமைப்பு' },
    headline: {
      en: 'Six-Tier All-India Organisational Structure Across Six Geographical Zones',
      ta: 'ஆறு புவியியல் மண்டலங்களில் ஆறு நிலை அகில இந்திய அமைப்பு கட்டமைப்பு',
    },
    summary: {
      en: 'Connecting National Leadership and the National Executive Committee with State, District, Constituency and Local Units across North, South, East, West, Central and North-East India.',
      ta: 'தேசியத் தலைமை மற்றும் தேசிய செயற்குழுவை மாநில, மாவட்ட, தொகுதி மற்றும் உள்ளூர் அலகுகளுடன் ஆறு மண்டலங்களில் இணைக்கும் கட்டமைப்பு.',
    },
    body: [
      {
        en: 'The AIMK organisational blueprint is structured transparently across six tiers from the National Executive Committee down to Local Organisational Units. Confirmation of regional units is formally updated solely through Central Secretariat notification.',
        ta: 'AIMK அமைப்பு கட்டமைப்பு தேசிய செயற்குழு முதல் உள்ளூர் அலகுகள் வரை ஆறு நிலைகளில் வெளிப்படையாக வடிவமைக்கப்பட்டுள்ளது. பிராந்தியக் குழுக்களின் உறுதிப்படுத்தல் மத்திய செயலக அறிவிப்பின் மூலமே வெளியிடப்படும்.',
      },
    ],
    hasAuthenticVisual: false,
  },
  {
    slug: 'communications-and-secretariat-verification',
    category: 'National Updates',
    categoryTa: 'தேசிய செய்திகள்',
    statusTag: { en: 'Verification Notice', ta: 'சரிபார்ப்பு அறிவிப்பு' },
    headline: {
      en: 'Official Correspondence & Media Verification Standards via Central Secretariat',
      ta: 'மத்திய செயலகம் வழியாக அதிகாரப்பூர்வத் தொடர்பு மற்றும் ஊடக சரிபார்ப்பு',
    },
    summary: {
      en: 'Media houses and citizens are advised to verify official party communications, policy texts and authentic visual assets directly through aimk.in and secretariat@ahilaindiyarmakkalkatchi.org.',
      ta: 'ஊடகங்கள் மற்றும் பொதுமக்கள் அதிகாரப்பூர்வ கட்சி அறிவிப்புகள் மற்றும் கொள்கை அறிக்கைகளை aimk.in மற்றும் secretariat@ahilaindiyarmakkalkatchi.org மூலம் சரிபார்த்துக் கொள்ளலாம்.',
    },
    body: [
      {
        en: 'To maintain institutional integrity, official statements and verified digital channels are cross-linked strictly from the Central Secretariat registry on this portal.',
        ta: 'நிறுவன நேர்மையைப் பேணும் வகையில், அனைத்து அதிகாரப்பூர்வ அறிக்கைகளும் டிஜிட்டல் தளங்களும் இந்த இணையதளத்தின் மத்திய செயலகப் பதிவேட்டில் இருந்து மட்டுமே இணைக்கப்படுகின்றன.',
      },
    ],
    hasAuthenticVisual: false,
  },
];

export const OFFICIAL_STATEMENTS: OfficialStatement[] = [
  {
    id: 'stmt-leadership-charter',
    documentCode: 'AIMK-CHARTER-01',
    category: 'Leadership',
    categoryTa: 'தலைமை',
    dateLabel: { en: 'Official Foundational Charter', ta: 'அதிகாரப்பூர்வ அடிப்படை சாசனம்' },
    title: {
      en: 'National President’s Guiding Statement on Public Integrity & Citizen Representation',
      ta: 'பொது நேர்மை மற்றும் குடிமக்கள் பிரதிநிதித்துவம் குறித்த தேசியத் தலைவரின் வழிகாட்டுதல் அறிக்கை',
    },
    summary: {
      en: 'Core pledge by National President PMK Senthilkumar setting constitutional accountability, honest administration and dignified livelihoods as the foundation of AIMK.',
      ta: 'நேர்மையான நிர்வாகம், கண்ணியமான வாழ்வாதாரம் மற்றும் மரியாதையான பிரதிநிதித்துவத்தை AIMK-வின் அடித்தளமாக வலியுறுத்தும் தேசியத் தலைவர் PMK செந்தில்குமார் அவர்களின் அறிக்கை.',
    },
    fullText: [
      {
        en: '"Our commitment is simple and unwavering: honest administration, dignified livelihoods, and respectful representation for every citizen across India."',
        ta: '"நமது உறுதிமொழி எளிமையானதும் உறுதியானதும் ஆகும்: நேர்மையான நிர்வாகம், கண்ணியமான வாழ்வாதாரம் மற்றும் இந்தியாவின் ஒவ்வொரு குடிமகனுக்கும் மரியாதையான பிரதிநிதித்துவம்."',
      },
      {
        en: 'Issued under the National Leadership and Executive framework of Ahilaindiyarmakkalkatchi (AIMK). For press verification, contact press@ahilaindiyarmakkalkatchi.org.',
        ta: 'அகில இந்தியர் மக்கள் கட்சியின் (AIMK) தேசியத் தலைமை மற்றும் செயற்குழு கட்டமைப்பின் கீழ் வெளியிடப்பட்டது. ஊடக சரிபார்ப்பிற்கு: press@ahilaindiyarmakkalkatchi.org.',
      },
    ],
  },
  {
    id: 'stmt-vision-mission',
    documentCode: 'AIMK-POLICY-02',
    category: 'Policy',
    categoryTa: 'கொள்கை',
    dateLabel: { en: 'National Policy Resolution', ta: 'தேசியக் கொள்கைத் தீர்மானம்' },
    title: {
      en: 'Six Pillars for an Equitable India — National Vision & Public Service Commitments',
      ta: 'சமத்துவ இந்தியாவிற்கான ஆறு தூண்கள் — தேசிய நோக்கம் மற்றும் பொதுச் சேவை உறுதிமொழிகள்',
    },
    summary: {
      en: 'Formal charter documenting AIMK priorities across Education, Healthcare, Farmers & Water Security, MSMEs, Governance and Women & Social Justice.',
      ta: 'கல்வி, சுகாதாரம், வேளாண்மை & நீர் பாதுகாப்பு, MSME, நல்லாட்சி மற்றும் சமூக நீதி ஆகிய ஆறு துறைகளுக்கான AIMK கொள்கை சாசனம்.',
    },
    fullText: [
      {
        en: 'Vision: To foster a democratic India where public institutions work with integrity, rural and urban economies grow in balance, and every family enjoys equal access to education, healthcare, clean water and dignified livelihood.',
        ta: 'நோக்கம்: பொது நிறுவனங்கள் நேர்மையுடன் செயல்படும், கிராமப்புற-நகர்ப்புற பொருளாதாரங்கள் சமச்சீராக வளரும், ஒவ்வொரு குடும்பமும் கல்வி, சுகாதாரம், குடிநீர் மற்றும் கண்ணியமான வாழ்வாதாரத்தைப் பெறும் ஜனநாயக இந்தியாவை உருவாக்குவது.',
      },
      {
        en: 'Mission: To strengthen participatory democracy through active constituency committees, evidence-based public policy and accountable grassroots institutions.',
        ta: 'இலக்கு: செயல்பாட்டுடைய தொகுதி குழுக்கள், ஆதார அடிப்படையிலான பொதுக் கொள்கை மற்றும் பொறுப்புக்கூறும் அடித்தள அமைப்புகள் மூலம் பங்கேற்பு ஜனநாயகத்தை வலுப்படுத்துவது.',
      },
    ],
  },
  {
    id: 'stmt-flag-identity',
    documentCode: 'AIMK-IDENTITY-03',
    category: 'Charter',
    categoryTa: 'சாசனம்',
    dateLabel: { en: 'Official Identity Specification', ta: 'அதிகாரப்பூர்வ அடையாள விவரம்' },
    title: {
      en: 'Official Flag & Emblem Charter: Sky Blue, Black, Red, India Map & Thiruvalluvar',
      ta: 'அதிகாரப்பூர்வக் கொடி மற்றும் சின்ன சாசனம்: வானநீலம், கருப்பு, சிவப்பு, இந்திய வரைபடம் & திருவள்ளுவர்',
    },
    summary: {
      en: 'Official specification preserving the authentic flag symbolism and constitutional values of Ahilaindiyarmakkalkatchi.',
      ta: 'அகில இந்தியர் மக்கள் கட்சியின் அதிகாரப்பூர்வக் கொடியின் வண்ணங்கள் மற்றும் சின்னங்களின் பொருள் விளக்க சாசனம்.',
    },
    fullText: [
      {
        en: 'The official flag unites Sky Blue (opportunity, knowledge, peace and national unity), Black (equality, dignity and opposition to discrimination), and Red (civic courage and workers, farmers and youth), centred with the outline map of India and Thiruvalluvar as an enduring symbol of universal ethics.',
        ta: 'அதிகாரப்பூர்வக் கொடி வானநீலம் (வாய்ப்பு, அறிவு, அமைதி, தேசிய ஒற்றுமை), கருப்பு (சமத்துவம், கண்ணியம், பாகுபாட்டிற்கு எதிர்ப்பு) மற்றும் சிவப்பு (குடிமைத் துணிச்சல் மற்றும் உழைக்கும் மக்களின் பங்களிப்பு) ஆகியவற்றோடு இந்திய வரைபடம் மற்றும் திருவள்ளுவரை உள்ளடக்கியுள்ளது.',
      },
    ],
  },
];

export const EVENT_CATEGORIES: EventCategorySpec[] = [
  {
    id: 'national-programmes',
    title: { en: 'National Programmes', ta: 'தேசியத் திட்டங்கள்' },
    description: {
      en: 'All-India organisational sessions and constitutional observance programmes convened by National Leadership.',
      ta: 'தேசியத் தலைமையால் நடத்தப்படும் அகில இந்திய அமைப்பு மற்றும் அரசியலமைப்புத் திட்டங்கள்.',
    },
  },
  {
    id: 'public-dialogues',
    title: { en: 'Public Dialogues', ta: 'மக்கள் கலந்துரையாடல்கள்' },
    description: {
      en: 'Structured civic listening forums engaging households, educators, workers and local communities.',
      ta: 'குடும்பங்கள், கல்வியாளர்கள், தொழிலாளர்கள் மற்றும் உள்ளூர் சமூகங்களுடனான கருத்துக் கேட்பு அமர்வுகள்.',
    },
  },
  {
    id: 'policy-conferences',
    title: { en: 'Policy Conferences', ta: 'கொள்கை மாநாடுகள்' },
    description: {
      en: 'Focused policy roundtables aligned with the Six Pillars for an Equitable India.',
      ta: 'சமத்துவ இந்தியாவிற்கான ஆறு கொள்கைத் தூண்களை மையமாகக் கொண்ட கொள்கை கருத்தரங்குகள்.',
    },
  },
  {
    id: 'youth-programmes',
    title: { en: 'Youth Programmes', ta: 'இளைஞர் திட்டங்கள்' },
    description: {
      en: 'Initiatives highlighting STEM literacy, vocational training, employment and student civic leadership.',
      ta: 'STEM எழுத்தறிவு, தொழிற்பயிற்சி, வேலைவாய்ப்பு மற்றும் மாணவர் தலைமைப் பண்புக்கான திட்டங்கள்.',
    },
  },
  {
    id: 'farmers-meetings',
    title: { en: "Farmers' Meetings", ta: 'விவசாயிகள் கூட்டங்கள்' },
    description: {
      en: 'Consultations dedicated to fair crop procurement, water conservation and river-lake restoration.',
      ta: 'நியாயமான கொள்முதல், நீர் பாதுகாப்பு மற்றும் ஆறு-ஏரி மீட்புக்கான விவசாயிகள் ஆலோசனைக் கூட்டங்கள்.',
    },
  },
  {
    id: 'organisational-meetings',
    title: { en: 'Organisational Meetings', ta: 'அமைப்புக் கூட்டங்கள்' },
    description: {
      en: 'National Executive, State coordination and committee review proceedings across geographical zones.',
      ta: 'தேசிய செயற்குழு, மாநில ஒருங்கிணைப்பு மற்றும் மண்டலக் குழு ஆய்வுக் கூட்டங்கள்.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'official-flag-primary',
    category: 'Official Identity',
    categoryTa: 'அதிகாரப்பூர்வ அடையாளம்',
    title: {
      en: 'Official Party Flag & Emblem — Ahilaindiyarmakkalkatchi (AIMK)',
      ta: 'அதிகாரப்பூர்வக் கட்சி கொடி மற்றும் சின்னம் — அகில இந்தியர் மக்கள் கட்சி',
    },
    caption: {
      en: 'Authentic high-resolution official party flag displaying Sky Blue, Black and Red bands, the white India map outline, Thiruvalluvar and the Tamil title அகில இந்தியர் மக்கள் கட்சி.',
      ta: 'வானநீலம், கருப்பு, சிவப்பு வண்ணப் பட்டைகள், இந்திய வரைபடம், திருவள்ளுவர் மற்றும் அகில இந்தியர் மக்கள் கட்சி பெயருடன் கூடிய அதிகாரப்பூர்வக் கொடி.',
    },
    src: '/assets/party-logo.jpg',
  },
  {
    id: 'leadership-archive-placeholder',
    category: 'Leadership',
    categoryTa: 'தலைமை',
    title: {
      en: 'National President Official Photography Archive',
      ta: 'தேசியத் தலைவர் அதிகாரப்பூர்வ புகைப்படத் தொகுப்பு',
    },
    caption: {
      en: 'Dedicated archival frame reserved for verified official portraits and public addresses of National President PMK Senthilkumar.',
      ta: 'தேசியத் தலைவர் PMK செந்தில்குமார் அவர்களின் அதிகாரப்பூர்வப் புகைப்படங்கள் மற்றும் உரைகளுக்காக ஒதுக்கப்பட்ட தொகுப்பு.',
    },
    placeholderNote: {
      en: 'Awaiting verified high-resolution leadership photography from the National Communications Board.',
      ta: 'தேசிய ஊடக வாரியத்திடம் இருந்து அங்கீகரிக்கப்பட்ட புகைப்படங்கள் பதிவேற்றப்பட உள்ளன.',
    },
  },
  {
    id: 'national-programmes-placeholder',
    category: 'National Programmes',
    categoryTa: 'தேசியத் திட்டங்கள்',
    title: {
      en: 'National Conferences & Institutional Conventions Archive',
      ta: 'தேசிய மாநாடுகள் மற்றும் கூட்டங்கள் தொகுப்பு',
    },
    caption: {
      en: 'Verified documentation of official national conferences and executive proceedings will be catalogued here upon Secretariat publication.',
      ta: 'மத்திய செயலகம் வெளியிடும் அதிகாரப்பூர்வ தேசிய மாநாட்டுப் புகைப்படங்கள் இங்குப் பதிவு செய்யப்படும்.',
    },
    placeholderNote: {
      en: 'No unverified or generic stock photographs are used to represent party activities.',
      ta: 'கட்சி நிகழ்வுகளாக பொதுவான அல்லது உறுதிப்படுத்தப்படாத புகைப்படங்கள் எவையும் பயன்படுத்தப்படவில்லை.',
    },
  },
  {
    id: 'public-outreach-placeholder',
    category: 'Public Outreach',
    categoryTa: 'மக்கள் தொடர்பு',
    title: {
      en: 'Community Dialogues & Grassroots Outreach Archive',
      ta: 'மக்கள் கலந்துரையாடல் மற்றும் அடித்தளத் தொடர்பு தொகுப்பு',
    },
    caption: {
      en: 'Reserved for authenticated field photographs of citizen consultations, farmers’ dialogues and youth programmes across India.',
      ta: 'விவசாயிகள், இளைஞர்கள் மற்றும் குடிமக்கள் சந்திப்புகளின் உறுதிப்படுத்தப்பட்ட புகைப்படங்களுக்கான பகுதி.',
    },
    placeholderNote: {
      en: 'Neutral archive frame — verified regional outreach photography pending submission.',
      ta: 'நடுநிலைத் தொகுப்பு — அங்கீகரிக்கப்பட்ட பிராந்தியப் புகைப்படங்கள் வரவேற்கப்படுகின்றன.',
    },
  },
];

export const OFFICIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'india-cell-github',
    platform: 'India Cell Digital Portal',
    handle: 'github.com/india-cell-aimk',
    description: {
      en: 'Verified official digital engineering repository and open national portal infrastructure maintained by the AIMK India Cell & Digital Wing.',
      ta: 'AIMK இந்தியா செல் மற்றும் டிஜிட்டல் அணியால் பராமரிக்கப்படும் அதிகாரப்பூர்வ டிஜிட்டல் கட்டமைப்பு.',
    },
    url: 'https://github.com/india-cell-aimk',
    verifiedNote: { en: 'Verified Direct Link', ta: 'சரிபார்க்கப்பட்ட நேரடி இணைப்பு' },
  },
  {
    id: 'x-official',
    platform: 'X (Twitter)',
    handle: '@AIMK_India',
    description: {
      en: 'National policy updates, official announcements and public statements shared under the AIMK communications registry.',
      ta: 'தேசியக் கொள்கை புதுப்பிப்புகள், அதிகாரப்பூர்வ அறிவிப்புகள் மற்றும் பொது அறிக்கைகள்.',
    },
    verifiedNote: { en: 'Official Handle Retained from AIMK Registry', ta: 'AIMK பதிவேட்டில் உள்ள அதிகாரப்பூர்வப் பெயர்' },
  },
  {
    id: 'youtube-official',
    platform: 'YouTube',
    handle: 'AIMK Official',
    description: {
      en: 'Official video communications, flag & emblem presentations and formal broadcasts published by the Communications Board.',
      ta: 'அதிகாரப்பூர்வ காணொளித் தொடர்புகள், கொடி அறிமுகம் மற்றும் உரைகள்.',
    },
    verifiedNote: { en: 'Official Channel Retained from AIMK Registry', ta: 'AIMK பதிவேட்டில் உள்ள அதிகாரப்பூர்வ அலைவரிசை' },
  },
  {
    id: 'facebook-instagram',
    platform: 'Facebook & Instagram',
    handle: '@ahilaindiyarmakkalkatchi',
    description: {
      en: 'Visual highlights, bilingual civic updates and public engagement notices.',
      ta: 'காட்சிப் பதிவுகள், இருமொழி குடிமைத் தகவல்கள் மற்றும் மக்கள் தொடர்பு அறிவிப்புகள்.',
    },
    verifiedNote: { en: 'Official Handle Retained from AIMK Registry', ta: 'AIMK பதிவேட்டில் உள்ள அதிகாரப்பூர்வப் பெயர்' },
  },
];
