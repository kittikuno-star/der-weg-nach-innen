import { templeLocations, type TempleLocationSlug } from "@/data/templeLocations";
import { getBerlinDateValue } from "@/lib/berlinDate";

export type BuddhistEventCategory =
  | "monthly"
  | "buddhist-holiday"
  | "teacher-day"
  | "temple-festival";

export type BuddhistEventDate = {
  value: string;
  label: string;
};

export type BuddhistEventProgramItem = {
  time: string;
  items: string[];
};

export type BuddhistEvent = {
  id: string;
  title: string;
  thaiTitle?: string;
  category: BuddhistEventCategory;
  description: string;
  dates: BuddhistEventDate[];
  templeSlugs: string[];
  organizerTempleSlug?: TempleLocationSlug;
  venueId?: string;
  contactEmail?: string;
  contactPerson?: string;
  program?: BuddhistEventProgramItem[];
  participationOptions?: string[];
  registrationOpen?: boolean;
  registrationUrl?: string;
  detailsUrl?: string;
};

export const allTempleSlugs = Object.keys(templeLocations);

/** First Sunday of the current month and of the following eleven months. */
export function getFirstSundays(now = new Date()): BuddhistEventDate[] {
  const [year, month] = getBerlinDateValue(now).split("-").map(Number);
  const format = new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return Array.from({ length: 12 }, (_, offset) => {
    const date = new Date(Date.UTC(year, month - 1 + offset, 1));
    date.setUTCDate(1 + ((7 - date.getUTCDay()) % 7));
    return { value: date.toISOString().slice(0, 10), label: format.format(date) };
  });
}

export const buddhistEvents: BuddhistEvent[] = [
  {
    id: "stuttgart-buddhistische-andacht",
    title: "Buddhistische Andacht",
    category: "monthly",
    description:
      "Gedenkzeremonie für Verstorbene · Meditation · Gedenken · gute Taten",
    dates: [
      { value: "2026-12-13", label: "Sonntag, 13. Dezember 2026" },
      { value: "2027-01-10", label: "Sonntag, 10. Januar 2027" },
      { value: "2027-02-14", label: "Sonntag, 14. Februar 2027" },
      { value: "2027-03-14", label: "Sonntag, 14. März 2027" },
      { value: "2027-04-11", label: "Sonntag, 11. April 2027" },
      { value: "2027-05-09", label: "Sonntag, 9. Mai 2027" },
      { value: "2027-06-13", label: "Sonntag, 13. Juni 2027" },
      { value: "2027-07-11", label: "Sonntag, 11. Juli 2027" },
      { value: "2027-08-08", label: "Sonntag, 8. August 2027" },
      { value: "2027-09-12", label: "Sonntag, 12. September 2027" },
      { value: "2027-12-12", label: "Sonntag, 12. Dezember 2027" },
    ],
    templeSlugs: ["heilbronn"],
    organizerTempleSlug: "heilbronn",
    venueId: "stuttgart-vij",
    contactEmail: "info@derwegnachinnen.de",
    contactPerson: "Phra Kittikuno",
    program: [
      {
        time: "10:00 Uhr",
        items: [
          "Buddhistische Andacht und Gedenkzeremonie",
          "Geführte Meditation",
          "Verehrung der Drei Juwelen",
          "Annahme der buddhistischen Verhaltensregeln",
          "Pāli-Übergabetext und Darbringung gemeinsamer Gaben",
          "Namentliches Gedenken an die Verstorbenen",
          "Widmung des Verdienstes und Segenswünsche",
          "Takbat: Gabe von Trockenlebensmitteln an die Mönche",
        ],
      },
      {
        time: "11:30 Uhr",
        items: ["Gemeinsames Essen"],
      },
    ],
  },
  {
    id: "bucha-khao-phra",
    title: "Bucha Khao Phra",
    thaiTitle: "วันบูชาข้าวพระ",
    category: "monthly",
    description:
      "Am ersten Sonntag des Monats kommen Menschen in Dhammakaya-Tempeln und Meditationszentren weltweit zur zeitgleichen Meditation zusammen. Im Mittelpunkt stehen die Verehrung von Buddha, Dhamma und Sangha, die gemeinsame Meditation und das symbolische Darbringen sorgfältig vorbereiteter Speisen und Blumen.",
    dates: getFirstSundays(),
    templeSlugs: allTempleSlugs,
    participationOptions: [
      "Weltweite Meditation – Sommerzeit 04:30 Uhr / Winterzeit 03:30 Uhr",
      "Vormittagszeremonie um 10:00 Uhr und gemeinsames Mittagessen",
      "Gesamtes Programm",
    ],
    registrationOpen: true,
  },
  {
    id: "khun-yai-gedenktag",
    title: "Gedenktag von Khun Yai Achan Chandra Khonnokyoong",
    thaiTitle: "วันคล้ายวันเกิดคุณยายอาจารย์มหารัตนอุบาสิกาจันทร์ ขนนกยูง",
    category: "teacher-day",
    description:
      "Ein Tag des dankbaren Erinnerns an Khun Yai Achan Chandra Khonnokyoong, die Gründerin von Wat Phra Dhammakaya und eine bedeutende Lehrerin der Dhammakaya-Tradition.",
    dates: [{ value: "2026-01-19", label: "Montag, 19. Januar 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "maha-pujaniya-achariya",
    title: "Tag der großen Dhammakaya-Meister",
    thaiTitle: "วันมหาปูชนียาจารย์",
    category: "teacher-day",
    description:
      "An diesem Tag wird der großen Meister gedacht, durch deren Lehre und Wirken die Dhammakaya-Tradition weitergegeben wurde.",
    dates: [{ value: "2026-02-03", label: "Dienstag, 3. Februar 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "makha-puja",
    title: "Makha-Puja",
    thaiTitle: "วันมาฆบูชา",
    category: "buddhist-holiday",
    description:
      "Makha-Puja erinnert an die spontane Zusammenkunft von 1.250 erleuchteten Mönchen beim Buddha. Der Feiertag lädt zu Meditation, Rezitation, guten Taten und bewusster Lebensführung ein.",
    dates: [{ value: "2026-03-03", label: "Dienstag, 3. März 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "songkran",
    title: "Songkran-Fest",
    thaiTitle: "งานบุญวันสงกรานต์",
    category: "temple-festival",
    description:
      "Das traditionelle thailändische Neujahrsfest verbindet buddhistische Praxis, Dankbarkeit gegenüber älteren Menschen und gemeinschaftliche Begegnung im Tempel.",
    dates: [{ value: "2026-04-19", label: "Sonntag, 19. April 2026" }],
    templeSlugs: ["bavaria"],
  },
  {
    id: "dhammajayo-day",
    title: "Ehrentag von Luang Por Dhammajayo",
    thaiTitle: "วันคล้ายวันเกิดพระเดชพระคุณหลวงพ่อธัมมชโย",
    category: "teacher-day",
    description:
      "Ein Tag der Dankbarkeit für die Lehre und das langjährige Wirken von Luang Por Dhammajayo für Meditation, Dhamma und die Verbreitung buddhistischer Werte.",
    dates: [{ value: "2026-04-22", label: "Mittwoch, 22. April 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "vesak",
    title: "Visakha-Puja (Vesak)",
    thaiTitle: "วันวิสาขบูชา",
    category: "buddhist-holiday",
    description:
      "Vesak erinnert an Geburt, Erwachen und Parinibbana des Buddha. Der bedeutende buddhistische Feiertag wird mit Meditation, Rezitation und verdienstvollen Handlungen begangen.",
    dates: [{ value: "2026-05-31", label: "Sonntag, 31. Mai 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "asalha-puja",
    title: "Asalha-Puja",
    thaiTitle: "วันอาสาฬหบูชา",
    category: "buddhist-holiday",
    description:
      "Asalha-Puja erinnert an die erste Lehrrede des Buddha und die Entstehung der buddhistischen Gemeinschaft. Im Mittelpunkt stehen Dhamma, Meditation und Rezitation.",
    dates: [{ value: "2026-07-29", label: "Mittwoch, 29. Juli 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "buddhist-lent",
    title: "Beginn der buddhistischen Regenzeit",
    thaiTitle: "วันเข้าพรรษา",
    category: "buddhist-holiday",
    description:
      "Mit dem Beginn der Regenzeit beginnt für die Mönchsgemeinschaft eine dreimonatige Zeit vertiefter Praxis. Viele Laien nehmen sich in dieser Zeit ebenfalls besondere heilsame Vorsätze vor.",
    dates: [{ value: "2026-07-30", label: "Donnerstag, 30. Juli 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "dhammachai-day",
    title: "Dhammachai-Tag",
    thaiTitle: "วันธรรมชัย",
    category: "teacher-day",
    description:
      "Der Dhammachai-Tag erinnert an einen wichtigen Abschnitt im Wirken von Luang Por Dhammajayo und lädt zur gemeinsamen Meditation und zum Studium des Dhamma ein.",
    dates: [{ value: "2026-08-27", label: "Donnerstag, 27. August 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "khun-yai-passing",
    title: "Gedenktag des Verlassens des Körpers von Khun Yai Achan",
    thaiTitle: "วันคล้ายวันละสังขารคุณยายอาจารย์ฯ",
    category: "teacher-day",
    description:
      "Die Gemeinschaft erinnert sich in Dankbarkeit an das Leben, die Meditationserfahrung und das vorbildliche Wirken von Khun Yai Achan Chandra Khonnokyoong.",
    dates: [{ value: "2026-09-10", label: "Donnerstag, 10. September 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "europe-mudita",
    title: "Europäische Ehrungszeremonie",
    thaiTitle:
      "พิธีมุทิตาสักการะพระมหาเถระ พระเถระ เจ้าหน้าที่ วัดพระธรรมกายภาคพื้นทวีปยุโรป",
    category: "temple-festival",
    description:
      "Eine gemeinsame Ehrungszeremonie für hochrangige Mönche, Mönche und Mitarbeitende der Dhammakaya-Tempel in Europa.",
    dates: [{ value: "2026-09-19", label: "19. bis 20. September 2026" }],
    templeSlugs: ["bavaria"],
  },
  {
    id: "teacher-vijja-dhammakaya",
    title: "Tag des Lehrers, der Vijja Dhammakaya wiederentdeckte",
    thaiTitle: "วันครูผู้ค้นพบวิชชาธรรมกาย",
    category: "teacher-day",
    description:
      "Dieser Gedenktag ehrt Luang Pu Sodh Candasaro und die Wiederentdeckung von Vijja Dhammakaya. Die gemeinsame Praxis steht im Mittelpunkt.",
    dates: [{ value: "2026-09-26", label: "Samstag, 26. September 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "luang-pu-birthday",
    title: "Geburtstag von Luang Pu Sodh Candasaro",
    thaiTitle: "วันคล้ายวันเกิดพระเดชพระคุณหลวงปู่",
    category: "teacher-day",
    description:
      "Ein Gedenktag zu Ehren von Luang Pu Sodh Candasaro, dem Wiederentdecker von Vijja Dhammakaya.",
    dates: [{ value: "2026-10-10", label: "Samstag, 10. Oktober 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "end-buddhist-lent",
    title: "Ende der buddhistischen Regenzeit",
    thaiTitle: "วันออกพรรษา",
    category: "buddhist-holiday",
    description:
      "Das Ende der dreimonatigen Regenzeit ist ein Anlass für gemeinsame Praxis, Rückblick und die Fortsetzung heilsamer Vorsätze im Alltag.",
    dates: [{ value: "2026-10-26", label: "Montag, 26. Oktober 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "kathina-dhammakaya",
    title: "Kathinazeremonie von Wat Phra Dhammakaya",
    thaiTitle: "พิธีทอดกฐินวัดพระธรรมกาย",
    category: "buddhist-holiday",
    description:
      "Nach dem Ende der Regenzeit werden der Mönchsgemeinschaft in einer gemeinschaftlichen Zeremonie Kathina-Roben und weitere notwendige Dinge dargebracht.",
    dates: [],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "kathina-local",
    title: "Rückblick: Kathinafest 2026 in Bavaria",
    thaiTitle: "พิธีทอดกฐิน",
    category: "temple-festival",
    description:
      "Das Kathinafest findet einmal im Jahr nach dem Ende der Regenzeitklausur statt. Das Kathinafest in Bavaria fand am 8. November 2026 statt. Eine Anmeldung ist nicht mehr möglich.",
    dates: [
      {
        value: "2026-11-08",
        label: "Sonntag, 8. November 2026 · Beginn 9:30 Uhr",
      },
    ],
    templeSlugs: ["bavaria"],
    registrationOpen: false,
    detailsUrl: "https://watbavaria.de/?p=168",
  },
  {
    id: "loy-krathong",
    title: "Loy Krathong",
    thaiTitle: "วันลอยกระทง",
    category: "temple-festival",
    description:
      "Loy Krathong ist ein thailändisches Kulturfest, das Dankbarkeit, Loslassen und gemeinschaftliche Begegnung miteinander verbindet.",
    dates: [{ value: "2026-11-24", label: "Dienstag, 24. November 2026" }],
    templeSlugs: ["bavaria"],
  },
  {
    id: "dattajivo-day",
    title: "Ehrentag von Luang Por Dattajivo",
    thaiTitle: "วันอายุวัฒนมงคลหลวงพ่อทัตตชีโว",
    category: "teacher-day",
    description:
      "Ein Tag der Dankbarkeit für die Lehre und das langjährige Wirken von Luang Por Dattajivo.",
    dates: [{ value: "2026-12-21", label: "Montag, 21. Dezember 2026" }],
    templeSlugs: allTempleSlugs,
  },
  {
    id: "new-years-eve",
    title: "Jahresabschluss und Rezitation zum Jahreswechsel",
    thaiTitle: "วันสิ้นปี / สวดมนต์ข้ามปี",
    category: "buddhist-holiday",
    description:
      "Wir schließen das Jahr bewusst mit gemeinsamer Meditation und Rezitation ab und begrüßen das neue Jahr mit einem ruhigen, heilsamen Geist.",
    dates: [{ value: "2026-12-31", label: "Donnerstag, 31. Dezember 2026" }],
    templeSlugs: allTempleSlugs,
  },
];

export function getBuddhistEvent(id?: string) {
  return buddhistEvents.find((event) => event.id === id);
}

export function getBuddhistEventsByTemple(templeSlug: string) {
  return buddhistEvents.filter((event) => event.templeSlugs.includes(templeSlug));
}

export function getUpcomingBuddhistEventDates(
  event: BuddhistEvent,
  now = new Date(),
) {
  const today = getBerlinDateValue(now);
  return event.dates.filter((date) => date.value >= today);
}

export function getPastBuddhistEventDates(
  event: BuddhistEvent,
  now = new Date(),
) {
  const today = getBerlinDateValue(now);
  return event.dates.filter((date) => date.value < today);
}

/** All dates are over. Events without any date yet ("Termin folgt") are not past. */
export function isBuddhistEventPast(event: BuddhistEvent, now = new Date()) {
  return (
    event.dates.length > 0 &&
    getUpcomingBuddhistEventDates(event, now).length === 0
  );
}

export function getPastBuddhistEvents(now = new Date()) {
  const lastDate = (event: BuddhistEvent) =>
    event.dates[event.dates.length - 1].value;

  return buddhistEvents
    .filter((event) => isBuddhistEventPast(event, now))
    .sort((a, b) => lastDate(b).localeCompare(lastDate(a)));
}
