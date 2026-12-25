/* =========================================================
   Little Learners — offline toddler learning app
   Vanilla JS only. No libraries, no network, no backend.
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA  (edit / extend these arrays freely)
   --------------------------------------------------------- */

const objectItems = [
  { id: "apple", name: "Apple", nepaliName: "स्याउ", visual: "🍎", color: "#ef5350" },
  { id: "banana", name: "Banana", nepaliName: "केरा", visual: "🍌", color: "#ffca28" },
  { id: "ball", name: "Ball", nepaliName: "बल", visual: "⚽", color: "#42a5f5" },
  { id: "cat", name: "Cat", nepaliName: "बिरालो", visual: "🐱", color: "#ffb74d" },
  { id: "dog", name: "Dog", nepaliName: "कुकुर", visual: "🐶", color: "#a1887f" },
  { id: "car", name: "Car", nepaliName: "कार", visual: "🚗", color: "#ef5350" },
  { id: "chair", name: "Chair", nepaliName: "कुर्सी", visual: "🪑", color: "#8d6e63" },
  { id: "pencil", name: "Pencil", nepaliName: "सिसाकलम", visual: "✏️", color: "#fdd835" },
  { id: "camera", name: "Camera", nepaliName: "क्यामेरा", visual: "📷", color: "#616161" },
  { id: "chick", name: "Chick", nepaliName: "चल्ला", visual: "🐤", color: "#ffee58" },
  { id: "jam", name: "Jam", nepaliName: "जाम", visual: "🍯", color: "#f4a261" },
  { id: "bathtub", name: "Bathtub", nepaliName: "बाथटब", visual: "🛁", color: "#4dd0e1" },
  { id: "flower", name: "Flower", nepaliName: "फूल", visual: "🌸", color: "#f06292" },
  { id: "star", name: "Star", nepaliName: "तारा", visual: "⭐", color: "#ffd54f" },
  { id: "sun", name: "Sun", nepaliName: "घाम", visual: "☀️", color: "#ffb300" },
  { id: "house", name: "House", nepaliName: "घर", visual: "🏠", color: "#90a4ae" },
  { id: "book", name: "Book", nepaliName: "किताब", visual: "📕", color: "#7e57c2" },
  { id: "fish", name: "Fish", nepaliName: "माछा", visual: "🐟", color: "#26c6da" },
];

const englishLetters = [
  { letter: "A", lowercase: "a", word: "Apple", visual: "🍎" },
  { letter: "B", lowercase: "b", word: "Ball", visual: "⚽" },
  { letter: "C", lowercase: "c", word: "Cat", visual: "🐱" },
  { letter: "D", lowercase: "d", word: "Dog", visual: "🐶" },
  { letter: "E", lowercase: "e", word: "Egg", visual: "🥚" },
  { letter: "F", lowercase: "f", word: "Fish", visual: "🐟" },
  { letter: "G", lowercase: "g", word: "Grapes", visual: "🍇" },
  { letter: "H", lowercase: "h", word: "House", visual: "🏠" },
  { letter: "I", lowercase: "i", word: "Ice cream", visual: "🍦" },
  { letter: "J", lowercase: "j", word: "Jam", visual: "🍯" },
  { letter: "K", lowercase: "k", word: "Kite", visual: "🪁" },
  { letter: "L", lowercase: "l", word: "Lion", visual: "🦁" },
  { letter: "M", lowercase: "m", word: "Moon", visual: "🌙" },
  { letter: "N", lowercase: "n", word: "Nest", visual: "🪺" },
  { letter: "O", lowercase: "o", word: "Orange", visual: "🍊" },
  { letter: "P", lowercase: "p", word: "Pencil", visual: "✏️" },
  { letter: "Q", lowercase: "q", word: "Queen", visual: "👑" },
  { letter: "R", lowercase: "r", word: "Rainbow", visual: "🌈" },
  { letter: "S", lowercase: "s", word: "Sun", visual: "☀️" },
  { letter: "T", lowercase: "t", word: "Tree", visual: "🌳" },
  { letter: "U", lowercase: "u", word: "Umbrella", visual: "☂️" },
  { letter: "V", lowercase: "v", word: "Van", visual: "🚐" },
  { letter: "W", lowercase: "w", word: "Watch", visual: "⌚" },
  { letter: "X", lowercase: "x", word: "Xylophone", visual: "🎹" },
  { letter: "Y", lowercase: "y", word: "Yak", visual: "🐂" },
  { letter: "Z", lowercase: "z", word: "Zebra", visual: "🦓" },
];

/* Nepali (Devanagari) vowels — 13 स्वर वर्ण */
const nepaliVowels = [
  { letter: "अ", word: "अनार", visual: "🍎", type: "vowel" },
  { letter: "आ", word: "आँप", visual: "🥭", type: "vowel" },
  { letter: "इ", word: "इँट", visual: "🧱", type: "vowel" },
  { letter: "ई", word: "ईश्वर", visual: "🙏", type: "vowel" },
  { letter: "उ", word: "उखु", visual: "🎋", type: "vowel" },
  { letter: "ऊ", word: "ऊन", visual: "🧶", type: "vowel" },
  { letter: "ऋ", word: "ऋषि", visual: "🧘", type: "vowel" },
  { letter: "ए", word: "एक", visual: "☝️", type: "vowel" },
  { letter: "ऐ", word: "ऐना", visual: "🪞", type: "vowel" },
  { letter: "ओ", word: "ओखर", visual: "🌰", type: "vowel" },
  { letter: "औ", word: "औषधी", visual: "💊", type: "vowel" },
  { letter: "अं", word: "अंगुर", visual: "🍇", type: "vowel" },
  { letter: "अः", word: "अःहा", visual: "😀", type: "vowel" },
];

/* Nepali (Devanagari) consonants — 36 व्यञ्जन वर्ण */
const nepaliConsonants = [
  { letter: "क", word: "कमल", visual: "🌸", type: "consonant" },
  { letter: "ख", word: "खरायो", visual: "🐰", type: "consonant" },
  { letter: "ग", word: "गाई", visual: "🐄", type: "consonant" },
  { letter: "घ", word: "घर", visual: "🏠", type: "consonant" },
  { letter: "ङ", word: "ङ्याउ", visual: "🐱", type: "consonant" },
  { letter: "च", word: "चरा", visual: "🐦", type: "consonant" },
  { letter: "छ", word: "छाता", visual: "☂️", type: "consonant" },
  { letter: "ज", word: "जुत्ता", visual: "👟", type: "consonant" },
  { letter: "झ", word: "झरना", visual: "💦", type: "consonant" },
  { letter: "ञ", word: "ञ", visual: "🔤", type: "consonant" },
  { letter: "ट", word: "टमाटर", visual: "🍅", type: "consonant" },
  { letter: "ठ", word: "ठूलो हात्ती", visual: "🐘", type: "consonant" },
  { letter: "ड", word: "डमरु", visual: "🥁", type: "consonant" },
  { letter: "ढ", word: "ढोका", visual: "🚪", type: "consonant" },
  { letter: "ण", word: "ण", visual: "🔤", type: "consonant" },
  { letter: "त", word: "तारा", visual: "⭐", type: "consonant" },
  { letter: "थ", word: "थाल", visual: "🍽️", type: "consonant" },
  { letter: "द", word: "दियो", visual: "🪔", type: "consonant" },
  { letter: "ध", word: "धागो", visual: "🧵", type: "consonant" },
  { letter: "न", word: "नाक", visual: "👃", type: "consonant" },
  { letter: "प", word: "पानी", visual: "💧", type: "consonant" },
  { letter: "फ", word: "फूल", visual: "🌷", type: "consonant" },
  { letter: "ब", word: "बदाम", visual: "🥜", type: "consonant" },
  { letter: "भ", word: "भालु", visual: "🐻", type: "consonant" },
  { letter: "म", word: "माछा", visual: "🐟", type: "consonant" },
  { letter: "य", word: "यज्ञ", visual: "🔥", type: "consonant" },
  { letter: "र", word: "रुख", visual: "🌳", type: "consonant" },
  { letter: "ल", word: "लट्ठी", visual: "🦯", type: "consonant" },
  { letter: "व", word: "वन", visual: "🌲", type: "consonant" },
  { letter: "श", word: "शंख", visual: "🐚", type: "consonant" },
  { letter: "ष", word: "षटकोण", visual: "⬢", type: "consonant" },
  { letter: "स", word: "सूर्य", visual: "☀️", type: "consonant" },
  { letter: "ह", word: "हाँस", visual: "🦆", type: "consonant" },
  { letter: "क्ष", word: "क्षमा", visual: "🙏", type: "consonant" },
  { letter: "त्र", word: "त्रिशूल", visual: "🔱", type: "consonant" },
  { letter: "ज्ञ", word: "ज्ञान", visual: "📖", type: "consonant" },
];

const nepaliLetters = nepaliVowels.concat(nepaliConsonants);


const numberItems = [
  { number: 1, wordEnglish: "One", wordNepali: "एक", visual: "⭐" },
  { number: 2, wordEnglish: "Two", wordNepali: "दुई", visual: "🍎" },
  { number: 3, wordEnglish: "Three", wordNepali: "तीन", visual: "🐟" },
  { number: 4, wordEnglish: "Four", wordNepali: "चार", visual: "🌸" },
  { number: 5, wordEnglish: "Five", wordNepali: "पाँच", visual: "🎈" },
  { number: 6, wordEnglish: "Six", wordNepali: "छ", visual: "🍌" },
  { number: 7, wordEnglish: "Seven", wordNepali: "सात", visual: "🐤" },
  { number: 8, wordEnglish: "Eight", wordNepali: "आठ", visual: "🚗" },
  { number: 9, wordEnglish: "Nine", wordNepali: "नौ", visual: "🦋" },
  { number: 10, wordEnglish: "Ten", wordNepali: "दश", visual: "🌟" },
];

const shapeItems = [
  {
    id: "circle",
    name: "Circle",
    nepaliName: "वृत्त",
    color: "#ef5350",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="#ef5350" stroke="#b71c1c" stroke-width="5"/></svg>',
  },
  {
    id: "square",
    name: "Square",
    nepaliName: "वर्ग",
    color: "#42a5f5",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><rect x="14" y="14" width="72" height="72" rx="10" fill="#42a5f5" stroke="#1565c0" stroke-width="5"/></svg>',
  },
  {
    id: "triangle",
    name: "Triangle",
    nepaliName: "त्रिभुज",
    color: "#ab47bc",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><polygon points="50,12 88,84 12,84" fill="#ab47bc" stroke="#6a1b9a" stroke-width="5" stroke-linejoin="round"/></svg>',
  },
  {
    id: "rectangle",
    name: "Rectangle",
    nepaliName: "आयत",
    color: "#26a69a",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><rect x="8" y="24" width="84" height="52" rx="8" fill="#26a69a" stroke="#00695c" stroke-width="5"/></svg>',
  },
  {
    id: "star",
    name: "Star",
    nepaliName: "तारा",
    color: "#ffca28",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="#ffca28" stroke="#f57f17" stroke-width="5" stroke-linejoin="round"/></svg>',
  },
  {
    id: "heart",
    name: "Heart",
    nepaliName: "मुटु",
    color: "#ec407a",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><path d="M50 85 C20 65 10 45 10 30 A20 20 0 0 1 50 24 A20 20 0 0 1 90 30 C90 45 80 65 50 85 Z" fill="#ec407a" stroke="#ad1457" stroke-width="5" stroke-linejoin="round"/></svg>',
  },
  {
    id: "diamond",
    name: "Diamond",
    nepaliName: "हीरा",
    color: "#29b6f6",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" fill="#29b6f6" stroke="#0277bd" stroke-width="5" stroke-linejoin="round"/></svg>',
  },
  {
    id: "oval",
    name: "Oval",
    nepaliName: "अण्डाकार",
    color: "#ff9800",
    svg: '<svg viewBox="0 0 100 100" class="shape-svg" aria-hidden="true"><ellipse cx="50" cy="50" rx="40" ry="27" fill="#ff9800" stroke="#e65100" stroke-width="5"/></svg>',
  },
];

const colorItems = [
  { id: "red", name: "Red", nepaliName: "रातो", hex: "#ef4444", visual: "🍎", objectName: "Apple" },
  { id: "blue", name: "Blue", nepaliName: "नीलो", hex: "#3b82f6", visual: "🐳", objectName: "Whale" },
  { id: "yellow", name: "Yellow", nepaliName: "पहेंलो", hex: "#facc15", visual: "🍌", objectName: "Banana" },
  { id: "green", name: "Green", nepaliName: "हरियो", hex: "#22c55e", visual: "🐸", objectName: "Frog" },
  { id: "orange", name: "Orange", nepaliName: "सुन्तला", hex: "#f97316", visual: "🍊", objectName: "Orange" },
  { id: "purple", name: "Purple", nepaliName: "बैजनी", hex: "#a855f7", visual: "🍇", objectName: "Grapes" },
  { id: "pink", name: "Pink", nepaliName: "गुलाबी", hex: "#ec4899", visual: "🌸", objectName: "Flower" },
  { id: "brown", name: "Brown", nepaliName: "खैरो", hex: "#8d6e63", visual: "🐻", objectName: "Bear" },
];

const animalItems = [
  { id: "cat", name: "Cat", nepaliName: "बिरालो", visual: "🐱", soundText: "Meow!", nepaliSound: "म्याउँ", tone: [720, 520, 0.25] },
  { id: "dog", name: "Dog", nepaliName: "कुकुर", visual: "🐶", soundText: "Woof woof!", nepaliSound: "भौं भौं", tone: [260, 340, 0.14] },
  { id: "cow", name: "Cow", nepaliName: "गाई", visual: "🐄", soundText: "Mooo!", nepaliSound: "बाँ", tone: [160, 145, 0.45] },
  { id: "duck", name: "Duck", nepaliName: "हाँस", visual: "🦆", soundText: "Quack quack!", nepaliSound: "क्वाँक क्वाँक", tone: [520, 460, 0.12] },
  { id: "lion", name: "Lion", nepaliName: "सिंह", visual: "🦁", soundText: "Roar!", nepaliSound: "गर्जन", tone: [140, 100, 0.4] },
  { id: "frog", name: "Frog", nepaliName: "भ्यागुता", visual: "🐸", soundText: "Ribbit!", nepaliSound: "ट्यार्र", tone: [320, 620, 0.12] },
  { id: "sheep", name: "Sheep", nepaliName: "भेडा", visual: "🐑", soundText: "Baa baa!", nepaliSound: "म्याँ", tone: [390, 370, 0.28] },
  { id: "rooster", name: "Rooster", nepaliName: "भाले", visual: "🐓", soundText: "Cock-a-doodle-doo!", nepaliSound: "कुखुरी काँ", tone: [580, 760, 0.18] },
  { id: "pig", name: "Pig", nepaliName: "सुँगुर", visual: "🐷", soundText: "Oink oink!", nepaliSound: "घुर्र", tone: [240, 290, 0.15] },
  { id: "elephant", name: "Elephant", nepaliName: "हात्ती", visual: "🐘", soundText: "Pawoo!", nepaliSound: "च्याँ", tone: [460, 680, 0.35] },
];

const englishWords = [
  { word: "cat", letters: ["c", "a", "t"], visual: "🐱" },
  { word: "bat", letters: ["b", "a", "t"], visual: "🦇" },
  { word: "hat", letters: ["h", "a", "t"], visual: "🎩" },
  { word: "mat", letters: ["m", "a", "t"], visual: "🧿" },
  { word: "dog", letters: ["d", "o", "g"], visual: "🐶" },
  { word: "log", letters: ["l", "o", "g"], visual: "🪵" },
  { word: "sun", letters: ["s", "u", "n"], visual: "☀️" },
  { word: "run", letters: ["r", "u", "n"], visual: "🏃" },
  { word: "pen", letters: ["p", "e", "n"], visual: "🖊️" },
  { word: "hen", letters: ["h", "e", "n"], visual: "🐔" },
  { word: "pig", letters: ["p", "i", "g"], visual: "🐷" },
  { word: "big", letters: ["b", "i", "g"], visual: "🐘" },
  { word: "cup", letters: ["c", "u", "p"], visual: "🥤" },
  { word: "bus", letters: ["b", "u", "s"], visual: "🚌" },
  { word: "car", letters: ["c", "a", "r"], visual: "🚗" },
  { word: "van", letters: ["v", "a", "n"], visual: "🚐" },
];

/* Beginner Nepali words (some have more than two aksharas — the UI label
   says "Beginner Nepali Words" for that reason). */
const nepaliWords = [
  { word: "घर", characters: ["घ", "र"], visual: "🏠", english: "House" },
  { word: "कलम", characters: ["क", "ल", "म"], visual: "🖊️", english: "Pen" },
  { word: "कमल", characters: ["क", "म", "ल"], visual: "🌸", english: "Lotus" },
  { word: "गाई", characters: ["गा", "ई"], visual: "🐄", english: "Cow" },
  { word: "पानी", characters: ["पा", "नी"], visual: "💧", english: "Water" },
  { word: "माला", characters: ["मा", "ला"], visual: "📿", english: "Garland" },
  { word: "बाबा", characters: ["बा", "बा"], visual: "👨", english: "Father" },
  { word: "आमा", characters: ["आ", "मा"], visual: "👩", english: "Mother" },
  { word: "नाम", characters: ["ना", "म"], visual: "🏷️", english: "Name" },
  { word: "फल", characters: ["फ", "ल"], visual: "🍎", english: "Fruit" },
];

const MODULES = [
  { id: "objects", label: "Object Finder", sub: "Find and tap!", emoji: "🔎", color: "#ffe8d6" },
  { id: "english", label: "English Alphabet", sub: "A – Z", emoji: "🔤", color: "#e3f2ff" },
  { id: "nepali", label: "नेपाली वर्णमाला", sub: "क, ख, ग…", emoji: "🕉️", color: "#ffe9f3" },
  { id: "numbers", label: "Numbers 1–10", sub: "Count with me", emoji: "🔢", color: "#e8fbef" },
  { id: "colors", label: "Colors", sub: "Red • Blue • रातो", emoji: "🎨", color: "#fff2e6" },
  { id: "animals", label: "Animals & Sounds", sub: "Moo • Meow • भौं", emoji: "🦁", color: "#eafbe7" },
  { id: "shapes", label: "Shapes", sub: "Fun shapes to learn", emoji: "🔶", color: "#fff0f5" },
  { id: "match", label: "Match the Following", sub: "Tap two friends", emoji: "🧩", color: "#f3ecff" },
  { id: "memory", label: "Memory Flip", sub: "Find matching pairs", emoji: "🃏", color: "#e6f4ff" },
  { id: "ewords", label: "English Three-Letter Words", sub: "cat • dog • sun", emoji: "📖", color: "#fff6d6" },
  { id: "nwords", label: "Beginner Nepali Words", sub: "घर • कलम • पानी", emoji: "📚", color: "#e6fbfa" },
  { id: "draw", label: "Coloring Pad", sub: "Draw & stamp!", emoji: "🖍️", color: "#fce8ff" },
  { id: "solar", label: "Solar System", sub: "Sun, Moon & planets", emoji: "🪐", color: "#e9e6ff" },
  { id: "settings", label: "Parent Settings", sub: "Hold to open", emoji: "⚙️", color: "#efefef" },
];

const PRAISE = ["Great job!", "Well done!", "Awesome!", "Super!", "You did it!", "Brilliant!"];
const GENTLE = ["Try again!", "Almost — try again!", "Keep going!", "Nice try!"];

/* ---------------------------------------------------------
   2. STATE + STORAGE
   --------------------------------------------------------- */

const DEFAULT_SETTINGS = {
  voiceOn: true,
  soundOn: true,
  englishRate: 0.8,
  nepaliRate: 0.75,
  language: "both", // "en" | "ne" | "both"
  difficulty: "easy", // easy=3, medium=4, hard=5
  enabledModules: MODULES.map((m) => m.id),
};

const appState = {
  screen: "home",
  mode: null,
  stars: 0,
  settings: { ...DEFAULT_SETTINGS },
  game: {}, // scratch space for the active game
};

const NEW_MODULE_IDS = ["colors", "animals", "memory", "draw", "solar"];

function saveProgress() {
  try {
    localStorage.setItem(
      "littleLearners",
      JSON.stringify({ schemaVersion: 2, stars: appState.stars, settings: appState.settings })
    );
  } catch (e) {
    /* storage unavailable — keep playing in memory */
  }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem("littleLearners");
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.stars === "number") appState.stars = data.stars;
    if (data.settings) appState.settings = { ...DEFAULT_SETTINGS, ...data.settings };
    if (!Array.isArray(appState.settings.enabledModules)) {
      appState.settings.enabledModules = DEFAULT_SETTINGS.enabledModules.slice();
    } else if ((data.schemaVersion || 1) < 2) {
      NEW_MODULE_IDS.forEach((id) => {
        if (!appState.settings.enabledModules.includes(id)) {
          appState.settings.enabledModules.push(id);
        }
      });
      saveProgress();
    }
    // new games added in later versions should show up automatically
    const known = Array.isArray(data.settings && data.settings.knownModules) ? data.settings.knownModules : [];
    MODULES.forEach((m) => {
      if (!known.includes(m.id) && !appState.settings.enabledModules.includes(m.id)) {
        appState.settings.enabledModules.push(m.id);
      }
    });
    appState.settings.knownModules = MODULES.map((m) => m.id);
  } catch (e) {
    /* corrupt data — fall back to defaults */
  }
}

function addStar(n) {
  appState.stars += n || 1;
  saveProgress();
  const el = document.getElementById("scoreValue");
  if (el) el.textContent = appState.stars;
}

function choiceCount() {
  return appState.settings.difficulty === "hard" ? 5 : appState.settings.difficulty === "medium" ? 4 : 3;
}

/* ---------------------------------------------------------
   3. UTILITIES
   --------------------------------------------------------- */

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/** Pick `count` unique distractors from pool, excluding the correct item. */
function pickDistractors(pool, correct, count, keyFn) {
  const key = keyFn || ((x) => x);
  const seen = new Set([key(correct)]);
  const out = [];
  for (const item of shuffle(pool)) {
    if (out.length >= count) break;
    const k = key(item);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

/** Build a shuffled choice list that always contains the correct answer. */
function buildChoices(pool, correct, keyFn) {
  const n = Math.max(1, Math.min(choiceCount(), pool.length) - 1);
  return shuffle([correct, ...pickDistractors(pool, correct, n, keyFn)]);
}

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let toastTimer = null;
function toast(message) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

function confetti() {
  const layer = document.getElementById("confetti");
  if (!layer) return;
  const bits = ["⭐", "🎉", "✨", "🌈", "🎈"];
  for (let i = 0; i < 16; i++) {
    const b = document.createElement("i");
    b.textContent = randomOf(bits);
    b.style.left = Math.random() * 96 + "vw";
    b.style.animationDelay = Math.random() * 0.4 + "s";
    layer.appendChild(b);
    setTimeout(() => b.remove(), 2200);
  }
}

function starBurst(originEl) {
  if (!originEl || !originEl.getBoundingClientRect) return;
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const icons = ["⭐", "✨", "🌟", "💫"];
  for (let i = 0; i < 7; i++) {
    const p = document.createElement("span");
    p.className = "star-burst";
    p.textContent = icons[i % icons.length];
    const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.4;
    const dist = 46 + Math.random() * 44;
    p.style.left = cx + "px";
    p.style.top = cy + "px";
    p.style.setProperty("--tx", Math.round(Math.cos(angle) * dist) + "px");
    p.style.setProperty("--ty", Math.round(Math.sin(angle) * dist) + "px");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
}

/* ---------------------------------------------------------
   4. AUDIO (Web Audio API) — safe if unavailable
   --------------------------------------------------------- */

let audioCtx = null;
let userInteracted = false;

function ensureAudio() {
  if (!userInteracted) return null;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) {
    return null;
  }
}

function tone(freq, startAt, duration, volume) {
  const ctx = ensureAudio();
  if (!ctx || !appState.settings.soundOn) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t0 = ctx.currentTime + startAt;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume || 0.18, t0 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  } catch (e) {
    /* ignore audio errors */
  }
}

function playSuccessSound() {
  tone(523.25, 0, 0.18);
  tone(659.25, 0.14, 0.18);
  tone(783.99, 0.28, 0.28);
}

function playTryAgainSound() {
  tone(392.0, 0, 0.16, 0.12);
  tone(329.63, 0.14, 0.22, 0.12);
}

function playCelebrateSound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 0.3));
}

/** Short bright blip used when a dot is connected. */
function playPopSound(step) {
  const base = 440 + ((step || 0) % 8) * 40;
  tone(base, 0, 0.1, 0.14);
}

/* Font stack used for offscreen glyph rendering (matches the CSS font). */
const FONT_STACK =
  '"Segoe UI","Noto Sans","Noto Sans Devanagari","Nirmala UI","Mangal",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif';


/* ---------------------------------------------------------
   5. SPEECH (Web Speech API) — safe if unavailable
   --------------------------------------------------------- */

let voices = [];
function refreshVoices() {
  try {
    voices = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : [];
  } catch (e) {
    voices = [];
  }
}
if (window.speechSynthesis) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function pickVoice(langCode) {
  if (!voices.length) refreshVoices();
  if (!voices.length) return null;
  const base = langCode.split("-")[0];
  return (
    voices.find((v) => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(base)) ||
    (base === "ne" ? voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("hi")) : null) ||
    voices.find((v) => v.default) ||
    voices[0] ||
    null
  );
}

function stopSpeech() {
  try {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  } catch (e) {
    /* ignore */
  }
}

function speak(text, languageCode) {
  if (!text) return;
  if (!appState.settings.voiceOn || !userInteracted) return;
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
  try {
    stopSpeech();
    const lang = languageCode || "en-US";
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = lang;
    u.rate = lang.startsWith("ne") ? appState.settings.nepaliRate : appState.settings.englishRate;
    u.pitch = 1.1;
    u.volume = 1;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) {
    /* speech unavailable — stay silent, never show an error to the child */
  }
}

function speakEnglish(text) {
  if (appState.settings.language === "ne") return;
  speak(text, "en-US");
}

function speakNepali(text) {
  if (appState.settings.language === "en") return;
  speak(text, "ne-NP");
}

/** Speak English then Nepali (respecting the language preference). */
function speakBoth(englishText, nepaliText) {
  const pref = appState.settings.language;
  if (pref === "en") return speakEnglish(englishText);
  if (pref === "ne") return speakNepali(nepaliText || englishText);
  speakEnglish(englishText);
  if (nepaliText) setTimeout(() => speak(nepaliText, "ne-NP"), 1200);
}

/* Speech recognition (optional) */
function getRecognizer(lang) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  try {
    const r = new SR();
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.continuous = false;
    return r;
  } catch (e) {
    return null;
  }
}

/* ---------------------------------------------------------
   6. SHELL / HEADER
   --------------------------------------------------------- */

const root = document.getElementById("app");

document.addEventListener("pointerdown", () => {
  if (!userInteracted) {
    userInteracted = true;
    ensureAudio();
  }
}, { capture: true });

function moduleLabel(id) {
  const m = MODULES.find((x) => x.id === id);
  return m ? m.label : "Little Learners";
}

/** Renders header + empty content area, returns the content element. */
function renderShell(title, options) {
  const opts = options || {};
  stopSpeech();
  root.innerHTML = "";

  const bar = el("div", "topbar");

  if (!opts.isHome) {
    const home = el("button", "btn ghost", "🏠 Home");
    home.setAttribute("aria-label", "Go to home screen");
    home.addEventListener("click", () => navigate("home"));
    bar.appendChild(home);
  } else {
    bar.appendChild(el("div", "", '<span style="font-size:2rem" aria-hidden="true">🧸</span>'));
  }

  bar.appendChild(el("h1", "", esc(title)));

  if (opts.onRestart) {
    const restart = el("button", "btn blue small", "🔄 Restart");
    restart.setAttribute("aria-label", "Restart this activity");
    restart.addEventListener("click", opts.onRestart);
    bar.appendChild(restart);
  }

  const mute = el("button", "btn small " + (appState.settings.soundOn ? "green" : "ghost"),
    appState.settings.soundOn ? "🔊" : "🔇");
  mute.setAttribute("aria-label", appState.settings.soundOn ? "Mute sounds and voice" : "Unmute sounds and voice");
  mute.addEventListener("click", () => {
    const on = !appState.settings.soundOn;
    appState.settings.soundOn = on;
    appState.settings.voiceOn = on;
    if (!on) stopSpeech();
    saveProgress();
    navigate(appState.screen, true);
  });
  bar.appendChild(mute);

  const score = el("div", "score", '⭐ <span id="scoreValue">' + appState.stars + "</span>");
  score.setAttribute("aria-label", "Stars earned: " + appState.stars);
  bar.appendChild(score);

  const fs = fullscreenButton();
  fs.textContent = (document.fullscreenElement || document.webkitFullscreenElement) ? "⛶" : "⛶";
  fs.title = "Full Screen";
  bar.appendChild(fs);

  root.appendChild(bar);

  const content = el("div", "content");
  root.appendChild(content);
  return content;
}

function modesBar(modes, current, onPick) {
  const wrap = el("div", "modes");
  modes.forEach((m) => {
    const b = el("button", "btn small " + (m.id === current ? "violet" : "ghost"), esc(m.label));
    b.setAttribute("aria-label", m.label + " mode");
    b.setAttribute("aria-pressed", String(m.id === current));
    b.addEventListener("click", () => onPick(m.id));
    wrap.appendChild(b);
  });
  return wrap;
}

function speakerButton(label, onClick) {
  const b = el("button", "btn green", "🔈 " + esc(label));
  b.setAttribute("aria-label", "Listen: " + label);
  b.addEventListener("click", onClick);
  return b;
}

function feedbackBox() {
  return el("div", "feedback");
}

function showFeedback(box, text, soft) {
  if (!box) return;
  box.textContent = text;
  box.className = "feedback" + (soft ? " soft" : "");
}

function progressBar(done, total) {
  const p = el("div", "progress");
  p.setAttribute("role", "progressbar");
  p.setAttribute("aria-valuenow", String(done));
  p.setAttribute("aria-valuemax", String(total));
  const i = document.createElement("i");
  i.style.width = Math.round((done / Math.max(1, total)) * 100) + "%";
  p.appendChild(i);
  return p;
}

function praise() { return randomOf(PRAISE); }
function gentle() { return randomOf(GENTLE); }

function celebrateCorrect(box, message, originEl) {
  playSuccessSound();
  addStar(1);
  showFeedback(box, message || praise());
  confetti();
  if (originEl) starBurst(originEl);
}

function gentleWrong(box, message) {
  playTryAgainSound();
  showFeedback(box, message || gentle(), true);
}

/* ---------------------------------------------------------
   7. CANVAS WRITING BOARD
   --------------------------------------------------------- */

function createCanvasWritingBoard(guideText, options) {
  const opts = options || {};
  const wrap = el("div", "canvas-wrap");
  const guide = el("div", "canvas-guide" + (opts.rules === false ? "" : " rules"), esc(guideText || ""));
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-label", "Drawing area for writing " + (guideText || ""));
  wrap.appendChild(guide);
  wrap.appendChild(canvas);

  let ctx = null;
  let drawing = false;
  let hasDrawn = false;
  let last = null;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    const data = ctx && canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = opts.color || "#ff6f3d";
    ctx.lineWidth = Math.max(8, 10 * ratio);
    if (data) { try { ctx.putImageData(data, 0, 0); } catch (e) { /* size changed */ } }
  }

  function pos(e) {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    return { x: (e.clientX - rect.left) * ratio, y: (e.clientY - rect.top) * ratio };
  }

  function start(e) {
    e.preventDefault();
    if (!ctx) resize();
    drawing = true;
    hasDrawn = true;
    last = pos(e);
    ctx.beginPath();
    ctx.arc(last.x, last.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();
    if (canvas.setPointerCapture && e.pointerId !== undefined) {
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
  }

  function move(e) {
    if (!drawing || !ctx) return;
    e.preventDefault();
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  }

  function end() { drawing = false; }

  canvas.addEventListener("pointerdown", start);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", end);
  canvas.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });

  window.addEventListener("resize", resize);
  setTimeout(resize, 30);
  setTimeout(resize, 320);

  return {
    element: wrap,
    clear() {
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasDrawn = false;
    },
    hasDrawing() { return hasDrawn; },
    setGuide(text) { guide.textContent = text; },
  };
}

/* ---------------------------------------------------------
   7b. ARROW-BY-ARROW LETTER / NUMBER WRITER
   Arrows sit on the real written shape of the glyph and follow proper
   stroke order. English letters and digits use hand-authored stroke
   paths; every other glyph (Devanagari etc.) is skeletonised from the
   font so the arrows still follow the letter's centre line.
   --------------------------------------------------------- */

const strokePathCache = Object.create(null);

/** helper: sample an ellipse arc (degrees, canvas y-down) */
function arcPts(cx, cy, rx, ry, a0, a1, steps) {
  const n = steps || 16;
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return out;
}

const L = 0.26, R = 0.74, MX = 0.5, T = 0.15, B = 0.85, MY = 0.5;

/** Hand-authored stroke order paths (normalised 0..1, y down). */
const HAND_STROKES = {
  A: [[[L, B], [MX, T]], [[MX, T], [R, B]], [[0.35, 0.62], [0.65, 0.62]]],
  B: [[[L, T], [L, B]], arcPts(L, 0.325, 0.22, 0.175, -90, 90, 12), arcPts(L, 0.675, 0.25, 0.175, -90, 90, 12)],
  C: [arcPts(MX, MY, 0.24, 0.35, -60, -300, 24)],
  D: [[[L, T], [L, B]], arcPts(L, MY, 0.28, 0.35, -90, 90, 18)],
  E: [[[L, T], [L, B]], [[L, T], [R, T]], [[L, MY], [0.66, MY]], [[L, B], [R, B]]],
  F: [[[L, T], [L, B]], [[L, T], [R, T]], [[L, MY], [0.66, MY]]],
  G: [arcPts(MX, MY, 0.24, 0.35, -60, -300, 22).concat([[0.74, 0.5], [0.56, 0.5]])],
  H: [[[L, T], [L, B]], [[R, T], [R, B]], [[L, MY], [R, MY]]],
  I: [[[0.36, T], [0.64, T]], [[MX, T], [MX, B]], [[0.36, B], [0.64, B]]],
  J: [[[R, T], [R, 0.68]].concat(arcPts(0.5, 0.68, 0.24, 0.17, 0, 180, 12))],
  K: [[[L, T], [L, B]], [[R, T], [L, 0.55]], [[L, 0.55], [R, B]]],
  L: [[[L, T], [L, B], [R, B]]],
  M: [[[L, B], [L, T], [MX, 0.6], [R, T], [R, B]]],
  N: [[[L, B], [L, T], [R, B], [R, T]]],
  O: [arcPts(MX, MY, 0.24, 0.35, -90, -450, 28)],
  P: [[[L, T], [L, B]], arcPts(L, 0.33, 0.24, 0.18, -90, 90, 14)],
  Q: [arcPts(MX, MY, 0.24, 0.35, -90, -450, 26), [[0.6, 0.68], [0.8, 0.9]]],
  R: [[[L, T], [L, B]], arcPts(L, 0.33, 0.24, 0.18, -90, 90, 14), [[L, 0.51], [R, B]]],
  S: [[[0.7, 0.24], [0.58, 0.16], [0.42, 0.16], [0.33, 0.25], [0.35, 0.38], [0.5, 0.46], [0.62, 0.53], [0.7, 0.63], [0.68, 0.76], [0.53, 0.85], [0.36, 0.82], [0.3, 0.74]]],
  T: [[[L, T], [R, T]], [[MX, T], [MX, B]]],
  U: [[[L, T], [L, 0.66]].concat(arcPts(MX, 0.66, 0.24, 0.19, 180, 0, 12)).concat([[R, T]])],
  V: [[[L, T], [MX, B], [R, T]]],
  W: [[[L, T], [0.38, B], [MX, 0.46], [0.62, B], [R, T]]],
  X: [[[L, T], [R, B]], [[R, T], [L, B]]],
  Y: [[[L, T], [MX, 0.52]], [[R, T], [MX, 0.52]], [[MX, 0.52], [MX, B]]],
  Z: [[[L, T], [R, T], [L, B], [R, B]]],
  "0": [arcPts(MX, MY, 0.2, 0.35, -90, -450, 26)],
  "1": [[[0.38, 0.29], [MX, T], [MX, B]], [[0.36, B], [0.64, B]]],
  "2": [[[0.31, 0.29], [0.38, 0.18], [0.53, 0.15], [0.66, 0.23], [0.66, 0.37], [0.3, 0.85], [0.72, 0.85]]],
  "3": [[[0.33, 0.24], [0.45, 0.15], [0.61, 0.18], [0.66, 0.3], [0.55, 0.45], [0.48, 0.47], [0.62, 0.51], [0.7, 0.63], [0.64, 0.79], [0.48, 0.85], [0.33, 0.79]]],
  "4": [[[0.63, T], [0.28, 0.61], [0.76, 0.61]], [[0.63, 0.38], [0.63, B]]],
  "5": [[[0.68, T], [0.36, T], [0.34, 0.44], [0.5, 0.4], [0.65, 0.47], [0.7, 0.62], [0.62, 0.79], [0.45, 0.85], [0.31, 0.79]]],
  "6": [[[0.66, 0.18], [0.5, 0.16], [0.37, 0.28], [0.31, 0.5], [0.31, 0.68], [0.41, 0.83], [0.56, 0.85], [0.68, 0.75], [0.67, 0.6], [0.55, 0.51], [0.4, 0.53], [0.32, 0.63]]],
  "7": [[[L, T], [R, T], [0.42, B]]],
  "8": [[[0.5, 0.15], [0.37, 0.2], [0.36, 0.33], [0.5, 0.45], [0.65, 0.55], [0.68, 0.72], [0.5, 0.85], [0.34, 0.75], [0.36, 0.58], [0.5, 0.45], [0.62, 0.34], [0.63, 0.21], [0.5, 0.15]]],
  "9": [[[0.66, 0.5], [0.55, 0.58], [0.4, 0.55], [0.33, 0.42], [0.37, 0.25], [0.52, 0.17], [0.65, 0.25], [0.68, 0.43], [0.66, 0.62], [0.58, 0.78], [0.44, 0.85]]],
};

/** Zhang-Suen thinning + skeleton graph walk -> centre-line strokes. */
function skeletonStrokes(text) {
  const S = 140;
  const off = document.createElement("canvas");
  off.width = S;
  off.height = S;
  const c = off.getContext("2d");
  if (!c) return [];
  c.fillStyle = "#fff";
  c.fillRect(0, 0, S, S);
  c.fillStyle = "#000";
  c.textAlign = "center";
  c.textBaseline = "middle";
  let size = Math.floor(S * 0.72);
  c.font = "600 " + size + "px " + FONT_STACK;
  const w = c.measureText(text).width;
  if (w > S * 0.8) {
    size = Math.max(30, Math.floor((size * S * 0.8) / w));
    c.font = "600 " + size + "px " + FONT_STACK;
  }
  c.fillText(text, S / 2, S / 2);

  const img = c.getImageData(0, 0, S, S).data;
  let g = new Uint8Array(S * S);
  for (let i = 0; i < S * S; i++) g[i] = img[i * 4] < 128 ? 1 : 0;
  const at = (a, x, y) => (x < 0 || y < 0 || x >= S || y >= S ? 0 : a[y * S + x]);

  // ---- Zhang-Suen thinning ----
  let changed = true;
  let guard = 0;
  while (changed && guard++ < 60) {
    changed = false;
    for (let pass = 0; pass < 2; pass++) {
      const del = [];
      for (let y = 1; y < S - 1; y++) {
        for (let x = 1; x < S - 1; x++) {
          if (!at(g, x, y)) continue;
          const p = [at(g, x, y - 1), at(g, x + 1, y - 1), at(g, x + 1, y), at(g, x + 1, y + 1),
            at(g, x, y + 1), at(g, x - 1, y + 1), at(g, x - 1, y), at(g, x - 1, y - 1)];
          let bp = 0, ap = 0;
          for (let i = 0; i < 8; i++) {
            bp += p[i];
            if (p[i] === 0 && p[(i + 1) % 8] === 1) ap++;
          }
          if (bp < 2 || bp > 6 || ap !== 1) continue;
          const c1 = pass === 0 ? p[0] * p[2] * p[4] : p[0] * p[2] * p[6];
          const c2 = pass === 0 ? p[2] * p[4] * p[6] : p[0] * p[4] * p[6];
          if (c1 === 0 && c2 === 0) del.push(y * S + x);
        }
      }
      if (del.length) {
        changed = true;
        for (let i = 0; i < del.length; i++) g[del[i]] = 0;
      }
    }
  }

  // ---- graph walk ----
  const nb = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const deg = (x, y) => {
    let n = 0;
    for (let i = 0; i < 8; i++) n += at(g, x + nb[i][0], y + nb[i][1]);
    return n;
  };
  const used = new Set();
  const key = (x, y) => y * S + x;
  const edges = [];

  function walk(sx, sy, dx, dy) {
    const pts = [[sx, sy]];
    let cx = sx + dx, cy = sy + dy;
    let px = sx, py = sy;
    let steps = 0;
    while (steps++ < 4000) {
      pts.push([cx, cy]);
      used.add(key(cx, cy) + ":" + key(px, py));
      used.add(key(px, py) + ":" + key(cx, cy));
      if (deg(cx, cy) !== 2) break;
      let nx = -1, ny = -1;
      for (let i = 0; i < 8; i++) {
        const tx = cx + nb[i][0], ty = cy + nb[i][1];
        if (!at(g, tx, ty)) continue;
        if (tx === px && ty === py) continue;
        nx = tx; ny = ty; break;
      }
      if (nx < 0) break;
      px = cx; py = cy; cx = nx; cy = ny;
    }
    if (pts.length > 4) edges.push(pts);
  }

  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      if (!at(g, x, y)) continue;
      const d = deg(x, y);
      if (d === 2) continue;
      for (let i = 0; i < 8; i++) {
        const tx = x + nb[i][0], ty = y + nb[i][1];
        if (!at(g, tx, ty)) continue;
        if (used.has(key(x, y) + ":" + key(tx, ty))) continue;
        walk(x, y, nb[i][0], nb[i][1]);
      }
    }
  }
  // closed loops (all degree 2)
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      if (!at(g, x, y) || deg(x, y) !== 2) continue;
      let free = false;
      for (let i = 0; i < 8; i++) {
        const tx = x + nb[i][0], ty = y + nb[i][1];
        if (at(g, tx, ty) && !used.has(key(x, y) + ":" + key(tx, ty))) free = true;
      }
      if (!free) continue;
      for (let i = 0; i < 8; i++) {
        const tx = x + nb[i][0], ty = y + nb[i][1];
        if (at(g, tx, ty) && !used.has(key(x, y) + ":" + key(tx, ty))) { walk(x, y, nb[i][0], nb[i][1]); break; }
      }
    }
  }

  const isDeva = /[\u0900-\u097F]/.test(text);
  const strokes = edges.map((pts) => {
    let minX = 1, minY = 1, maxX = 0, maxY = 0;
    const norm = pts.map((p) => {
      const x = p[0] / S, y = p[1] / S;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      return [x, y];
    });
    const wide = maxX - minX > maxY - minY;
    // orient: horizontal strokes left->right, vertical strokes top->bottom
    const a = norm[0], b = norm[norm.length - 1];
    if ((wide && b[0] < a[0]) || (!wide && b[1] < a[1])) norm.reverse();
    const topBar = isDeva && wide && maxY - minY < 0.06 && minY < 0.42 && maxX - minX > 0.12;
    return { pts: norm, minX, minY, wide, topBar };
  });

  // stroke order: body strokes left-to-right, Devanagari head-line last
  strokes.sort((a, b) => {
    if (a.topBar !== b.topBar) return a.topBar ? 1 : -1;
    if (Math.abs(a.minX - b.minX) > 0.05) return a.minX - b.minX;
    return a.minY - b.minY;
  });
  return strokes.map((s) => s.pts);
}

/** Resample a polyline into evenly spaced arrow anchor points. */
function resampleStroke(pts, spacing) {
  if (pts.length < 2) return pts.slice();
  let total = 0;
  const acc = [0];
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    acc.push(total);
  }
  if (total < 0.02) return [pts[0], pts[pts.length - 1]];
  const n = Math.max(1, Math.min(5, Math.round(total / spacing)));
  const out = [];
  let idx = 1;
  for (let k = 0; k <= n; k++) {
    const target = (total * k) / n;
    while (idx < acc.length - 1 && acc[idx] < target) idx++;
    const t0 = acc[idx - 1], t1 = acc[idx];
    const f = t1 > t0 ? (target - t0) / (t1 - t0) : 0;
    out.push([
      pts[idx - 1][0] + (pts[idx][0] - pts[idx - 1][0]) * f,
      pts[idx - 1][1] + (pts[idx][1] - pts[idx - 1][1]) * f,
    ]);
  }
  return out;
}

/** Ordered stroke paths for any glyph, in 0..1 coords. */
function glyphStrokePaths(text) {
  if (strokePathCache[text]) return strokePathCache[text];
  let raw = HAND_STROKES[text] || HAND_STROKES[String(text).toUpperCase()];
  if (!raw) raw = skeletonStrokes(text);
  const paths = raw
    .map((s) => resampleStroke(s.map((p) => [p[0], p[1]]), 0.3))
    .filter((s) => s.length >= 2);
  strokePathCache[text] = paths;
  return paths;
}

/**
 * Arrow writing board: arrows sit on the real letter shape in stroke order.
 * The current arrow blinks bright red; future arrows are faded. Tapping the
 * red arrow removes it and grows a thick glowing sky-blue traced line.
 */
function createDotTraceBoard(text, options) {
  const opts = options || {};
  const wrap = el("div", "canvas-wrap dot-wrap");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Tap the red arrows to write " + text);
  wrap.appendChild(canvas);

  const paths = glyphStrokePaths(text);
  // flat arrow list: each arrow knows its point, its heading and its stroke
  const flat = [];
  paths.forEach((pts, si) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const nxt = pts[i + 1] || pts[i];
      const prev = pts[i - 1] || pts[i];
      const dx = nxt[0] - (i + 1 < pts.length ? a[0] : prev[0]);
      const dy = nxt[1] - (i + 1 < pts.length ? a[1] : prev[1]);
      flat.push({ x: a[0], y: a[1], angle: Math.atan2(dy, dx), stroke: si, first: i === 0 });
    }
  });

  let progress = 0;
  let grow = 1; // 0..1 animation of the newest segment
  let ctx = null;
  let W = 1, H = 1, ratio = 1, raf = 0;
  let box = { x: 0, y: 0, size: 1 };

  function resize() {
    const rect = wrap.getBoundingClientRect();
    ratio = window.devicePixelRatio || 1;
    W = Math.max(1, Math.floor(rect.width * ratio));
    H = Math.max(1, Math.floor(rect.height * ratio));
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext("2d");
    const size = Math.min(W, H) * 0.92;
    box = { x: (W - size) / 2, y: (H - size) / 2, size };
  }

  const px = (d) => ({ x: box.x + d.x * box.size, y: box.y + d.y * box.size });

  function arrow(p, ang, scale, color, alpha) {
    const s = Math.max(9, box.size * 0.045) * scale;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(s, 0);
    ctx.lineTo(-s * 0.8, -s * 0.72);
    ctx.lineTo(-s * 0.42, 0);
    ctx.lineTo(-s * 0.8, s * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tracedLine(upto, partial) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(10, box.size * 0.075);
    ctx.strokeStyle = "#38bdf8";
    ctx.shadowColor = "rgba(56,189,248,0.85)";
    ctx.shadowBlur = Math.max(10, box.size * 0.05);
    for (let i = 1; i < upto; i++) {
      if (flat[i].first) continue;
      const a = px(flat[i - 1]);
      const b = px(flat[i]);
      const last = i === upto - 1;
      const f = last ? partial : 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw(t) {
    if (!wrap.isConnected) return;
    if (!ctx) resize();
    ctx.clearRect(0, 0, W, H);

    if (grow < 1) grow = Math.min(1, grow + 0.09);

    // very faint ghost so the shape is recognisable while writing
    ctx.save();
    ctx.globalAlpha = 0.07;
    ctx.fillStyle = "#3b2b1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 " + Math.floor(box.size * 0.72) + "px " + FONT_STACK;
    ctx.fillText(text, W / 2, H / 2);
    ctx.restore();

    tracedLine(progress, grow);

    const pulse = 0.5 + 0.5 * Math.sin(t / 220);
    for (let i = progress; i < flat.length; i++) {
      const p = px(flat[i]);
      if (i === progress) {
        ctx.save();
        ctx.shadowColor = "rgba(255,40,60,0.8)";
        ctx.shadowBlur = 18;
        arrow(p, flat[i].angle, 1.15 + 0.22 * pulse, "#ff2233", 0.75 + 0.25 * pulse);
        ctx.restore();
      } else {
        arrow(p, flat[i].angle, 0.82, "#9aa3ad", 0.28);
      }
    }
    raf = window.requestAnimationFrame(draw);
  }

  function tap(e) {
    e.preventDefault();
    if (progress >= flat.length) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * ratio;
    const y = (e.clientY - rect.top) * ratio;
    const p = px(flat[progress]);
    const hit = Math.max(30 * ratio, box.size * 0.1);
    if (Math.hypot(x - p.x, y - p.y) <= hit) {
      progress++;
      grow = 0;
      playPopSound();
      if (progress >= flat.length) {
        if (opts.onComplete) opts.onComplete();
      } else if (opts.onStep) {
        opts.onStep(progress, flat.length);
      }
    } else if (opts.onMiss) {
      opts.onMiss();
    }
  }

  canvas.addEventListener("pointerdown", tap);
  canvas.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
  window.addEventListener("resize", resize);
  setTimeout(() => { resize(); }, 30);
  setTimeout(() => { resize(); }, 320);
  raf = window.requestAnimationFrame(draw);

  return {
    element: wrap,
    total: flat.length,
    reset() { progress = 0; grow = 1; },
    progressCount() { return progress; },
    currentArrow() {
      if (progress >= flat.length) return null;
      const p = px(flat[progress]);
      return { x: p.x / ratio, y: p.y / ratio };
    },
    isComplete() { return flat.length > 0 && progress >= flat.length; },
    stop() { if (raf) window.cancelAnimationFrame(raf); },
  };
}

/** Toggle fullscreen for the whole app (works inside the preview iframe). */
function toggleFullscreen() {
  const doc = document;
  const target = doc.documentElement;
  const isFull = doc.fullscreenElement || doc.webkitFullscreenElement;
  try {
    if (isFull) {
      (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
    } else {
      (target.requestFullscreen || target.webkitRequestFullscreen).call(target);
    }
  } catch (err) {
    /* ignore */
  }
}

function fullscreenButton() {
  const b = el("button", "btn small ghost", "⛶ Full Screen");
  b.setAttribute("aria-label", "Toggle full screen");
  b.addEventListener("click", () => {
    toggleFullscreen();
    setTimeout(() => {
      const isFull = document.fullscreenElement || document.webkitFullscreenElement;
      b.textContent = isFull ? "⛶ Exit Full Screen" : "⛶ Full Screen";
    }, 250);
  });
  return b;
}

/** Grid of every letter/number so a child can jump straight to one. */
function tracePicker(config, currentIndex) {
  const wrap = el("div", "trace-picker");
  config.items.forEach((it, i) => {
    const label = config.guideOf(it);
    const b = el("button", "pick" + (i === currentIndex ? " on" : ""), esc(label));
    b.setAttribute("aria-label", "Practice " + label);
    b.setAttribute("aria-pressed", i === currentIndex ? "true" : "false");
    b.addEventListener("click", () => {
      appState.game.traceIndex = i;
      config.rerender();
    });
    wrap.appendChild(b);
  });
  return wrap;
}

/** Standard trace screen used by letters, numbers and words. */


function buildTraceScreen(content, config) {
  // config: { items, guideOf, speakOf, indexKey }
  const state = appState.game;
  if (typeof state.traceIndex !== "number") state.traceIndex = 0;
  if (!state.traceStyle) state.traceStyle = "dots";
  const item = config.items[state.traceIndex % config.items.length];
  const guideText = config.guideOf(item);

  const panel = el("div", "panel");
  panel.appendChild(tracePicker(config, state.traceIndex % config.items.length));

  const styleRow = el("div", "modes");
  [
    { id: "dots", label: "➡️ Arrow Writing" },
    { id: "draw", label: "✏️ Free Draw" },
  ].forEach((s) => {
    const b = el("button", "btn small" + (state.traceStyle === s.id ? "" : " ghost"), s.label);
    b.setAttribute("aria-pressed", state.traceStyle === s.id ? "true" : "false");
    b.addEventListener("click", () => { state.traceStyle = s.id; config.rerender(); });
    styleRow.appendChild(b);
  });
  styleRow.appendChild(fullscreenButton());
  panel.appendChild(styleRow);
  panel.appendChild(tracePicker(config, state.traceIndex % config.items.length));

  if (state.traceStyle === "dots") {
    buildDotTracePanel(panel, content, config, item, guideText);
    return;
  }

  panel.appendChild(el("div", "prompt", "✍️ Trace: <b>" + esc(guideText) + "</b>"));
  const board = createCanvasWritingBoard(guideText);
  panel.appendChild(board.element);

  const box = feedbackBox();
  const row = el("div", "row");


  const clearBtn = el("button", "btn ghost", "🧽 Clear");
  clearBtn.setAttribute("aria-label", "Clear the drawing");
  clearBtn.addEventListener("click", () => { board.clear(); showFeedback(box, ""); });

  const retryBtn = el("button", "btn blue", "🔁 Try Again");
  retryBtn.setAttribute("aria-label", "Try again");
  retryBtn.addEventListener("click", () => {
    board.clear();
    showFeedback(box, "Let's write it again!", true);
    if (config.speakOf) config.speakOf(item);
  });

  const doneBtn = el("button", "btn green", "✅ Done");
  doneBtn.setAttribute("aria-label", "I finished writing");
  doneBtn.addEventListener("click", () => {
    if (!board.hasDrawing()) {
      showFeedback(box, "Draw on the board first! ✍️", true);
      playTryAgainSound();
      return;
    }
    celebrateCorrect(box, praise());
    if (config.speakOf) config.speakOf(item);
  });

  const nextBtn = el("button", "btn", "➡️ Next");
  nextBtn.setAttribute("aria-label", "Next item to trace");
  nextBtn.addEventListener("click", () => {
    state.traceIndex = (state.traceIndex + 1) % config.items.length;
    config.rerender();
  });

  const listenBtn = speakerButton("Listen", () => config.speakOf && config.speakOf(item));

  row.appendChild(listenBtn);
  row.appendChild(clearBtn);
  row.appendChild(retryBtn);
  row.appendChild(doneBtn);
  row.appendChild(nextBtn);

  panel.appendChild(row);
  panel.appendChild(box);
  panel.appendChild(progressBar(state.traceIndex + 1, config.items.length));
  content.appendChild(panel);
}

/** Connect-the-dots writing panel: tap each blinking dot to build the shape. */
function buildDotTracePanel(panel, content, config, item, guideText) {
  const state = appState.game;
  panel.appendChild(el("div", "prompt", "➡️ Tap the red arrow to write <b>" + esc(guideText) + "</b>"));

  const box = feedbackBox();
  const counter = el("div", "dot-counter", "");
  let board = null;

  const setCount = (done, total) => {
    counter.textContent = "Arrows: " + done + " / " + total;
  };

  const makeBoard = () => {
    if (board) board.stop();
    board = createDotTraceBoard(guideText, {
      onStep: (done, total) => setCount(done, total),
      onMiss: () => showFeedback(box, "Tap the blinking red arrow! ➡️", true),
      onComplete: () => {
        setCount(board.total, board.total);
        celebrateCorrect(box, praise());
        if (config.speakOf) config.speakOf(item);
      },
    });
    setCount(0, board.total);
    return board.element;
  };

  const holder = el("div", "");
  holder.appendChild(makeBoard());
  panel.appendChild(holder);
  panel.appendChild(counter);

  const row = el("div", "row");
  row.appendChild(speakerButton("Listen", () => config.speakOf && config.speakOf(item)));

  const restart = el("button", "btn blue", "🔁 Start Over");
  restart.setAttribute("aria-label", "Start the dots again");
  restart.addEventListener("click", () => {
    holder.innerHTML = "";
    holder.appendChild(makeBoard());
    showFeedback(box, "");
  });
  row.appendChild(restart);

  const nextBtn = el("button", "btn", "➡️ Next");
  nextBtn.setAttribute("aria-label", "Next item to build");
  nextBtn.addEventListener("click", () => {
    if (board) board.stop();
    state.traceIndex = (state.traceIndex + 1) % config.items.length;
    config.rerender();
  });
  row.appendChild(nextBtn);

  panel.appendChild(row);
  panel.appendChild(box);
  panel.appendChild(progressBar(state.traceIndex + 1, config.items.length));
  content.appendChild(panel);
}



/** Standard "say it out loud" screen. */
function buildSpeakScreen(content, config) {
  // config: { display, caption, lang, speakOf, onNext }
  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "🗣️ Can you say it?"));
  panel.appendChild(el("div", "target-box", '<div class="big">' + esc(config.display) + '</div><div class="label">' + esc(config.caption) + "</div>"));

  const box = feedbackBox();
  const row = el("div", "row");
  row.appendChild(speakerButton("Hear it", () => config.speakOf()));

  const recognizer = getRecognizer(config.lang);
  if (recognizer) {
    const mic = el("button", "btn pink", "🎤 Tap and Say");
    mic.setAttribute("aria-label", "Tap the microphone and say it out loud");
    mic.addEventListener("click", () => {
      showFeedback(box, "Listening… 🎤", true);
      try {
        recognizer.start();
      } catch (e) {
        showFeedback(box, "Say it aloud with a parent or teacher! 😊", true);
      }
    });
    recognizer.onresult = () => {
      celebrateCorrect(box, "I heard you — " + praise());
    };
    recognizer.onerror = () => {
      showFeedback(box, "Say it aloud with a parent or teacher! 😊", true);
    };
    recognizer.onend = () => {
      if (box.textContent === "Listening… 🎤") {
        showFeedback(box, "Good try! Say it once more 😊", true);
      }
    };
    row.appendChild(mic);
  } else {
    panel.appendChild(el("p", "lock-note", "Say the letter aloud with a parent or teacher!"));
  }

  const star = el("button", "btn green", "⭐ I said it!");
  star.setAttribute("aria-label", "I said it out loud");
  star.addEventListener("click", () => celebrateCorrect(box, praise()));
  row.appendChild(star);

  if (config.onNext) {
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next item");
    next.addEventListener("click", config.onNext);
    row.appendChild(next);
  }

  panel.appendChild(row);
  panel.appendChild(box);
  content.appendChild(panel);
}

/** Generic choice grid. onPick(item, buttonEl) */
function buildChoiceGrid(items, renderItem, onPick, ariaOf) {
  const grid = el("div", "maze");
  items.forEach((item) => {
    const b = el("button", "choice", renderItem(item));
    b.setAttribute("aria-label", ariaOf ? ariaOf(item) : "choice");
    b.addEventListener("click", () => onPick(item, b));
    grid.appendChild(b);
  });
  return grid;
}

/* ---------------------------------------------------------
   8. HOME SCREEN
   --------------------------------------------------------- */

const MASCOT_LINES = [
  "Hi friend! Pick a fun game! 🎈",
  "You are a superstar! ⭐",
  "Let's learn together! 🌈",
  "Tap any card to play! 🧩",
];

function renderHome() {
  const content = renderShell("Little Learners", { isHome: true });

  const hero = el("div", "hero");
  const mascotWrap = el("div", "hero-mascot-wrap");
  const mascot = el("button", "hero-mascot", "🧸");
  mascot.setAttribute("aria-label", "Tap Buddy the Bear for a friendly greeting");
  const bubble = el("div", "hero-bubble", esc(MASCOT_LINES[0]));
  mascot.addEventListener("click", () => {
    const line = randomOf(MASCOT_LINES);
    bubble.textContent = line;
    playPopSound(Math.floor(Math.random() * 6));
    starBurst(mascot);
    speakEnglish(line.replace(/[^\w\s!.,]/g, ""));
  });
  mascotWrap.appendChild(mascot);
  mascotWrap.appendChild(bubble);
  hero.appendChild(mascotWrap);
  hero.appendChild(el("h2", "", "Let's learn and play! 🎈"));
  hero.appendChild(el("p", "", "Pick an activity below · कुनै एक खेल छान्नुहोस्"));
  content.appendChild(hero);

  const grid = el("div", "grid-home");
  const enabled = appState.settings.enabledModules;
  MODULES.forEach((m) => {
    if (m.id !== "settings" && !enabled.includes(m.id)) return;
    const tile = el("button", "tile" + (m.id === "settings" ? " tile-settings" : ""),
      '<span class="emoji" aria-hidden="true">' + m.emoji + "</span>" +
      (m.id === "settings"
        ? "<span>" + esc(m.label) + " <small>(" + esc(m.sub) + ")</small></span>"
        : "<span>" + esc(m.label) + "</span><small>" + esc(m.sub) + "</small>"));
    tile.style.background = m.color;
    tile.setAttribute("aria-label", "Open " + m.label);
    if (m.id === "settings") {
      attachHoldToOpen(tile);
    } else {
      tile.addEventListener("click", () => {
        speakEnglish(m.label);
        navigate(m.id);
      });
    }
    grid.appendChild(tile);
  });
  content.appendChild(grid);
}

/** Parent gate: hold the button for 3 seconds. */
function attachHoldToOpen(tile) {
  let timer = null;
  let progressed = 0;
  const original = tile.innerHTML;

  const start = (e) => {
    e.preventDefault();
    progressed = 0;
    tile.innerHTML = '<span class="emoji" aria-hidden="true">⚙️</span><span>Hold…</span><small>3 seconds</small>';
    timer = setInterval(() => {
      progressed += 1;
      if (progressed >= 3) {
        stop();
        navigate("settings");
      } else {
        tile.querySelector("small").textContent = (3 - progressed) + " seconds";
      }
    }, 1000);
  };
  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
    tile.innerHTML = original;
  };

  tile.addEventListener("pointerdown", start);
  tile.addEventListener("pointerup", stop);
  tile.addEventListener("pointerleave", stop);
  tile.addEventListener("pointercancel", stop);
  tile.addEventListener("contextmenu", (e) => e.preventDefault());
}

/* ---------------------------------------------------------
   9. GAME 1 — OBJECT FINDER
   --------------------------------------------------------- */

function renderObjectFinder() {
  const content = renderShell("Object Finder", { onRestart: () => { appState.game = {}; renderObjectFinder(); } });
  const state = appState.game;
  if (!state.round) state.round = 0;

  const target = randomOf(objectItems);
  const distractorCount = Math.max(5, choiceCount() + 3);
  const options = shuffle([target, ...pickDistractors(objectItems, target, distractorCount, (o) => o.id)]);

  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "Find the <b>" + esc(target.name) + "</b>!"));

  const split = el("div", "split");
  const targetBox = el("div", "target-box",
    '<div class="big" aria-hidden="true">' + target.visual + "</div>" +
    '<div class="label">' + esc(target.name) + "</div>" +
    '<div class="sub">' + esc(target.nepaliName) + "</div>");
  const listen = speakerButton("Say it", () => speakBoth(target.name, target.nepaliName));
  targetBox.appendChild(listen);
  split.appendChild(targetBox);

  const box = feedbackBox();
  let solved = false;

  const grid = buildChoiceGrid(
    options,
    (o) => '<span aria-hidden="true">' + o.visual + "</span>",
    (o, btn) => {
      if (solved) return;
      if (o.id === target.id) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box, praise());
        speakBoth(target.name, target.nepaliName);
        state.round += 1;
        setTimeout(renderObjectFinder, 1500);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    },
    (o) => o.name
  );

  split.appendChild(grid);
  panel.appendChild(split);
  panel.appendChild(box);
  panel.appendChild(el("p", "lock-note", "Round " + (state.round + 1)));
  content.appendChild(panel);

  speakEnglish("Find the " + target.name);
}

/* ---------------------------------------------------------
   10. GENERIC ALPHABET GAME (English + Nepali)
   --------------------------------------------------------- */

const LETTER_MODES = [
  { id: "learn", label: "Learn" },
  { id: "identify", label: "Identify" },
  { id: "trace", label: "Trace" },
  { id: "listen", label: "Listen" },
  { id: "speak", label: "Speak" },
];

function buildAlphabetGame(config) {
  // config: { screenId, title, items, lang, isNepali }
  const rerender = () => buildAlphabetGame(config);
  const state = appState.game;
  if (!state.mode) state.mode = "learn";
  if (typeof state.index !== "number") state.index = 0;

  const content = renderShell(config.title, {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });

  content.appendChild(modesBar(LETTER_MODES, state.mode, (id) => {
    state.mode = id;
    rerender();
  }));

  const items = config.items;
  const item = items[state.index % items.length];

  const sayLetter = () => (config.isNepali ? speakNepali(item.letter) : speakEnglish(item.letter));
  const sayWord = () => (config.isNepali ? speakNepali(item.word) : speakEnglish(item.word));
  const sayPhrase = () =>
    config.isNepali ? speakNepali(item.letter + ", " + item.word) : speakEnglish(item.letter + " is for " + item.word);

  if (state.mode === "learn") {
    const panel = el("div", "panel");
    const split = el("div", "split");
    const left = el("div", "target-box",
      '<div class="bigletter">' + esc(item.letter) + (item.lowercase ? " " + esc(item.lowercase) : "") + "</div>");
    split.appendChild(left);
    const right = el("div", "target-box",
      '<div class="big" aria-hidden="true">' + item.visual + "</div>" +
      '<div class="label">' + esc(item.word) + "</div>" +
      '<div class="sub">' + (config.isNepali ? esc(item.letter + " — " + item.word) : esc(item.letter + " is for " + item.word)) + "</div>");
    split.appendChild(right);
    panel.appendChild(split);

    const row = el("div", "row");
    row.appendChild(speakerButton("Letter", sayLetter));
    row.appendChild(speakerButton("Word", sayWord));
    row.appendChild(speakerButton("Phrase", sayPhrase));

    const prev = el("button", "btn ghost", "⬅️ Back");
    prev.setAttribute("aria-label", "Previous letter");
    prev.addEventListener("click", () => {
      state.index = (state.index - 1 + items.length) % items.length;
      rerender();
    });
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next letter");
    next.addEventListener("click", () => {
      state.index = (state.index + 1) % items.length;
      rerender();
    });
    row.appendChild(prev);
    row.appendChild(next);
    panel.appendChild(row);
    panel.appendChild(progressBar(state.index + 1, items.length));
    content.appendChild(panel);
    sayPhrase();
  }

  if (state.mode === "identify" || state.mode === "listen") {
    const target = randomOf(items);
    const options = buildChoices(items, target, (x) => x.letter);
    const panel = el("div", "panel");
    const isListen = state.mode === "listen";
    panel.appendChild(el("div", "prompt",
      isListen ? "🔈 Listen, then tap the letter you hear!" : "Find the letter <b>" + esc(target.letter) + "</b>"));

    if (isListen) {
      const row = el("div", "row");
      row.appendChild(speakerButton("Play again", () =>
        config.isNepali ? speakNepali(target.letter) : speakEnglish(target.letter)));
      panel.appendChild(row);
    }

    const box = feedbackBox();
    let solved = false;
    const grid = buildChoiceGrid(
      options,
      (x) => esc(x.letter),
      (x, btn) => {
        if (solved) return;
        if (x.letter === target.letter) {
          solved = true;
          btn.classList.add("correct");
          celebrateCorrect(box);
          config.isNepali ? speakNepali(target.letter + ", " + target.word) : speakEnglish(target.letter + " for " + target.word);
          setTimeout(rerender, 1500);
        } else {
          btn.classList.add("wrong");
          setTimeout(() => btn.classList.remove("wrong"), 500);
          gentleWrong(box);
        }
      },
      (x) => "Letter " + x.letter
    );
    panel.appendChild(grid);
    panel.appendChild(box);
    content.appendChild(panel);

    if (isListen) {
      setTimeout(() => (config.isNepali ? speakNepali(target.letter) : speakEnglish(target.letter)), 400);
    } else {
      speakEnglish("Find the letter " + target.letter);
    }
  }

  if (state.mode === "trace") {
    buildTraceScreen(content, {
      items,
      guideOf: (x) => x.letter,
      speakOf: (x) => (config.isNepali ? speakNepali(x.letter) : speakEnglish(x.letter)),
      rerender,
    });
  }

  if (state.mode === "speak") {
    buildSpeakScreen(content, {
      display: item.letter + " " + item.visual,
      caption: config.isNepali ? item.letter + " — " + item.word : item.letter + " is for " + item.word,
      lang: config.isNepali ? "ne-NP" : "en-US",
      speakOf: sayPhrase,
      onNext: () => {
        state.index = (state.index + 1) % items.length;
        rerender();
      },
    });
  }
}

function renderAlphabetGame() {
  buildAlphabetGame({ screenId: "english", title: "English Alphabet A–Z", items: englishLetters, isNepali: false });
}

function renderNepaliAlphabetGame() {
  buildAlphabetGame({ screenId: "nepali", title: "नेपाली वर्णमाला", items: nepaliLetters, isNepali: true });
}

/* ---------------------------------------------------------
   11. GAME 4 — NUMBERS 1–10
   --------------------------------------------------------- */

const NUMBER_MODES = [
  { id: "learn", label: "Learn" },
  { id: "count", label: "Count" },
  { id: "find", label: "Find" },
  { id: "trace", label: "Trace" },
  { id: "listen", label: "Listen" },
  { id: "nmatch", label: "Match" },
];

function renderNumberGame() {
  const rerender = renderNumberGame;
  const state = appState.game;
  if (!state.mode) state.mode = "learn";
  if (typeof state.index !== "number") state.index = 0;

  const content = renderShell("Numbers 1–10", {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });
  content.appendChild(modesBar(NUMBER_MODES, state.mode, (id) => { state.mode = id; rerender(); }));

  const item = numberItems[state.index % numberItems.length];
  const repeat = (visual, n) => new Array(n).fill(visual).join(" ");

  if (state.mode === "learn") {
    const panel = el("div", "panel");
    const split = el("div", "split");
    split.appendChild(el("div", "target-box", '<div class="bigletter">' + item.number + "</div>"));
    split.appendChild(el("div", "target-box",
      '<div style="font-size:2.4rem;line-height:1.4" aria-hidden="true">' + repeat(item.visual, item.number) + "</div>" +
      '<div class="label">' + esc(item.wordEnglish) + "</div>" +
      '<div class="sub">' + esc(item.wordNepali) + "</div>"));
    panel.appendChild(split);

    const row = el("div", "row");
    row.appendChild(speakerButton("Say number", () => speakBoth(item.wordEnglish, item.wordNepali)));
    const prev = el("button", "btn ghost", "⬅️ Back");
    prev.setAttribute("aria-label", "Previous number");
    prev.addEventListener("click", () => { state.index = (state.index - 1 + numberItems.length) % numberItems.length; rerender(); });
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next number");
    next.addEventListener("click", () => { state.index = (state.index + 1) % numberItems.length; rerender(); });
    row.appendChild(prev);
    row.appendChild(next);
    panel.appendChild(row);
    panel.appendChild(progressBar(state.index + 1, numberItems.length));
    content.appendChild(panel);
    speakBoth(item.wordEnglish, item.wordNepali);
  }

  if (state.mode === "count") {
    const target = randomOf(numberItems);
    const options = buildChoices(numberItems, target, (x) => x.number);
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "How many do you see?"));
    panel.appendChild(el("div", "target-box",
      '<div style="font-size:2.6rem;line-height:1.4" aria-hidden="true">' + repeat(target.visual, target.number) + "</div>"));
    const box = feedbackBox();
    let solved = false;
    panel.appendChild(buildChoiceGrid(options, (x) => String(x.number), (x, btn) => {
      if (solved) return;
      if (x.number === target.number) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box);
        speakBoth(target.wordEnglish, target.wordNepali);
        setTimeout(rerender, 1500);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    }, (x) => "Number " + x.number));
    panel.appendChild(box);
    content.appendChild(panel);
    speakEnglish("How many do you see?");
  }

  if (state.mode === "find" || state.mode === "listen") {
    const target = randomOf(numberItems);
    const options = buildChoices(numberItems, target, (x) => x.number);
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "🔈 Tap the number you hear!"));
    const row = el("div", "row");
    row.appendChild(speakerButton("Play again", () => speakBoth(target.wordEnglish, target.wordNepali)));
    panel.appendChild(row);
    const box = feedbackBox();
    let solved = false;
    panel.appendChild(buildChoiceGrid(options, (x) => String(x.number), (x, btn) => {
      if (solved) return;
      if (x.number === target.number) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box);
        setTimeout(rerender, 1400);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    }, (x) => "Number " + x.number));
    panel.appendChild(box);
    content.appendChild(panel);
    setTimeout(() => speakBoth(target.wordEnglish, target.wordNepali), 400);
  }

  if (state.mode === "trace") {
    buildTraceScreen(content, {
      items: numberItems,
      guideOf: (x) => String(x.number),
      speakOf: (x) => speakBoth(x.wordEnglish, x.wordNepali),
      rerender,
    });
  }

  if (state.mode === "nmatch") {
    const target = randomOf(numberItems);
    const options = buildChoices(numberItems, target, (x) => x.number);
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "Match <b>" + target.number + "</b> with the right group"));
    panel.appendChild(el("div", "target-box", '<div class="bigletter">' + target.number + "</div>"));
    const box = feedbackBox();
    let solved = false;
    panel.appendChild(buildChoiceGrid(options,
      (x) => '<span style="font-size:1.6rem" aria-hidden="true">' + repeat("●", x.number) + "</span>",
      (x, btn) => {
        if (solved) return;
        if (x.number === target.number) {
          solved = true;
          btn.classList.add("correct");
          celebrateCorrect(box);
          speakBoth(target.wordEnglish, target.wordNepali);
          setTimeout(rerender, 1500);
        } else {
          btn.classList.add("wrong");
          setTimeout(() => btn.classList.remove("wrong"), 500);
          gentleWrong(box);
        }
      }, (x) => x.number + " dots"));
    panel.appendChild(box);
    content.appendChild(panel);
  }
}

/* ---------------------------------------------------------
   12.1 GAME 5.5 — SHAPES
   --------------------------------------------------------- */

const SHAPE_MODES = [
  { id: "learn", label: "Learn" },
  { id: "find", label: "Find" },
];

function renderShapesGame() {
  const rerender = renderShapesGame;
  const state = appState.game;
  if (!state.mode) state.mode = "find";
  if (typeof state.index !== "number") state.index = 0;
  if (!state.round) state.round = 0;

  const content = renderShell("Shapes", {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });
  content.appendChild(modesBar(SHAPE_MODES, state.mode, (id) => { state.mode = id; rerender(); }));

  if (state.mode === "learn") {
    const item = shapeItems[state.index % shapeItems.length];
    const panel = el("div", "panel");
    const split = el("div", "split");
    split.appendChild(el("div", "target-box", item.svg.replace('class="shape-svg"', 'class="shape-svg big-svg"')));
    split.appendChild(el("div", "target-box",
      '<div class="label" style="font-size:2rem">' + esc(item.name) + "</div>" +
      '<div class="sub" style="font-size:1.3rem">' + esc(item.nepaliName) + "</div>"));
    panel.appendChild(split);

    const row = el("div", "row");
    row.appendChild(speakerButton("Say shape", () => speakBoth(item.name, item.nepaliName)));
    const prev = el("button", "btn ghost", "⬅️ Back");
    prev.setAttribute("aria-label", "Previous shape");
    prev.addEventListener("click", () => { state.index = (state.index - 1 + shapeItems.length) % shapeItems.length; rerender(); });
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next shape");
    next.addEventListener("click", () => { state.index = (state.index + 1) % shapeItems.length; rerender(); });
    row.appendChild(prev);
    row.appendChild(next);
    panel.appendChild(row);
    panel.appendChild(progressBar(state.index + 1, shapeItems.length));
    content.appendChild(panel);
    speakBoth(item.name, item.nepaliName);
    return;
  }

  const target = randomOf(shapeItems);
  const distractorCount = Math.max(5, choiceCount() + 3);
  const options = shuffle([target, ...pickDistractors(shapeItems, target, distractorCount, (o) => o.id)]);

  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "Find the <b>" + esc(target.name) + "</b>!"));

  const split = el("div", "split");
  const targetBox = el("div", "target-box",
    target.svg.replace('class="shape-svg"', 'class="shape-svg big-svg"') +
    '<div class="label">' + esc(target.name) + "</div>" +
    '<div class="sub">' + esc(target.nepaliName) + "</div>");
  const listen = speakerButton("Say it", () => speakBoth(target.name, target.nepaliName));
  targetBox.appendChild(listen);
  split.appendChild(targetBox);

  const box = feedbackBox();
  let solved = false;

  const grid = buildChoiceGrid(
    options,
    (o) => o.svg,
    (o, btn) => {
      if (solved) return;
      if (o.id === target.id) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box, praise(), btn);
        speakBoth(target.name, target.nepaliName);
        state.round += 1;
        setTimeout(rerender, 1500);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    },
    (o) => o.name
  );

  split.appendChild(grid);
  panel.appendChild(split);
  panel.appendChild(box);
  panel.appendChild(el("p", "lock-note", "Round " + (state.round + 1)));
  content.appendChild(panel);

  speakEnglish("Find the " + target.name);
}

/* ---------------------------------------------------------
   12. GAME 5 — MATCH THE FOLLOWING
   --------------------------------------------------------- */

const MATCH_CATEGORIES = [
  {
    id: "objobj", label: "Object ↔ Object",
    build: () => shuffle(objectItems).slice(0, 4).map((o) => ({ id: o.id, left: o.visual, right: o.visual + "", leftLabel: o.name, rightLabel: o.name, speak: () => speakEnglish(o.name) })),
  },
  {
    id: "letterobj", label: "Letter ↔ Object",
    build: () => shuffle(englishLetters).slice(0, 4).map((l) => ({ id: l.letter, left: l.letter, right: l.visual, leftLabel: "Letter " + l.letter, rightLabel: l.word, speak: () => speakEnglish(l.letter + " is for " + l.word) })),
  },
  {
    id: "numqty", label: "Number ↔ Quantity",
    build: () => shuffle(numberItems).slice(0, 4).map((n) => ({ id: String(n.number), left: String(n.number), right: new Array(n.number).fill("●").join(""), leftLabel: "Number " + n.number, rightLabel: n.number + " dots", speak: () => speakBoth(n.wordEnglish, n.wordNepali) })),
  },
  {
    id: "wordpic", label: "Word ↔ Picture",
    build: () => shuffle(englishWords).slice(0, 4).map((w) => ({ id: w.word, left: w.word, right: w.visual, leftLabel: w.word, rightLabel: w.word, speak: () => speakEnglish(w.word) })),
  },
  {
    id: "nepalipic", label: "नेपाली ↔ चित्र",
    build: () => shuffle(nepaliLetters).slice(0, 4).map((l) => ({ id: l.letter, left: l.letter, right: l.visual, leftLabel: l.letter, rightLabel: l.word, speak: () => speakNepali(l.letter + ", " + l.word) })),
  },
];

function renderMatchingGame() {
  const rerender = renderMatchingGame;
  const state = appState.game;
  if (!state.category) state.category = MATCH_CATEGORIES[0].id;
  const category = MATCH_CATEGORIES.find((c) => c.id === state.category);
  if (!state.pairs) {
    state.pairs = category.build();
    state.rightOrder = shuffle(state.pairs.map((p) => p.id));
    state.matched = [];
    state.picked = null;
  }

  const content = renderShell("Match the Following", {
    onRestart: () => { appState.game = { category: state.category }; rerender(); },
  });

  content.appendChild(modesBar(
    MATCH_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
    state.category,
    (id) => { appState.game = { category: id }; rerender(); }
  ));

  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "Tap on the left, then tap its friend on the right!"));

  const box = feedbackBox();

  if (state.matched.length === state.pairs.length) {
    const done = el("div", "celebrate",
      '<div class="big">🎉</div><h2>' + praise() + " You matched them all!</h2>");
    const again = el("button", "btn green", "🔁 Play Again");
    again.setAttribute("aria-label", "Play again");
    again.addEventListener("click", () => { appState.game = { category: state.category }; rerender(); });
    done.appendChild(again);
    panel.appendChild(done);
    content.appendChild(panel);
    playCelebrateSound();
    confetti();
    speakEnglish("Great job! You matched them all!");
    return;
  }

  const cols = el("div", "match-cols");
  const leftCol = el("div", "match-col");
  const rightCol = el("div", "match-col");

  state.pairs.forEach((p) => {
    const b = el("button", "match-item" + (state.matched.includes(p.id) ? " matched" : "") + (state.picked === p.id ? " picked" : ""), esc(p.left));
    b.setAttribute("aria-label", p.leftLabel);
    b.addEventListener("click", () => {
      if (state.matched.includes(p.id)) return;
      state.picked = p.id;
      if (p.speak) p.speak();
      rerender();
    });
    leftCol.appendChild(b);
  });

  state.rightOrder.forEach((id) => {
    const p = state.pairs.find((x) => x.id === id);
    const b = el("button", "match-item" + (state.matched.includes(id) ? " matched" : ""), esc(p.right));
    b.setAttribute("aria-label", p.rightLabel);
    b.addEventListener("click", () => {
      if (state.matched.includes(id)) return;
      if (!state.picked) {
        showFeedback(box, "Pick one on the left first! 👈", true);
        return;
      }
      if (state.picked === id) {
        state.matched.push(id);
        state.picked = null;
        playSuccessSound();
        addStar(1);
        confetti();
        if (p.speak) p.speak();
        rerender();
      } else {
        b.classList.add("wrong");
        gentleWrong(box);
        setTimeout(() => b.classList.remove("wrong"), 500);
      }
    });
    rightCol.appendChild(b);
  });

  cols.appendChild(leftCol);
  cols.appendChild(rightCol);
  panel.appendChild(cols);
  panel.appendChild(progressBar(state.matched.length, state.pairs.length));
  panel.appendChild(box);
  content.appendChild(panel);
}

/* ---------------------------------------------------------
   13. GENERIC WORD GAME (English CVC + Nepali beginner words)
   --------------------------------------------------------- */

const WORD_MODES = [
  { id: "learn", label: "Learn" },
  { id: "reading", label: "Reading" },
  { id: "listening", label: "Listening" },
  { id: "speaking", label: "Speaking" },
  { id: "writing", label: "Writing" },
  { id: "build", label: "Build" },
  { id: "match", label: "Match" },
];

function buildWordGame(config) {
  // config: { title, items, isNepali, partsOf, displayOf }
  const rerender = () => buildWordGame(config);
  const state = appState.game;
  if (!state.mode) state.mode = "learn";
  if (typeof state.index !== "number") state.index = 0;

  const content = renderShell(config.title, {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });
  content.appendChild(modesBar(WORD_MODES, state.mode, (id) => {
    appState.game = { mode: id, index: state.index };
    rerender();
  }));

  const items = config.items;
  const item = items[state.index % items.length];
  const say = (w) => (config.isNepali ? speakNepali(w) : speakEnglish(w));
  const display = (w) => (config.isNepali ? w.word : w.word.toUpperCase());

  const nextItem = () => {
    appState.game = { mode: state.mode, index: (state.index + 1) % items.length };
    rerender();
  };

  if (state.mode === "learn") {
    const panel = el("div", "panel");
    const split = el("div", "split");
    split.appendChild(el("div", "target-box", '<div class="big" aria-hidden="true">' + item.visual + "</div>"));
    split.appendChild(el("div", "target-box",
      '<div class="bigletter" style="font-size:clamp(3rem,12vw,6rem)">' + esc(display(item)) + "</div>" +
      '<div class="label">' + esc(config.partsOf(item).join(" – ").toUpperCase()) + "</div>" +
      (item.english ? '<div class="sub">' + esc(item.english) + "</div>" : "")));
    panel.appendChild(split);

    const row = el("div", "row");
    row.appendChild(speakerButton("Replay word", () => say(item.word)));
    const spell = el("button", "btn blue", "🔤 Sound it out");
    spell.setAttribute("aria-label", "Sound out each letter");
    spell.addEventListener("click", () => {
      const parts = config.partsOf(item);
      parts.forEach((p, i) => setTimeout(() => say(p), i * 900));
      setTimeout(() => say(item.word), parts.length * 900 + 200);
    });
    row.appendChild(spell);
    const prev = el("button", "btn ghost", "⬅️ Back");
    prev.setAttribute("aria-label", "Previous word");
    prev.addEventListener("click", () => {
      appState.game = { mode: state.mode, index: (state.index - 1 + items.length) % items.length };
      rerender();
    });
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next word");
    next.addEventListener("click", nextItem);
    row.appendChild(prev);
    row.appendChild(next);
    panel.appendChild(row);
    panel.appendChild(progressBar(state.index + 1, items.length));
    content.appendChild(panel);
    say(item.word);
  }

  if (state.mode === "reading" || state.mode === "listening") {
    const isListening = state.mode === "listening";
    const target = randomOf(items);
    const options = buildChoices(items, target, (x) => x.word);
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", isListening ? "🔈 Which picture did you hear?" : "Which word matches the picture?"));

    if (isListening) {
      const row = el("div", "row");
      row.appendChild(speakerButton("Play again", () => say(target.word)));
      panel.appendChild(row);
    } else {
      panel.appendChild(el("div", "target-box", '<div class="big" aria-hidden="true">' + target.visual + "</div>"));
    }

    const box = feedbackBox();
    let solved = false;
    panel.appendChild(buildChoiceGrid(options,
      (x) => (isListening
        ? '<span aria-hidden="true">' + x.visual + "</span>"
        : '<span style="font-size:1.8rem">' + esc(display(x)) + "</span>"),
      (x, btn) => {
        if (solved) return;
        if (x.word === target.word) {
          solved = true;
          btn.classList.add("correct");
          celebrateCorrect(box);
          say(target.word);
          setTimeout(rerender, 1500);
        } else {
          btn.classList.add("wrong");
          setTimeout(() => btn.classList.remove("wrong"), 500);
          gentleWrong(box);
        }
      },
      (x) => x.word));
    panel.appendChild(box);
    content.appendChild(panel);
    if (isListening) setTimeout(() => say(target.word), 400);
  }

  if (state.mode === "speaking") {
    buildSpeakScreen(content, {
      display: item.visual,
      caption: display(item),
      lang: config.isNepali ? "ne-NP" : "en-US",
      speakOf: () => say(item.word),
      onNext: nextItem,
    });
  }

  if (state.mode === "writing") {
    buildTraceScreen(content, {
      items,
      guideOf: (x) => display(x),
      speakOf: (x) => say(x.word),
      rerender,
    });
  }

  if (state.mode === "build") {
    const parts = config.partsOf(item);
    if (!state.built) state.built = [];
    if (!state.tiles) state.tiles = shuffle(parts.map((p, i) => ({ p, i })));

    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "Build the word!"));
    panel.appendChild(el("div", "target-box", '<div class="big" aria-hidden="true">' + item.visual + "</div>"));

    const slots = el("div", "slots");
    parts.forEach((_, i) => {
      const s = el("div", "slot", state.built[i] ? esc(state.built[i].p) : "&nbsp;");
      slots.appendChild(s);
    });
    panel.appendChild(slots);

    const box = feedbackBox();
    const tiles = el("div", "tiles");
    state.tiles.forEach((t) => {
      const used = state.built.some((b) => b && b.i === t.i);
      const b = el("button", "tile-letter" + (used ? " used" : ""), esc(config.isNepali ? t.p : t.p.toUpperCase()));
      b.setAttribute("aria-label", "Letter " + t.p);
      b.addEventListener("click", () => {
        if (used) return;
        const nextIndex = state.built.length;
        if (parts[nextIndex] === t.p) {
          state.built.push(t);
          say(t.p);
          if (state.built.length === parts.length) {
            playCelebrateSound();
            addStar(1);
            confetti();
            setTimeout(() => say(item.word), 400);
            showFeedback(box, praise() + " " + display(item));
            setTimeout(() => {
              appState.game = { mode: "build", index: (state.index + 1) % items.length };
              rerender();
            }, 2200);
            return;
          }
          playSuccessSound();
          showFeedback(box, "Keep going! 👍");
        } else {
          b.classList.add("wrong");
          setTimeout(() => b.classList.remove("wrong"), 500);
          gentleWrong(box);
          return;
        }
        rerenderKeepBuild();
      });
      tiles.appendChild(b);
    });
    panel.appendChild(tiles);

    const row = el("div", "row");
    row.appendChild(speakerButton("Hear word", () => say(item.word)));
    const reset = el("button", "btn ghost", "🔁 Reset Word");
    reset.setAttribute("aria-label", "Reset this word");
    reset.addEventListener("click", () => {
      appState.game = { mode: "build", index: state.index };
      rerender();
    });
    const skip = el("button", "btn", "➡️ Next Word");
    skip.setAttribute("aria-label", "Next word");
    skip.addEventListener("click", () => {
      appState.game = { mode: "build", index: (state.index + 1) % items.length };
      rerender();
    });
    row.appendChild(reset);
    row.appendChild(skip);
    panel.appendChild(row);
    panel.appendChild(box);
    content.appendChild(panel);

    function rerenderKeepBuild() {
      const keep = { mode: state.mode, index: state.index, built: state.built, tiles: state.tiles };
      appState.game = keep;
      rerender();
    }
  }

  if (state.mode === "match") {
    const target = randomOf(items);
    const options = buildChoices(items, target, (x) => x.word);
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "Tap the picture for <b>" + esc(display(target)) + "</b>"));
    const row = el("div", "row");
    row.appendChild(speakerButton("Hear word", () => say(target.word)));
    panel.appendChild(row);
    const box = feedbackBox();
    let solved = false;
    panel.appendChild(buildChoiceGrid(options,
      (x) => '<span aria-hidden="true">' + x.visual + "</span>",
      (x, btn) => {
        if (solved) return;
        if (x.word === target.word) {
          solved = true;
          btn.classList.add("correct");
          celebrateCorrect(box);
          say(target.word);
          setTimeout(rerender, 1500);
        } else {
          btn.classList.add("wrong");
          setTimeout(() => btn.classList.remove("wrong"), 500);
          gentleWrong(box);
        }
      },
      (x) => x.word));
    panel.appendChild(box);
    content.appendChild(panel);
    say(target.word);
  }
}

function renderEnglishWordGame() {
  buildWordGame({
    title: "English Three-Letter Words",
    items: englishWords,
    isNepali: false,
    partsOf: (w) => w.letters,
  });
}

function renderNepaliWordGame() {
  buildWordGame({
    title: "Beginner Nepali Words",
    items: nepaliWords,
    isNepali: true,
    partsOf: (w) => w.characters,
  });
}

/* ---------------------------------------------------------
   14. PARENT SETTINGS
   --------------------------------------------------------- */

function renderSettings() {
  const content = renderShell("Parent Settings");
  const s = appState.settings;
  const panel = el("div", "panel");

  function toggleRow(labelText, key) {
    const row = el("div", "setting");
    row.appendChild(el("label", "", esc(labelText)));
    const btn = el("button", "switch", s[key] ? "ON" : "OFF");
    btn.dataset.on = String(!!s[key]);
    btn.setAttribute("aria-label", labelText + " is " + (s[key] ? "on" : "off"));
    btn.addEventListener("click", () => {
      s[key] = !s[key];
      if (key === "voiceOn" && !s[key]) stopSpeech();
      saveProgress();
      renderSettings();
    });
    row.appendChild(btn);
    panel.appendChild(row);
  }

  toggleRow("Voice (speech)", "voiceOn");
  toggleRow("Sound effects", "soundOn");

  function rangeRow(labelText, key) {
    const row = el("div", "setting");
    row.appendChild(el("label", "", esc(labelText) + ": <b>" + s[key].toFixed(2) + "</b>"));
    const input = document.createElement("input");
    input.type = "range";
    input.min = "0.5";
    input.max = "1.2";
    input.step = "0.05";
    input.value = String(s[key]);
    input.setAttribute("aria-label", labelText);
    input.addEventListener("input", () => {
      s[key] = parseFloat(input.value);
      saveProgress();
      row.querySelector("label").innerHTML = esc(labelText) + ": <b>" + s[key].toFixed(2) + "</b>";
    });
    input.addEventListener("change", () => {
      if (key === "nepaliRate") speak("नमस्ते", "ne-NP");
      else speak("Hello", "en-US");
    });
    row.appendChild(input);
    panel.appendChild(row);
  }

  rangeRow("English speech rate", "englishRate");
  rangeRow("Nepali speech rate", "nepaliRate");

  function chipRow(labelText, key, options) {
    const row = el("div", "setting");
    row.appendChild(el("label", "", esc(labelText)));
    const chips = el("div", "chips");
    options.forEach((o) => {
      const c = el("button", "chip", esc(o.label));
      c.setAttribute("aria-pressed", String(s[key] === o.value));
      c.setAttribute("aria-label", labelText + ": " + o.label);
      c.addEventListener("click", () => { s[key] = o.value; saveProgress(); renderSettings(); });
      chips.appendChild(c);
    });
    row.appendChild(chips);
    panel.appendChild(row);
  }

  chipRow("Language", "language", [
    { label: "English", value: "en" },
    { label: "नेपाली", value: "ne" },
    { label: "Both", value: "both" },
  ]);

  chipRow("Difficulty", "difficulty", [
    { label: "Easy (3)", value: "easy" },
    { label: "Medium (4)", value: "medium" },
    { label: "Hard (5)", value: "hard" },
  ]);

  // Module visibility
  const modRow = el("div", "setting");
  modRow.appendChild(el("label", "", "Show these activities"));
  const modChips = el("div", "chips");
  MODULES.filter((m) => m.id !== "settings").forEach((m) => {
    const on = s.enabledModules.includes(m.id);
    const c = el("button", "chip", esc(m.label));
    c.setAttribute("aria-pressed", String(on));
    c.setAttribute("aria-label", m.label + (on ? " is shown" : " is hidden"));
    c.addEventListener("click", () => {
      if (on) {
        if (s.enabledModules.length <= 1) { toast("Keep at least one activity 🙂"); return; }
        s.enabledModules = s.enabledModules.filter((x) => x !== m.id);
      } else {
        s.enabledModules = s.enabledModules.concat(m.id);
      }
      saveProgress();
      renderSettings();
    });
    modChips.appendChild(c);
  });
  modRow.appendChild(modChips);
  panel.appendChild(modRow);

  // Voice availability info (parents only)
  const info = el("p", "lock-note", "");
  refreshVoices();
  const neVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ne"));
  info.textContent = !("speechSynthesis" in window)
    ? "This browser has no speech synthesis. Activities still work without voice."
    : neVoice
      ? "Nepali voice found: " + neVoice.name
      : "No Nepali voice in this browser — a default voice is used instead.";
  panel.appendChild(info);

  const row = el("div", "row");
  const reset = el("button", "btn pink", "♻️ Reset Stars (" + appState.stars + ")");
  reset.setAttribute("aria-label", "Reset stars and score");
  reset.addEventListener("click", () => {
    appState.stars = 0;
    saveProgress();
    toast("Stars reset");
    renderSettings();
  });
  const defaults = el("button", "btn ghost", "↩️ Restore Defaults");
  defaults.setAttribute("aria-label", "Restore default settings");
  defaults.addEventListener("click", () => {
    appState.settings = { ...DEFAULT_SETTINGS, enabledModules: DEFAULT_SETTINGS.enabledModules.slice() };
    saveProgress();
    renderSettings();
  });
  const test = el("button", "btn green", "🔈 Test Voices");
  test.setAttribute("aria-label", "Test the voices");
  test.addEventListener("click", () => speakBoth("Hello little learner", "नमस्ते"));
  row.appendChild(test);
  row.appendChild(reset);
  row.appendChild(defaults);
  panel.appendChild(row);

  content.appendChild(panel);
}


/* ---------------------------------------------------------
   GAME — SOLAR SYSTEM
   --------------------------------------------------------- */

const solarItems = [
  { id: "sun", name: "Sun", nepali: "सूर्य", visual: "☀️", fact: "The Sun is a big hot star.", color: "#ffd24a" },
  { id: "mercury", name: "Mercury", nepali: "बुध", visual: "🌑", fact: "Mercury is closest to the Sun.", color: "#c9b8a8" },
  { id: "venus", name: "Venus", nepali: "शुक्र", visual: "🟠", fact: "Venus is the hottest planet.", color: "#ffb26b" },
  { id: "earth", name: "Earth", nepali: "पृथ्वी", visual: "🌍", fact: "Earth is our home.", color: "#5aa9f0" },
  { id: "moon", name: "Moon", nepali: "चन्द्रमा", visual: "🌕", fact: "The Moon goes around the Earth.", color: "#e6e6e6" },
  { id: "mars", name: "Mars", nepali: "मंगल", visual: "🔴", fact: "Mars is the red planet.", color: "#ef6a5a" },
  { id: "jupiter", name: "Jupiter", nepali: "बृहस्पति", visual: "🟤", fact: "Jupiter is the biggest planet.", color: "#d8a26b" },
  { id: "saturn", name: "Saturn", nepali: "शनि", visual: "🪐", fact: "Saturn has beautiful rings.", color: "#f0d79a" },
  { id: "uranus", name: "Uranus", nepali: "अरुण", visual: "🔵", fact: "Uranus rolls on its side.", color: "#8fd8e8" },
  { id: "neptune", name: "Neptune", nepali: "वरुण", visual: "🔷", fact: "Neptune is very windy and blue.", color: "#5b7de0" },
  { id: "star", name: "Star", nepali: "तारा", visual: "⭐", fact: "Stars twinkle in the night sky.", color: "#ffe98a" },
  { id: "rocket", name: "Rocket", nepali: "रकेट", visual: "🚀", fact: "A rocket flies into space.", color: "#c9d6ff" },
];

const SOLAR_ORDER = ["sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];

function renderSolarGame() {
  const rerender = renderSolarGame;
  const state = appState.game;
  if (!state.mode) state.mode = "learn";
  if (typeof state.solarIndex !== "number") state.solarIndex = 0;

  const content = renderShell("Solar System", {
    onRestart: () => { appState.game = {}; rerender(); },
  });

  const panel = el("div", "panel");
  panel.appendChild(modesBar(
    [
      { id: "learn", label: "👀 Look & Learn" },
      { id: "find", label: "🔎 Find It" },
      { id: "order", label: "🚀 Order from Sun" },
    ],
    state.mode,
    (id) => { state.mode = id; state.orderPicked = null; rerender(); }
  ));
  content.appendChild(panel);

  if (state.mode === "learn") return solarLearn(panel, state, rerender);
  if (state.mode === "find") return solarFind(panel, state, rerender);
  return solarOrder(panel, state, rerender);
}

function solarLearn(panel, state, rerender) {
  const item = solarItems[state.solarIndex % solarItems.length];
  panel.appendChild(el("div", "prompt", "🪐 This is <b>" + esc(item.name) + "</b> · " + esc(item.nepali)));

  const boxEl = el("div", "target-box");
  boxEl.style.borderColor = item.color;
  boxEl.appendChild(el("div", "big", '<span aria-hidden="true">' + item.visual + "</span>"));
  boxEl.appendChild(el("div", "label", esc(item.name) + " · " + esc(item.nepali)));
  boxEl.appendChild(el("div", "sub", esc(item.fact)));
  panel.appendChild(boxEl);

  const row = el("div", "row");
  row.appendChild(speakerButton("Say it", () => speakBoth(item.name + ". " + item.fact, item.nepali)));

  const prev = el("button", "btn ghost", "⬅️ Back");
  prev.setAttribute("aria-label", "Previous");
  prev.addEventListener("click", () => {
    state.solarIndex = (state.solarIndex - 1 + solarItems.length) % solarItems.length;
    rerender();
  });
  const next = el("button", "btn", "➡️ Next");
  next.setAttribute("aria-label", "Next");
  next.addEventListener("click", () => {
    state.solarIndex = (state.solarIndex + 1) % solarItems.length;
    rerender();
  });
  row.appendChild(prev);
  row.appendChild(next);
  panel.appendChild(row);

  const picker = el("div", "trace-picker");
  solarItems.forEach((s, i) => {
    const b = el("button", "pick" + (i === state.solarIndex % solarItems.length ? " on" : ""), s.visual);
    b.setAttribute("aria-label", s.name);
    b.addEventListener("click", () => { state.solarIndex = i; rerender(); });
    picker.appendChild(b);
  });
  panel.appendChild(picker);
  panel.appendChild(progressBar((state.solarIndex % solarItems.length) + 1, solarItems.length));

  speakBoth(item.name + ". " + item.fact, item.nepali);
}

function solarFind(panel, state, rerender) {
  const target = randomOf(solarItems);
  const options = shuffle([target, ...pickDistractors(solarItems, target, Math.max(3, choiceCount()), (o) => o.id)]);

  panel.appendChild(el("div", "prompt", "Find the <b>" + esc(target.name) + "</b>!"));
  const box = feedbackBox();
  let solved = false;

  const grid = buildChoiceGrid(
    options,
    (o) => '<span aria-hidden="true" style="font-size:3rem">' + o.visual + "</span>",
    (o, btn) => {
      if (solved) return;
      if (o.id === target.id) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box, praise());
        speakEnglish(target.name + ". " + target.fact);
        setTimeout(rerender, 1700);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    },
    (o) => o.name
  );
  panel.appendChild(grid);
  panel.appendChild(box);
  panel.appendChild(el("p", "lock-note", "Tap the right one in space! 🌌"));
  speakEnglish("Find the " + target.name);
}

function solarOrder(panel, state, rerender) {
  const order = SOLAR_ORDER.map((id) => solarItems.find((s) => s.id === id));
  if (!state.orderDone) state.orderDone = 0;

  panel.appendChild(el("div", "prompt", "🚀 Tap them in order, starting from the Sun!"));

  const slots = el("div", "slots");
  order.forEach((o, i) => {
    const sl = el("div", "slot", i < state.orderDone ? '<span aria-hidden="true">' + o.visual + "</span>" : String(i + 1));
    slots.appendChild(sl);
  });
  panel.appendChild(slots);

  const box = feedbackBox();
  const remaining = shuffle(order.slice(state.orderDone));
  const tiles = el("div", "tiles");
  remaining.forEach((o) => {
    const b = el("button", "tile-letter", '<span aria-hidden="true">' + o.visual + "</span>");
    b.setAttribute("aria-label", o.name);
    b.addEventListener("click", () => {
      if (o.id === order[state.orderDone].id) {
        state.orderDone += 1;
        speakEnglish(o.name);
        if (state.orderDone >= order.length) {
          celebrateCorrect(box, "You know the solar system! 🌟");
          state.orderDone = 0;
          setTimeout(rerender, 2200);
          return;
        }
        rerender();
      } else {
        b.classList.add("wrong");
        setTimeout(() => b.classList.remove("wrong"), 500);
        gentleWrong(box, "Try the next one after " + (state.orderDone ? order[state.orderDone - 1].name : "the Sun") + "!");
      }
    });
    tiles.appendChild(b);
  });
  panel.appendChild(tiles);
  panel.appendChild(box);
  panel.appendChild(progressBar(state.orderDone, order.length));
}

/* ---------------------------------------------------------
   14b. NEW MODULES: COLORS, ANIMALS, MEMORY FLIP, DRAWING PAD
   --------------------------------------------------------- */

const COLOR_MODES = [
  { id: "learn", label: "Learn" },
  { id: "find", label: "Find" },
  { id: "match", label: "Match" },
];

function renderColorsGame() {
  const rerender = renderColorsGame;
  const state = appState.game;
  if (!state.mode) state.mode = "learn";
  if (typeof state.index !== "number") state.index = 0;

  const content = renderShell("Colors", {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });
  content.appendChild(modesBar(COLOR_MODES, state.mode, (id) => { state.mode = id; rerender(); }));

  const item = colorItems[state.index % colorItems.length];

  if (state.mode === "learn") {
    const panel = el("div", "panel");
    const split = el("div", "split");
    split.appendChild(el("div", "target-box",
      '<span class="color-swatch big-swatch" style="background:' + item.hex + '"></span>'));
    split.appendChild(el("div", "target-box",
      '<div class="big" aria-hidden="true">' + item.visual + "</div>" +
      '<div class="label">' + esc(item.name) + " · " + esc(item.objectName) + "</div>" +
      '<div class="sub">' + esc(item.nepaliName) + "</div>"));
    panel.appendChild(split);

    const row = el("div", "row");
    row.appendChild(speakerButton("Say color", () => speakBoth(item.name, item.nepaliName)));
    const prev = el("button", "btn ghost", "⬅️ Back");
    prev.setAttribute("aria-label", "Previous color");
    prev.addEventListener("click", () => { state.index = (state.index - 1 + colorItems.length) % colorItems.length; rerender(); });
    const next = el("button", "btn", "➡️ Next");
    next.setAttribute("aria-label", "Next color");
    next.addEventListener("click", () => { state.index = (state.index + 1) % colorItems.length; rerender(); });
    row.appendChild(prev);
    row.appendChild(next);
    panel.appendChild(row);
    panel.appendChild(progressBar(state.index + 1, colorItems.length));
    content.appendChild(panel);
    speakBoth(item.name, item.nepaliName);
    return;
  }

  const target = randomOf(colorItems);
  const options = buildChoices(colorItems, target, (c) => c.id);
  const panel = el("div", "panel");
  const isMatch = state.mode === "match";
  panel.appendChild(el("div", "prompt",
    isMatch
      ? 'Which color matches <span aria-hidden="true">' + target.visual + "</span> <b>" + esc(target.objectName) + "</b>?"
      : "Tap the color <b>" + esc(target.name) + "</b>!"));

  const row = el("div", "row");
  row.appendChild(speakerButton("Hear color", () => speakBoth(target.name, target.nepaliName)));
  panel.appendChild(row);

  const box = feedbackBox();
  let solved = false;
  panel.appendChild(buildChoiceGrid(
    options,
    (c) => '<span class="color-swatch" style="background:' + c.hex + '"></span>',
    (c, btn) => {
      if (solved) return;
      if (c.id === target.id) {
        solved = true;
        btn.classList.add("correct");
        celebrateCorrect(box, praise(), btn);
        speakBoth(target.name, target.nepaliName);
        setTimeout(rerender, 1400);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    },
    (c) => c.name
  ));
  panel.appendChild(box);
  content.appendChild(panel);
  speakEnglish(isMatch ? target.objectName : "Find " + target.name);
}

const ANIMAL_MODES = [
  { id: "explore", label: "Explore" },
  { id: "listen", label: "Listen" },
  { id: "find", label: "Find" },
];

function playAnimalSound(animal) {
  if (!animal || !animal.tone) return;
  const [f1, f2, dur] = animal.tone;
  tone(f1, 0, dur, 0.16);
  tone(f2, dur * 0.7, dur, 0.14);
}

function renderAnimalsGame() {
  const rerender = renderAnimalsGame;
  const state = appState.game;
  if (!state.mode) state.mode = "explore";

  const content = renderShell("Animals & Sounds", {
    onRestart: () => { appState.game = { mode: state.mode }; rerender(); },
  });
  content.appendChild(modesBar(ANIMAL_MODES, state.mode, (id) => { state.mode = id; rerender(); }));

  if (state.mode === "explore") {
    const panel = el("div", "panel");
    panel.appendChild(el("div", "prompt", "Tap an animal to hear its sound!"));
    const box = feedbackBox();
    const grid = buildChoiceGrid(
      animalItems,
      (a) => '<span aria-hidden="true">' + a.visual + '</span><span class="cap">' + esc(a.name) + " · " + esc(a.nepaliName) + "</span>",
      (a, btn) => {
        playAnimalSound(a);
        starBurst(btn);
        showFeedback(box, a.name + " says " + a.soundText + " (" + a.nepaliSound + ")", true);
        speakBoth(a.name + " says " + a.soundText, a.nepaliName);
      },
      (a) => a.name
    );
    panel.appendChild(grid);
    panel.appendChild(box);
    content.appendChild(panel);
    return;
  }

  const target = randomOf(animalItems);
  const options = buildChoices(animalItems, target, (a) => a.id);
  const panel = el("div", "panel");
  const isListen = state.mode === "listen";
  panel.appendChild(el("div", "prompt",
    isListen ? "🔈 Which animal says <b>" + esc(target.soundText) + "</b>?" : "Find the <b>" + esc(target.name) + "</b>!"));

  const row = el("div", "row");
  row.appendChild(speakerButton("Hear it", () => {
    playAnimalSound(target);
    speakBoth(isListen ? target.soundText : target.name, isListen ? target.nepaliSound : target.nepaliName);
  }));
  panel.appendChild(row);

  const box = feedbackBox();
  let solved = false;
  panel.appendChild(buildChoiceGrid(
    options,
    (a) => '<span aria-hidden="true">' + a.visual + "</span>",
    (a, btn) => {
      if (solved) return;
      if (a.id === target.id) {
        solved = true;
        btn.classList.add("correct");
        playAnimalSound(target);
        celebrateCorrect(box, praise() + " " + target.name + "!", btn);
        speakBoth(target.name, target.nepaliName);
        setTimeout(rerender, 1500);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 500);
        gentleWrong(box);
      }
    },
    (a) => a.name
  ));
  panel.appendChild(box);
  content.appendChild(panel);
  setTimeout(() => {
    playAnimalSound(target);
    speakEnglish(isListen ? target.soundText : "Find the " + target.name);
  }, 300);
}

function renderMemoryGame() {
  const rerender = renderMemoryGame;
  const state = appState.game;
  const pairCount = appState.settings.difficulty === "hard" ? 6 : appState.settings.difficulty === "medium" ? 4 : 3;

  if (!state.cards || state.pairCount !== pairCount) {
    const pool = shuffle(objectItems.slice(0, 8).concat(animalItems.slice(0, 6))).slice(0, pairCount);
    const deck = [];
    pool.forEach((it) => {
      deck.push({ uid: it.id + "-a", pairId: it.id, visual: it.visual, name: it.name });
      deck.push({ uid: it.id + "-b", pairId: it.id, visual: it.visual, name: it.name });
    });
    state.cards = shuffle(deck);
    state.flipped = [];
    state.matched = [];
    state.locked = false;
    state.moves = 0;
    state.pairCount = pairCount;
  }

  const content = renderShell("Memory Flip", {
    onRestart: () => { appState.game = {}; rerender(); },
  });

  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "Flip two cards to find matching friends!"));

  if (state.matched.length === pairCount) {
    const done = el("div", "celebrate",
      '<div class="big">🏆</div><h2>' + praise() + " Found all " + pairCount + " pairs!</h2>");
    const again = el("button", "btn green", "🔁 Play Again");
    again.setAttribute("aria-label", "Play memory game again");
    again.addEventListener("click", () => { appState.game = {}; rerender(); });
    done.appendChild(again);
    panel.appendChild(done);
    content.appendChild(panel);
    playCelebrateSound();
    confetti();
    speakEnglish("Awesome! You found all the pairs!");
    return;
  }

  const box = feedbackBox();
  const grid = el("div", "memory-grid");

  state.cards.forEach((card, idx) => {
    const isFlipped = state.flipped.includes(idx);
    const isMatched = state.matched.includes(card.pairId);
    const btn = el("button", "memory-card" + (isFlipped ? " is-flipped" : "") + (isMatched ? " is-matched" : ""));
    btn.setAttribute("aria-label", isFlipped || isMatched ? card.name : "Hidden memory card");
    btn.innerHTML =
      '<div class="memory-card-inner">' +
      '<div class="memory-face memory-back" aria-hidden="true">❓</div>' +
      '<div class="memory-face memory-front" aria-hidden="true">' + card.visual + "</div>" +
      "</div>";
    btn.addEventListener("click", () => {
      if (state.locked || isFlipped || isMatched) return;
      playPopSound(idx);
      state.flipped.push(idx);
      if (state.flipped.length < 2) {
        rerender();
        return;
      }
      state.moves += 1;
      const [i1, i2] = state.flipped;
      const c1 = state.cards[i1];
      const c2 = state.cards[i2];
      if (c1.pairId === c2.pairId) {
        state.matched.push(c1.pairId);
        state.flipped = [];
        addStar(1);
        playSuccessSound();
        confetti();
        speakEnglish(c1.name);
        rerender();
      } else {
        state.locked = true;
        rerender();
        setTimeout(() => {
          state.flipped = [];
          state.locked = false;
          rerender();
        }, 750);
      }
    });
    grid.appendChild(btn);
  });

  panel.appendChild(grid);
  panel.appendChild(progressBar(state.matched.length, pairCount));
  panel.appendChild(el("p", "lock-note", "Pairs: " + state.matched.length + " / " + pairCount + " · Moves: " + state.moves));
  panel.appendChild(box);
  content.appendChild(panel);
}

const DRAW_COLORS = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#a855f7", "#ec4899", "#3b2b1a"];
const DRAW_STAMPS = ["⭐", "❤️", "🌸", "🦋", "🚗", "🌈"];
const DRAW_SIZES = [6, 14, 24];

function renderDrawingPad() {
  const content = renderShell("Coloring Pad", {
    onRestart: () => renderDrawingPad(),
  });
  const panel = el("div", "panel");
  panel.appendChild(el("div", "prompt", "Pick a color or stamp and draw! 🖍️"));

  let activeColor = DRAW_COLORS[0];
  let activeSize = DRAW_SIZES[1];
  let activeStamp = null;
  const history = [];

  const toolbar = el("div", "draw-toolbar");
  const palette = el("div", "palette");
  const swatchBtns = [];
  DRAW_COLORS.forEach((hex) => {
    const b = el("button", "swatch-btn");
    b.style.background = hex;
    b.setAttribute("aria-label", "Color " + hex);
    b.setAttribute("aria-pressed", String(hex === activeColor && !activeStamp));
    b.addEventListener("click", () => {
      activeColor = hex;
      activeStamp = null;
      swatchBtns.forEach((x, i) => x.setAttribute("aria-pressed", String(DRAW_COLORS[i] === hex)));
      stampBtns.forEach((x) => x.setAttribute("aria-pressed", "false"));
      playPopSound(1);
    });
    swatchBtns.push(b);
    palette.appendChild(b);
  });
  toolbar.appendChild(palette);

  const sizes = el("div", "chips");
  const sizeBtns = [];
  DRAW_SIZES.forEach((sz) => {
    const b = el("button", "size-btn");
    b.setAttribute("aria-label", "Brush size " + sz);
    b.setAttribute("aria-pressed", String(sz === activeSize));
    const dot = el("span", "size-dot");
    dot.style.width = Math.min(26, sz + 4) + "px";
    dot.style.height = Math.min(26, sz + 4) + "px";
    b.appendChild(dot);
    b.addEventListener("click", () => {
      activeSize = sz;
      sizeBtns.forEach((x, i) => x.setAttribute("aria-pressed", String(DRAW_SIZES[i] === sz)));
    });
    sizeBtns.push(b);
    sizes.appendChild(b);
  });
  toolbar.appendChild(sizes);
  panel.appendChild(toolbar);

  const wrap = el("div", "canvas-wrap");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-label", "Freehand coloring and stamp canvas");
  wrap.appendChild(canvas);
  panel.appendChild(wrap);

  const stampBar = el("div", "stamp-bar");
  const stampBtns = [];
  DRAW_STAMPS.forEach((st) => {
    const b = el("button", "stamp-btn", st);
    b.setAttribute("aria-label", "Stamp " + st);
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      activeStamp = activeStamp === st ? null : st;
      stampBtns.forEach((x, i) => x.setAttribute("aria-pressed", String(DRAW_STAMPS[i] === activeStamp)));
      swatchBtns.forEach((x) => x.setAttribute("aria-pressed", activeStamp ? "false" : String(x.style.background === activeColor)));
      playPopSound(3);
    });
    stampBtns.push(b);
    stampBar.appendChild(b);
  });
  panel.appendChild(stampBar);

  let ctx = null;
  let drawing = false;
  let last = null;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    const prev = ctx && canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (prev) { try { ctx.putImageData(prev, 0, 0); } catch (e) { /* ignore */ } }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }

  function pushHistory() {
    if (!ctx || !canvas.width) return;
    if (history.length >= 15) history.shift();
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  }

  function pos(e) {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    return { x: (e.clientX - rect.left) * ratio, y: (e.clientY - rect.top) * ratio };
  }

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (!ctx) resize();
    pushHistory();
    const p = pos(e);
    const ratio = window.devicePixelRatio || 1;
    if (activeStamp) {
      ctx.save();
      ctx.font = Math.round((activeSize * 2.4 + 28) * ratio) + "px " + FONT_STACK;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(activeStamp, p.x, p.y);
      ctx.restore();
      playPopSound(4);
      return;
    }
    drawing = true;
    last = p;
    ctx.strokeStyle = activeColor;
    ctx.fillStyle = activeColor;
    ctx.lineWidth = activeSize * ratio;
    ctx.beginPath();
    ctx.arc(p.x, p.y, (activeSize * ratio) / 2, 0, Math.PI * 2);
    ctx.fill();
    if (canvas.setPointerCapture && e.pointerId !== undefined) {
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!drawing || !ctx || activeStamp) return;
    e.preventDefault();
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  });

  const stopDraw = () => { drawing = false; };
  canvas.addEventListener("pointerup", stopDraw);
  canvas.addEventListener("pointercancel", stopDraw);
  canvas.addEventListener("pointerleave", stopDraw);
  canvas.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
  window.addEventListener("resize", resize);
  setTimeout(resize, 30);
  setTimeout(resize, 320);

  const row = el("div", "row");
  const undoBtn = el("button", "btn ghost", "↩️ Undo");
  undoBtn.setAttribute("aria-label", "Undo last stroke");
  undoBtn.addEventListener("click", () => {
    if (!ctx || !history.length) return;
    ctx.putImageData(history.pop(), 0, 0);
  });

  const clearBtn = el("button", "btn pink", "🧽 Clear");
  clearBtn.setAttribute("aria-label", "Clear the drawing pad");
  clearBtn.addEventListener("click", () => {
    if (!ctx) return;
    pushHistory();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });

  const saveBtn = el("button", "btn green", "💾 Save Picture");
  saveBtn.setAttribute("aria-label", "Save drawing as image");
  saveBtn.addEventListener("click", () => {
    try {
      const a = document.createElement("a");
      a.download = "little-learners-art.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      addStar(1);
      confetti();
      toast("Picture saved! ⭐");
    } catch (e) {
      toast("Could not save image");
    }
  });

  row.appendChild(undoBtn);
  row.appendChild(clearBtn);
  row.appendChild(saveBtn);
  panel.appendChild(row);
  content.appendChild(panel);
}

/* ---------------------------------------------------------
   15. ROUTER
   --------------------------------------------------------- */

const SCREENS = {
  home: renderHome,
  objects: renderObjectFinder,
  english: renderAlphabetGame,
  nepali: renderNepaliAlphabetGame,
  numbers: renderNumberGame,
  colors: renderColorsGame,
  animals: renderAnimalsGame,
  match: renderMatchingGame,
  memory: renderMemoryGame,
  ewords: renderEnglishWordGame,
  nwords: renderNepaliWordGame,
  shapes: renderShapesGame,
  draw: renderDrawingPad,
  solar: renderSolarGame,
  settings: renderSettings,
};

function navigate(screenId, keepState) {
  const render = SCREENS[screenId] || renderHome;
  if (!keepState && appState.screen !== screenId) appState.game = {};
  appState.screen = SCREENS[screenId] ? screenId : "home";
  stopSpeech();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Boot */
loadProgress();
navigate("home");
