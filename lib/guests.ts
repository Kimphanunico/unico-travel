import { loc, type Localized } from "./i18n";

// Real guest feedback and photos. Only add a quote here when the guest has
// actually written it, and only show a star rating alongside a real review.
export interface GuestReview {
  names: string;
  rating: 1 | 2 | 3 | 4 | 5;
  // The guest's own words, shown as written (English original).
  quote: string[];
  route: Localized;
  photos: { src: string; alt: string }[];
}

export interface GuestMoment {
  src: string;
  alt: string;
  caption: Localized;
  position?: string; // CSS object-position for the crop
}

export const featuredReview: GuestReview = {
  names: "Jimmy & Leo",
  rating: 5,
  quote: [
    "Well what can I say but absolutely outstanding trip from HCMC, Mekong delta, to Hoi An, lantern boats, Da Nang, shame it rained but still great. Then to Hanoi, what a place. Loved it. But then the icing on the cake, Ha Long Bay cruise, magnificent, very hard to put into words.",
    "Then there were the drivers and tour guides and the accommodations. Thanks to them, with their knowledge and their efforts, we cannot thank them enough. I forgot the Vietnamese people are so inviting and helpful and friendly, always smiling. But all this would not have happened without you and Tom who put this together. Thank you, what an experience we had, and I'm sure there will be more.",
    "Word of mouth means a lot when traveling, so I will be offering your services to friends and family if they choose to go to Vietnam, which I'm sure they will at some point. Once again thank you. Vietnam, what a country!",
  ],
  route: loc(
    "Ho Chi Minh City · Mekong Delta · Hoi An · Da Nang · Hanoi · Ha Long Bay",
    "TP. Hồ Chí Minh · Đồng bằng sông Cửu Long · Hội An · Đà Nẵng · Hà Nội · Vịnh Hạ Long"
  ),
  photos: [
    { src: "/images/guests/jimmy-leo-mekong.jpg", alt: "Jimmy and Leo on a rowing boat through the Mekong Delta" },
    { src: "/images/guests/jimmy-leo-airport.jpg", alt: "Jimmy and Leo arriving at Da Nang airport" },
  ],
};

// Short messages guests sent us, shown exactly as written. No phone numbers.
export interface GuestNote {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
}

export const guestNotes: GuestNote[] = [
  {
    name: "Savesh",
    rating: 5,
    quote: "It was wonderful experience, everything was very well arranged, all guides were awesome. Thank you.",
  },
];

export const guestMoments: GuestMoment[] = [
  {
    src: "/images/guests/independence-palace.jpg",
    alt: "Guests in front of the Independence Palace in Ho Chi Minh City",
    caption: loc("Independence Palace, Ho Chi Minh City", "Dinh Độc Lập, TP. Hồ Chí Minh"),
    position: "50% 70%",
  },
  {
    src: "/images/guests/ninh-binh-boat.jpg",
    alt: "Guests on a rowing boat below limestone cliffs in Ninh Binh",
    caption: loc("Boat ride among the limestone cliffs, Ninh Binh", "Đi thuyền giữa núi đá vôi, Ninh Bình"),
    position: "45% 50%",
  },
  {
    src: "/images/guests/ba-na-golden-bridge.jpg",
    alt: "Family at the Golden Bridge on Ba Na Hills",
    caption: loc("The Golden Bridge, Ba Na Hills", "Cầu Vàng, Bà Nà Hills"),
    position: "50% 30%",
  },
  {
    src: "/images/guests/family-sunset.jpg",
    alt: "A family watching the sunset over the sea",
    caption: loc("Sunset by the sea", "Hoàng hôn bên biển"),
    position: "50% 55%",
  },
];
