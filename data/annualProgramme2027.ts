// Source: the four dated 2027 programme posters supplied by Phra Kittikuno on 31 December 2026.
// Teaching breaks and public holidays are not yet included. All dates are planned.
export type ProgrammeLanguage = "de" | "th" | "en";
export type ProgrammeSession = { date: string; de: string; th: string; en: string };
export const programmeSessions: ProgrammeSession[] = [
  {
    "date": "2027-01-07",
    "de": "Die zehn Fesseln – ein Überblick",
    "th": "สังโยชน์ ๑๐",
    "en": "The ten fetters: an overview"
  },
  {
    "date": "2027-01-14",
    "de": "Die ersten drei Fesseln",
    "th": "สักกายทิฏฐิ วิจิกิจฉา สีลัพพตปรามาส",
    "en": "The first three fetters"
  },
  {
    "date": "2027-01-21",
    "de": "Sinnesbegierde und Widerwillen",
    "th": "กามราคะและปฏิฆะ",
    "en": "Sensual desire and aversion"
  },
  {
    "date": "2027-01-28",
    "de": "Erwachen im Alltag – die fünf höheren Fesseln",
    "th": "สังโยชน์เบื้องสูง ๕",
    "en": "Awakening in daily life: the five higher fetters"
  },
  {
    "date": "2027-02-04",
    "de": "Warum gehört Leiden zum Leben?",
    "th": "ทุกขอริยสัจ",
    "en": "Why is suffering part of life?"
  },
  {
    "date": "2027-02-11",
    "de": "Woher kommt unser Leiden?",
    "th": "สมุทัยอริยสัจ",
    "en": "Where does our suffering come from?"
  },
  {
    "date": "2027-02-18",
    "de": "Ist ein Leben ohne Leiden möglich?",
    "th": "นิโรธอริยสัจ",
    "en": "Is a life without suffering possible?"
  },
  {
    "date": "2027-02-25",
    "de": "Der Weg zur inneren Befreiung",
    "th": "มัคคอริยสัจ",
    "en": "The path to inner liberation"
  },
  {
    "date": "2027-03-04",
    "de": "Die Welt richtig verstehen und heilsam denken",
    "th": "สัมมาทิฏฐิ สัมมาสังกัปปะ",
    "en": "Understanding the world and thinking wisely"
  },
  {
    "date": "2027-03-11",
    "de": "Die Kraft unserer Worte und Handlungen",
    "th": "สัมมาวาจา สัมมากัมมันตะ",
    "en": "The power of our words and actions"
  },
  {
    "date": "2027-03-18",
    "de": "Bewusst leben und sich heilsam bemühen",
    "th": "สัมมาอาชีวะ สัมมาวายามะ",
    "en": "Living consciously and making wholesome efforts"
  },
  {
    "date": "2027-03-25",
    "de": "Achtsamkeit und die Sammlung des Geistes",
    "th": "สัมมาสติ สัมมาสมาธิ",
    "en": "Mindfulness and concentration of the mind"
  },
  {
    "date": "2027-04-01",
    "de": "Nichts entsteht ohne Ursachen und Bedingungen",
    "th": "ปฏิจจสมุปบาท",
    "en": "Nothing arises without causes and conditions"
  },
  {
    "date": "2027-04-08",
    "de": "Wie Unwissenheit unser Leben bestimmt",
    "th": "อวิชชา สังขาร วิญญาณ",
    "en": "How ignorance shapes our lives"
  },
  {
    "date": "2027-04-15",
    "de": "Wie wir die Welt erleben",
    "th": "นามรูป สฬายตนะ ผัสสะ",
    "en": "How we experience the world"
  },
  {
    "date": "2027-04-22",
    "de": "Vom Gefühl zum Verlangen und Festhalten",
    "th": "เวทนา ตัณหา อุปาทาน",
    "en": "From feeling to craving and clinging"
  },
  {
    "date": "2027-04-29",
    "de": "Den Kreislauf des Leidens unterbrechen",
    "th": "ภพ ชาติ ชรามรณะ",
    "en": "Breaking the cycle of suffering"
  },
  {
    "date": "2027-05-06",
    "de": "Was bedeutet Karma wirklich?",
    "th": "กรรมและเจตนา",
    "en": "What does karma really mean?"
  },
  {
    "date": "2027-05-13",
    "de": "Wie Gedanken, Worte und Taten unser Leben prägen",
    "th": "กายกรรม วจีกรรม มโนกรรม",
    "en": "How thoughts, words and deeds shape our lives"
  },
  {
    "date": "2027-05-20",
    "de": "Heilsame und unheilsame Handlungen",
    "th": "กุศลกรรมบถ อกุศลกรรมบถ",
    "en": "Wholesome and unwholesome actions"
  },
  {
    "date": "2027-05-27",
    "de": "Können wir unsere Zukunft verändern?",
    "th": "กรรมวิบาก ความเพียร",
    "en": "Can we change our future?"
  },
  {
    "date": "2027-06-03",
    "de": "Den eigenen Körper bewusst wahrnehmen",
    "th": "กายานุปัสสนา",
    "en": "Mindful awareness of the body"
  },
  {
    "date": "2027-06-10",
    "de": "Empfindungen verstehen",
    "th": "เวทนานุปัสสนา",
    "en": "Understanding feelings"
  },
  {
    "date": "2027-06-17",
    "de": "Den eigenen Geist beobachten",
    "th": "จิตตานุปัสสนา",
    "en": "Observing our own mind"
  },
  {
    "date": "2027-06-24",
    "de": "Die Gesetzmäßigkeiten des Lebens erkennen",
    "th": "ธัมมานุปัสสนา",
    "en": "Recognising the patterns of life"
  },
  {
    "date": "2027-07-01",
    "de": "Unheilsamen Gewohnheiten vorbeugen",
    "th": "สังวรปธาน",
    "en": "Preventing unwholesome habits"
  },
  {
    "date": "2027-07-08",
    "de": "Belastende Gedanken und Gewohnheiten überwinden",
    "th": "ปหานปธาน",
    "en": "Overcoming troubling thoughts and habits"
  },
  {
    "date": "2027-07-15",
    "de": "Das Gute in uns entwickeln",
    "th": "ภาวนาปธาน",
    "en": "Cultivating the good within us"
  },
  {
    "date": "2027-07-22",
    "de": "Bewahren, was uns guttut",
    "th": "อนุรักขนาปธาน",
    "en": "Preserving what is beneficial"
  },
  {
    "date": "2027-07-29",
    "de": "Sich bemühen, ohne sich zu überfordern",
    "th": "สัมมาวายามะ มัชฌิมาปฏิปทา",
    "en": "Making an effort without overburdening ourselves"
  },
  {
    "date": "2027-08-05",
    "de": "Freude an dem finden, was wir tun",
    "th": "ฉันทะ",
    "en": "Finding joy in what we do"
  },
  {
    "date": "2027-08-12",
    "de": "Die Kraft der Ausdauer",
    "th": "วิริยะ",
    "en": "The power of perseverance"
  },
  {
    "date": "2027-08-19",
    "de": "Mit ganzem Herzen bei einer Sache sein",
    "th": "จิตตะ",
    "en": "Being wholeheartedly engaged"
  },
  {
    "date": "2027-08-26",
    "de": "Aus Erfahrungen lernen und weise handeln",
    "th": "วิมังสา",
    "en": "Learning from experience and acting wisely"
  },
  {
    "date": "2027-09-02",
    "de": "Vertrauen entwickeln, ohne blind zu glauben",
    "th": "สัทธา",
    "en": "Developing confidence without blind belief"
  },
  {
    "date": "2027-09-09",
    "de": "Innere Stärke durch beharrliches Üben",
    "th": "วิริยะ",
    "en": "Inner strength through persistent practice"
  },
  {
    "date": "2027-09-16",
    "de": "Achtsamkeit als innere Kraft",
    "th": "สติ",
    "en": "Mindfulness as an inner strength"
  },
  {
    "date": "2027-09-23",
    "de": "Einen ruhigen und gesammelten Geist entwickeln",
    "th": "สมาธิ",
    "en": "Developing a calm and collected mind"
  },
  {
    "date": "2027-09-30",
    "de": "Weisheit – die Dinge sehen, wie sie wirklich sind",
    "th": "ปัญญา",
    "en": "Wisdom: seeing things as they really are"
  },
  {
    "date": "2027-10-07",
    "de": "Achtsamkeit und die Kunst des Verstehens",
    "th": "สติ ธัมมวิจยะ",
    "en": "Mindfulness and the art of understanding"
  },
  {
    "date": "2027-10-14",
    "de": "Energie und innere Freude entwickeln",
    "th": "วิริยะ ปีติ",
    "en": "Developing energy and inner joy"
  },
  {
    "date": "2027-10-21",
    "de": "Von der inneren Ruhe zur Sammlung",
    "th": "ปัสสัทธิ สมาธิ",
    "en": "From inner calm to concentration"
  },
  {
    "date": "2027-10-28",
    "de": "Gleichmut – das innere Gleichgewicht",
    "th": "อุเบกขา",
    "en": "Equanimity: inner balance"
  },
  {
    "date": "2027-11-04",
    "de": "Großzügigkeit, ethisches Handeln und Loslassen",
    "th": "ทาน ศีล เนกขัมมะ",
    "en": "Generosity, ethical conduct and letting go"
  },
  {
    "date": "2027-11-11",
    "de": "Weisheit, Ausdauer und Geduld",
    "th": "ปัญญา วิริยะ ขันติ",
    "en": "Wisdom, perseverance and patience"
  },
  {
    "date": "2027-11-18",
    "de": "Wahrhaftigkeit und innere Entschlossenheit",
    "th": "สัจจะ อธิษฐาน",
    "en": "Truthfulness and inner resolve"
  },
  {
    "date": "2027-11-25",
    "de": "Ein Herz voller Güte und Gleichmut",
    "th": "เมตตา อุเบกขา",
    "en": "A heart full of kindness and equanimity"
  },
  {
    "date": "2027-12-02",
    "de": "Die richtigen Menschen und Lebensbedingungen finden",
    "th": "มงคลข้อ ๑–๖",
    "en": "Finding the right people and conditions in life"
  },
  {
    "date": "2027-12-09",
    "de": "Lernen, Verantwortung übernehmen und für die Familie sorgen",
    "th": "มงคลข้อ ๗–๑๔",
    "en": "Learning, taking responsibility and caring for family"
  },
  {
    "date": "2027-12-16",
    "de": "Ein gutes und sinnvolles Leben führen",
    "th": "มงคลข้อ ๑๕–๒๖",
    "en": "Living a good and meaningful life"
  },
  {
    "date": "2027-12-23",
    "de": "Weihnachtsmeditation: Frieden durch ein verständnisvolles Herz",
    "th": "มงคลข้อ ๒๗–๓๔",
    "en": "Christmas meditation: peace through an understanding heart"
  },
  {
    "date": "2027-12-30",
    "de": "Jahresrückblick: Ein Herz, das vom Leben nicht erschüttert wird",
    "th": "มงคลข้อ ๓๕–๓๘",
    "en": "Year in review: a heart unshaken by life"
  }
];

export const programmeQuarterImages = [
  "/images/programme-2027/january-march.png",
  "/images/programme-2027/april-june.png",
  "/images/programme-2027/july-september.png",
  "/images/programme-2027/october-december.png",
] as const;

export const zoomMeetingUrl = "https://shorturl.at/eqRWv";
export const onlineRegistrationUrl = "https://forms.gle/kSkK2UzT43TopeHc7";

export const programmeRoutes = { de: "/jahresprogramm", en: "/en/annual-programme", th: "/th/annual-programme" } as const;
