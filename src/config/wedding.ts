export type FunctionThemeId = 'haldi' | 'sangeet' | 'reception';

export interface WeddingFunction {
  id: FunctionThemeId;
  number: string;
  name: string;
  hindiName: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  shortDescription: string;
  descriptionParagraphs: string[];
  dressCode: string;
  dressCodeSwatches: string[];
  suggestedAttire: string[];
  visualNote: string;
}

export const WEDDING_CONTENT = {
  couple: {
    bride: 'Dr. Akansha Patidar',
    groom: 'Dr. Trishal Patidar',
    brideShort: 'Akansha',
    groomShort: 'Trishal',
    familyName: 'The Patidar Family',
  },
  dates: {
    displayRange: '25–26 January 2027',
    tagline: 'Two days of love, traditions, celebrations and togetherness.',
    /**
     * Event start in India Standard Time (IST, UTC+05:30).
     * Haldi Ceremony begins at 12:30 PM on 25 January 2027.
     */
    countdownTargetIso: '2027-01-25T12:30:00+05:30',
    /**
     * Event end timestamp (Reception & Varmala evening, 26 January 2027).
     * Used to switch countdown from "in progress" to "celebrated".
     */
    eventEndIso: '2027-01-26T23:59:59+05:30',
  },
  calendar: {
    title: "Akansha & Trishal's Wedding",
    /** Inclusive local start date (YYYY-MM-DD) */
    startDate: '20270125',
    /** Exclusive end date for all-day 2-day event covering 25 & 26 January 2027 */
    endDateExclusive: '20270127',
    location: 'Manglam Resort & Restaurant',
    description:
      'Join the Patidar Family in celebrating the wedding of Dr. Akansha Patidar & Dr. Trishal Patidar.\n\n' +
      '25 January 2027: Haldi Ceremony (12:30 PM) | Sangeet (7:00 PM)\n' +
      '26 January 2027: Reception & Varmala (7:00 PM onwards)\n\n' +
      'Venue: Manglam Resort & Restaurant\n' +
      'Directions: https://maps.app.goo.gl/ZCnL67U4FAkLAuoq9?g_st=ic',
    uid: 'akansha-trishal-wedding-2027@patidar-family',
    filename: 'akansha-trishal-wedding.ics',
  },
  opening: {
    invocation: '॥ श्री गणेशाय नमः ॥',
    shlokaLines: [
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
      'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    ],
    meaning:
      'O Lord Ganesha, with your magnificent form and brilliance equal to millions of suns, bless us and remove all obstacles from our endeavours.',
    buttonLabel: 'OPEN WEDDING INVITATION',
  },
  invitation: {
    heading: 'A Celebration of Love & Togetherness',
    blessingLine:
      'With the divine blessings of Lord Ganesha, Amarwas Balaji and our beloved elders,',
    welcomeLine:
      'The Patidar Family warmly welcomes you and your family to join us in celebrating the wedding of',
    connector: 'With',
    primaryCta: 'VIEW CELEBRATIONS',
    secondaryCta: 'ADD TO CALENDAR',
  },
  celebrations: {
    heading: 'The Wedding Celebrations',
    intro:
      'Three beautiful occasions, countless memories and a celebration filled with love, laughter and togetherness.',
    subIntro: 'Join us as we celebrate every moment together!',
    functions: [
      {
        id: 'haldi',
        number: '01',
        name: 'Haldi Ceremony',
        hindiName: 'हल्दी समारोह',
        date: '25 January 2027',
        day: 'Monday',
        time: '12:30 PM',
        venue: 'Manglam Resort & Restaurant',
        shortDescription:
          'A splash of sunshine, laughter and love — a vibrant daytime celebration filled with cheerful moments and blessings.',
        descriptionParagraphs: [
          'A splash of sunshine, laughter and love!',
          'Join us for a vibrant Haldi celebration filled with cheerful moments, blessings and beautiful memories.',
        ],
        dressCode: 'Yellow & Pink',
        dressCodeSwatches: ['#E2B23B', '#E8A8B3', '#F5D67D'],
        suggestedAttire: [
          'Yellow, pastel pink or a combination of both.',
          'Floral accessories and light festive outfits.',
        ],
        visualNote:
          'Yellow and pink floral details, marigold decorations and traditional Haldi elements.',
      },
      {
        id: 'sangeet',
        number: '02',
        name: 'Sangeet',
        hindiName: 'संगीत',
        date: '25 January 2027',
        day: 'Monday',
        time: '7:00 PM',
        venue: 'Manglam Resort & Restaurant',
        shortDescription:
          'An evening of music, dance, glamour and endless celebration — get ready to make the night unforgettable.',
        descriptionParagraphs: [
          'An evening of music, dance, glamour and endless celebration!',
          'Get ready to dance, enjoy the performances and make the night unforgettable.',
        ],
        dressCode: 'Glamorous & Shimmery',
        dressCodeSwatches: ['#C5A36A', '#2B1D36', '#E8D5B0'],
        suggestedAttire: [
          'Men: Blazers, stylish Indo-western outfits or party wear.',
          'Women: Shimmer sarees, sequinned lehengas, gowns or glamorous party wear.',
          'Think sparkle, shine and festive elegance!',
        ],
        visualNote:
          'Elegant evening lighting, subtle sparkle and warm golden lights.',
      },
      {
        id: 'reception',
        number: '03',
        name: 'Reception & Varmala',
        hindiName: 'रिसेप्शन एवं वरमाला',
        date: '26 January 2027',
        day: 'Tuesday',
        time: '7:00 PM onwards',
        venue: 'Manglam Resort & Restaurant',
        shortDescription:
          'Witness the special moment of Varmala as two families come together to celebrate this joyous occasion.',
        descriptionParagraphs: [
          'With the blessings of our elders and the love of our families, join us as Akansha and Trishal begin their beautiful journey together.',
          'Witness the special moment of Varmala as two families come together to celebrate this joyous occasion.',
        ],
        dressCode: 'Traditional & Western Formal',
        dressCodeSwatches: ['#421925', '#C5A36A', '#F2E6D2'],
        suggestedAttire: [
          'Men: Traditional sherwani, suit or formal Indo-western attire.',
          'Women: Saree, elegant lehenga or gown.',
        ],
        visualNote:
          'Elegant wedding stage, floral arrangements and warm golden lighting.',
      },
    ] satisfies WeddingFunction[],
  },
  gallery: {
    heading: 'A Glimpse of Us',
    lead: 'Every picture tells a story, and every moment brings us closer to forever.',
    sub: 'A few beautiful memories of Akansha & Trishal.',
  },
  venue: {
    heading: 'The Celebration Venue',
    description:
      'We would be delighted to have you celebrate these special moments with us.',
    name: 'Manglam Resort & Restaurant',
    note: 'All wedding celebrations will take place at this venue.',
    directionsLabel: 'GET DIRECTIONS',
    directionsUrl: 'https://maps.app.goo.gl/ZCnL67U4FAkLAuoq9?g_st=ic',
    calendarLabel: 'ADD WEDDING TO CALENDAR',
  },
  blessings: {
    heading: 'With the Blessings of Our Beloved Elders',
    couples: [
      {
        first: 'Late Mr. Bhawarlal Patidar',
        second: 'Late Mrs. Anokhidevi Patidar',
      },
      {
        first: 'Mr. Babulal Patidar',
        second: 'Late Mrs. Vidyavati Patidar',
      },
    ],
  },
  families: {
    heading: 'A Union of Two Families',
    intro:
      'With immense joy and happiness, the Patidar Family invites you to be a part of this beautiful celebration.',
    subIntro:
      'Your presence and blessings will make this occasion even more memorable.',
    brideFamily: {
      label: "Bride's Family",
      parents: ['Mr. Rakesh Patidar', 'Mrs. Rekha Patidar'],
      relation: 'Parents of Dr. Akansha Patidar',
    },
    groomFamily: {
      label: "Groom's Family",
      parents: ['Mr. Sanjay Patidar', 'Mrs. Renuka Patidar'],
      relation: 'Parents of Dr. Trishal Patidar',
    },
  },
  thankYou: {
    heading: 'Your Presence Will Make Our Celebration Complete',
    lines: [
      'As we begin this beautiful new chapter, we would be honoured to have you by our side.',
      'Thank you for being a part of our happiness.',
      'We look forward to celebrating with you!',
    ],
    signOff: 'With love,',
    family: 'The Patidar Family',
    backToTopLabel: 'BACK TO TOP',
  },
} as const;
