import { loc, type Localized } from "./i18n";

// Real guest feedback and photos. Only add a review when the guest has
// actually written it, shown as written, and only show stars with a real
// review. Never include phone numbers or contact details.
export interface GuestReview {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  // The guest's own words as written, one paragraph per entry.
  quote: string[];
  // Language the guest wrote in. English is assumed when omitted.
  lang?: "en" | "vi";
  // English version of a Vietnamese original, shown to English readers.
  translation?: string[];
  // Optional line under the name, e.g. the places they travelled.
  trip?: Localized;
  // thumbPosition is the crop used in the compact home-page card.
  photo: { src: string; alt: string; position?: string; thumbPosition?: string };
}

export interface GuestMoment {
  src: string;
  alt: string;
  caption: Localized;
  position?: string;
}

export const guestReviews: GuestReview[] = [
  {
    id: "jimmy-leo",
    name: "Jimmy & Leo",
    rating: 5,
    quote: [
      "Well what can I say but absolutely outstanding trip from HCMC, Mekong delta, to Hoi An, lantern boats, Da Nang, shame it rained but still great. Then to Hanoi, what a place. Loved it. But then the icing on the cake, Ha Long Bay cruise, magnificent, very hard to put into words.",
      "Then there were the drivers and tour guides and the accommodations. Thanks to them, with their knowledge and their efforts, we cannot thank them enough. I forgot the Vietnamese people are so inviting and helpful and friendly, always smiling. But all this would not have happened without you and Tom who put this together. Thank you, what an experience we had, and I'm sure there will be more.",
      "Word of mouth means a lot when traveling, so I will be offering your services to friends and family if they choose to go to Vietnam, which I'm sure they will at some point. Once again thank you. Vietnam, what a country!",
    ],
    trip: loc(
      "Ho Chi Minh City to Ha Long Bay",
      "Từ TP. Hồ Chí Minh đến Vịnh Hạ Long"
    ),
    photo: {
      src: "/images/guests/jimmy-leo-mekong.jpg",
      alt: "Jimmy and Leo on a rowing boat through the Mekong Delta",
      position: "50% 45%",
      thumbPosition: "64% 45%",
    },
  },
  {
    id: "tina",
    name: "Tina",
    rating: 5,
    quote: [
      "We had an amazing time in Vietnam! Kim and her team were absolutely wonderful, professional, and attentive throughout our trip. Everything was perfectly organised, and we couldn't have asked for better service. We would definitely recommend Unico Travel to our friends and look forward to travelling with them again!",
    ],
    photo: {
      src: "/images/guests/ninh-binh-boat.jpg",
      alt: "Tina's group on a rowing boat below the limestone cliffs of Ninh Binh",
      position: "45% 50%",
      thumbPosition: "42% 60%",
    },
  },
  {
    id: "savesh",
    name: "Savesh",
    rating: 5,
    quote: [
      "It was wonderful experience, everything was very well arranged, all guides were awesome. Thank you.",
    ],
    photo: {
      src: "/images/guests/family-sunset.jpg",
      alt: "Savesh's family watching the sunset over the sea",
      position: "50% 55%",
    },
  },
  {
    id: "kevin",
    name: "Kevin",
    rating: 5,
    lang: "vi",
    quote: [
      "Hi Kim, tụi tui mới về sáng sớm hôm nay. Tour rất tốt và các bạn HDV rất dễ thương và chuyên nghiệp nhất là Ngọc Quyên rất chu đáo. Cảm ơn Kim đã sắp xếp tour này. Thế nào cũng sẽ giới thiệu với bạn bè và liên lạc với Kim trong những tour du lịch sau này. Cheers!",
    ],
    translation: [
      "Hi Kim, we just got back early this morning. The tour was very good and the guides were lovely and professional, especially Ngoc Quyen, who was very thoughtful. Thank you, Kim, for arranging this tour. We will definitely recommend you to friends and get in touch with you for future trips. Cheers!",
    ],
    photo: {
      src: "/images/guests/hoi-an-lantern-boat.jpg",
      alt: "Kevin and his wife on a lantern boat on the river in Hoi An at night",
      position: "50% 45%",
      thumbPosition: "48% 50%",
    },
  },
];

// Extra photos from guests' trips, shown on the Reviews page.
export const guestMoments: GuestMoment[] = [
  {
    src: "/images/guests/jimmy-leo-airport.jpg",
    alt: "Jimmy and Leo arriving at Da Nang airport",
    caption: loc("Arriving in Da Nang", "Đến Đà Nẵng"),
    position: "50% 35%",
  },
  {
    src: "/images/guests/independence-palace.jpg",
    alt: "Guests in front of the Independence Palace in Ho Chi Minh City",
    caption: loc("Independence Palace, Ho Chi Minh City", "Dinh Độc Lập, TP. Hồ Chí Minh"),
    position: "50% 70%",
  },
  {
    src: "/images/guests/ba-na-golden-bridge.jpg",
    alt: "Family at the Golden Bridge on Ba Na Hills",
    caption: loc("The Golden Bridge, Ba Na Hills", "Cầu Vàng, Bà Nà Hills"),
    position: "50% 30%",
  },
];

export function reviewSummary() {
  const count = guestReviews.length;
  const avg = guestReviews.reduce((a, r) => a + r.rating, 0) / count;
  return { count, avg };
}

// The text to show for a review in the reader's language, plus a small note
// when it is not the guest's original wording.
export function reviewText(r: GuestReview, locale: "en" | "vi") {
  const lang = r.lang ?? "en";
  if (lang === locale) return { paragraphs: r.quote, note: "" };
  if (lang === "vi" && locale === "en" && r.translation) {
    return { paragraphs: r.translation, note: "Translated from the guest's Vietnamese message." };
  }
  return { paragraphs: r.quote, note: lang === "en" ? "Đánh giá gốc bằng tiếng Anh." : "" };
}

