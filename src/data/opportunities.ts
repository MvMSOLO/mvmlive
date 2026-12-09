import type { Opportunity } from "./types";

/**
 * Curated records. Every excerpt below was copied verbatim from the cited page on CHECKED.
 * Do not add a record without an official source; do not edit excerpts to "improve" them.
 */
const CHECKED = "2026-12-08";

const EMBASSY_FLEX = {
  sourceTitle: "Future Leaders Exchange Program (FLEX) – U.S. Embassy in Uzbekistan",
  sourceUrl: "https://uz.usembassy.gov/flex/",
  sourceType: "official" as const,
  checkedAt: CHECKED,
};
const AC_UZ_FLEX = {
  sourceTitle: "Future Leaders Exchange Program (FLEX) — American Councils Uzbekistan",
  sourceUrl: "https://uzbekistan.americancouncils.org/flex-en",
  sourceType: "official" as const,
  checkedAt: CHECKED,
};
const JLI = {
  sourceTitle: "Essay Competition – John Locke Institute",
  sourceUrl: "https://www.johnlockeinstitute.com/essay-competition",
  sourceType: "official" as const,
  checkedAt: CHECKED,
};

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "flex-uzbekistan",
    title: "FLEX — Future Leaders Exchange",
    organizer: "U.S. Department of State · American Councils",
    type: "exchange",
    officialUrl: "https://uzbekistan.americancouncils.org/flex-en",
    applicationUrl: "https://ais.americancouncils.org/flex",
    sourceTitle: EMBASSY_FLEX.sourceTitle,
    verification: "verified",
    checkedAt: CHECKED,
    cycle: {
      label: {
        uz: "2026–2027 dasturi (oxirgi e'lon qilingan tanlov)",
        en: "2026–2027 programme (last announced competition)",
        ru: "Программа 2026–2027 (последний объявленный конкурс)",
      },
      deadline: "2025-09-16",
      deadlineTimezoneStated: false,
      status: "closed",
      evidenceIds: ["flex-deadline", "flex-monitor"],
    },
    cost: {
      status: "free",
      evidenceIds: ["flex-cost"],
      note: {
        uz: "Rasmiy sahifada tanlov bepul ekani aytilgan.",
        en: "The official page states the competition is open at no cost.",
        ru: "На официальной странице указано, что участие бесплатное.",
      },
    },
    countrySummary: {
      uz: "Faqat O'zbekiston fuqarolari",
      en: "Citizens of Uzbekistan only",
      ru: "Только граждане Узбекистана",
    },
    ageGradeSummary: {
      uz: "2026–27: 2009-yil 15-iyul – 2010-yil 31-dekabr oralig'ida tug'ilgan; 9–10-sinf yoki litsey/kollej 1-kurs",
      en: "2026–27: born 15 Jul 2009 – 31 Dec 2010; grade 9–10 or 1st year of lyceum/college",
      ru: "2026–27: рождённые 15.07.2009 – 31.12.2010; 9–10 класс или 1 курс лицея/колледжа",
    },
    criteria: [
      { field: "country", rule: { field: "country", allowed: ["UZ"] }, evidenceId: "flex-citizen" },
      {
        field: "age",
        rule: { field: "age", minAge: 14, maxAgeExclusive: 17, dateBased: true },
        evidenceId: "flex-born",
        ambiguity: {
          uz: "Qoida tug'ilgan sana oralig'i bilan berilgan; yosh taxminiy hisoblangan (2025-yil sentabr holatiga 14–16 yosh).",
          en: "The rule is a birth-date range; the age range is our approximation (about 14–16 at September 2025).",
          ru: "Правило задано диапазоном дат рождения; возраст — наша оценка (около 14–16 лет на сентябрь 2025).",
        },
      },
      {
        field: "stage",
        rule: { field: "stage", allowed: ["grade9", "grade10", "lyceum1"] },
        evidenceId: "flex-grade",
      },
      {
        field: "participation",
        rule: null,
        ambiguity: {
          uz: "Manbada jamoa bo'lib ariza berish haqida hech narsa aytilmagan.",
          en: "The source says nothing about team applications.",
          ru: "В источнике ничего не сказано о командных заявках.",
        },
      },
      { field: "language", rule: { field: "language", anyOf: ["en"] }, evidenceId: "flex-english" },
    ],
    evidence: [
      {
        id: "flex-citizen",
        field: "country",
        excerpt:
          "Be a citizen of Uzbekistan and able to receive an international passport in Uzbekistan",
        ...EMBASSY_FLEX,
      },
      {
        id: "flex-born",
        field: "age",
        excerpt: "Be born between July 15, 2009 – December 31, 2010",
        ...EMBASSY_FLEX,
      },
      {
        id: "flex-grade",
        field: "stage",
        excerpt:
          "Be enrolled in a secondary school in the 9th or 10th grade, or in the 1st year of a lyceum or college at the time of application",
        ...EMBASSY_FLEX,
      },
      {
        id: "flex-english",
        field: "language",
        excerpt:
          "Have previously studied English and demonstrate English language ability at the time of registration",
        ...EMBASSY_FLEX,
      },
      {
        id: "flex-cost",
        field: "cost",
        excerpt:
          "The scholarship is merit-based and open, at no cost, to applicants who meet the requirements below.",
        ...EMBASSY_FLEX,
      },
      {
        id: "flex-deadline",
        field: "deadline",
        excerpt: "Application deadline: September 16, 2025.",
        ...EMBASSY_FLEX,
        note: {
          uz: "Vaqt mintaqasi ko'rsatilmagan.",
          en: "No time zone is stated.",
          ru: "Часовой пояс не указан.",
        },
      },
      {
        id: "flex-monitor",
        field: "cycle",
        excerpt:
          "Monitor FLEX Uzbekistan's social media for program announcements, including current eligibility requirements and dates.",
        ...AC_UZ_FLEX,
      },
    ],
    notes: {
      uz: "Rasmiy talablarga, shuningdek, \"good\" yoki undan yuqori o'zlashtirish va AQSh vizasi talablariga javob berish kiradi — ATLAS bularni so'ramaydi va tekshirmaydi.",
      en: "Official requirements also include academic standing of “good” or better and meeting U.S. visa requirements — ATLAS does not ask about or check these.",
      ru: "Официальные требования также включают успеваемость «good» и выше и соответствие визовым требованиям США — ATLAS их не спрашивает и не проверяет.",
    },
    checklist: [
      {
        id: "next-cycle",
        label: {
          uz: "Keyingi tanlov sanalarini American Councils Uzbekistan rasmiy sahifasida tekshirdim",
          en: "Checked next-cycle dates on the official American Councils Uzbekistan page",
          ru: "Проверил(а) даты следующего конкурса на официальной странице American Councils Uzbekistan",
        },
      },
      {
        id: "guardian",
        label: {
          uz: "Ota-onam yoki vasiyim bilan dasturni muhokama qildim",
          en: "Discussed the programme with a parent or guardian",
          ru: "Обсудил(а) программу с родителем или опекуном",
        },
      },
      {
        id: "passport",
        label: {
          uz: "Xalqaro pasport olish imkoniyatini oilam bilan aniqladim",
          en: "Confirmed with my family that I can get an international passport",
          ru: "Уточнил(а) с семьёй возможность получить загранпаспорт",
        },
      },
      {
        id: "english",
        label: {
          uz: "Ingliz tili testiga tayyorgarlik rejasini tuzdim",
          en: "Made a study plan for the English test",
          ru: "Составил(а) план подготовки к тесту по английскому",
        },
      },
      {
        id: "essays",
        label: {
          uz: "1-bosqichdagi uchta esse savoliga javob tayyorlashni boshladim",
          en: "Started preparing for the three Round 1 essay questions",
          ru: "Начал(а) готовиться к трём эссе первого тура",
        },
      },
    ],
  },
  {
    id: "john-locke-essay",
    title: "John Locke Institute Global Essay Prize",
    organizer: "John Locke Institute",
    type: "competition",
    officialUrl: "https://www.johnlockeinstitute.com/essay-competition",
    sourceTitle: JLI.sourceTitle,
    verification: "verified",
    checkedAt: CHECKED,
    cycle: {
      label: {
        uz: "2026 tanlovi (2027 sanalari e'lon qilinmagan)",
        en: "2026 competition (2027 dates not announced)",
        ru: "Конкурс 2026 (даты 2027 не объявлены)",
      },
      deadline: "2026-05-31T23:59:00Z",
      deadlineTimezoneStated: true,
      status: "closed",
      evidenceIds: ["jli-deadline"],
    },
    cost: {
      status: "mixed",
      evidenceIds: ["jli-free", "jli-late-fee", "jli-dinner"],
      note: {
        uz: "Ishtirok bepul; kech ro'yxatdan o'tish 10 $ va Londondagi tadbir pullik, lekin majburiy emas.",
        en: "Entry is free; late registration costs $10 and the optional London event is not free.",
        ru: "Участие бесплатное; поздняя регистрация — $10, необязательное мероприятие в Лондоне платное.",
      },
    },
    countrySummary: { uz: "Istalgan davlat", en: "Any country", ru: "Любая страна" },
    ageGradeSummary: {
      uz: "2026: topshirish muddatida (31-may) 19 yoshdan kichik; sinf talabi yo'q",
      en: "2026: under 19 on the submission deadline (31 May); no grade rule",
      ru: "2026: младше 19 лет на дату подачи (31 мая); требований к классу нет",
    },
    criteria: [
      { field: "country", rule: { field: "country", allowed: "any" }, evidenceId: "jli-country" },
      {
        field: "age",
        rule: { field: "age", maxAgeExclusive: 19, dateBased: true },
        evidenceId: "jli-age",
      },
      {
        field: "participation",
        rule: { field: "participation", allowed: ["individual"] },
        evidenceId: "jli-individual",
      },
      { field: "language", rule: { field: "language", anyOf: ["en"] }, evidenceId: "jli-english" },
    ],
    evidence: [
      {
        id: "jli-country",
        field: "country",
        excerpt:
          "Entry to the John Locke Institute Essay Competition 2026 is open to students from any country.",
        ...JLI,
      },
      {
        id: "jli-age",
        field: "age",
        excerpt:
          "You must be under 19 years old as of the regular submission deadline (31 May, 2026). If you turn 19 on 1 June 2026 or later, you are eligible to compete.",
        ...JLI,
      },
      {
        id: "jli-individual",
        field: "participation",
        excerpt: "No. Each submitted essay must be entirely the work of a single individual.",
        ...JLI,
      },
      {
        id: "jli-english",
        field: "language",
        excerpt: "No. Only essays written in English will be considered.",
        ...JLI,
      },
      { id: "jli-free", field: "cost", excerpt: "Entry is free.", ...JLI },
      {
        id: "jli-late-fee",
        field: "cost",
        excerpt: "Late registration deadline ($10): 30 April, 2026, 23:59 GMT.",
        ...JLI,
      },
      {
        id: "jli-dinner",
        field: "cost",
        excerpt:
          "Unlike the competition itself, the academic conference and awards dinner are not free. Please be aware that nobody is required to attend either the academic conference or the prize ceremony.",
        ...JLI,
      },
      {
        id: "jli-deadline",
        field: "deadline",
        excerpt: "Submission deadline: 31 May, 2026, 23:59 GMT",
        ...JLI,
      },
      {
        id: "jli-closed",
        field: "cycle",
        excerpt: "Registration for the 2026 Global Essay Prize is now closed.",
        ...JLI,
      },
      {
        id: "jli-open",
        field: "cycle",
        excerpt: "Registration for the 2026 Global Essay Prize is now open.",
        ...JLI,
      },
    ],
    sourceConflict: {
      note: {
        uz: 'Bitta sahifada ro\'yxatdan o\'tish ham "yopilgan", ham "ochiq" deb yozilgan.',
        en: "The same page says registration is both “now closed” and “now open”.",
        ru: "На одной странице регистрация указана и как «закрыта», и как «открыта».",
      },
      evidenceIds: ["jli-closed", "jli-open"],
    },
    notes: {
      uz: "18 yoshgacha bo'lgan ishtirokchilar uchun ota-ona yoki vasiy roziligi talab qilinadi.",
      en: "Parent or guardian consent is required for participants under 18.",
      ru: "Для участников младше 18 лет требуется согласие родителя или опекуна.",
    },
    checklist: [
      {
        id: "dates",
        label: {
          uz: "2027 sanalarini rasmiy saytda tekshirdim",
          en: "Checked 2027 dates on the official site",
          ru: "Проверил(а) даты 2027 на официальном сайте",
        },
      },
      {
        id: "consent",
        label: {
          uz: "Ota-onam yoki vasiyimdan rozilik haqida gaplashdim",
          en: "Talked with a parent or guardian about consent",
          ru: "Обсудил(а) согласие с родителем или опекуном",
        },
      },
      {
        id: "question",
        label: {
          uz: "Bitta yo'nalish va bitta savolni tanladim",
          en: "Chose one category and one question",
          ru: "Выбрал(а) одну категорию и один вопрос",
        },
      },
      {
        id: "limit",
        label: {
          uz: "Esse 2000 so'zdan oshmasligini tekshirdim",
          en: "Checked my essay stays within 2,000 words",
          ru: "Проверил(а), что эссе не длиннее 2000 слов",
        },
      },
      {
        id: "fees",
        label: {
          uz: "Har qanday to'lovni vasiyim bilan rasmiy sahifa orqali aniqladim",
          en: "Checked any fee with my guardian on the official page",
          ru: "Уточнил(а) любые платежи с опекуном на официальной странице",
        },
      },
    ],
  },
];
