export const DEFAULT_THRESHOLDS = {
  General: 75,
  BC: 68.25,
  EBC: 63.75,
  SC: 60,
  ST: 60,
  Female: 60,
  PwD: 60,
};

export const CATEGORY_ORDER = ['General', 'BC', 'EBC', 'SC', 'ST', 'Female', 'PwD'];

export const STRINGS = {
  en: {
    brandSub: '2026 Score Calculator',
    switchLang: 'हिन्दी',
    eyebrow: 'BIHAR · 2026 · PAPER I & II',
    heroTitle: 'Know your score in seconds.',
    heroSubtitle:
      'Upload your text-based response sheet PDF, choose your category, and explore an interactive 150-question breakdown.',
    tryDemo: 'Preview sample report',
    demoNote: 'No PDF handy? Try an interactive demo.',
    step1: 'Upload PDF',
    step2: 'Select category',
    step3: 'View score',
    uploadLabel: '1. Response sheet PDF',
    dropTitle: 'Drag & drop your PDF here',
    dropOr: 'or click to browse from your device',
    uploadMeta: 'Text-based PDF only · Max 15 MB · Never stored',
    changeFile: 'Change',
    removeFile: 'Remove',
    readyBadge: 'Ready to analyze',
    categoryLabel: '2. Your qualifying category',
    categoryHint: 'Tap a card to set your qualifying threshold.',
    marksUnit: 'marks',
    calculateBtn: 'Calculate my score',
    analyzingBtn: 'Analyzing your sheet…',
    analyzingSub: 'Reading PDF text and checking all 150 questions.',
    privacyNote: 'Your PDF is processed only in memory for calculation. No account, login, or database required.',
    errSelectBoth: 'Please upload a PDF file and select your category.',
    errNotPdf: 'Please choose a valid .pdf file.',
    errTooLarge: 'File is too large. Maximum allowed size is 15 MB.',
    errGeneric: 'Unable to analyze this PDF. Please check that it is a valid Bihar STET 2026 response sheet.',
    errServer: 'Server returned an unexpected response. Please try again in a moment.',
    errNetwork: 'Could not reach the calculator server. Make sure the backend is running and try again.',
    demoBanner: 'DEMO PREVIEW — Showing sample data (150 questions). Upload your real PDF for your actual score.',
    uploadRealBtn: 'Upload my PDF',
    resultEyebrow: 'PROVISIONAL RAW SCORE',
    passLabel: 'Meets raw qualifying threshold',
    failLabel: 'Below raw qualifying threshold',
    attemptedOf: 'attempted out of',
    aboveBy: 'above qualifying mark',
    shortBy: 'below qualifying mark',
    exactBy: 'exact qualifying mark',
    statTotal: 'Attempted',
    statCorrect: 'Correct',
    statIncorrect: 'Incorrect',
    statUnattempted: 'Unattempted',
    statPercentage: 'Accuracy / %',
    statQualifying: 'Qualifying',
    statDifference: 'Difference',
    statClickHint: 'Click Correct, Incorrect, or Unattempted cards to filter below.',
    compareTitle: 'Compare across categories',
    compareHint: 'Click any category to switch your active threshold instantly.',
    chartTitle: 'Answer distribution',
    chartCenterAll: 'Questions',
    chartHint: 'Click a slice or legend item to filter.',
    progressThreshold: 'Threshold',
    disclaimer:
      'Independent estimate only — not an official result. Final answer key changes and normalization may affect qualification.',
    printBtn: 'Print / Save PDF',
    copyBtn: 'Copy summary',
    copiedBtn: 'Copied!',
    whatsappBtn: 'Share on WhatsApp',
    resetBtn: 'Check another PDF',
    breakdownTitle: 'Question breakdown',
    viewTable: 'Table',
    viewGrid: '1–150 Grid',
    filterAll: 'All',
    filterCorrect: 'Correct',
    filterIncorrect: 'Incorrect',
    filterUnattempted: 'Unattempted',
    searchPlaceholder: 'Jump to Q# (1–150)',
    clearSearch: 'Clear',
    colQuestion: 'Q#',
    colSelected: 'Your answer',
    colCorrect: 'Correct answer',
    colStatus: 'Status',
    noMatches: 'No questions match your current filter.',
    resetFilters: 'Reset filters',
    gridHint: 'Tap any question box to inspect your response.',
    selectedLabel: 'Selected',
    correctLabel: 'Correct key',
    notAnswered: 'Not answered',
    closeDetail: 'Close',
    showingCount: 'Showing',
    ofCount: 'of',
    footer: 'Independent educational tool · Not affiliated with BSEB.',
    categories: {
      General: { name: 'General / UR', short: 'UR' },
      BC: { name: 'Backward Class', short: 'BC' },
      EBC: { name: 'Extremely Backward', short: 'EBC' },
      SC: { name: 'Scheduled Caste', short: 'SC' },
      ST: { name: 'Scheduled Tribe', short: 'ST' },
      Female: { name: 'Female', short: 'Female' },
      PwD: { name: 'Persons with Disabilities', short: 'PwD' },
    },
  },
  hi: {
    brandSub: '2026 अंक कैलकुलेटर',
    switchLang: 'English',
    eyebrow: 'बिहार · 2026 · पेपर I एवं II',
    heroTitle: 'कुछ सेकंड में अपने अंक जानें।',
    heroSubtitle:
      'अपनी टेक्स्ट-आधारित उत्तर पत्रक PDF अपलोड करें, श्रेणी चुनें और सभी 150 प्रश्नों का इंटरैक्टिव विश्लेषण देखें।',
    tryDemo: 'सैंपल रिपोर्ट देखें',
    demoNote: 'अभी PDF नहीं है? डेमो रिपोर्ट देखें।',
    step1: 'PDF अपलोड करें',
    step2: 'श्रेणी चुनें',
    step3: 'परिणाम देखें',
    uploadLabel: '1. उत्तर पत्रक PDF',
    dropTitle: 'अपनी PDF यहाँ ड्रैग और ड्रॉप करें',
    dropOr: 'या अपने डिवाइस से चुनने के लिए क्लिक करें',
    uploadMeta: 'केवल टेक्स्ट-आधारित PDF · अधिकतम 15 MB · सेव नहीं होती',
    changeFile: 'बदलें',
    removeFile: 'हटाएँ',
    readyBadge: 'विश्लेषण के लिए तैयार',
    categoryLabel: '2. अपनी श्रेणी चुनें',
    categoryHint: 'उत्तीर्णांक देखने के लिए किसी भी कार्ड पर टैप करें।',
    marksUnit: 'अंक',
    calculateBtn: 'मेरे अंक निकालें',
    analyzingBtn: 'विश्लेषण हो रहा है…',
    analyzingSub: 'PDF पढ़ी जा रही है और सभी 150 प्रश्नों की जाँच हो रही है।',
    privacyNote: 'आपकी PDF केवल गणना के लिए उपयोग होती है। कोई अकाउंट, लॉगिन या डेटाबेस नहीं है।',
    errSelectBoth: 'कृपया PDF फ़ाइल अपलोड करें और अपनी श्रेणी चुनें।',
    errNotPdf: 'कृपया एक मान्य .pdf फ़ाइल चुनें।',
    errTooLarge: 'फ़ाइल बहुत बड़ी है। अधिकतम आकार 15 MB है।',
    errGeneric: 'इस PDF का विश्लेषण नहीं हो सका। कृपया जाँचें कि यह बिहार STET 2026 उत्तर पत्रक है।',
    errServer: 'सर्वर से अमान्य उत्तर मिला। कृपया थोड़ी देर बाद प्रयास करें।',
    errNetwork: 'सर्वर से संपर्क नहीं हो सका। सुनिश्चित करें कि बैकएंड चालू है।',
    demoBanner: 'डेमो प्रीव्यू — यह सैंपल डेटा (150 प्रश्न) है। वास्तविक स्कोर के लिए अपनी PDF अपलोड करें।',
    uploadRealBtn: 'मेरी PDF अपलोड करें',
    resultEyebrow: 'संभावित कच्चे अंक (PROVISIONAL)',
    passLabel: 'उत्तीर्णांक से अधिक / बराबर',
    failLabel: 'उत्तीर्णांक से कम',
    attemptedOf: 'प्रयास किए गए, कुल',
    aboveBy: 'उत्तीर्णांक से अधिक',
    shortBy: 'उत्तीर्णांक से कम',
    exactBy: 'ठीक उत्तीर्णांक पर',
    statTotal: 'प्रयास किए',
    statCorrect: 'सही',
    statIncorrect: 'गलत',
    statUnattempted: 'छोड़े गए',
    statPercentage: 'प्रतिशत',
    statQualifying: 'उत्तीर्णांक',
    statDifference: 'अंतर',
    statClickHint: 'नीचे फ़िल्टर करने के लिए सही, गलत या छोड़े गए कार्ड पर क्लिक करें।',
    compareTitle: 'अन्य श्रेणियों से तुलना',
    compareHint: 'तुरंत उत्तीर्णांक बदलने के लिए किसी भी श्रेणी पर क्लिक करें।',
    chartTitle: 'उत्तर वितरण',
    chartCenterAll: 'प्रश्न',
    chartHint: 'फ़िल्टर करने के लिए चार्ट या लेजेंड पर क्लिक करें।',
    progressThreshold: 'उत्तीर्णांक',
    disclaimer:
      'यह केवल अनुमानित स्कोर है, आधिकारिक परिणाम नहीं। अंतिम उत्तर कुंजी और नॉर्मलाइज़ेशन से पात्रता बदल सकती है।',
    printBtn: 'प्रिंट / PDF सेव',
    copyBtn: 'सारांश कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    whatsappBtn: 'WhatsApp पर शेयर',
    resetBtn: 'दूसरी PDF जाँचें',
    breakdownTitle: 'प्रश्नों का विवरण',
    viewTable: 'तालिका',
    viewGrid: '1–150 ग्रिड',
    filterAll: 'सभी',
    filterCorrect: 'सही',
    filterIncorrect: 'गलत',
    filterUnattempted: 'छोड़े गए',
    searchPlaceholder: 'प्रश्न सं. खोजें (1–150)',
    clearSearch: 'हटाएँ',
    colQuestion: 'प्रश्न',
    colSelected: 'आपका उत्तर',
    colCorrect: 'सही उत्तर',
    colStatus: 'स्थिति',
    noMatches: 'इस फ़िल्टर में कोई प्रश्न नहीं मिला।',
    resetFilters: 'फ़िल्टर रीसेट करें',
    gridHint: 'विवरण देखने के लिए किसी भी प्रश्न बॉक्स पर टैप करें।',
    selectedLabel: 'आपका उत्तर',
    correctLabel: 'सही उत्तर',
    notAnswered: 'उत्तर नहीं दिया',
    closeDetail: 'बंद करें',
    showingCount: 'दिखा रहे हैं',
    ofCount: 'कुल',
    footer: 'स्वतंत्र शैक्षणिक टूल · BSEB से संबद्ध नहीं।',
    categories: {
      General: { name: 'सामान्य / UR', short: 'UR' },
      BC: { name: 'पिछड़ा वर्ग (BC)', short: 'BC' },
      EBC: { name: 'अत्यंत पिछड़ा (EBC)', short: 'EBC' },
      SC: { name: 'अनुसूचित जाति (SC)', short: 'SC' },
      ST: { name: 'अनुसूचित जनजाति (ST)', short: 'ST' },
      Female: { name: 'महिला', short: 'महिला' },
      PwD: { name: 'दिव्यांग (PwD)', short: 'PwD' },
    },
  },
};

export function formatScore(value) {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(2).replace(/\.?0+$/, '');
}

export function formatSigned(value) {
  const abs = formatScore(Math.abs(value));
  if (value > 0) return `+${abs}`;
  if (value < 0) return `-${abs}`;
  return '0';
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function buildDemoResult(category = 'General', thresholds = DEFAULT_THRESHOLDS) {
  const questions = [];
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;

  for (let i = 1; i <= 150; i += 1) {
    const correctOption = `Option ${((i * 3) % 4) + 1}`;
    let selected = correctOption;
    let status = 'correct';

    if (i % 19 === 0) {
      selected = null;
      status = 'unattempted';
      unattempted += 1;
    } else if (i % 3 === 0 || i % 11 === 0) {
      selected = `Option ${((i * 3 + 1) % 4) + 1}`;
      status = 'incorrect';
      incorrect += 1;
    } else {
      correct += 1;
    }

    questions.push({
      question: i,
      selected,
      correct_answer: correctOption,
      status,
    });
  }

  const threshold = thresholds[category] ?? DEFAULT_THRESHOLDS.General;
  return {
    exam: 'Bihar STET 2026',
    subject: 'Computer Science P2 (Sample)',
    paper: 2,
    category,
    total_questions: 150,
    attempted: 150 - unattempted,
    correct,
    incorrect,
    unattempted,
    raw_marks: correct,
    percentage: Number(((correct / 150) * 100).toFixed(2)),
    qualifying_marks: threshold,
    marks_difference: Number((correct - threshold).toFixed(2)),
    meets_qualifying_threshold: correct >= threshold,
    result_type: 'provisional',
    questions,
    isDemo: true,
  };
}
