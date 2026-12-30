import { loc, type Localized } from "./i18n";

export interface ItineraryDay {
  day: Localized;
  title: Localized;
  description: Localized;
  activityLine?: Localized;
}

export type TransportMode = "car" | "flight" | "boat";

export interface GallerySegment {
  title: Localized;
  stops: Localized[];
  gradient: string;
  accent: string;
  transport: TransportMode;
  travelTime: Localized;
  description: Localized;
}

export type InclusionIcon =
  | "bed"
  | "car"
  | "users"
  | "utensils"
  | "camera"
  | "shield";

export interface InclusionItem {
  icon: InclusionIcon;
  category: Localized;
  summary: Localized;
  details: Localized[];
}

export interface HotelEntry {
  city: Localized;
  hotel: Localized;
  roomType: Localized;
}

export interface HotelTier {
  tierLabel: Localized;
  hotels: HotelEntry[];
}

export interface FAQItem {
  question: Localized;
  answer: Localized;
}

export interface Tour {
  slug: string;
  title: Localized;
  // Short second line under the title (e.g. "Private Hanoi city tour").
  subtitle?: Localized;
  location: Localized;
  category: Localized;
  country: string;
  serviceType: string;
  duration: Localized;
  days: number;
  price: string;
  groupSize: Localized;
  gradient: string;
  summary: Localized;
  // Optional: tours added as a name-only "frame" (product name + basic info,
  // full write-up to follow) omit these. TourDetail shows a friendly
  // "being written" placeholder instead of an empty section when absent.
  description?: Localized[];
  highlights?: Localized[];
  itinerary?: ItineraryDay[];
  includes?: Localized[];
  excludes?: Localized[];
  // Badge shown on the card and hero (e.g. "Private and tailored tour",
  // "SIC tour") -- independent of serviceType, which drives the /services
  // filter dropdown.
  tourType?: Localized;
  // Optional real photography for the hero, shown as a slow crossfade
  // slideshow instead of the flat gradient. Omit to keep the gradient hero.
  heroImages?: string[];
  routeStops?: Localized[];
  gallerySegments?: GallerySegment[];
  inclusionsGrid?: InclusionItem[];
  hotels?: HotelTier[];
  // Overrides the default "illustrative hotels" note under the hotel list.
  hotelsNote?: Localized;
  faqs?: FAQItem[];
}

export const tours: Tour[] = [
  {
    slug: "vietnam-coastal-explorer",
    title: loc("Vietnam Coastal Explorer", "Khám Phá Duyên Hải Việt Nam"),
    location: loc(
      "Da Nang, Hoi An & Ha Long Bay, Vietnam",
      "Đà Nẵng, Hội An & Vịnh Hạ Long, Việt Nam"
    ),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "group",
    duration: loc("9 days / 8 nights", "9 ngày / 8 đêm"),
    days: 9,
    price: "$1,890",
    groupSize: loc("6 - 12 travelers", "6 - 12 khách"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    heroImages: [
      "https://images.unsplash.com/photo-1764645859246-8c6db98330a7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1585926449367-64689895b3fe?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1728012046416-a04bcd94b832?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1674296067534-0f9769040781?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1675111066042-9baa4c343157?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1701397955118-79059690ef50?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1613131145282-9476375618e1?auto=format&fit=max&w=1600&q=80",
    ],
    gradient: "gradient-ocean",
    summary: loc(
      "Lantern-lit old towns, limestone karsts, and some of the best coastal cuisine in Southeast Asia.",
      "Phố cổ rực ánh đèn lồng, núi đá vôi kỳ vĩ và ẩm thực ven biển hàng đầu Đông Nam Á."
    ),
    description: [
      loc(
        "Trace Vietnam's coastline from the ancient trading port of Hoi An to the dramatic karsts of Ha Long Bay. This trip balances culture, cuisine, and quiet coastal downtime.",
        "Hành trình dọc theo bờ biển Việt Nam, từ thương cảng cổ Hội An đến dãy núi đá vôi kỳ vĩ của Vịnh Hạ Long, cân bằng giữa văn hóa, ẩm thực và những khoảng lặng ven biển."
      ),
      loc(
        "You'll cook with local families, cruise past limestone islands at sunset, and wander streets strung with silk lanterns.",
        "Bạn sẽ cùng nấu ăn với các gia đình địa phương, du thuyền ngắm hoàng hôn qua những hòn đảo đá vôi, và dạo bước trên những con phố treo đầy đèn lồng lụa."
      ),
    ],
    highlights: [
      loc("Overnight cruise through Ha Long Bay", "Du thuyền qua đêm trên Vịnh Hạ Long"),
      loc("Private cooking class in Hoi An", "Lớp học nấu ăn riêng tại Hội An"),
      loc("Sunrise cycling tour through rice paddies", "Đạp xe ngắm bình minh qua cánh đồng lúa"),
      loc("Free day to explore Da Nang's beaches", "Một ngày tự do khám phá biển Đà Nẵng"),
      loc("Kayaking beneath limestone caves", "Chèo kayak dưới chân những hang động đá vôi"),
      loc("Old Quarter food walk in Hanoi", "Dạo phố ẩm thực tại Phố Cổ Hà Nội"),
    ],
    itinerary: [
      {
        day: loc("Day 1-2", "Ngày 1-2"),
        title: loc("Arrive in Da Nang", "Đến Đà Nẵng"),
        activityLine: loc(
          "Airport pickup, beachside check-in, welcome dinner.",
          "Đón sân bay, nhận phòng ven biển, tiệc tối chào mừng."
        ),
        description: loc(
          "Our driver meets you at Da Nang International Airport and transfers you to a beachside hotel. Take the rest of the day to rest and settle in. In the evening, the group gathers for a welcome dinner with fresh local seafood, where your guide walks you through the days ahead.",
          "Tài xế của chúng tôi đón bạn tại sân bay quốc tế Đà Nẵng và đưa về khách sạn ven biển. Bạn có thời gian còn lại trong ngày để nghỉ ngơi. Buổi tối, cả đoàn cùng dùng bữa tối chào mừng với hải sản tươi địa phương, hướng dẫn viên sẽ giới thiệu sơ lược hành trình những ngày tới."
        ),
      },
      {
        day: loc("Day 3-5", "Ngày 3-5"),
        title: loc("Hoi An Ancient Town", "Phố cổ Hội An"),
        activityLine: loc(
          "Lantern markets, tailor visits, cooking class, cycling tour.",
          "Chợ đèn lồng, may đo, lớp nấu ăn, đạp xe tham quan."
        ),
        description: loc(
          "Transfer south to Hoi An, the lantern-lit trading port that has barely changed in two centuries. Wander the old town's tailor shops and riverside market, join a hands-on cooking class with a local family, and spend a morning cycling through the surrounding rice paddies as the sun comes up over the fields.",
          "Di chuyển về phía nam đến Hội An, thương cảng rực ánh đèn lồng gần như không đổi thay suốt hai thế kỷ. Dạo quanh phố cổ với các tiệm may và khu chợ ven sông, tham gia lớp học nấu ăn cùng một gia đình địa phương, và dành một buổi sáng đạp xe giữa những cánh đồng lúa lúc mặt trời vừa lên."
        ),
      },
      {
        day: loc("Day 6-7", "Ngày 6-7"),
        title: loc("Ha Long Bay Cruise", "Du thuyền Vịnh Hạ Long"),
        activityLine: loc(
          "Overnight boat, kayaking, cave exploration.",
          "Ngủ đêm trên thuyền, chèo kayak, khám phá hang động."
        ),
        description: loc(
          "Board a private cruise through the limestone karsts of Ha Long Bay, a UNESCO World Heritage Site. Kayak between towering islands, explore hidden caves by paddle, and watch the sunset from the top deck before an overnight stay on the water.",
          "Lên du thuyền riêng xuyên qua những dãy núi đá vôi của Vịnh Hạ Long, Di sản Thế giới được UNESCO công nhận. Chèo kayak giữa những hòn đảo cao vút, khám phá các hang động ẩn giấu, và ngắm hoàng hôn từ boong tàu trước khi nghỉ đêm ngay trên vịnh."
        ),
      },
      {
        day: loc("Day 8-9", "Ngày 8-9"),
        title: loc("Hanoi & Departure", "Hà Nội & Khởi hành"),
        activityLine: loc(
          "Old Quarter walking tour, farewell dinner, departure.",
          "Dạo bộ Phố Cổ, tiệc chia tay, khởi hành."
        ),
        description: loc(
          "Return to shore and transfer to Hanoi. Spend the afternoon wandering the 36 streets of the Old Quarter with a local guide, sampling street food along the way. The trip closes with a farewell dinner before your transfer to the airport for departure.",
          "Trở về đất liền và di chuyển đến Hà Nội. Dành buổi chiều dạo bộ 36 phố phường Phố Cổ cùng hướng dẫn viên địa phương, nếm thử ẩm thực đường phố trên đường đi. Hành trình khép lại với bữa tối chia tay trước khi ra sân bay khởi hành."
        ),
      },
    ],
    includes: [
      loc("Accommodation as specified in the itinerary", "Chỗ nghỉ theo đúng lịch trình"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("Airport and inter-city transfers", "Đưa đón sân bay và di chuyển giữa các điểm"),
      loc("Private air-conditioned vehicle throughout", "Xe riêng có máy lạnh trong suốt hành trình"),
      loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
      loc("Overnight Ha Long Bay cruise with onboard meals", "Du thuyền qua đêm tại Vịnh Hạ Long kèm bữa ăn trên tàu"),
      loc("Entrance fees for sights listed in the itinerary", "Vé tham quan tại các điểm đã có trong lịch trình"),
      loc("Bottled water during tours", "Nước uống đóng chai trong các buổi tham quan"),
    ],
    excludes: [
      loc("International flights to and from Vietnam", "Vé máy bay quốc tế đến và rời Việt Nam"),
      loc("Domestic flights, if applicable", "Vé máy bay nội địa (nếu có)"),
      loc("Vietnam visa and entry stamp fees", "Phí visa và đóng dấu nhập cảnh Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Personal expenses (shopping, laundry, spa)", "Chi tiêu cá nhân (mua sắm, giặt ủi, spa)"),
      loc("Meals not listed in the itinerary", "Các bữa ăn không có trong lịch trình"),
      loc("Beverages with meals", "Đồ uống trong bữa ăn"),
      loc("Tips and gratuities for guides and drivers", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Early check-in or late check-out surcharges", "Phụ phí nhận phòng sớm hoặc trả phòng muộn"),
    ],
    routeStops: [
      loc("Da Nang", "Đà Nẵng"),
      loc("Hoi An", "Hội An"),
      loc("Ha Long Bay", "Vịnh Hạ Long"),
      loc("Hanoi", "Hà Nội"),
    ],
    gallerySegments: [
      {
        title: loc("Da Nang to Hoi An", "Đà Nẵng đến Hội An"),
        stops: [loc("Da Nang", "Đà Nẵng"), loc("Hoi An", "Hội An")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("45 min drive", "45 phút lái xe"),
        description: loc(
          "A short coastal drive links Da Nang's beaches to Hoi An's lantern-lit lanes.",
          "Một quãng đường ven biển ngắn nối bãi biển Đà Nẵng với những con phố rực đèn lồng Hội An."
        ),
      },
      {
        title: loc("Hoi An to Ha Long Bay", "Hội An đến Vịnh Hạ Long"),
        stops: [loc("Hoi An", "Hội An"), loc("Ha Long Bay", "Vịnh Hạ Long")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "flight",
        travelTime: loc("1h20 flight + transfer", "1 giờ 20 bay + di chuyển"),
        description: loc(
          "Fly north to board a private cruise through towering limestone islands.",
          "Bay ra phía bắc để lên du thuyền riêng xuyên qua những hòn đảo đá vôi sừng sững."
        ),
      },
      {
        title: loc("Ha Long Bay to Hanoi", "Vịnh Hạ Long đến Hà Nội"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc(
          "Close the loop back on land, ending among the Old Quarter's 36 streets.",
          "Khép lại hành trình trên đất liền, dừng chân giữa 36 phố phường của Phố Cổ."
        ),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (8 nights)", "Khách sạn (8 đêm)"),
        details: [
          loc("Beachside hotel in Da Nang", "Khách sạn ven biển tại Đà Nẵng"),
          loc("Boutique hotel in Hoi An", "Khách sạn boutique tại Hội An"),
          loc("Overnight cabin on Ha Long Bay cruise", "Cabin ngủ đêm trên du thuyền Vịnh Hạ Long"),
          loc("Hotel in Hanoi Old Quarter", "Khách sạn tại Phố Cổ Hà Nội"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private car, cruise, domestic flight", "Xe riêng, du thuyền, chuyến bay nội địa"),
        details: [
          loc("Private air-conditioned vehicle", "Xe riêng có máy lạnh"),
          loc("Bicycles for the Hoi An cycling tour", "Xe đạp cho buổi đạp xe tại Hội An"),
          loc("Domestic flight to Ha Long", "Vé máy bay nội địa đến Hạ Long"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide throughout", "Hướng dẫn viên nói tiếng Anh suốt hành trình"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("8 breakfasts, 3 lunches", "8 bữa sáng, 3 bữa trưa"),
        details: [
          loc("Daily breakfast at each hotel", "Ăn sáng hàng ngày tại khách sạn"),
          loc("Welcome and farewell dinners", "Tiệc tối chào mừng và chia tay"),
          loc("Lunch included on cruise days", "Bữa trưa trong những ngày du thuyền"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("6 curated experiences", "6 trải nghiệm được chọn lọc"),
        details: [
          loc("Hoi An cooking class", "Lớp học nấu ăn Hội An"),
          loc("Sunrise cycling tour", "Đạp xe ngắm bình minh"),
          loc("Ha Long Bay kayaking", "Chèo kayak Vịnh Hạ Long"),
          loc("Cave exploration", "Khám phá hang động"),
          loc("Old Quarter food walk", "Dạo phố ẩm thực Phố Cổ"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, transfers, support", "Vé tham quan, đưa đón, hỗ trợ"),
        details: [
          loc("All entrance and activity fees", "Toàn bộ vé tham quan và hoạt động"),
          loc("Airport transfers on arrival and departure", "Đưa đón sân bay lúc đến và khởi hành"),
          loc("24/7 support from your trip designer", "Hỗ trợ 24/7 từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Da Nang", "Đà Nẵng"), hotel: loc("Melia Danang Beach Resort", "Melia Danang Beach Resort"), roomType: loc("Deluxe Room", "Phòng Deluxe") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("Hoi An Ancient House Resort & Spa", "Hoi An Ancient House Resort & Spa"), roomType: loc("Garden View Room", "Phòng hướng vườn") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("Paradise Elegance Cruise", "Paradise Elegance Cruise"), roomType: loc("Deluxe Cabin", "Cabin Deluxe") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("Hanoi La Siesta Hotel & Spa", "Hanoi La Siesta Hotel & Spa"), roomType: loc("Classic Room", "Phòng Classic") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Da Nang", "Đà Nẵng"), hotel: loc("InterContinental Danang Sun Peninsula Resort", "InterContinental Danang Sun Peninsula Resort"), roomType: loc("Junior Suite", "Junior Suite") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("Four Seasons Resort The Nam Hai", "Four Seasons Resort The Nam Hai"), roomType: loc("Ocean View Room", "Phòng hướng biển") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("Heritage Cruises Binh Chuan", "Heritage Cruises Bình Chuẩn"), roomType: loc("Premium Suite", "Premium Suite") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("Sofitel Legend Metropole Hanoi", "Sofitel Legend Metropole Hanoi"), roomType: loc("Premium Room", "Premium Room") },
        ],
      },
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "swiss-alps-adventure",
    title: loc("Swiss Alps Adventure", "Phiêu Lưu Dãy Alps Thụy Sĩ"),
    location: loc(
      "Interlaken, Zermatt & Lucerne, Switzerland",
      "Interlaken, Zermatt & Lucerne, Thụy Sĩ"
    ),
    category: loc("Mountain", "Núi non"),
    country: "switzerland",
    serviceType: "tailor-made",
    duration: loc("8 days / 7 nights", "8 ngày / 7 đêm"),
    days: 8,
    price: "$4,100",
    groupSize: loc("4 - 10 travelers", "4 - 10 khách"),
    gradient: "gradient-snow",
    summary: loc(
      "Alpine trains, glacier hikes, and lakeside towns beneath the Matterhorn.",
      "Tàu hỏa xuyên núi Alps, leo núi băng và những thị trấn ven hồ dưới chân đỉnh Matterhorn."
    ),
    description: [
      loc(
        "A trip built for those who want their mountain views earned, with cable cars, scenic rail, and moderate hiking through some of Europe's most dramatic terrain.",
        "Hành trình dành cho ai muốn tự mình chinh phục cảnh núi non, với cáp treo, tuyến đường sắt ngắm cảnh và những cung leo núi vừa sức qua địa hình ấn tượng bậc nhất châu Âu."
      ),
      loc(
        "Evenings unwind in wood-paneled chalets and lakeside towns with fondue and clear mountain air.",
        "Buổi tối thư giãn trong những chalet gỗ ấm cúng và thị trấn ven hồ, thưởng thức fondue giữa không khí núi trong lành."
      ),
    ],
    highlights: [
      loc("Cable car up the Schilthorn", "Cáp treo lên đỉnh Schilthorn"),
      loc("Glacier Express scenic rail", "Tàu ngắm cảnh Glacier Express"),
      loc("Guided hike beneath the Matterhorn", "Leo núi có hướng dẫn dưới chân Matterhorn"),
      loc("Lake cruise on Lake Lucerne", "Du thuyền trên hồ Lucerne"),
    ],
    itinerary: [
      { day: loc("Day 1-2", "Ngày 1-2"), title: loc("Lucerne", "Lucerne"), description: loc("Old town walk, lake cruise, chapel bridge.", "Dạo phố cổ, du thuyền trên hồ, cầu nhà nguyện.") },
      { day: loc("Day 3-4", "Ngày 3-4"), title: loc("Interlaken", "Interlaken"), description: loc("Schilthorn cable car, adventure sports options.", "Cáp treo Schilthorn, lựa chọn thể thao mạo hiểm.") },
      { day: loc("Day 5-7", "Ngày 5-7"), title: loc("Zermatt", "Zermatt"), description: loc("Matterhorn hikes, Gornergrat railway, glacier views.", "Leo núi Matterhorn, tàu Gornergrat, ngắm sông băng.") },
      { day: loc("Day 8", "Ngày 8"), title: loc("Departure", "Khởi hành"), description: loc("Return to Zurich for international flights.", "Trở về Zurich để bay quốc tế.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("Rail passes", "Vé tàu"),
      loc("Local guide", "Hướng dẫn viên địa phương"),
      loc("Cable car tickets", "Vé cáp treo"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Lunches & dinners", "Bữa trưa & bữa tối"),
    ],
  },
  {
    slug: "tanzania-safari-escape",
    title: loc("Tanzania Safari Escape", "Safari Trốn Tìm Tanzania"),
    location: loc(
      "Serengeti & Ngorongoro Crater, Tanzania",
      "Serengeti & Miệng Núi Lửa Ngorongoro, Tanzania"
    ),
    category: loc("Safari", "Safari"),
    country: "tanzania",
    serviceType: "luxury",
    duration: loc("7 days / 6 nights", "7 ngày / 6 đêm"),
    days: 7,
    price: "$3,780",
    groupSize: loc("4 - 8 travelers", "4 - 8 khách"),
    gradient: "gradient-sand",
    summary: loc(
      "Big-five game drives across the Serengeti plains and the Ngorongoro Crater floor.",
      "Săn ảnh ngũ đại thú trên thảo nguyên Serengeti và đáy miệng núi lửa Ngorongoro."
    ),
    description: [
      loc(
        "Small open-vehicle game drives led by expert local guides, staying in tented camps positioned for the best wildlife access.",
        "Bạn sẽ di chuyển bằng xe mui trần nhỏ do hướng dẫn viên địa phương giàu kinh nghiệm dẫn dắt, nghỉ tại các trại lều được đặt ở những vị trí ngắm thú tốt nhất."
      ),
      loc(
        "Timed for strong wildlife viewing, with flexibility built in for the migration when it's in range.",
        "Lịch trình được sắp xếp đúng thời điểm để quan sát động vật tốt nhất, và có thể linh hoạt điều chỉnh nếu trùng mùa di cư."
      ),
    ],
    highlights: [
      loc("Big-five game drives", "Xe safari ngắm ngũ đại thú"),
      loc("Ngorongoro Crater descent", "Xuống đáy miệng núi lửa Ngorongoro"),
      loc("Maasai village cultural visit", "Thăm bản làng văn hóa Maasai"),
      loc("Sundowner drinks on the savanna", "Nhâm nhi đồ uống hoàng hôn trên thảo nguyên"),
    ],
    itinerary: [
      { day: loc("Day 1-2", "Ngày 1-2"), title: loc("Arusha & Tarangire", "Arusha & Tarangire"), description: loc("Arrival, first game drive, tented camp.", "Đến nơi, chuyến safari đầu tiên, nghỉ trại lều.") },
      { day: loc("Day 3-4", "Ngày 3-4"), title: loc("Serengeti", "Serengeti"), description: loc("Full-day game drives, sunrise safari.", "Safari trọn ngày, safari lúc bình minh.") },
      { day: loc("Day 5-6", "Ngày 5-6"), title: loc("Ngorongoro Crater", "Miệng núi lửa Ngorongoro"), description: loc("Crater floor game drive, Maasai village visit.", "Safari đáy miệng núi lửa, thăm bản Maasai.") },
      { day: loc("Day 7", "Ngày 7"), title: loc("Departure", "Khởi hành"), description: loc("Transfer to Kilimanjaro International Airport.", "Di chuyển đến sân bay quốc tế Kilimanjaro.") },
    ],
    includes: [
      loc("Tented camp accommodation", "Chỗ nghỉ trại lều"),
      loc("All meals on safari", "Toàn bộ bữa ăn trong chuyến safari"),
      loc("4x4 game drives", "Xe safari 4x4"),
      loc("Park fees", "Phí vào công viên"),
      loc("Local guide", "Hướng dẫn viên địa phương"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Visa fees", "Phí visa"),
    ],
  },
  {
    slug: "bali-wellness-retreat",
    title: loc("Bali Wellness Retreat", "Nghỉ Dưỡng Chăm Sóc Sức Khỏe Bali"),
    location: loc("Ubud & Uluwatu, Bali, Indonesia", "Ubud & Uluwatu, Bali, Indonesia"),
    category: loc("Wellness", "Chăm sóc sức khỏe"),
    country: "indonesia",
    serviceType: "group",
    duration: loc("6 days / 5 nights", "6 ngày / 5 đêm"),
    days: 6,
    price: "$1,450",
    groupSize: loc("8 - 14 travelers", "8 - 14 khách"),
    gradient: "gradient-forest",
    summary: loc(
      "Rice-terrace yoga, cliffside temples, and slow mornings by the pool.",
      "Yoga giữa ruộng bậc thang, đền thờ trên vách đá và những buổi sáng thư thái bên hồ bơi."
    ),
    description: [
      loc(
        "A softer pace built around daily yoga, plant-based meals, and time in Bali's jungle interior before a few days unwinding on the Uluwatu coast.",
        "Hành trình có nhịp độ nhẹ nhàng, xoay quanh yoga mỗi ngày, những bữa ăn thuần chay và thời gian hòa mình vào vùng rừng núi Bali, trước khi dành vài ngày thư giãn trên bờ biển Uluwatu."
      ),
      loc(
        "Optional add-ons include a traditional healer visit and a sunrise volcano trek for those who want it.",
        "Có thể thêm các hoạt động tùy chọn như thăm thầy chữa lành truyền thống hay leo núi lửa ngắm bình minh."
      ),
    ],
    highlights: [
      loc("Daily sunrise yoga overlooking rice terraces", "Yoga bình minh mỗi ngày ngắm ruộng bậc thang"),
      loc("Traditional Balinese healing session", "Buổi chữa lành truyền thống Bali"),
      loc("Cliffside sunset at Uluwatu Temple", "Ngắm hoàng hôn trên vách đá tại đền Uluwatu"),
      loc("Plant-based cooking class", "Lớp học nấu ăn thuần chay"),
    ],
    itinerary: [
      { day: loc("Day 1-3", "Ngày 1-3"), title: loc("Ubud", "Ubud"), description: loc("Rice terrace yoga, waterfall visit, healer session.", "Yoga ruộng bậc thang, thăm thác nước, buổi chữa lành.") },
      { day: loc("Day 4-5", "Ngày 4-5"), title: loc("Uluwatu", "Uluwatu"), description: loc("Cliffside resort, surf lessons optional, temple sunset.", "Resort trên vách đá, học lướt sóng tùy chọn, hoàng hôn tại đền.") },
      { day: loc("Day 6", "Ngày 6"), title: loc("Departure", "Khởi hành"), description: loc("Transfer to Denpasar for international flights.", "Di chuyển đến Denpasar để bay quốc tế.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily yoga", "Yoga hàng ngày"),
      loc("Most meals", "Hầu hết các bữa ăn"),
      loc("Local guide", "Hướng dẫn viên địa phương"),
      loc("Airport transfers", "Đưa đón sân bay"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Spa treatments", "Liệu trình spa"),
    ],
  },
  {
    slug: "iceland-northern-lights-expedition",
    title: loc("Iceland Northern Lights Expedition", "Săn Cực Quang Iceland"),
    location: loc("Reykjavik & South Coast, Iceland", "Reykjavik & Bờ Biển Phía Nam, Iceland"),
    category: loc("Adventure", "Mạo hiểm"),
    country: "iceland",
    serviceType: "tailor-made",
    duration: loc("6 days / 5 nights", "6 ngày / 5 đêm"),
    days: 6,
    price: "$2,690",
    groupSize: loc("6 - 12 travelers", "6 - 12 khách"),
    gradient: "gradient-dusk",
    summary: loc(
      "Glacier lagoons, black sand beaches, and nightly aurora chasing.",
      "Đầm băng, bãi biển cát đen và những đêm săn cực quang."
    ),
    description: [
      loc(
        "A compact, high-impact loop of Iceland's south coast, taking in waterfalls, glacier lagoons, and geothermal spas by day, then aurora hunting by night with a photography guide.",
        "Hành trình gọn nhưng đầy ấn tượng dọc bờ biển phía nam Iceland, ban ngày ghé thác nước, đầm băng và suối nước nóng địa nhiệt, ban đêm săn cực quang cùng hướng dẫn viên nhiếp ảnh."
      ),
      loc(
        "Small-group 4x4 transport keeps the itinerary flexible around weather and light conditions.",
        "Di chuyển bằng xe 4x4 nhóm nhỏ giúp lịch trình linh hoạt theo thời tiết và điều kiện ánh sáng."
      ),
    ],
    highlights: [
      loc("Nightly aurora chasing with a photography guide", "Săn cực quang mỗi đêm cùng hướng dẫn viên nhiếp ảnh"),
      loc("Jokulsarlon glacier lagoon boat trip", "Du thuyền trên đầm băng Jokulsarlon"),
      loc("Black sand beaches of Vik", "Bãi biển cát đen tại Vik"),
      loc("Blue Lagoon geothermal spa", "Suối nước nóng địa nhiệt Blue Lagoon"),
    ],
    itinerary: [
      { day: loc("Day 1-2", "Ngày 1-2"), title: loc("Reykjavik", "Reykjavik"), description: loc("City walk, Golden Circle day trip.", "Dạo phố, tham quan Vòng Tròn Vàng.") },
      { day: loc("Day 3-4", "Ngày 3-4"), title: loc("South Coast", "Bờ biển phía Nam"), description: loc("Waterfalls, black sand beaches, glacier lagoon.", "Thác nước, bãi biển cát đen, đầm băng.") },
      { day: loc("Day 5", "Ngày 5"), title: loc("Blue Lagoon", "Blue Lagoon"), description: loc("Geothermal spa, farewell dinner.", "Suối nước nóng địa nhiệt, tiệc chia tay.") },
      { day: loc("Day 6", "Ngày 6"), title: loc("Departure", "Khởi hành"), description: loc("Transfer to Keflavik International Airport.", "Di chuyển đến sân bay quốc tế Keflavik.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("4x4 transport", "Xe 4x4"),
      loc("Local guide", "Hướng dẫn viên địa phương"),
      loc("Blue Lagoon entry", "Vé vào Blue Lagoon"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Some dinners", "Một số bữa tối"),
    ],
  },
  {
    slug: "cambodia-temples-heritage-trail",
    title: loc("Cambodia Temples & Heritage Trail", "Hành Trình Đền Đài & Di Sản Campuchia"),
    location: loc("Siem Reap & Phnom Penh, Cambodia", "Siem Reap & Phnom Penh, Campuchia"),
    category: loc("Cultural", "Văn hóa"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("6 days / 5 nights", "6 ngày / 5 đêm"),
    days: 6,
    price: "$1,280",
    groupSize: loc("Private, any size", "Riêng tư, mọi quy mô"),
    gradient: "gradient-sand",
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1504639650150-bf773680d8c3?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1706583733600-08e942012484?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1551432434-d5f2bdc62ce9?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1638402828376-5762cb098099?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc(
      "Sunrise at Angkor Wat, jungle-swallowed temples, and the living history of Phnom Penh.",
      "Bình minh tại Angkor Wat, những ngôi đền chìm trong rừng và lịch sử sống động của Phnom Penh."
    ),
    description: [
      loc(
        "A private itinerary through Cambodia's temple complexes and capital, built around your pace rather than a fixed group schedule.",
        "Hành trình riêng tư qua các quần thể đền đài và thủ đô Campuchia, được sắp xếp theo nhịp độ của riêng bạn thay vì lịch trình đoàn cố định."
      ),
      loc(
        "Time is split between the temples of Angkor and the markets, riverside, and museums of Phnom Penh.",
        "Thời gian được chia đều giữa các đền đài Angkor và chợ, bờ sông, bảo tàng của Phnom Penh."
      ),
    ],
    highlights: [
      loc("Sunrise at Angkor Wat with a private guide", "Ngắm bình minh tại Angkor Wat cùng hướng dẫn viên riêng"),
      loc("Ta Prohm and the jungle-reclaimed temples", "Ta Prohm và những ngôi đền bị rừng bao phủ"),
      loc("Tuk-tuk tour of Phnom Penh's riverside", "Dạo bờ sông Phnom Penh bằng tuk-tuk"),
      loc("Local market and street food walk", "Dạo chợ địa phương và ẩm thực đường phố"),
    ],
    itinerary: [
      { day: loc("Day 1-3", "Ngày 1-3"), title: loc("Siem Reap", "Siem Reap"), description: loc("Angkor Wat sunrise, Bayon, Ta Prohm, floating villages.", "Bình minh Angkor Wat, đền Bayon, Ta Prohm, làng nổi.") },
      { day: loc("Day 4-6", "Ngày 4-6"), title: loc("Phnom Penh", "Phnom Penh"), description: loc("Royal Palace, Central Market, riverside, departure.", "Hoàng cung, chợ Trung tâm, bờ sông, khởi hành.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("Private driver & guide", "Tài xế & hướng dẫn viên riêng"),
      loc("Temple pass", "Vé vào khu đền"),
      loc("Airport transfers", "Đưa đón sân bay"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Personal expenses", "Chi tiêu cá nhân"),
    ],
  },
  {
    slug: "laos-mekong-heritage-journey",
    title: loc("Laos Mekong Heritage Journey", "Hành Trình Di Sản Mekong Lào"),
    location: loc("Luang Prabang & the Mekong River, Laos", "Luang Prabang & Sông Mekong, Lào"),
    category: loc("Cultural", "Văn hóa"),
    country: "laos",
    serviceType: "tailor-made",
    duration: loc("5 days / 4 nights", "5 ngày / 4 đêm"),
    days: 5,
    price: "$1,150",
    groupSize: loc("Private, any size", "Riêng tư, mọi quy mô"),
    gradient: "gradient-forest",
    summary: loc(
      "Slow mornings on the Mekong, saffron-robed monks, and Luang Prabang's quiet French-colonial streets.",
      "Những buổi sáng chậm rãi trên sông Mekong, các nhà sư áo vàng nghệ, và những con phố Pháp cổ yên bình của Luang Prabang."
    ),
    description: [
      loc(
        "A gentle, unhurried trip through Laos's spiritual capital, built for travelers who want space between stops rather than another checklist.",
        "Hành trình nhẹ nhàng, thong thả qua thủ phủ tâm linh của Lào, dành cho những du khách muốn có khoảng lặng giữa các điểm dừng chứ không phải một danh sách dày đặc."
      ),
      loc(
        "Includes a private Mekong river cruise and time in the surrounding waterfalls and villages.",
        "Bao gồm du thuyền riêng trên sông Mekong và thời gian ghé thăm các thác nước, bản làng xung quanh."
      ),
    ],
    highlights: [
      loc("Alms-giving ceremony at sunrise", "Lễ dâng cơm cho sư lúc bình minh"),
      loc("Private Mekong River cruise", "Du thuyền riêng trên sông Mekong"),
      loc("Kuang Si Falls and rescued bear sanctuary", "Thác Kuang Si và khu bảo tồn gấu"),
      loc("Luang Prabang night market", "Chợ đêm Luang Prabang"),
    ],
    itinerary: [
      { day: loc("Day 1-2", "Ngày 1-2"), title: loc("Luang Prabang", "Luang Prabang"), description: loc("Old town, alms ceremony, night market.", "Phố cổ, lễ dâng cơm, chợ đêm.") },
      { day: loc("Day 3", "Ngày 3"), title: loc("Mekong River", "Sông Mekong"), description: loc("Private cruise, riverside villages.", "Du thuyền riêng, bản làng ven sông.") },
      { day: loc("Day 4-5", "Ngày 4-5"), title: loc("Kuang Si Falls & Departure", "Thác Kuang Si & Khởi hành"), description: loc("Waterfall visit, bear sanctuary, departure.", "Thăm thác nước, khu bảo tồn gấu, khởi hành.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("Private driver & guide", "Tài xế & hướng dẫn viên riêng"),
      loc("River cruise", "Du thuyền"),
      loc("Airport transfers", "Đưa đón sân bay"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Personal expenses", "Chi tiêu cá nhân"),
    ],
  },
  {
    slug: "luxury-halong-bay-1-day-tour",
    title: loc("Ha Long Bay", "Vịnh Hạ Long"),
    subtitle: loc("Luxury Ha Long Bay day tour", "Tour trong ngày Vịnh Hạ Long cao cấp"),
    location: loc("Ha Long Bay, Vietnam", "Vịnh Hạ Long, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    heroImages: [
      "/images/tours/halong-bay-cruise-sunset.png",
      "/images/tours/halong-bay-kayak.png",
    ],
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "A full day on the water: cruise among the limestone islands of Ha Long Bay, lunch on board, and a walk through one of the bay's best-known caves, all from a hotel pick-up in Hanoi.",
      "Một ngày trọn vẹn trên vịnh: du thuyền giữa những đảo đá vôi Hạ Long, ăn trưa trên tàu và khám phá một trong những hang động nổi tiếng nhất vịnh, có xe đón tại khách sạn ở Hà Nội."
    ),
    description: [
      loc(
        "Ha Long Bay is close enough to Hanoi to see in a single day, and this program is built to make that day feel unhurried. You travel by comfortable air-conditioned vehicle, board your cruise at Tuan Chau Harbour, and spend the middle of the day sailing between the bay's limestone islands while lunch is served on deck.",
        "Vịnh Hạ Long đủ gần Hà Nội để đi và về trong ngày, và chương trình được sắp xếp để một ngày không bị vội. Bạn di chuyển bằng xe máy lạnh êm ái, lên du thuyền tại cảng Tuần Châu, rồi dành phần giữa ngày lướt qua các đảo đá vôi trong khi bữa trưa được phục vụ trên tàu."
      ),
      loc(
        "The afternoon is for exploring: a stop at Dong Thien Cung (Heavenly Palace Grotto), where lit stalactites and stalagmites fill the chambers, and time on deck to take in the scenery before the return drive to Hanoi.",
        "Buổi chiều dành cho khám phá: ghé động Thiên Cung, nơi những khối thạch nhũ được chiếu sáng lấp đầy các khoang hang, cùng thời gian ngắm cảnh trên boong trước khi xe đưa bạn về lại Hà Nội."
      ),
    ],
    highlights: [
      loc("Hotel pick-up and drop-off in Hanoi Old Quarter", "Đón và trả tận khách sạn tại khu phố cổ Hà Nội"),
      loc("Cruise among the limestone islands of Ha Long Bay", "Du thuyền giữa các đảo đá vôi của vịnh Hạ Long"),
      loc("Lunch prepared by the crew and served on board", "Bữa trưa do thủy thủ đoàn chuẩn bị, phục vụ ngay trên tàu"),
      loc("Visit to Dong Thien Cung (Heavenly Palace Grotto)", "Tham quan động Thiên Cung"),
      loc("English-speaking guide throughout", "Hướng dẫn viên nói tiếng Anh suốt hành trình"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Hanoi to Tuan Chau Harbour", "Hà Nội đến cảng Tuần Châu"),
        description: loc(
          "Your guide meets you at your hotel in the Old Quarter between 8:00 and 8:30 AM. The drive to Ha Long takes around three hours, with a 30-minute rest stop along the way and views of rice fields and working farmland from the window.",
          "Hướng dẫn viên đón bạn tại khách sạn khu phố cổ trong khoảng 8:00 - 8:30 sáng. Chặng đường đến Hạ Long mất khoảng ba giờ, có một điểm dừng nghỉ 30 phút và bạn có thể ngắm những cánh đồng lúa, ruộng đồng qua cửa sổ xe."
        ),
        activityLine: loc("Pick-up 8:00 - 8:30 AM · Rest stop en route", "Đón khách 8:00 - 8:30 · Dừng nghỉ dọc đường"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Board the cruise and lunch on the bay (Lunch)", "Lên tàu và ăn trưa trên vịnh (Bữa trưa)"),
        description: loc(
          "Check in and board at Tuan Chau Harbour around noon. Lunch is served while the captain takes the boat out through the bay, past islands rising straight from the water, with a stop at one or two grottoes on the route.",
          "Làm thủ tục và lên tàu tại cảng Tuần Châu vào khoảng trưa. Bữa trưa được phục vụ trong lúc thuyền trưởng đưa tàu qua vịnh, đi giữa những đảo đá nhô thẳng lên từ mặt nước, và ghé một hoặc hai hang động trên đường."
        ),
        activityLine: loc("Lunch on board · Cruising", "Ăn trưa trên tàu · Du ngoạn vịnh"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Dong Thien Cung and the return to Hanoi", "Động Thiên Cung và hành trình về Hà Nội"),
        description: loc(
          "The main stop is Dong Thien Cung (Heavenly Palace Grotto) on a quiet island in the bay, known for its stalactites and stalagmites lit in colored light. You are back at the harbor around 4:00 PM and drive to Hanoi with a short break on the way, reaching your hotel in the early evening.",
          "Điểm dừng chính là động Thiên Cung trên một hòn đảo yên tĩnh, nổi tiếng với thạch nhũ được chiếu sáng nhiều màu. Khoảng 4:00 chiều bạn trở lại cảng và lên xe về Hà Nội, nghỉ một lần giữa đường, về đến khách sạn vào đầu giờ tối."
        ),
        activityLine: loc("Heavenly Palace Grotto · Return drive", "Động Thiên Cung · Xe về Hà Nội"),
      },
    ],
    includes: [
      loc("Round-trip transfer by air-conditioned vehicle, hotel pick-up and drop-off", "Xe máy lạnh đưa đón hai chiều tại khách sạn"),
      loc("Boat cruise on Ha Long Bay including cave visit", "Du thuyền trên vịnh Hạ Long, bao gồm tham quan hang động"),
      loc("Lunch on board", "Bữa trưa trên tàu"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("All entrance and sightseeing fees, taxes and service charges", "Toàn bộ vé tham quan, thuế và phí dịch vụ"),
    ],
    excludes: [
      loc("Drinks and meals not listed in the program", "Đồ uống và các bữa ăn không nêu trong chương trình"),
      loc("Kayaking or rowing boat (optional, extra cost)", "Chèo kayak hoặc đò chèo tay (tùy chọn, chi phí riêng)"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Tips and personal expenses", "Tiền tip và chi tiêu cá nhân"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("What happens if the weather is bad?", "Nếu thời tiết xấu thì sao?"),
        answer: loc("Cruises on Ha Long Bay can be changed or cancelled by the port authority for safety. If that happens, we reschedule your day or refund it according to the terms in your quotation.", "Du thuyền trên Vịnh Hạ Long có thể bị thay đổi hoặc hủy theo quyết định của cảng vụ vì lý do an toàn. Khi đó, chúng tôi sẽ dời lịch hoặc hoàn tiền theo điều khoản trong báo giá."),
      },
    ],
  },
  {
    slug: "private-perfume-pagoda-1-day",
    title: loc("Perfume Pagoda", "Chùa Hương"),
    subtitle: loc("Private Perfume Pagoda day tour", "Tour riêng trong ngày Chùa Hương"),
    location: loc("Perfume Pagoda, Hanoi, Vietnam", "Chùa Hương, Hà Nội, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/17560958/pexels-photo-17560958.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/37784333/pexels-photo-37784333.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/28706871/pexels-photo-28706871.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/35848404/pexels-photo-35848404.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/35138173/pexels-photo-35138173.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("A rowboat along the Yen stream, a mountain trail to the Perfume Pagoda caves and a quiet lunch at the foot of the hill, all in one day from Hanoi.", "Chèo đò trên suối Yến, leo núi đến động Hương Tích và bữa trưa yên tĩnh dưới chân núi, tất cả trong một ngày từ Hà Nội."),
    description: [
      loc("The Perfume Pagoda is one of the most important pilgrimage sites in northern Vietnam, and the way there is half the pleasure. You glide up the Yen stream in a small rowboat, with limestone hills rising on either side and the oar's slow rhythm setting the pace.", "Chùa Hương là một trong những nơi hành hương quan trọng nhất miền Bắc, và chặng đường đến đó đã là một nửa niềm vui. Bạn thong thả đi đò trên suối Yến, hai bên là núi đá vôi, nhịp chèo chậm rãi định ra nhịp của cả chuyến đi."),
      loc("From the landing, you climb on foot or ride the cable car to the cave temple halfway up the mountain, then visit Thien Tru, the Heaven's Kitchen Pagoda, after lunch. Your private guide explains the festival, the legends and what the pilgrims come to ask for.", "Từ bến đò, bạn đi bộ hoặc đi cáp treo lên ngôi chùa trong hang giữa núi, rồi sau bữa trưa ghé chùa Thiên Trù. Hướng dẫn viên riêng sẽ kể về lễ hội, các truyền thuyết và điều mà khách hành hương thường cầu nguyện."),
    ],
    highlights: [
      loc("Rowboat trip along the Yen stream", "Đi đò trên suối Yến"),
      loc("Cable car or a walk up to the cave temple", "Đi cáp treo hoặc đi bộ lên động Hương Tích"),
      loc("Thien Tru (Heaven's Kitchen) Pagoda", "Chùa Thiên Trù"),
      loc("Lunch at the foot of the mountain", "Bữa trưa dưới chân núi"),
      loc("Private guide and driver from Hanoi", "Hướng dẫn viên và tài xế riêng từ Hà Nội"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Hanoi to the Yen stream", "Hà Nội đến suối Yến"),
        description: loc("Your guide and driver pick you up at your hotel at 08:00. The drive south-west takes around two hours, and you transfer to a rowboat at the landing for a calm trip along the stream, past rice fields and limestone peaks.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn lúc 08:00. Xe đi về phía tây nam khoảng hai giờ, rồi bạn chuyển sang đò ở bến để đi dọc dòng suối, qua những cánh đồng lúa và núi đá vôi."),
        activityLine: loc("Pick-up 08:00 · Rowboat on the stream", "Đón khách 08:00 · Đi đò trên suối"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("The cave temple and lunch (Lunch)", "Động Hương Tích và bữa trưa (Bữa trưa)"),
        description: loc("Walk or take the cable car up to the Perfume Pagoda, set inside a cave in the mountainside. The walk back down takes about an hour, and lunch is served at a local restaurant at the foot of the mountain.", "Đi bộ hoặc đi cáp treo lên chùa Hương, nằm trong hang giữa sườn núi. Chặng đi bộ xuống mất khoảng một giờ, bữa trưa được phục vụ tại một nhà hàng địa phương dưới chân núi."),
        activityLine: loc("Cable car or trek · Lunch", "Cáp treo hoặc đi bộ · Ăn trưa"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Thien Tru Pagoda and the return to Hanoi", "Chùa Thiên Trù và hành trình về Hà Nội"),
        description: loc("After lunch, visit Thien Tru Pagoda to see its old architecture from the Le dynasty. Take the rowboat back to the landing and drive to Hanoi, arriving at your hotel around 17:00.", "Sau bữa trưa, ghé chùa Thiên Trù để xem kiến trúc cổ thời Lê. Bạn đi đò trở lại bến rồi lên xe về Hà Nội, đến khách sạn khoảng 17:00."),
        activityLine: loc("Thien Tru Pagoda · Back at 17:00", "Chùa Thiên Trù · Về lúc 17:00"),
      },
    ],
    includes: [
      loc("Round-trip transfer by air-conditioned private vehicle", "Xe riêng có máy lạnh đưa đón hai chiều"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Rowboat on the Yen stream", "Đò trên suối Yến"),
    ],
    excludes: [
      loc("Cable car ticket (optional, extra cost)", "Vé cáp treo (tùy chọn, chi phí riêng)"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("How hard is the climb?", "Leo núi có khó không?"),
        answer: loc("You can take the cable car up, or walk. The walk down takes about an hour on stone steps, so wear comfortable shoes with a good grip.", "Bạn có thể đi cáp treo lên hoặc đi bộ. Chặng đi bộ xuống mất khoảng một giờ trên bậc đá, nên hãy mang giày thoải mái, bám tốt."),
      },
    ],
  },
  {
    slug: "private-bai-dinh-trang-an-full-day",
    title: loc("Trang An & Bai Dinh", "Tràng An & Bái Đính"),
    subtitle: loc("Private Bai Dinh Pagoda & Trang An", "Tour riêng Chùa Bái Đính & Tràng An"),
    location: loc("Ninh Binh, Vietnam", "Ninh Bình, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1675699589583-4fda60e50e52?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1626668045638-bac2ecbd73c6?auto=format&fit=max&w=1600&q=80",
      "/images/tours/ninh-binh-trang-an-boat.jpg",
      "https://images.unsplash.com/photo-1619855010417-fc1341e7cd7b?auto=format&fit=max&w=1600&q=80",
      "/images/tours/ninh-binh-trang-an-river.jpg",
      "https://images.unsplash.com/photo-1575986767230-8a0306af33ea?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Vietnam's largest pagoda in the morning, a sampan through the caves of Trang An in the afternoon, from a hotel pick-up in Hanoi.", "Ngôi chùa lớn nhất Việt Nam vào buổi sáng, chiều đi thuyền qua các hang động Tràng An, có xe đón tại khách sạn ở Hà Nội."),
    description: [
      loc("Ninh Binh offers two very different sides in a single day. Bai Dinh is huge and ceremonial, a temple complex with long galleries of Arhat statues and the largest bronze Buddha in the country.", "Ninh Bình cho bạn hai gương mặt rất khác nhau trong một ngày. Bái Đính rộng lớn và trang nghiêm, là quần thể chùa với những hành lang tượng La Hán dài và pho tượng Phật đồng lớn nhất cả nước."),
      loc("Trang An is the opposite: quiet water, cave tunnels low enough to make you duck and green limestone walls on both sides. A rower takes you through, and your guide tells you who built what and when.", "Tràng An thì ngược lại: mặt nước yên tĩnh, những hang xuyên núi thấp đến mức phải cúi đầu và vách đá vôi xanh hai bên. Người chèo đưa bạn đi qua, còn hướng dẫn viên kể về lịch sử từng nơi."),
    ],
    highlights: [
      loc("Bai Dinh Pagoda and its 500 Arhat statues", "Chùa Bái Đính và 500 tượng La Hán"),
      loc("The 100-ton bronze Buddha", "Tượng Phật đồng nặng 100 tấn"),
      loc("Sampan trip through the Trang An caves", "Đi thuyền qua các hang động Tràng An"),
      loc("Local lunch in Ninh Binh", "Bữa trưa đặc sản Ninh Bình"),
      loc("Private guide and driver from Hanoi", "Hướng dẫn viên và tài xế riêng từ Hà Nội"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Hanoi to Bai Dinh Pagoda", "Hà Nội đến chùa Bái Đính"),
        description: loc("Your guide and driver pick you up at 08:00 and drive south to Ninh Binh (about 2 hours). At Bai Dinh, walk through the long cloisters of Arhat statues and stand before the 10-metre bronze Buddha.", "Hướng dẫn viên và tài xế đón bạn lúc 08:00 và đi về phía nam đến Ninh Bình (khoảng 2 giờ). Tại Bái Đính, bạn đi dọc những hành lang dài với tượng La Hán và đứng trước pho tượng Phật đồng cao 10 mét."),
        activityLine: loc("Pick-up 08:00 · Bai Dinh Pagoda", "Đón khách 08:00 · Chùa Bái Đính"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch in Ninh Binh (Lunch)", "Bữa trưa tại Ninh Bình (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant, with Ninh Binh dishes such as goat and crispy rice.", "Bữa trưa tại một nhà hàng địa phương, với các món đặc sản Ninh Bình như dê núi và cơm cháy."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Trang An boat trip and the return", "Đi thuyền Tràng An và hành trình về"),
        description: loc("Board a sampan for a trip through the cave system of Trang An, passing Sang, Toi, Ba Giot and Nau Ruou caves. Your rower brings you back to the landing, and you drive to Hanoi to arrive around 17:30.", "Lên thuyền để đi qua hệ thống hang Tràng An, ngang qua các hang Sáng, Tối, Ba Giọt và Nấu Rượu. Người chèo đưa bạn về bến rồi xe đưa bạn về Hà Nội, đến nơi khoảng 17:30."),
        activityLine: loc("Trang An sampan · Back at 17:30", "Thuyền Tràng An · Về lúc 17:30"),
      },
    ],
    includes: [
      loc("Round-trip transfer by air-conditioned private vehicle", "Xe riêng có máy lạnh đưa đón hai chiều"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Sampan boat at Trang An", "Thuyền tại Tràng An"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional buggy ride at Bai Dinh", "Xe điện tại Bái Đính (tùy chọn)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Is the boat trip suitable for children and older travelers?", "Chuyến thuyền có phù hợp với trẻ em và người lớn tuổi không?"),
        answer: loc("Yes. You sit in a rowed sampan and wear a life jacket, and the trip is calm. Some caves are low, so you may need to lower your head.", "Có. Bạn ngồi trên thuyền chèo tay và mặc áo phao, chuyến đi êm. Một số hang khá thấp nên bạn có thể cần cúi đầu."),
      },
    ],
  },
  {
    slug: "private-hoa-lu-tam-coc-full-day",
    title: loc("Tam Coc & Hoa Lu", "Tam Cốc & Hoa Lư"),
    subtitle: loc("Private Hoa Lu – Tam Coc full day", "Tour riêng cả ngày Hoa Lư – Tam Cốc"),
    location: loc("Ninh Binh, Vietnam", "Ninh Bình, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1575986767340-5d17ae767ab0?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1678686780742-a7d4df70ec01?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1578564780301-bf5c828b6d69?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1699832219599-2a348fc03ce1?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1777789448380-9119e7517fc3?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Vietnam's first royal capital, a rower's trip beneath the cliffs of Tam Coc and a cycle ride to Bich Dong Pagoda.", "Kinh đô đầu tiên của Việt Nam, chuyến đò dưới vách đá Tam Cốc và đạp xe đến chùa Bích Động."),
    description: [
      loc("Hoa Lu was the capital of Vietnam in the tenth century, and two small temples there honour the kings who founded it. It is a short, quiet visit that explains why this region matters.", "Hoa Lư là kinh đô của Việt Nam vào thế kỷ thứ mười, và hai ngôi đền nhỏ ở đây thờ các vị vua đã lập nên kinh đô. Đây là chuyến thăm ngắn, yên tĩnh, giúp bạn hiểu vì sao vùng đất này quan trọng."),
      loc("After lunch, a rower takes you along the Ngo Dong river through three low caves at Tam Coc, between rice fields and sheer cliffs. You then cycle through the village to Bich Dong Pagoda and climb the steps for a view over the valley.", "Sau bữa trưa, người chèo đưa bạn đi dọc sông Ngô Đồng qua ba hang thấp ở Tam Cốc, giữa cánh đồng lúa và vách đá dựng đứng. Bạn tiếp tục đạp xe qua làng đến chùa Bích Động và leo bậc đá ngắm toàn cảnh thung lũng."),
    ],
    highlights: [
      loc("Hoa Lu ancient capital and the temples of King Dinh and King Le", "Cố đô Hoa Lư và đền vua Đinh, vua Lê"),
      loc("Sampan trip through the three caves of Tam Coc", "Đi thuyền qua ba hang động Tam Cốc"),
      loc("Cycling through the villages to Bich Dong Pagoda", "Đạp xe qua làng đến chùa Bích Động"),
      loc("Lunch with local dishes", "Bữa trưa các món địa phương"),
      loc("Private guide and driver from Hanoi", "Hướng dẫn viên và tài xế riêng từ Hà Nội"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Hanoi to Hoa Lu", "Hà Nội đến Hoa Lư"),
        description: loc("Your guide and driver pick you up at 08:00 for the drive to Ninh Binh (about 2 hours). Visit Hoa Lu, the old royal capital, and the two temples dedicated to King Dinh and King Le.", "Hướng dẫn viên và tài xế đón bạn lúc 08:00 để đi Ninh Bình (khoảng 2 giờ). Tham quan cố đô Hoa Lư và hai ngôi đền thờ vua Đinh và vua Lê."),
        activityLine: loc("Pick-up 08:00 · Hoa Lu temples", "Đón khách 08:00 · Đền Hoa Lư"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch near Tam Coc (Lunch)", "Bữa trưa gần Tam Cốc (Bữa trưa)"),
        description: loc("Lunch is served at a restaurant near Tam Coc, with Ninh Binh specialties.", "Bữa trưa tại một nhà hàng gần Tam Cốc, với các món đặc sản Ninh Bình."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Tam Coc sampan, Bich Dong and the return", "Thuyền Tam Cốc, chùa Bích Động và hành trình về"),
        description: loc("Take a sampan trip of around two hours on the river, then cycle to Bich Dong Pagoda and climb up for the view. Drive back to Hanoi and arrive in the late afternoon.", "Đi thuyền khoảng hai giờ trên sông, sau đó đạp xe đến chùa Bích Động và leo lên ngắm cảnh. Xe đưa bạn về Hà Nội, đến nơi vào cuối buổi chiều."),
        activityLine: loc("Tam Coc sampan · Cycling to Bich Dong", "Thuyền Tam Cốc · Đạp xe đến Bích Động"),
      },
    ],
    includes: [
      loc("Round-trip transfer by air-conditioned private vehicle", "Xe riêng có máy lạnh đưa đón hai chiều"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Sampan boat at Tam Coc and bicycle", "Thuyền Tam Cốc và xe đạp"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional Mua Cave climb", "Leo hang Múa (tùy chọn)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Can I skip the cycling?", "Tôi có thể bỏ phần đạp xe không?"),
        answer: loc("Yes. The cycle ride to Bich Dong Pagoda is easy, but you can go there by car instead if you prefer.", "Được. Chặng đạp xe đến chùa Bích Động khá dễ, nhưng bạn có thể đi bằng xe nếu muốn."),
      },
    ],
  },
  {
    slug: "private-hanoi-city-tour-full-day",
    title: loc("Hanoi Old Quarter & Temples", "Phố Cổ & Đền Chùa Hà Nội"),
    subtitle: loc("Private Hanoi city tour", "Tour riêng thành phố Hà Nội"),
    location: loc("Hanoi, Vietnam", "Hà Nội, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1599708153386-62bf3f035c78?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/38127389/pexels-photo-38127389.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/32381205/pexels-photo-32381205.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1718942900361-d01a1ee8d077?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A full day in the capital: the Ho Chi Minh complex, the Temple of Literature, the Museum of Ethnology and a cyclo ride through the Old Quarter.", "Một ngày trọn vẹn ở thủ đô: quần thể Hồ Chí Minh, Văn Miếu, Bảo tàng Dân tộc học và chuyến xích lô qua Phố Cổ."),
    description: [
      loc("Hanoi rewards a slow day. You begin with the quiet grounds around Ho Chi Minh's stilt house and the One Pillar Pagoda, then move on to the Temple of Literature, where students once came to sit the royal exams.", "Hà Nội xứng đáng với một ngày thong thả. Bạn bắt đầu với khuôn viên yên tĩnh quanh nhà sàn Bác Hồ và chùa Một Cột, rồi đến Văn Miếu, nơi các sĩ tử xưa từng đến dự thi."),
      loc("The afternoon brings the Museum of Ethnology and a cyclo ride through the Old Quarter's 36 streets, which is the easiest way to see how the city actually lives. The tour ends around 16:00 and you are free to wander.", "Buổi chiều là Bảo tàng Dân tộc học và chuyến xích lô qua 36 phố phường của Phố Cổ, cách dễ nhất để thấy thành phố thực sự sống ra sao. Tour kết thúc khoảng 16:00 và bạn tự do dạo phố."),
    ],
    highlights: [
      loc("Ho Chi Minh complex and the One Pillar Pagoda", "Khu di tích Hồ Chí Minh và chùa Một Cột"),
      loc("Temple of Literature, Vietnam's first university", "Văn Miếu, trường đại học đầu tiên của Việt Nam"),
      loc("Museum of Ethnology", "Bảo tàng Dân tộc học"),
      loc("Cyclo ride through the Old Quarter", "Đi xích lô qua Phố Cổ"),
      loc("Private guide and vehicle all day", "Hướng dẫn viên và xe riêng cả ngày"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Ho Chi Minh complex and One Pillar Pagoda", "Khu di tích Hồ Chí Minh và chùa Một Cột"),
        description: loc("Your guide meets you at your hotel at 08:00. Visit the Ho Chi Minh complex, including the Presidential Palace grounds and the stilt house, then the One Pillar Pagoda. The Mausoleum is closed on some days, so we adjust the order to suit.", "Hướng dẫn viên đón bạn tại khách sạn lúc 08:00. Tham quan khu di tích Hồ Chí Minh, gồm khuôn viên Phủ Chủ tịch và nhà sàn, rồi chùa Một Cột. Lăng đóng cửa vào một số ngày nên chúng tôi sẽ đổi thứ tự cho phù hợp."),
        activityLine: loc("Pick-up 08:00 · Ho Chi Minh complex", "Đón khách 08:00 · Khu di tích Hồ Chí Minh"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Temple of Literature and lunch (Lunch)", "Văn Miếu và bữa trưa (Bữa trưa)"),
        description: loc("Walk through the courtyards of the Temple of Literature and the stone stelae carved with the names of past scholars. Lunch follows at a local restaurant.", "Đi qua các sân của Văn Miếu và những tấm bia đá khắc tên các tiến sĩ xưa. Sau đó là bữa trưa tại một nhà hàng địa phương."),
        activityLine: loc("Temple of Literature · Lunch", "Văn Miếu · Ăn trưa"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Museum of Ethnology and the Old Quarter by cyclo", "Bảo tàng Dân tộc học và Phố Cổ bằng xích lô"),
        description: loc("Visit the Museum of Ethnology to see how Vietnam's 54 ethnic groups live. Then ride a cyclo through the Old Quarter at a slow pace. The tour ends around 16:00 and your guide drops you at your hotel.", "Tham quan Bảo tàng Dân tộc học để biết 54 dân tộc Việt Nam sinh sống thế nào. Sau đó đi xích lô thong thả qua Phố Cổ. Tour kết thúc khoảng 16:00 và hướng dẫn viên đưa bạn về khách sạn."),
        activityLine: loc("Museum of Ethnology · Cyclo ride", "Bảo tàng Dân tộc học · Đi xích lô"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle all day", "Xe riêng có máy lạnh cả ngày"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Cyclo ride in the Old Quarter", "Xích lô tại Phố Cổ"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Water puppet show (optional)", "Múa rối nước (tùy chọn)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("What should I wear to the temples?", "Tôi nên mặc gì khi vào đền chùa?"),
        answer: loc("Cover your shoulders and knees at temples and at the Ho Chi Minh complex. Comfortable walking shoes are best, because the day involves a lot of walking.", "Hãy che vai và đầu gối khi vào đền chùa và khu di tích Hồ Chí Minh. Giày đi bộ thoải mái là tốt nhất vì ngày hôm đó đi bộ khá nhiều."),
      },
    ],
  },
  {
    slug: "hanoi-private-motorbike-tour",
    title: loc("Hanoi by Motorbike", "Hà Nội bằng Xe Máy"),
    subtitle: loc("Hanoi private motorbike tour", "Tour xe máy riêng tại Hà Nội"),
    location: loc("Hanoi, Vietnam", "Hà Nội, Việt Nam"),
    category: loc("Adventure", "Mạo hiểm"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-snow",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/39325575/pexels-photo-39325575.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/5235168/pexels-photo-5235168.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/33267582/pexels-photo-33267582.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/1437618/pexels-photo-1437618.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/41016196/pexels-photo-41016196.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1553851935-53ad98305ad1?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Ride pillion with a local rider through the Old Quarter, across Long Bien Bridge and into the green gardens along the Red River.", "Ngồi sau xe máy cùng tài xế địa phương qua Phố Cổ, cầu Long Biên và những vườn xanh ven sông Hồng."),
    description: [
      loc("Hanoi is easiest to understand from a motorbike, in the middle of the traffic that defines it. Your rider and guide start with a safety briefing, then take you through back alleys, past the Opera House and out across the old Long Bien Bridge.", "Hà Nội dễ hiểu nhất khi ngồi trên xe máy, ngay giữa dòng xe cộ làm nên thành phố. Tài xế và hướng dẫn viên bắt đầu bằng phần hướng dẫn an toàn, rồi đưa bạn qua những ngõ nhỏ, ngang Nhà hát Lớn và qua cầu Long Biên cũ."),
      loc("Beyond the bridge, the pace slows: dirt paths between guava and banana trees, then a glass of bia hoi. The ride returns along West Lake and ends with lunch and an egg coffee.", "Qua cầu, nhịp độ chậm lại: những lối đất giữa vườn ổi và chuối, rồi một ly bia hơi. Chuyến đi quay về theo Hồ Tây và kết thúc bằng bữa trưa cùng một ly cà phê trứng."),
    ],
    highlights: [
      loc("Old Quarter alleys and the Opera House", "Ngõ nhỏ Phố Cổ và Nhà hát Lớn"),
      loc("Crossing Long Bien Bridge", "Qua cầu Long Biên"),
      loc("Riverside gardens and farmland", "Vườn và ruộng ven sông Hồng"),
      loc("A glass of bia hoi and West Lake", "Ly bia hơi và Hồ Tây"),
      loc("Local lunch and egg coffee", "Bữa trưa địa phương và cà phê trứng"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Safety briefing and the Old Quarter", "Hướng dẫn an toàn và Phố Cổ"),
        description: loc("Your guide and riders meet you at your hotel for a safety briefing and the plan for the day. Ride through the Old Quarter's back streets and past the Opera House, with stops for stories at each landmark.", "Hướng dẫn viên và tài xế gặp bạn tại khách sạn để hướng dẫn an toàn và trình bày kế hoạch trong ngày. Bạn đi qua những ngõ nhỏ Phố Cổ và Nhà hát Lớn, dừng lại nghe kể chuyện ở mỗi điểm."),
        activityLine: loc("Briefing at the hotel · Old Quarter", "Hướng dẫn tại khách sạn · Phố Cổ"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Long Bien Bridge and the riverside gardens", "Cầu Long Biên và vườn ven sông"),
        description: loc("Cross the Long Bien Bridge, built under French rule more than a hundred years ago, and ride down to the gardens and farmland on the river bank. Try a cold glass of bia hoi before you leave.", "Qua cầu Long Biên, xây từ thời Pháp thuộc hơn một trăm năm trước, rồi đi xuống những khu vườn và ruộng ven sông. Thử một ly bia hơi lạnh trước khi rời đi."),
        activityLine: loc("Long Bien Bridge · Bia hoi stop", "Cầu Long Biên · Thử bia hơi"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("West Lake, the train track and lunch (Lunch)", "Hồ Tây, đường tàu và bữa trưa (Bữa trưa)"),
        description: loc("Ride along West Lake, past the small lake where a B-52 bomber came down and the railway line that runs between the houses. The tour ends with lunch at a local eatery and an egg coffee.", "Chạy dọc Hồ Tây, qua hồ nhỏ nơi một chiếc B-52 rơi xuống và tuyến đường tàu chạy giữa các ngôi nhà. Tour kết thúc với bữa trưa tại quán địa phương và một ly cà phê trứng."),
        activityLine: loc("West Lake · Lunch and egg coffee", "Hồ Tây · Ăn trưa và cà phê trứng"),
      },
    ],
    includes: [
      loc("Motorbike with rider for each guest", "Xe máy kèm tài xế cho mỗi khách"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Helmet and safety briefing", "Mũ bảo hiểm và hướng dẫn an toàn"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Bia hoi and egg coffee", "Bia hơi và cà phê trứng"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Hotel transfers outside the Old Quarter area (on request)", "Đón tại khách sạn ngoài khu Phố Cổ (theo yêu cầu)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Do I need a motorbike license?", "Tôi có cần bằng lái xe máy không?"),
        answer: loc("No. You ride pillion behind an experienced local rider, and a helmet is provided. Your guide gives a safety briefing before you set off.", "Không. Bạn ngồi sau một tài xế địa phương có kinh nghiệm và được cấp mũ bảo hiểm. Hướng dẫn viên sẽ hướng dẫn an toàn trước khi xuất phát."),
      },
    ],
  },
  {
    slug: "bana-hills-tour",
    title: loc("Ba Na Hills & Golden Bridge", "Bà Nà Hills & Cầu Vàng"),
    subtitle: loc("Ba Na Hills", "Bà Nà Hills"),
    location: loc("Ba Na Hills, Da Nang, Vietnam", "Bà Nà Hills, Đà Nẵng, Việt Nam"),
    category: loc("Family", "Gia đình"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1719836731185-0ff5ad81d1fb?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1741138327956-dfa75763b50d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1582473789185-aa541f2c5cc6?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1693282815001-0471e68d3bc0?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1696993545245-2d1ed1c6a727?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A cable car to the clouds, the Golden Bridge held up by two stone hands and a French-style village on the mountain, with a private car from Da Nang or Hoi An.", "Cáp treo lên tầng mây, Cầu Vàng nâng bởi đôi bàn tay đá và ngôi làng kiểu Pháp trên núi, có xe riêng đón từ Đà Nẵng hoặc Hội An."),
    description: [
      loc("Ba Na Hills sits at around 1,500 metres, where the air is cooler and the mist moves through the gardens. The cable car ride up is already part of the show, with the sea and the coast falling away below.", "Bà Nà Hills nằm ở độ cao khoảng 1.500 mét, nơi không khí mát hơn và sương mù trôi qua những khu vườn. Chuyến cáp treo lên núi đã là một phần của trải nghiệm, với biển và bờ biển lùi dần bên dưới."),
      loc("At the top you can walk across the Golden Bridge, visit Linh Ung Pagoda and the wine cellar built by the French in the 1920s, and wander through the flower gardens. The afternoon is for the French village and the amusement park, then the cable car back down.", "Trên đỉnh, bạn có thể đi qua Cầu Vàng, ghé chùa Linh Ứng và hầm rượu do người Pháp xây từ những năm 1920, rồi dạo qua các vườn hoa. Buổi chiều dành cho làng Pháp và công viên giải trí, sau đó đi cáp treo xuống."),
    ],
    highlights: [
      loc("Cable car ride up the mountain", "Đi cáp treo lên núi"),
      loc("The Golden Bridge and its giant stone hands", "Cầu Vàng và đôi bàn tay đá khổng lồ"),
      loc("Linh Ung Pagoda and the French wine cellar", "Chùa Linh Ứng và hầm rượu Pháp"),
      loc("Le Jardin d'Amour flower gardens", "Vườn hoa Le Jardin d'Amour"),
      loc("French village and Fantasy Park", "Làng Pháp và Fantasy Park"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Da Nang to Ba Na Hills", "Đà Nẵng đến Bà Nà Hills"),
        description: loc("Your guide and driver pick you up at your hotel at 08:30 and drive to the cable car station. Ride up to the summit, then visit the wine cellar, the flower gardens and Linh Ung Pagoda.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn lúc 08:30 và đưa đến ga cáp treo. Đi cáp treo lên đỉnh, rồi tham quan hầm rượu, các vườn hoa và chùa Linh Ứng."),
        activityLine: loc("Pick-up 08:30 · Cable car", "Đón khách 08:30 · Cáp treo"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("The Golden Bridge and lunch (Lunch)", "Cầu Vàng và bữa trưa (Bữa trưa)"),
        description: loc("Walk across the Golden Bridge for the view over Da Nang and the surrounding hills. Lunch is served at a restaurant on the mountain.", "Đi qua Cầu Vàng ngắm Đà Nẵng và những ngọn đồi xung quanh. Bữa trưa tại một nhà hàng trên núi."),
        activityLine: loc("Golden Bridge · Lunch on the mountain", "Cầu Vàng · Ăn trưa trên núi"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("French village and the return", "Làng Pháp và hành trình về"),
        description: loc("Explore the French village with its square, church and old-style streets, and spend time at Fantasy Park. Take the cable car down and return to your hotel around 17:00.", "Khám phá làng Pháp với quảng trường, nhà thờ và những con phố kiểu cũ, rồi dành thời gian ở Fantasy Park. Đi cáp treo xuống và về khách sạn khoảng 17:00."),
        activityLine: loc("French village · Back at 17:00", "Làng Pháp · Về lúc 17:00"),
      },
    ],
    includes: [
      loc("Round-trip transfer by air-conditioned private vehicle", "Xe riêng có máy lạnh đưa đón hai chiều"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Cable car ticket and entrance to Ba Na Hills", "Vé cáp treo và vé vào Bà Nà Hills"),
      loc("Lunch on the mountain", "Bữa trưa trên núi"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Wax museum, wine cellar tasting and paid games", "Bảo tàng tượng sáp, nếm rượu và các trò chơi tính phí"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("What should I bring to Ba Na Hills?", "Tôi nên mang gì lên Bà Nà Hills?"),
        answer: loc("It is cooler and often misty at the top, so bring a light jacket, sun protection and comfortable shoes. Queues can be long on weekends and holidays.", "Trên đỉnh mát hơn và thường có sương, nên hãy mang áo khoác mỏng, đồ chống nắng và giày thoải mái. Cuối tuần và ngày lễ có thể phải xếp hàng lâu."),
      },
    ],
  },
  {
    slug: "danang-city-tour",
    title: loc("Da Nang City Explorer", "Khám Phá Đà Nẵng"),
    subtitle: loc("Da Nang city tour", "Tour thành phố Đà Nẵng"),
    location: loc("Da Nang, Vietnam", "Đà Nẵng, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1674296067534-0f9769040781?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1558002890-c0b30998d1e6?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1700796502868-463e9b8eb52f?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1719836731185-0ff5ad81d1fb?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("The Cham Museum, the Marble Mountains, the Son Tra Peninsula and a swim at My Khe beach in one relaxed day.", "Bảo tàng Chăm, Ngũ Hành Sơn, bán đảo Sơn Trà và buổi tắm biển Mỹ Khê trong một ngày thư thả."),
    description: [
      loc("Da Nang is a young city with an old story. The Cham Museum holds the best collection of sandstone sculpture from the Cham kingdom, and the Marble Mountains next door have caves, pagodas and small shrines carved into the rock.", "Đà Nẵng là thành phố trẻ với câu chuyện cổ. Bảo tàng Chăm giữ bộ sưu tập điêu khắc sa thạch tiêu biểu nhất của vương quốc Chăm, và Ngũ Hành Sơn ngay bên cạnh có hang động, chùa và miếu nhỏ khắc vào đá."),
      loc("After lunch you drive up the Son Tra Peninsula, where the Lady Buddha at Linh Ung Pagoda looks out to sea and the road gives views over the whole bay. The day ends with free time on My Khe beach.", "Sau bữa trưa, xe đưa bạn lên bán đảo Sơn Trà, nơi tượng Phật Bà ở chùa Linh Ứng nhìn ra biển và con đường cho tầm nhìn bao quát cả vịnh. Ngày kết thúc với thời gian tự do trên bãi biển Mỹ Khê."),
    ],
    highlights: [
      loc("Cham Museum and its sandstone sculptures", "Bảo tàng Chăm và các tác phẩm sa thạch"),
      loc("Marble Mountains and cave pagodas", "Ngũ Hành Sơn và các chùa trong hang"),
      loc("Linh Ung Pagoda and the Lady Buddha", "Chùa Linh Ứng và tượng Phật Bà"),
      loc("Son Tra Peninsula viewpoints", "Các điểm ngắm cảnh bán đảo Sơn Trà"),
      loc("Time to swim at My Khe beach", "Tắm biển Mỹ Khê"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Cham Museum and the Marble Mountains", "Bảo tàng Chăm và Ngũ Hành Sơn"),
        description: loc("Your guide and driver pick you up at your hotel in Da Nang. Visit the Cham Museum, then climb the Marble Mountains to see the caves, pagodas and viewpoints.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn ở Đà Nẵng. Tham quan Bảo tàng Chăm, rồi leo Ngũ Hành Sơn xem hang động, chùa và các điểm ngắm cảnh."),
        activityLine: loc("Cham Museum · Marble Mountains", "Bảo tàng Chăm · Ngũ Hành Sơn"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch in Da Nang (Lunch)", "Bữa trưa tại Đà Nẵng (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant, with Central Vietnam dishes such as Quang noodles.", "Bữa trưa tại một nhà hàng địa phương, với các món miền Trung như mì Quảng."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Son Tra Peninsula and My Khe beach", "Bán đảo Sơn Trà và biển Mỹ Khê"),
        description: loc("Drive around the Son Tra Peninsula, stop at the old radar station and visit Linh Ung Pagoda. Finish with free time on My Khe beach before you return to your hotel.", "Đi vòng bán đảo Sơn Trà, dừng tại đài radar cũ và thăm chùa Linh Ứng. Kết thúc với thời gian tự do trên bãi biển Mỹ Khê trước khi về khách sạn."),
        activityLine: loc("Son Tra · Linh Ung Pagoda · My Khe beach", "Sơn Trà · Chùa Linh Ứng · Biển Mỹ Khê"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle all day", "Xe riêng có máy lạnh cả ngày"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Elevator at the Marble Mountains (optional)", "Thang máy ở Ngũ Hành Sơn (tùy chọn)"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Can I combine this with Hoi An?", "Tôi có thể kết hợp với Hội An không?"),
        answer: loc("Yes, ask your trip designer. We can shorten the Da Nang stops and add Hoi An, or arrange a transfer between the two cities.", "Được, hãy hỏi người thiết kế hành trình. Chúng tôi có thể rút ngắn các điểm ở Đà Nẵng và thêm Hội An, hoặc sắp xếp xe đưa giữa hai thành phố."),
      },
    ],
  },
  {
    slug: "hoi-an-ancient-town-full-day",
    title: loc("Hoi An Ancient Town", "Phố Cổ Hội An"),
    subtitle: loc("Hoi An Ancient Town full day", "Tour cả ngày Phố Cổ Hội An"),
    location: loc("Hoi An, Vietnam", "Hội An, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1728012046416-a04bcd94b832?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1701397955118-79059690ef50?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1778809848221-effdbae7037d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1563354860-799d15199ac3?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/33501206/pexels-photo-33501206.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1585926449367-64689895b3fe?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Merchant houses, the Japanese Covered Bridge, a lantern workshop and a boat trip to a pottery village, all in one day in Hoi An.", "Nhà cổ, Chùa Cầu, xưởng làm đèn lồng và chuyến thuyền đến làng gốm, tất cả trong một ngày ở Hội An."),
    description: [
      loc("Hoi An was one of Southeast Asia's busiest trading ports, and the old town still shows it. Your guide takes you through merchant houses, the Fujian assembly hall and the Japanese Covered Bridge, which is around 400 years old.", "Hội An từng là một trong những thương cảng nhộn nhịp nhất Đông Nam Á, và phố cổ vẫn còn dấu vết đó. Hướng dẫn viên đưa bạn qua những nhà cổ, hội quán Phúc Kiến và Chùa Cầu, có tuổi đời khoảng 400 năm."),
      loc("At a lantern workshop you watch the silk and bamboo come together, and make a small lantern of your own to take home. The afternoon is a quiet boat trip on the Thu Bon river to Thanh Ha, a village that has made pottery for generations.", "Tại xưởng làm đèn lồng, bạn xem lụa và tre được kết lại thành đèn, rồi tự làm một chiếc nhỏ mang về. Buổi chiều là chuyến thuyền yên tĩnh trên sông Thu Bồn đến Thanh Hà, ngôi làng làm gốm qua nhiều thế hệ."),
    ],
    highlights: [
      loc("Merchant houses and the Fujian assembly hall", "Nhà cổ và hội quán Phúc Kiến"),
      loc("The Japanese Covered Bridge", "Chùa Cầu"),
      loc("Make your own silk lantern", "Tự tay làm đèn lồng lụa"),
      loc("Boat trip on the Thu Bon river", "Đi thuyền trên sông Thu Bồn"),
      loc("Thanh Ha pottery village", "Làng gốm Thanh Hà"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("The old town and the lantern workshop", "Phố cổ và xưởng làm đèn lồng"),
        description: loc("Your guide meets you at your hotel in the morning and walks you through the old town: merchant houses, the Fujian assembly hall, the Japanese Covered Bridge and the riverside market. Then visit a lantern workshop and make a small lantern yourself.", "Hướng dẫn viên đón bạn tại khách sạn vào buổi sáng và dẫn bạn đi qua phố cổ: nhà cổ, hội quán Phúc Kiến, Chùa Cầu và chợ ven sông. Sau đó ghé xưởng đèn lồng và tự làm một chiếc đèn nhỏ."),
        activityLine: loc("Old town walk · Lantern making", "Dạo phố cổ · Làm đèn lồng"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch in the old town (Lunch)", "Bữa trưa tại phố cổ (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant, with the town's signature dishes such as cao lau noodles and white rose dumplings.", "Bữa trưa tại một nhà hàng địa phương, với các món đặc trưng như cao lầu và bánh bao bánh vạc."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Thu Bon river and Thanh Ha pottery village", "Sông Thu Bồn và làng gốm Thanh Hà"),
        description: loc("Take a boat along the Thu Bon river to Thanh Ha pottery village and watch the potters at work. Return to Hoi An and transfer back to your hotel.", "Đi thuyền dọc sông Thu Bồn đến làng gốm Thanh Hà và xem các nghệ nhân làm việc. Quay lại Hội An và đưa về khách sạn."),
        activityLine: loc("River boat · Pottery village", "Thuyền trên sông · Làng gốm"),
      },
    ],
    includes: [
      loc("Private vehicle for transfers", "Xe riêng cho các chặng di chuyển"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Old town ticket and entrance fees", "Vé phố cổ và vé tham quan"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Boat on the Thu Bon river and lantern workshop", "Thuyền trên sông Thu Bồn và xưởng đèn lồng"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Shopping and tailoring", "Mua sắm và may đo"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Can I take the lantern I make home?", "Tôi có thể mang đèn lồng đã làm về không?"),
        answer: loc("Yes. The lanterns fold flat, so they are easy to pack in your luggage.", "Được. Đèn lồng có thể gấp phẳng nên rất dễ xếp vào hành lý."),
      },
    ],
  },
  {
    slug: "hoi-an-cycling-tour",
    title: loc("Hoi An by Bicycle", "Hội An bằng Xe Đạp"),
    subtitle: loc("Hoi An cycling tour", "Tour đạp xe Hội An"),
    location: loc("Hoi An, Vietnam", "Hội An, Việt Nam"),
    category: loc("Adventure", "Mạo hiểm"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1682135604357-f64f7311e5c2?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1714575515505-5fc741e7fc4b?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1771348763473-2263cbf2ed94?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1775795640743-9bf3ba65c9e9?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1750316025900-a40f88744828?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Cycle through rice fields to a vegetable village, row a basket boat in the coconut forest and cook lunch with a local family.", "Đạp xe qua cánh đồng lúa đến làng rau, chèo thuyền thúng trong rừng dừa và nấu bữa trưa cùng một gia đình địa phương."),
    description: [
      loc("This is Hoi An away from the tourist streets. You cycle out of the old town on quiet country roads, past rice fields and small villages, to Tra Que, where families grow herbs and vegetables without chemicals.", "Đây là Hội An ngoài những con phố du lịch. Bạn đạp xe rời phố cổ trên những con đường quê yên tĩnh, qua cánh đồng lúa và các làng nhỏ, đến Trà Quế, nơi các gia đình trồng rau và rau thơm không dùng hóa chất."),
      loc("You work in the gardens with a farmer, ride on to the fishing village and coconut forest of Bay Mau, and row a basket boat between the palms. Lunch is cooked with a local family, and you return to your hotel in the mid-afternoon.", "Bạn làm vườn cùng một người nông dân, đạp tiếp đến làng chài và rừng dừa Bảy Mẫu, rồi chèo thuyền thúng giữa những hàng dừa nước. Bữa trưa được nấu cùng một gia đình địa phương và bạn về khách sạn vào giữa buổi chiều."),
    ],
    highlights: [
      loc("Cycling through rice fields and country lanes", "Đạp xe qua cánh đồng lúa và đường quê"),
      loc("Gardening with a farmer in Tra Que village", "Làm vườn cùng nông dân ở làng rau Trà Quế"),
      loc("Basket boat in the Bay Mau coconut forest", "Thuyền thúng trong rừng dừa Bảy Mẫu"),
      loc("Herbal foot bath", "Ngâm chân thảo dược"),
      loc("Lunch cooked with a local family", "Bữa trưa nấu cùng gia đình địa phương"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Cycling to Tra Que vegetable village", "Đạp xe đến làng rau Trà Quế"),
        description: loc("Your guide meets you in your hotel lobby at 08:30 and fits your bicycle. Cycle out through the rice fields to Tra Que, where you walk through the gardens and help the farmer water, sow and tend the herbs.", "Hướng dẫn viên gặp bạn tại sảnh khách sạn lúc 08:30 và chỉnh xe đạp cho bạn. Đạp xe qua cánh đồng lúa đến Trà Quế, đi dạo qua các vườn rau và giúp người nông dân tưới nước, gieo hạt và chăm sóc rau thơm."),
        activityLine: loc("Pick-up 08:30 · Cycling · Garden work", "Đón khách 08:30 · Đạp xe · Làm vườn"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Bay Mau coconut forest and lunch (Lunch)", "Rừng dừa Bảy Mẫu và bữa trưa (Bữa trưa)"),
        description: loc("Continue to the fishing village and the Bay Mau coconut forest. Row a basket boat among the palms, enjoy a herbal foot bath, and prepare lunch together with a local family.", "Tiếp tục đến làng chài và rừng dừa Bảy Mẫu. Chèo thuyền thúng giữa những hàng dừa nước, ngâm chân thảo dược và cùng chuẩn bị bữa trưa với một gia đình địa phương."),
        activityLine: loc("Basket boat · Foot bath · Lunch", "Thuyền thúng · Ngâm chân · Ăn trưa"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Rest and return to Hoi An", "Nghỉ ngơi và trở về Hội An"),
        description: loc("After lunch, take a short rest. A car takes you back to your hotel at around 15:30, and the rest of the day is yours.", "Sau bữa trưa, bạn nghỉ ngơi một chút. Xe đưa bạn về khách sạn khoảng 15:30, phần còn lại của ngày là của bạn."),
        activityLine: loc("Back at the hotel around 15:30", "Về khách sạn khoảng 15:30"),
      },
    ],
    includes: [
      loc("Bicycle and helmet", "Xe đạp và mũ bảo hiểm"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Basket boat ride and herbal foot bath", "Thuyền thúng và ngâm chân thảo dược"),
      loc("Lunch with a local family", "Bữa trưa cùng gia đình địa phương"),
      loc("Car transfer back to the hotel", "Xe đưa về khách sạn"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Entrance fees outside the program", "Vé tham quan ngoài chương trình"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Is cycling suitable for beginners?", "Đạp xe có phù hợp với người mới không?"),
        answer: loc("Yes. The route is flat and the pace is slow, mostly on quiet country roads. If you prefer not to cycle part of the way, tell your guide.", "Có. Cung đường bằng phẳng, nhịp độ chậm, phần lớn là đường quê yên tĩnh. Nếu bạn không muốn đạp một đoạn nào đó, hãy báo hướng dẫn viên."),
      },
    ],
  },
  {
    slug: "hoi-an-cooking-class-half-day",
    title: loc("Hoi An Cooking Experience", "Trải Nghiệm Nấu Ăn Hội An"),
    subtitle: loc("Hoi An cooking class half day", "Lớp học nấu ăn Hội An nửa ngày"),
    location: loc("Hoi An, Vietnam", "Hội An, Việt Nam"),
    category: loc("Culinary", "Ẩm thực"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("Half Day", "Nửa Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1699670425934-b30d13e63fea?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1751810000353-2c664492be53?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/33022451/pexels-photo-33022451.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/32914304/pexels-photo-32914304.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1583316175701-0bc5f25a0a44?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Shop in the market, cruise to a cooking school by the river and eat the dishes you cook, all before the early afternoon.", "Đi chợ, đi thuyền đến trường nấu ăn bên sông và thưởng thức những món bạn tự nấu, tất cả trước đầu giờ chiều."),
    description: [
      loc("The morning starts at the market, where your guide explains the herbs, noodles and river fish that make up Hoi An's cooking. You buy a few ingredients and talk to the sellers.", "Buổi sáng bắt đầu ở chợ, nơi hướng dẫn viên giải thích các loại rau thơm, mì và cá sông làm nên món ăn Hội An. Bạn mua vài nguyên liệu và trò chuyện với người bán."),
      loc("A short boat ride takes you to a cooking school on the river. After a walk through the herb garden, the chefs show each dish and you cook it yourself, then sit down to eat what you made.", "Một chuyến thuyền ngắn đưa bạn đến trường nấu ăn bên sông. Sau khi dạo qua vườn rau thơm, các đầu bếp trình diễn từng món và bạn tự nấu, rồi ngồi xuống thưởng thức thành quả."),
    ],
    highlights: [
      loc("Morning visit to Hoi An's market", "Tham quan chợ Hội An buổi sáng"),
      loc("Boat trip along the river to the cooking school", "Đi thuyền dọc sông đến trường nấu ăn"),
      loc("Herb garden walk", "Dạo vườn rau thơm"),
      loc("Two-hour hands-on cooking lesson", "Lớp học nấu ăn thực hành hai giờ"),
      loc("Lunch of the dishes you cooked", "Bữa trưa với các món bạn tự nấu"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Welcome drink and the market", "Nước chào mừng và chợ"),
        description: loc("Meet your host at 08:15 in the old town for a welcome drink. Walk through the colourful market, learn the ingredients and talk with the vendors.", "Gặp người hướng dẫn lúc 08:15 tại phố cổ để dùng nước chào mừng. Đi qua khu chợ nhiều màu sắc, tìm hiểu nguyên liệu và trò chuyện với người bán."),
        activityLine: loc("Meet 08:15 · Market visit", "Gặp lúc 08:15 · Đi chợ"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("River boat and the cooking lesson", "Thuyền sông và lớp nấu ăn"),
        description: loc("Cruise along the river for about 25 minutes to the cooking school. Walk through the herb garden, then cook for around two hours, with the chef demonstrating each dish first.", "Đi thuyền dọc sông khoảng 25 phút đến trường nấu ăn. Dạo qua vườn rau thơm, rồi nấu khoảng hai giờ, với đầu bếp trình diễn từng món trước."),
        activityLine: loc("River boat · Cooking lesson", "Thuyền sông · Lớp nấu ăn"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Lunch and return (Lunch)", "Bữa trưa và trở về (Bữa trưa)"),
        description: loc("Sit down to the dishes you cooked, such as fresh rice-paper rolls, Hoi An pancakes and Quang noodles. The class finishes around 13:00 and you return to the old town.", "Ngồi xuống thưởng thức những món bạn đã nấu, như gỏi cuốn, bánh xèo Hội An và mì Quảng. Lớp học kết thúc khoảng 13:00 và bạn trở về phố cổ."),
        activityLine: loc("Lunch · Finish around 13:00", "Ăn trưa · Kết thúc khoảng 13:00"),
      },
    ],
    includes: [
      loc("English-speaking host and instructor", "Người hướng dẫn và đầu bếp nói tiếng Anh"),
      loc("Market visit and river boat", "Đi chợ và thuyền trên sông"),
      loc("Ingredients and recipe notes", "Nguyên liệu và công thức"),
      loc("Lunch of the dishes you cook", "Bữa trưa với các món bạn nấu"),
      loc("Welcome drink", "Nước chào mừng"),
    ],
    excludes: [
      loc("Hotel pick-up (on request)", "Đón tại khách sạn (theo yêu cầu)"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where do we meet?", "Chúng ta gặp nhau ở đâu?"),
        answer: loc("We meet in the old town of Hoi An. We confirm the exact meeting point and time with you the day before.", "Chúng ta gặp nhau ở phố cổ Hội An. Chúng tôi sẽ xác nhận điểm hẹn và giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Can you cook for vegetarians or guests with allergies?", "Có thể nấu cho khách ăn chay hoặc dị ứng không?"),
        answer: loc("Yes. Tell us in your enquiry and the kitchen will adapt the menu. A vegetarian lunch is available on request.", "Được. Hãy cho chúng tôi biết khi gửi yêu cầu và bếp sẽ điều chỉnh thực đơn. Có thể phục vụ bữa trưa chay nếu bạn yêu cầu."),
      },
    ],
  },
  {
    slug: "mekong-delta-1-day-tour",
    title: loc("Mekong River Life", "Cuộc Sống Sông Mekong"),
    subtitle: loc("Mekong Delta day tour (group or private)", "Tour trong ngày Đồng bằng sông Cửu Long (ghép đoàn hoặc riêng)"),
    location: loc("Ben Tre, Mekong Delta, Vietnam", "Bến Tre, Đồng bằng sông Cửu Long, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private or shared group", "Nhóm riêng hoặc ghép đoàn"),
    gradient: "gradient-snow",
    tourType: loc("Private or group tour", "Tour riêng hoặc tour ghép đoàn"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1624937195771-358add2e0d9d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1543411789-1a67a2ac05c6?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1589562337460-9d825d2cd5a2?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/14434745/pexels-photo-14434745.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/8280835/pexels-photo-8280835.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("A day on the water in the Mekong Delta: canals, coconut workshops, village lanes and a sampan under the coconut palms, from Saigon.", "Một ngày trên sông nước miền Tây: kênh rạch, xưởng dừa, đường làng và chuyến xuồng dưới tán dừa nước, khởi hành từ Sài Gòn."),
    description: [
      loc("The Mekong Delta is only a morning's drive from Saigon, but the pace is a world away. At Ben Tre, the province known for coconuts, you leave the road behind and travel by small boat along the canals.", "Đồng bằng sông Cửu Long chỉ cách Sài Gòn một buổi sáng đi xe, nhưng nhịp sống hoàn toàn khác. Ở Bến Tre, vùng đất của dừa, bạn rời đường bộ và đi thuyền nhỏ dọc các con kênh."),
      loc("You see how bricks, coconut products and woven mats are made, walk along village lanes with a local guide and taste tropical fruit. Lunch is at a riverside restaurant, and a sampan trip along the narrow coconut canals finishes the day.", "Bạn xem cách làm gạch, các sản phẩm từ dừa và chiếu dệt, đi dạo trên đường làng cùng hướng dẫn viên và nếm trái cây nhiệt đới. Bữa trưa ở nhà hàng ven sông, và chuyến xuồng trên những con kênh dừa nước hẹp kết thúc ngày."),
    ],
    highlights: [
      loc("Boat trip along the Mekong canals", "Đi thuyền trên các kênh miền Tây"),
      loc("Coconut, brick and mat-weaving workshops", "Xưởng dừa, gạch và dệt chiếu"),
      loc("Village walk and tropical fruit tasting", "Dạo làng và nếm trái cây nhiệt đới"),
      loc("Xe loi ride or cycling under the palms", "Đi xe lôi hoặc đạp xe dưới hàng dừa"),
      loc("Sampan trip through the coconut canals", "Đi xuồng qua kênh dừa nước"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Saigon to Ben Tre", "Sài Gòn đến Bến Tre"),
        description: loc("Your guide picks you up in Saigon after breakfast and drives south to Ben Tre (about 2.5 hours). Board a boat along the river to visit a brick kiln, a coconut workshop and a mat-weaving house.", "Hướng dẫn viên đón bạn ở Sài Gòn sau bữa sáng và đi về phía nam đến Bến Tre (khoảng 2,5 giờ). Lên thuyền dọc sông để tham quan lò gạch, xưởng dừa và nhà dệt chiếu."),
        activityLine: loc("Pick-up after breakfast · River boat", "Đón sau bữa sáng · Thuyền trên sông"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Village walk and lunch (Lunch)", "Dạo làng và bữa trưa (Bữa trưa)"),
        description: loc("Walk through a quiet village, taste fresh fruit, and explore by xe loi or bicycle under rows of coconut palms. Lunch is served at a riverside restaurant.", "Đi dạo qua một ngôi làng yên tĩnh, nếm trái cây tươi và khám phá bằng xe lôi hoặc xe đạp dưới những hàng dừa. Bữa trưa tại một nhà hàng ven sông."),
        activityLine: loc("Village walk · Lunch by the river", "Dạo làng · Ăn trưa ven sông"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Sampan and the return to Saigon", "Xuồng và trở về Sài Gòn"),
        description: loc("Row a sampan along the narrow coconut canals, then take the boat back to the pier. Drive back to Saigon and arrive in the early evening.", "Chèo xuồng dọc các kênh dừa nước hẹp, rồi đi thuyền về bến. Xe đưa bạn trở lại Sài Gòn, đến nơi vào đầu giờ tối."),
        activityLine: loc("Sampan · Return to Saigon", "Xuồng · Về Sài Gòn"),
      },
    ],
    includes: [
      loc("Transfer by air-conditioned vehicle from Saigon", "Xe máy lạnh đưa đón từ Sài Gòn"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Boat and sampan trips", "Thuyền và xuồng"),
      loc("Lunch at a riverside restaurant", "Bữa trưa tại nhà hàng ven sông"),
      loc("Entrance fees and fruit tasting", "Vé tham quan và nếm trái cây"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Hotel pick-up outside central districts (on request)", "Đón khách sạn ngoài khu trung tâm (theo yêu cầu)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Should I choose a group or a private tour?", "Tôi nên chọn tour ghép đoàn hay tour riêng?"),
        answer: loc("A group tour is lower in price and runs on a set schedule. A private tour lets you change the pace and the stops. Tell us which you prefer and we will quote both.", "Tour ghép đoàn có giá thấp hơn và đi theo lịch cố định. Tour riêng cho phép bạn đổi nhịp độ và các điểm dừng. Hãy cho chúng tôi biết bạn thích loại nào, chúng tôi sẽ báo giá cả hai."),
      },
    ],
  },
  {
    slug: "ho-chi-minh-city-tour-1-day",
    title: loc("Saigon City Discovery", "Khám Phá Sài Gòn"),
    subtitle: loc("Ho Chi Minh City tour", "Tour thành phố Hồ Chí Minh"),
    location: loc("Ho Chi Minh City, Vietnam", "TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/5435082/pexels-photo-5435082.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1748591646636-ad5132fed078?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1591866605101-67aa6d498cce?auto=format&fit=max&w=1600&q=80",
      "/images/tours/vespa-tour-saigon-street.jpg",
    ],
    summary: loc("From the Reunification Palace and French colonial landmarks to Cholon's temples, a full day through Saigon's past and present.", "Từ Dinh Độc Lập và các công trình thời Pháp đến những ngôi chùa ở Chợ Lớn, một ngày trọn vẹn qua quá khứ và hiện tại của Sài Gòn."),
    description: [
      loc("Saigon is fast, loud and layered. The morning covers the main historic sights: the Reunification Palace, the War Remnants Museum, the red-brick Notre-Dame Cathedral and the Central Post Office.", "Sài Gòn nhanh, ồn ào và nhiều lớp. Buổi sáng đi qua các di tích lịch sử chính: Dinh Độc Lập, Bảo tàng Chứng tích Chiến tranh, Nhà thờ Đức Bà gạch đỏ và Bưu điện Trung tâm."),
      loc("After lunch you head east to Giac Lam, the oldest pagoda in the city, and then to Cholon, the Chinese quarter, to visit Thien Hau Temple. The day ends at Ben Thanh Market in the city centre.", "Sau bữa trưa, bạn đi về phía đông đến chùa Giác Lâm, ngôi chùa cổ nhất thành phố, rồi sang Chợ Lớn, khu người Hoa, thăm chùa Bà Thiên Hậu. Ngày kết thúc ở chợ Bến Thành giữa trung tâm."),
    ],
    highlights: [
      loc("Reunification Palace", "Dinh Độc Lập"),
      loc("War Remnants Museum", "Bảo tàng Chứng tích Chiến tranh"),
      loc("Notre-Dame Cathedral and the Central Post Office", "Nhà thờ Đức Bà và Bưu điện Trung tâm"),
      loc("Giac Lam Pagoda and Thien Hau Temple in Cholon", "Chùa Giác Lâm và chùa Bà Thiên Hậu ở Chợ Lớn"),
      loc("Ben Thanh Market", "Chợ Bến Thành"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Reunification Palace and the colonial centre", "Dinh Độc Lập và trung tâm thời Pháp"),
        description: loc("Your guide and driver pick you up at your hotel at 08:00. Start at the Reunification Palace, visit the War Remnants Museum, then stop at Notre-Dame Cathedral and the Central Post Office.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn lúc 08:00. Bắt đầu ở Dinh Độc Lập, thăm Bảo tàng Chứng tích Chiến tranh, rồi dừng ở Nhà thờ Đức Bà và Bưu điện Trung tâm."),
        activityLine: loc("Pick-up 08:00 · Palace and museum", "Đón khách 08:00 · Dinh Độc Lập và bảo tàng"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch in the city (Lunch)", "Bữa trưa trong thành phố (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant, followed by a short rest before the afternoon.", "Bữa trưa tại một nhà hàng địa phương, sau đó nghỉ ngắn trước buổi chiều."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Giac Lam, Cholon and Ben Thanh Market", "Giác Lâm, Chợ Lớn và chợ Bến Thành"),
        description: loc("Visit Giac Lam Pagoda, built in 1774, then go on to the Cholon quarter and Thien Hau Temple. End at Ben Thanh Market, then return to your hotel.", "Thăm chùa Giác Lâm, xây năm 1774, rồi đến khu Chợ Lớn và chùa Bà Thiên Hậu. Kết thúc ở chợ Bến Thành, sau đó về khách sạn."),
        activityLine: loc("Giac Lam · Cholon · Ben Thanh Market", "Giác Lâm · Chợ Lớn · Chợ Bến Thành"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle all day", "Xe riêng có máy lạnh cả ngày"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Shopping", "Mua sắm"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Is the War Remnants Museum suitable for children?", "Bảo tàng Chứng tích Chiến tranh có phù hợp với trẻ em không?"),
        answer: loc("Some displays contain strong images. Your guide can shorten the visit or skip it if you are travelling with younger children.", "Một số trưng bày có hình ảnh mạnh. Hướng dẫn viên có thể rút ngắn hoặc bỏ qua điểm này nếu bạn đi cùng trẻ nhỏ."),
      },
    ],
  },
  {
    slug: "ho-chi-minh-cu-chi-tunnels-full-day",
    title: loc("Cu Chi Tunnels", "Địa Đạo Củ Chi"),
    subtitle: loc("Ho Chi Minh City & Cu Chi Tunnels", "TP. Hồ Chí Minh & Địa đạo Củ Chi"),
    location: loc("Cu Chi & Ho Chi Minh City, Vietnam", "Củ Chi & TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/5531163/pexels-photo-5531163.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/31832778/pexels-photo-31832778.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/5435082/pexels-photo-5435082.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1748591646636-ad5132fed078?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("The Cu Chi Tunnels in the morning, then Saigon's main landmarks in the afternoon, finishing at Ben Thanh Market.", "Địa đạo Củ Chi vào buổi sáng, rồi những địa danh chính của Sài Gòn vào buổi chiều, kết thúc ở chợ Bến Thành."),
    description: [
      loc("The Cu Chi Tunnels are a network of narrow underground passages built during the war, with living quarters, kitchens and field hospitals hidden below the forest. You watch a short film, crawl through a section of tunnel and see the traps and bomb craters above ground.", "Địa đạo Củ Chi là mạng lưới đường hầm hẹp được đào trong chiến tranh, có nơi ở, bếp và bệnh xá dã chiến ẩn dưới rừng. Bạn xem một đoạn phim ngắn, chui qua một đoạn hầm và xem các bẫy cùng hố bom trên mặt đất."),
      loc("You are back in Saigon by about 14:00, with the afternoon given to Notre-Dame Cathedral, the Central Post Office and the Reunification Palace, then free time at Ben Thanh Market. It is a long day, but it covers both the war story and the city itself.", "Bạn về lại Sài Gòn khoảng 14:00, buổi chiều dành cho Nhà thờ Đức Bà, Bưu điện Trung tâm và Dinh Độc Lập, rồi có thời gian tự do ở chợ Bến Thành. Đây là ngày dài nhưng bao gồm cả câu chuyện chiến tranh lẫn thành phố."),
    ],
    highlights: [
      loc("Cu Chi Tunnels with a short introductory film", "Địa đạo Củ Chi và phim giới thiệu ngắn"),
      loc("Crawl through a tunnel section", "Chui qua một đoạn địa đạo"),
      loc("Notre-Dame Cathedral and the Central Post Office", "Nhà thờ Đức Bà và Bưu điện Trung tâm"),
      loc("Reunification Palace", "Dinh Độc Lập"),
      loc("Ben Thanh Market", "Chợ Bến Thành"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Saigon to the Cu Chi Tunnels", "Sài Gòn đến Địa đạo Củ Chi"),
        description: loc("Your guide and driver pick you up at 08:30 and drive to Cu Chi (about 1.5 hours). Watch the introductory film, then spend about an hour exploring the tunnels, the traps and the bomb craters.", "Hướng dẫn viên và tài xế đón bạn lúc 08:30 và đi Củ Chi (khoảng 1,5 giờ). Xem phim giới thiệu, rồi dành khoảng một giờ khám phá các đường hầm, bẫy và hố bom."),
        activityLine: loc("Pick-up 08:30 · Cu Chi Tunnels", "Đón khách 08:30 · Địa đạo Củ Chi"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch and the return (Lunch)", "Bữa trưa và trở về (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant near the site. Drive back to Saigon and arrive around 14:00.", "Bữa trưa tại một nhà hàng địa phương gần khu di tích. Xe đưa bạn về Sài Gòn, đến nơi khoảng 14:00."),
        activityLine: loc("Lunch · Back in Saigon around 14:00", "Ăn trưa · Về Sài Gòn khoảng 14:00"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Colonial landmarks and Ben Thanh Market", "Địa danh thời Pháp và chợ Bến Thành"),
        description: loc("Visit Notre-Dame Cathedral, the Central Post Office and the Reunification Palace. Finish at Ben Thanh Market, with time to look around, then return to your hotel.", "Thăm Nhà thờ Đức Bà, Bưu điện Trung tâm và Dinh Độc Lập. Kết thúc ở chợ Bến Thành, có thời gian dạo xem, rồi về khách sạn."),
        activityLine: loc("Notre-Dame · Post Office · Palace · Ben Thanh", "Đức Bà · Bưu điện · Dinh Độc Lập · Bến Thành"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle all day", "Xe riêng có máy lạnh cả ngày"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Shooting range at Cu Chi (optional)", "Trường bắn ở Củ Chi (tùy chọn)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Are the tunnels suitable for everyone?", "Địa đạo có phù hợp với mọi người không?"),
        answer: loc("The tunnels are narrow and low. The crawl section is optional, so you can stay above ground if you are uncomfortable in small spaces.", "Địa đạo hẹp và thấp. Đoạn chui qua hầm là tùy chọn, nên bạn có thể ở trên mặt đất nếu không thoải mái ở nơi chật hẹp."),
      },
    ],
  },
  {
    slug: "cu-chi-tunnels-war-remnants-museum",
    title: loc("Cu Chi & War Remnants Museum", "Củ Chi & Bảo Tàng Chứng Tích Chiến Tranh"),
    subtitle: loc("Private Cu Chi Tunnels and Saigon day tour", "Tour riêng Địa đạo Củ Chi và Sài Gòn trong ngày"),
    location: loc("Cu Chi & Ho Chi Minh City, Vietnam", "Củ Chi & TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/5531163/pexels-photo-5531163.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/31832778/pexels-photo-31832778.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/5435082/pexels-photo-5435082.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1748591646636-ad5132fed078?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("The Cu Chi Tunnels in the morning, the War Remnants Museum after lunch, and Saigon's French-colonial landmarks to finish.", "Địa đạo Củ Chi vào buổi sáng, Bảo tàng Chứng tích Chiến tranh sau bữa trưa, và những công trình thời Pháp của Sài Gòn để khép lại ngày."),
    description: [
      loc("Leave the city behind and drive about 70 km to the Cu Chi Tunnels, a hand-dug network of more than 200 km that once sheltered a whole community underground. Your guide walks you along shaded forest trails, points out the hidden trapdoors and shows how meeting rooms, sleeping quarters and kitchens were tucked beneath the ground.", "Rời thành phố và đi khoảng 70 km đến Địa đạo Củ Chi, mạng lưới dài hơn 200 km được đào hoàn toàn bằng tay, từng che chở cả một cộng đồng dưới lòng đất. Hướng dẫn viên đưa bạn đi dọc các lối mòn rợp bóng cây, chỉ những nắp hầm ngụy trang khéo léo và cho thấy phòng họp, chỗ ngủ và nhà bếp được giấu dưới mặt đất ra sao."),
      loc("After lunch, back in Saigon, the War Remnants Museum tells the human side of the story through photographs, documents and military hardware. The day ends with photo stops at the city's French-colonial landmarks, seen from the outside. It is about eight hours, at an easy pace.", "Sau bữa trưa, trở lại Sài Gòn, Bảo tàng Chứng tích Chiến tranh kể lại câu chuyện con người qua ảnh, tư liệu và hiện vật quân sự. Ngày kết thúc với những điểm dừng chụp ảnh tại các công trình thời Pháp của thành phố, ngắm từ bên ngoài. Tổng cộng khoảng tám giờ, nhịp độ thong thả."),
    ],
    highlights: [
      loc("Walk the Cu Chi Tunnels and find the hidden trapdoors", "Đi dọc Địa đạo Củ Chi và tìm các nắp hầm ngụy trang"),
      loc("See the smokeless Hoang Cam kitchen underground", "Xem bếp Hoàng Cầm không khói dưới lòng đất"),
      loc("Taste boiled cassava with sesame salt", "Nếm khoai mì luộc chấm muối mè"),
      loc("The War Remnants Museum", "Bảo tàng Chứng tích Chiến tranh"),
      loc("Photo stops at Notre-Dame, the Post Office and the Opera House", "Dừng chụp ảnh tại Nhà thờ Đức Bà, Bưu điện và Nhà hát Lớn"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Saigon to the Cu Chi Tunnels", "Sài Gòn đến Địa đạo Củ Chi"),
        description: loc("Your guide and driver pick you up between 07:30 and 08:00 and drive about 70 km to Cu Chi. Follow the shaded trails, spot the camouflaged trapdoors and look inside the underground meeting rooms, living quarters and kitchens, including the smokeless Hoang Cam stove. You can crawl through a short section of tunnel if you wish, and try boiled cassava with sesame salt, a simple staple of the war years. Shooting an AK rifle at the local range is also possible (optional, at your own cost).", "Hướng dẫn viên và tài xế đón bạn từ 07:30 đến 08:00 và đi khoảng 70 km đến Củ Chi. Đi theo các lối mòn rợp bóng cây, tìm những nắp hầm ngụy trang và nhìn vào phòng họp, chỗ ở và bếp dưới lòng đất, trong đó có bếp Hoàng Cầm không khói. Bạn có thể chui qua một đoạn hầm ngắn nếu muốn, và nếm khoai mì luộc chấm muối mè, món ăn giản dị của những năm chiến tranh. Bạn cũng có thể bắn súng AK tại trường bắn địa phương (tùy chọn, chi phí riêng)."),
        activityLine: loc("Pick-up 07:30–08:00 · Cu Chi Tunnels", "Đón khách 07:30–08:00 · Địa đạo Củ Chi"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch and the return (Lunch)", "Bữa trưa và trở về (Bữa trưa)"),
        description: loc("Lunch is a Vietnamese meal at a local restaurant, then the drive back to Saigon.", "Bữa trưa món Việt tại một nhà hàng địa phương, rồi xe đưa bạn về lại Sài Gòn."),
        activityLine: loc("Local lunch · Return to Saigon", "Ăn trưa địa phương · Về Sài Gòn"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("War Remnants Museum and colonial landmarks", "Bảo tàng Chứng tích Chiến tranh và công trình thời Pháp"),
        description: loc("Spend time at the War Remnants Museum, where powerful photographs, documents and military hardware tell the human story of the Vietnam War. Then make photo stops at Saigon's French-colonial icons, admired from outside: Notre-Dame Cathedral, the Central Post Office, the People's Committee Building and the Saigon Opera House. Your driver takes you back to your hotel. End of services.", "Dành thời gian tại Bảo tàng Chứng tích Chiến tranh, nơi những bức ảnh, tư liệu và hiện vật quân sự kể lại câu chuyện con người của cuộc chiến Việt Nam. Sau đó dừng chụp ảnh tại các biểu tượng thời Pháp của Sài Gòn, ngắm từ bên ngoài: Nhà thờ Đức Bà, Bưu điện Trung tâm, Trụ sở Ủy ban Nhân dân và Nhà hát Lớn. Tài xế đưa bạn về khách sạn. Kết thúc chương trình."),
        activityLine: loc("War Remnants Museum · Notre-Dame · Post Office · Opera House", "Bảo tàng Chứng tích · Đức Bà · Bưu điện · Nhà hát Lớn"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
      loc("Licensed English-speaking guide", "Hướng dẫn viên có giấy phép, nói tiếng Anh"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Entrance fees as per the itinerary", "Vé tham quan theo chương trình"),
      loc("Domestic travel insurance", "Bảo hiểm du lịch nội địa"),
      loc("2 bottles of drinking water per person", "2 chai nước uống cho mỗi khách"),
    ],
    excludes: [
      loc("AK rifle shooting at the Cu Chi range (optional)", "Bắn súng AK tại trường bắn Củ Chi (tùy chọn)"),
      loc("Tips for the guide and driver (about USD 3 per person per day)", "Tiền tip cho hướng dẫn viên và tài xế (khoảng 3 USD mỗi người mỗi ngày)"),
      loc("Other meals and drinks not mentioned in the program", "Các bữa ăn và đồ uống khác không có trong chương trình"),
      loc("Personal expenses and any surcharges", "Chi tiêu cá nhân và các khoản phụ thu"),
      loc("A guide in another language (on request, with a surcharge)", "Hướng dẫn viên ngôn ngữ khác (theo yêu cầu, có phụ thu)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. The order of visits may also shift on the day depending on conditions, but every attraction in the program is included.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Thứ tự tham quan cũng có thể thay đổi trong ngày tùy tình hình thực tế, nhưng mọi điểm trong chương trình đều được đảm bảo."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your city-centre hotel between 07:30 and 08:00. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn khu trung tâm trong khoảng 07:30 đến 08:00. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. A surcharge applies on Vietnamese public holidays and over the year-end festive season. Your trip designer will explain everything before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Có phụ thu vào các ngày lễ của Việt Nam và dịp cuối năm. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("What should I wear, and is the tunnel crawl suitable for everyone?", "Nên mặc gì, và đoạn chui hầm có phù hợp với mọi người không?"),
        answer: loc("Wear comfortable shoes and bring insect repellent. The tunnels are narrow and low, so crawling is not advised if you have claustrophobia or a heart or back condition. It is optional, and you can stay above ground.", "Hãy mang giày thoải mái và thuốc chống muỗi. Địa đạo hẹp và thấp, nên không nên chui hầm nếu bạn sợ không gian kín hoặc có bệnh tim hay lưng. Đoạn này là tùy chọn, bạn có thể ở trên mặt đất."),
      },
    ],
  },
  {
    slug: "cao-dai-temple-cu-chi-tunnels-day-tour",
    title: loc("Cu Chi & Cao Dai", "Củ Chi & Cao Đài"),
    subtitle: loc("Cao Dai Temple & Cu Chi Tunnels", "Thánh thất Cao Đài & Địa đạo Củ Chi"),
    location: loc("Tay Ninh & Cu Chi, Vietnam", "Tây Ninh & Củ Chi, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/28797294/pexels-photo-28797294.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/36596191/pexels-photo-36596191.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/36596176/pexels-photo-36596176.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/38337809/pexels-photo-38337809.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/5531163/pexels-photo-5531163.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/31832778/pexels-photo-31832778.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("The colourful Cao Dai Holy See in Tay Ninh and the underground tunnels of Cu Chi, from Saigon in one day.", "Tòa Thánh Cao Đài nhiều màu sắc ở Tây Ninh và những đường hầm Củ Chi, trong một ngày từ Sài Gòn."),
    description: [
      loc("Cao Dai is a religion born in Vietnam that draws on Buddhism, Taoism, Confucianism and Christianity. Its Holy See in Tay Ninh is a bright, ornate building, and visitors can watch the midday ceremony from the upper gallery.", "Đạo Cao Đài ra đời tại Việt Nam, kết hợp Phật giáo, Lão giáo, Nho giáo và Thiên Chúa giáo. Tòa Thánh ở Tây Ninh là công trình rực rỡ, nhiều chi tiết, và du khách có thể xem lễ buổi trưa từ tầng lầu."),
      loc("In the afternoon you drive on to the Cu Chi Tunnels, watch a short film and explore the tunnels where soldiers lived and worked underground. You are back in Saigon in the early evening.", "Buổi chiều, xe đi tiếp đến Địa đạo Củ Chi, xem phim ngắn và khám phá các đường hầm nơi người lính từng sống và làm việc dưới lòng đất. Bạn về Sài Gòn vào đầu giờ tối."),
    ],
    highlights: [
      loc("Cao Dai Holy See in Tay Ninh", "Tòa Thánh Cao Đài ở Tây Ninh"),
      loc("The midday Cao Dai ceremony", "Lễ cúng buổi trưa của đạo Cao Đài"),
      loc("Cu Chi Tunnels with a short introductory film", "Địa đạo Củ Chi và phim giới thiệu ngắn"),
      loc("Lunch in Tay Ninh", "Bữa trưa tại Tây Ninh"),
      loc("Private guide and driver from Saigon", "Hướng dẫn viên và tài xế riêng từ Sài Gòn"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Saigon to Tay Ninh and the Cao Dai Holy See", "Sài Gòn đến Tây Ninh và Tòa Thánh Cao Đài"),
        description: loc("Your guide and driver pick you up at your hotel at 08:00 and drive to Tay Ninh (about 2 hours). Visit the Holy See and learn about the Cao Dai faith, then watch the noon ceremony from the gallery.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn lúc 08:00 và đi Tây Ninh (khoảng 2 giờ). Thăm Tòa Thánh và tìm hiểu về đạo Cao Đài, rồi xem lễ buổi trưa từ tầng lầu."),
        activityLine: loc("Pick-up 08:00 · Holy See · Noon ceremony", "Đón khách 08:00 · Tòa Thánh · Lễ buổi trưa"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch in Tay Ninh (Lunch)", "Bữa trưa tại Tây Ninh (Bữa trưa)"),
        description: loc("Lunch is served at a local restaurant in Tay Ninh before you drive on to Cu Chi.", "Bữa trưa tại một nhà hàng địa phương ở Tây Ninh trước khi đi tiếp đến Củ Chi."),
        activityLine: loc("Lunch at a local restaurant", "Ăn trưa tại nhà hàng địa phương"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Cu Chi Tunnels and the return", "Địa đạo Củ Chi và hành trình về"),
        description: loc("Watch the short introductory film, then explore the tunnels where supplies were moved and the wounded were treated. Drive back to Saigon and arrive at your hotel in the early evening.", "Xem phim giới thiệu ngắn, rồi khám phá các đường hầm nơi vận chuyển nhu yếu phẩm và chữa trị thương binh. Xe đưa bạn về Sài Gòn, đến khách sạn vào đầu giờ tối."),
        activityLine: loc("Cu Chi Tunnels · Return to Saigon", "Địa đạo Củ Chi · Về Sài Gòn"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle all day", "Xe riêng có máy lạnh cả ngày"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Shooting range at Cu Chi (optional)", "Trường bắn ở Củ Chi (tùy chọn)"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Is there a dress code at the Cao Dai temple?", "Có quy định trang phục ở Thánh thất Cao Đài không?"),
        answer: loc("Yes. Wear modest clothes that cover your shoulders and knees. The midday ceremony is the highlight, so we plan the drive to arrive in time.", "Có. Hãy mặc trang phục kín đáo, che vai và đầu gối. Lễ buổi trưa là điểm nhấn, nên chúng tôi lên lịch di chuyển để bạn đến kịp."),
      },
    ],
  },
  {
    slug: "can-gio-ecological-full-day-tour",
    title: loc("Can Gio Mangroves", "Rừng Ngập Mặn Cần Giờ"),
    subtitle: loc("Can Gio ecological full day", "Tour sinh thái Cần Giờ cả ngày"),
    location: loc("Can Gio, Ho Chi Minh City, Vietnam", "Cần Giờ, TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.pexels.com/photos/14021572/pexels-photo-14021572.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/14021582/pexels-photo-14021582.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/33651305/pexels-photo-33651305.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/14434745/pexels-photo-14434745.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/39027002/pexels-photo-39027002.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/27824918/pexels-photo-27824918.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("A day in the Can Gio mangrove forest: a canoe ride, Monkey Island, the Vam Sat forest, a bat swamp and a bird sanctuary.", "Một ngày trong rừng ngập mặn Cần Giờ: đi ca nô, đảo Khỉ, rừng Vàm Sát, đầm dơi và vườn chim."),
    description: [
      loc("Can Gio is Saigon's green lung, a biosphere reserve of mangrove forest only about two hours from the city. It is the easiest way to get out of the traffic and see a very different side of southern Vietnam.", "Cần Giờ là lá phổi xanh của Sài Gòn, một khu dự trữ sinh quyển rừng ngập mặn chỉ cách thành phố khoảng hai giờ. Đây là cách dễ nhất để thoát khỏi dòng xe cộ và thấy một gương mặt rất khác của miền Nam."),
      loc("You travel by canoe to Vam Sat and Monkey Island, walk along the mangrove trail to a viewing tower, and continue by boat to a bat swamp and a bird sanctuary where storks and herons nest. You return to Saigon in the late afternoon.", "Bạn đi ca nô đến Vàm Sát và đảo Khỉ, đi bộ dọc đường mòn rừng ngập mặn đến tháp ngắm cảnh, rồi tiếp tục bằng thuyền đến đầm dơi và vườn chim nơi cò và diệc làm tổ. Bạn trở về Sài Gòn vào cuối buổi chiều."),
    ],
    highlights: [
      loc("Canoe ride to Vam Sat", "Đi ca nô đến Vàm Sát"),
      loc("Monkey Island", "Đảo Khỉ"),
      loc("Mangrove trail and viewing tower", "Đường mòn rừng ngập mặn và tháp ngắm cảnh"),
      loc("Bat swamp and crab pond", "Đầm dơi và ao cua"),
      loc("Bird sanctuary", "Vườn chim"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Saigon to Can Gio and Monkey Island", "Sài Gòn đến Cần Giờ và đảo Khỉ"),
        description: loc("Your guide and driver pick you up in the morning and drive to Can Gio. Board a canoe at Dan Xay Bridge for Vam Sat and Monkey Island, with a stop at a crocodile farm.", "Hướng dẫn viên và tài xế đón bạn vào buổi sáng và đi Cần Giờ. Lên ca nô tại cầu Dần Xây để đến Vàm Sát và đảo Khỉ, có dừng ở trại cá sấu."),
        activityLine: loc("Pick-up in the morning · Canoe", "Đón khách buổi sáng · Ca nô"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("The mangrove trail and lunch (Lunch)", "Đường mòn rừng ngập mặn và bữa trưa (Bữa trưa)"),
        description: loc("Walk the trail through the Vam Sat mangrove forest and climb the viewing tower for the view over the canopy. Lunch is served at a local restaurant.", "Đi bộ trên đường mòn trong rừng ngập mặn Vàm Sát và leo tháp ngắm cảnh nhìn toàn cảnh tán rừng. Bữa trưa tại một nhà hàng địa phương."),
        activityLine: loc("Mangrove trail · Lunch", "Đường mòn ngập mặn · Ăn trưa"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Bat swamp, bird sanctuary and the return", "Đầm dơi, vườn chim và hành trình về"),
        description: loc("Continue by boat to the bat swamp and try crab angling at the pond. Stop at the bird sanctuary, then drive back to Saigon and arrive around 16:00-17:00.", "Tiếp tục bằng thuyền đến đầm dơi và thử câu cua ở ao. Dừng ở vườn chim, rồi xe đưa bạn về Sài Gòn, đến nơi khoảng 16:00-17:00."),
        activityLine: loc("Bat swamp · Bird sanctuary", "Đầm dơi · Vườn chim"),
      },
    ],
    includes: [
      loc("Private air-conditioned vehicle from Saigon", "Xe riêng có máy lạnh từ Sài Gòn"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Canoe and boat trips", "Ca nô và thuyền"),
      loc("Lunch at a local restaurant", "Bữa trưa tại nhà hàng địa phương"),
      loc("Entrance fees", "Vé tham quan"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities at the crocodile farm", "Các hoạt động tùy chọn ở trại cá sấu"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("What should I bring to Can Gio?", "Tôi nên mang gì khi đi Cần Giờ?"),
        answer: loc("Bring insect repellent, a hat, sun protection and shoes you do not mind getting muddy. It is hot and humid in the forest.", "Hãy mang thuốc chống muỗi, mũ, đồ chống nắng và giày có thể bị dính bùn. Trong rừng nóng và ẩm."),
      },
    ],
  },
  {
    slug: "ho-chi-minh-motorbike-tour",
    title: loc("Saigon by Motorbike", "Sài Gòn bằng Xe Máy"),
    subtitle: loc("Ho Chi Minh motorbike tour", "Tour xe máy Sài Gòn"),
    location: loc("Ho Chi Minh City, Vietnam", "TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Adventure", "Mạo hiểm"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "/images/tours/vespa-tour-saigon-street.jpg",
      "/images/tours/vespa-tour-orange-convoy.jpg",
      "https://images.unsplash.com/photo-1748591646636-ad5132fed078?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1591866605101-67aa6d498cce?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("An evening on the back of a motorbike through Saigon's streets, with five food stops from pancakes to crab noodle soup.", "Một buổi tối ngồi sau xe máy qua các con phố Sài Gòn, với năm điểm dừng ẩm thực từ bánh xèo đến bánh canh ghẹ."),
    description: [
      loc("Saigon at night is best seen at street level. Your guide and rider collect you from your hotel in the early evening and ride you into the busiest part of the day, when the whole city seems to be out on two wheels.", "Sài Gòn về đêm đẹp nhất khi nhìn ở tầm mặt phố. Hướng dẫn viên và tài xế đón bạn từ khách sạn vào đầu giờ tối và đưa bạn vào giờ cao điểm nhất, khi cả thành phố như đang ra đường bằng hai bánh."),
      loc("At each stop you eat something different: steamed rice pancakes, grilled meat at the table, crab noodle soup, and a pancake you make yourself. The evening ends with dessert, and you are dropped at your hotel.", "Ở mỗi điểm dừng, bạn ăn một món khác nhau: bánh ướt, thịt nướng tại bàn, bánh canh ghẹ và một chiếc bánh xèo tự làm. Buổi tối kết thúc với món tráng miệng và bạn được đưa về khách sạn."),
    ],
    highlights: [
      loc("Riding pillion through Saigon at rush hour", "Ngồi sau xe máy qua Sài Gòn giờ cao điểm"),
      loc("Banh uot, made fresh with your guide", "Bánh ướt làm tươi cùng hướng dẫn viên"),
      loc("Grilled meat at a local barbecue", "Thịt nướng tại quán địa phương"),
      loc("Crab noodle soup and a pancake you make yourself", "Bánh canh ghẹ và bánh xèo tự làm"),
      loc("Dessert to finish", "Món tráng miệng kết thúc"),
    ],
    itinerary: [
      {
        day: loc("Evening", "Buổi tối"),
        title: loc("Pick-up, briefing and the first stops", "Đón khách, hướng dẫn và các điểm đầu"),
        description: loc("Your guide and riders collect you at your hotel at around 18:00 and give you a short safety briefing. Ride to District 3 for banh uot, then on to a local barbecue in District 10, where you grill at the table.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn khoảng 18:00 và hướng dẫn an toàn ngắn. Đến Quận 3 ăn bánh ướt, rồi sang một quán nướng địa phương ở Quận 10, nơi bạn tự nướng tại bàn."),
        activityLine: loc("Pick-up around 18:00 · Banh uot · Barbecue", "Đón khách khoảng 18:00 · Bánh ướt · Đồ nướng"),
      },
      {
        day: loc("Night", "Buổi đêm"),
        title: loc("Crab noodle soup and banh xeo (Dinner)", "Bánh canh ghẹ và bánh xèo (Bữa tối)"),
        description: loc("Stop for banh canh ghe, a thick soup of tapioca noodles and crab. At the next stop, make your own banh xeo, with a small food challenge for those who like it.", "Dừng ăn bánh canh ghẹ, món súp sệt với sợi bánh canh và ghẹ. Ở điểm tiếp theo, bạn tự làm bánh xèo, kèm một thử thách ẩm thực nhỏ cho ai thích."),
        activityLine: loc("Banh canh ghe · Banh xeo", "Bánh canh ghẹ · Bánh xèo"),
      },
      {
        day: loc("Late evening", "Cuối buổi tối"),
        title: loc("Dessert and the ride back", "Tráng miệng và chạy về"),
        description: loc("Finish with dessert, such as tropical fruit or sticky rice with mango and ice cream. Your rider takes you back to your hotel, around 21:30.", "Kết thúc với món tráng miệng như trái cây nhiệt đới hoặc xôi xoài với kem. Tài xế đưa bạn về khách sạn, khoảng 21:30."),
        activityLine: loc("Dessert · Back at the hotel", "Tráng miệng · Về khách sạn"),
      },
    ],
    includes: [
      loc("Motorbike with rider for each guest", "Xe máy kèm tài xế cho mỗi khách"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Helmet and safety briefing", "Mũ bảo hiểm và hướng dẫn an toàn"),
      loc("All food at the five stops", "Toàn bộ món ăn ở năm điểm dừng"),
      loc("Hotel pick-up and drop-off (central districts)", "Đón và trả tại khách sạn (các quận trung tâm)"),
    ],
    excludes: [
      loc("Alcoholic drinks", "Đồ uống có cồn"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Extra food and drinks", "Món ăn và đồ uống thêm"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Can you accommodate vegetarians or food allergies?", "Có thể phục vụ khách ăn chay hoặc dị ứng thực phẩm không?"),
        answer: loc("Please tell us in your enquiry. Many stops serve seafood and meat, so we plan alternatives where we can, but this tour is built around street food.", "Vui lòng cho chúng tôi biết khi gửi yêu cầu. Nhiều điểm dừng phục vụ hải sản và thịt, nên chúng tôi sẽ tìm món thay thế khi có thể, nhưng tour xoay quanh ẩm thực đường phố."),
      },
    ],
  },
  {
    slug: "nha-trang-cruise-sic-tour",
    title: loc("Discover Nha Trang with Cruise", "Khám Phá Nha Trang Bằng Du Thuyền"),
    location: loc("Nha Trang Bay, Vietnam", "Vịnh Nha Trang, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Small shared group", "Nhóm nhỏ ghép đoàn"),
    gradient: "gradient-snow",
    tourType: loc("SIC tour", "Tour ghép đoàn (SIC)"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1533002832-1721d16b4bb9?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1627613263750-08049d862e04?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1588178197976-5818ee7fb0fc?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1708487864802-a85aa984c93a?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1783522712366-35b7df5d0347?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A day on a wooden junk around the islands of Nha Trang Bay, with swimming, snorkelling, a fishing village and lunch on board.", "Một ngày trên du thuyền gỗ quanh các đảo vịnh Nha Trang, với bơi lội, lặn ngắm san hô, làng chài và bữa trưa trên tàu."),
    description: [
      loc("Nha Trang Bay has some of the clearest water on Vietnam's coast, and a junk is the most relaxed way to see it. This is a shared (SIC) cruise, so the price is lower and the day is easy to book.", "Vịnh Nha Trang có làn nước trong bậc nhất bờ biển Việt Nam, và đi du thuyền là cách thư giãn nhất để ngắm. Đây là tour ghép đoàn (SIC), nên giá thấp hơn và dễ đặt."),
      loc("You visit Mieu Island and its fishing village, swim and snorkel near Tam, Mot and Mun islands, and anchor for lunch near Tre Island. The afternoon is for the beach and the water, and the boat returns past the Vinpearl resort.", "Bạn thăm đảo Miếu và làng chài, bơi và lặn ngắm san hô gần các đảo Tằm, Một và Mun, rồi neo ăn trưa gần đảo Tre. Buổi chiều dành cho bãi biển và làn nước, và tàu quay về ngang khu nghỉ dưỡng Vinpearl."),
    ],
    highlights: [
      loc("Cruise on a wooden junk", "Du thuyền trên tàu gỗ"),
      loc("Mieu Island and its fishing village", "Đảo Miếu và làng chài"),
      loc("Swimming and snorkelling in the bay", "Bơi và lặn ngắm san hô trong vịnh"),
      loc("Lunch on board", "Bữa trưa trên tàu"),
      loc("Tru Beach and Tre Island", "Bãi Trũ và đảo Tre"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Board the junk and visit Mieu Island", "Lên tàu và thăm đảo Miếu"),
        description: loc("You are picked up at your hotel at 08:30 and taken to Nha Trang port to board the junk, with a welcome drink and a briefing. Sail to Mieu Island to walk through the fishing village, then swim and snorkel near the islands.", "Bạn được đón tại khách sạn lúc 08:30 và đưa đến cảng Nha Trang để lên tàu, có nước chào mừng và phần hướng dẫn. Tàu đến đảo Miếu để đi dạo qua làng chài, rồi bơi và lặn ngắm san hô gần các đảo."),
        activityLine: loc("Pick-up 08:30 · Mieu Island · Swimming", "Đón khách 08:30 · Đảo Miếu · Bơi lội"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Lunch on board (Lunch)", "Bữa trưa trên tàu (Bữa trưa)"),
        description: loc("A set lunch is served on board while the junk anchors near Tre Island, in a calm lagoon with fish farms.", "Bữa trưa theo set menu được phục vụ trên tàu khi tàu neo gần đảo Tre, trong một vùng nước lặng có các bè cá."),
        activityLine: loc("Set lunch on board", "Bữa trưa set menu trên tàu"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Tru Beach and the return", "Bãi Trũ và hành trình về"),
        description: loc("Choose between a short walk across Tre Island or a coastal cruise, then relax on Tru Beach. The boat returns past Vinpearl and you are back at your hotel or the airport around 16:30.", "Chọn giữa đi bộ ngắn qua đảo Tre hoặc đi tàu dọc bờ, rồi thư giãn ở bãi Trũ. Tàu quay về ngang Vinpearl và bạn về khách sạn hoặc sân bay khoảng 16:30."),
        activityLine: loc("Tru Beach · Back around 16:30", "Bãi Trũ · Về khoảng 16:30"),
      },
    ],
    includes: [
      loc("Hotel pick-up and drop-off in Nha Trang", "Đón và trả khách sạn tại Nha Trang"),
      loc("Cruise on a wooden junk", "Du thuyền trên tàu gỗ"),
      loc("Set lunch on board", "Bữa trưa set menu trên tàu"),
      loc("English-speaking host", "Hướng dẫn viên tiếng Anh"),
      loc("Welcome drink and entrance fees", "Nước chào mừng và vé tham quan"),
    ],
    excludes: [
      loc("Scuba diving and other water sports", "Lặn bình khí và các môn thể thao nước"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("This is a shared tour with a fixed schedule. If you would like a flexible day, ask us about the private Nha Trang island tour.", "Đây là tour ghép đoàn với lịch trình cố định. Nếu bạn muốn một ngày linh hoạt hơn, hãy hỏi chúng tôi về tour đảo Nha Trang riêng."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("Do I need to be able to swim?", "Tôi có cần biết bơi không?"),
        answer: loc("No. Life jackets are available on board for swimming and snorkelling, and the water near the islands is calm. Tell the crew if you are a beginner.", "Không. Áo phao có sẵn trên tàu khi bơi và lặn ống thở, và vùng nước gần các đảo khá êm. Hãy báo thủy thủ đoàn nếu bạn mới tập."),
      },
    ],
  },
  {
    slug: "nha-trang-island-private-tailored-tour",
    title: loc("Nha Trang Island Private and Tailored Tour", "Đảo Nha Trang - Tour Riêng Thiết Kế Theo Yêu Cầu"),
    location: loc("Nha Trang Bay, Vietnam", "Vịnh Nha Trang, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash and Pexels (free to use, no attribution needed); a few are
    // ones supplied by Unico or partner Vespa Adventures.
    heroImages: [
      "https://images.unsplash.com/photo-1588178197976-5818ee7fb0fc?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1708487864802-a85aa984c93a?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1783522712366-35b7df5d0347?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1533002832-1721d16b4bb9?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A private day among the islands of Nha Trang Bay: an aquarium, snorkelling at Mun Island, beach time and a fishing village, at your own pace.", "Một ngày riêng giữa các đảo vịnh Nha Trang: thủy cung, lặn ngắm san hô ở đảo Mun, thời gian ở bãi biển và làng chài, theo nhịp của riêng bạn."),
    description: [
      loc("This is a private version of the Nha Trang island day, so you decide how much time to spend on each stop. We can shift towards snorkelling, beach time or a slower lunch, depending on who is travelling.", "Đây là phiên bản riêng của chuyến đảo Nha Trang, nên bạn quyết định dành bao nhiêu thời gian cho mỗi điểm. Chúng tôi có thể thiên về lặn ngắm san hô, nghỉ ở bãi biển hay bữa trưa thong thả, tùy theo nhóm khách."),
      loc("After leaving Cau Da port, you visit the aquarium on Mieu Island, snorkel at Mun Island where the corals are best, and relax on Mot Island or a small beach. Lunch is on the island, and the day finishes at a fishing village.", "Sau khi rời cảng Cầu Đá, bạn thăm thủy cung ở đảo Miếu, lặn ngắm san hô ở đảo Mun nơi san hô đẹp nhất, và nghỉ ở đảo Một hoặc một bãi nhỏ. Bữa trưa trên đảo và ngày kết thúc ở một làng chài."),
    ],
    highlights: [
      loc("Tri Nguyen Aquarium on Mieu Island", "Thủy cung Trí Nguyên ở đảo Miếu"),
      loc("Snorkelling at Mun Island", "Lặn ngắm san hô ở đảo Mun"),
      loc("Time on Mot Island or a quiet beach", "Thời gian ở đảo Một hoặc một bãi vắng"),
      loc("Fresh lunch on the island", "Bữa trưa hải sản tươi trên đảo"),
      loc("Visit to a fishing village", "Thăm một làng chài"),
    ],
    itinerary: [
      {
        day: loc("Morning", "Buổi sáng"),
        title: loc("Cau Da port and Mieu Island", "Cảng Cầu Đá và đảo Miếu"),
        description: loc("Your private guide picks you up at your hotel and takes you to Cau Da port. Board a local boat for Mieu Island and the Tri Nguyen Aquarium.", "Hướng dẫn viên riêng đón bạn tại khách sạn và đưa đến cảng Cầu Đá. Lên thuyền địa phương đến đảo Miếu và thủy cung Trí Nguyên."),
        activityLine: loc("Hotel pick-up · Aquarium", "Đón tại khách sạn · Thủy cung"),
      },
      {
        day: loc("Midday", "Buổi trưa"),
        title: loc("Mun Island and lunch (Lunch)", "Đảo Mun và bữa trưa (Bữa trưa)"),
        description: loc("Snorkel at Mun Island, the best place in the bay for coral and fish, and look for the swiftlet caves along the cliffs. Lunch is served on one of the islands.", "Lặn ngắm san hô ở đảo Mun, nơi có san hô và cá đẹp nhất vịnh, và tìm các hang yến dọc vách đá. Bữa trưa được phục vụ trên một hòn đảo."),
        activityLine: loc("Snorkelling · Lunch on the island", "Lặn ngắm san hô · Ăn trưa trên đảo"),
      },
      {
        day: loc("Afternoon", "Buổi chiều"),
        title: loc("Beach time and the fishing village", "Thời gian ở bãi biển và làng chài"),
        description: loc("Spend time swimming, relaxing or trying water sports at Mot Island or a small beach. On the way back, stop at a fishing village before returning to the shore and your hotel.", "Dành thời gian bơi lội, nghỉ ngơi hoặc chơi các môn thể thao nước ở đảo Một hoặc một bãi nhỏ. Trên đường về, ghé một làng chài trước khi vào bờ và về khách sạn."),
        activityLine: loc("Beach time · Fishing village", "Thời gian ở bãi biển · Làng chài"),
      },
    ],
    includes: [
      loc("Private guide and hotel transfers", "Hướng dẫn viên riêng và xe đưa đón khách sạn"),
      loc("Boat to the islands", "Thuyền ra các đảo"),
      loc("Lunch on the island", "Bữa trưa trên đảo"),
      loc("Aquarium ticket and snorkelling gear", "Vé thủy cung và dụng cụ lặn ống thở"),
      loc("Bottled water", "Nước suối"),
    ],
    excludes: [
      loc("Water sports and scuba diving", "Các môn thể thao nước và lặn bình khí"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
    ],
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred date and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the program be adjusted?", "Tôi có thể điều chỉnh chương trình không?"),
        answer: loc("Yes. This is a private tour, so we can change the start time, the order of the stops and where you have lunch. Tell us what you would like and your trip designer will confirm what is possible.", "Được. Đây là tour riêng nên chúng tôi có thể đổi giờ khởi hành, thứ tự các điểm dừng và nơi ăn trưa. Hãy cho chúng tôi biết mong muốn, người thiết kế hành trình sẽ xác nhận điều gì làm được."),
      },
      {
        question: loc("Where will I be picked up, and at what time?", "Tôi được đón ở đâu và lúc mấy giờ?"),
        answer: loc("Your guide picks you up at your hotel in the central area at the time shown in the itinerary. We confirm the exact time with you the day before.", "Hướng dẫn viên đón bạn tại khách sạn ở khu trung tâm vào giờ ghi trong lịch trình. Chúng tôi sẽ xác nhận giờ chính xác với bạn vào ngày hôm trước."),
      },
      {
        question: loc("How do payment and cancellation work?", "Thanh toán và hủy tour như thế nào?"),
        answer: loc("Payment and cancellation terms are confirmed in your quotation, and they depend on the season and the tour. Your trip designer will explain them before you book.", "Điều khoản thanh toán và hủy tour được xác nhận trong báo giá, tùy theo mùa và từng tour. Người thiết kế hành trình sẽ giải thích rõ trước khi bạn đặt."),
      },
      {
        question: loc("When is the best time for the islands?", "Khi nào là thời điểm tốt nhất để đi đảo?"),
        answer: loc("The sea is usually calmest from around February to September. In the rainy season, boat trips can be changed or cancelled for safety.", "Biển thường êm nhất từ khoảng tháng 2 đến tháng 9. Vào mùa mưa, chuyến đi thuyền có thể bị đổi hoặc hủy vì lý do an toàn."),
      },
    ],
  },
  {
    slug: "ha-long-overnight-cruise",
    title: loc("Ha Long Overnight Cruise", "Du Thuyền Hạ Long 2 Ngày 1 Đêm"),
    location: loc("Ha Long Bay, Vietnam", "Vịnh Hạ Long, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("2 days / 1 night", "2 ngày / 1 đêm"),
    days: 2,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // First two photos supplied by Unico. The rest are from Unsplash (free licence,
    // no attribution required).
    heroImages: [
      "/images/tours/ha-long-cruise-sunset.jpg",
      "/images/tours/ha-long-cruise-kayak.jpg",
      "https://images.unsplash.com/photo-1675111066042-9baa4c343157?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1643029891412-92f9a81a8c16?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1697850084120-4896a446a04d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1764645859246-8c6db98330a7?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A night on the water: kayak into a quiet cove, watch the sunset from the top deck and wake to sunrise over the limestone islands.", "Một đêm trên vịnh: chèo kayak vào vùng nước yên tĩnh, ngắm hoàng hôn trên boong và thức dậy cùng bình minh giữa những đảo đá vôi."),
    description: [
      loc("Ha Long Bay is at its best when the day-trippers have gone. This overnight cruise gives you the quiet hours: sunset on deck, dinner under the stars and a calm morning among the islands.", "Vịnh Hạ Long đẹp nhất khi khách đi trong ngày đã rời đi. Chuyến du thuyền qua đêm mang đến những giờ yên tĩnh: hoàng hôn trên boong, bữa tối dưới trời sao và buổi sáng thanh bình giữa các đảo đá."),
      loc("Everything is arranged for you, from the hotel pick-up in Hanoi to the return transfer, so you can simply enjoy the bay.", "Mọi thứ đều được sắp xếp, từ xe đón tại khách sạn ở Hà Nội đến xe đưa về, để bạn chỉ việc tận hưởng vịnh."),
    ],
    highlights: [
      loc("Overnight on the 5-star Paradise Elegance Cruise", "Nghỉ đêm trên du thuyền 5 sao Paradise Elegance"),
      loc("Kayaking into a quiet cove", "Chèo kayak vào vùng nước yên tĩnh"),
      loc("Surprise Cave visit", "Tham quan hang Sửng Sốt"),
      loc("Sunset on the top deck and optional sunrise tai chi", "Ngắm hoàng hôn trên boong và tập thái cực quyền lúc bình minh (tùy chọn)"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Hanoi – Ha Long Bay (Lunch, Dinner)", "Hà Nội – Vịnh Hạ Long (Bữa trưa, Bữa tối)"),
        description: loc("Welcome aboard! Your guide and driver pick you up at your Old Quarter hotel at 08:00 and drive to Tuan Chau Harbor (about 3.5 hours, with a short rest stop). Check in around 12:00, enjoy a welcome drink and the safety briefing, and settle into your cabin as the boat leaves the pier. Lunch is served while you cruise among the limestone islands. In the afternoon, visit Surprise Cave and paddle a kayak into a quiet cove (weather permitting). Watch the sunset from the top deck, join the cooking demonstration, then have dinner on board. Overnight on the cruise.", "Welcome aboard! Your guide and driver pick you up at your Old Quarter hotel at 08:00 and drive to Tuan Chau Harbor (about 3.5 hours, with a short rest stop). Check in around 12:00, enjoy a welcome drink and the safety briefing, and settle into your cabin as the boat leaves the pier. Lunch is served while you cruise among the limestone islands. In the afternoon, visit Surprise Cave and paddle a kayak into a quiet cove (weather permitting). Watch the sunset from the top deck, join the cooking demonstration, then have dinner on board. Overnight on the cruise."),
        activityLine: loc("Overnight: Paradise Elegance Cruise", "Nghỉ đêm: Du thuyền Paradise Elegance"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ha Long Bay – Hanoi (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội (Bữa sáng, Brunch)"),
        description: loc("Join the optional tai chi session on the sundeck at sunrise, then have breakfast as the boat passes the floating villages. Check out around 09:30 and enjoy brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive at your hotel in the Old Quarter around 16:00, or continue to Noi Bai Airport if your flight is later. End of services.", "Join the optional tai chi session on the sundeck at sunrise, then have breakfast as the boat passes the floating villages. Check out around 09:30 and enjoy brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive at your hotel in the Old Quarter around 16:00, or continue to Noi Bai Airport if your flight is later. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("One night in a Deluxe Balcony Cabin on the 5-star Paradise Elegance Cruise", "Một đêm trong cabin Deluxe có ban công trên du thuyền 5 sao Paradise Elegance"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Ha Long Bay · Cruise", "Vịnh Hạ Long · Du thuyền"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Ha Long Bay", "Hà Nội đến Vịnh Hạ Long"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ha Long Bay", "Vịnh Hạ Long")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Leave the Old Quarter behind and drive east to Tuan Chau Harbor to board your cruise.", "Rời Phố Cổ và đi về phía đông đến cảng Tuần Châu để lên du thuyền."),
      },
      {
        title: loc("Ha Long Bay to Hanoi", "Vịnh Hạ Long đến Hà Nội"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("After a quiet morning among the islands, drive back to Hanoi.", "Sau buổi sáng yên tĩnh giữa các đảo đá, xe đưa bạn về Hà Nội."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("5-star cruise, Deluxe Balcony Cabin (1 night)", "Du thuyền 5 sao, cabin Deluxe có ban công (1 đêm)"),
        details: [
          loc("Paradise Elegance Cruise, a 5-star cruise on Ha Long Bay", "Du thuyền Paradise Elegance, du thuyền 5 sao trên Vịnh Hạ Long"),
          loc("Deluxe Balcony Cabin with a private balcony facing the bay", "Cabin Deluxe có ban công riêng nhìn ra vịnh"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("1 breakfast, 1 lunch, 1 dinner, 1 brunch", "1 bữa sáng, 1 bữa trưa, 1 bữa tối, 1 brunch"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Surprise Cave visit", "Tham quan hang Sửng Sốt"),
          loc("Kayaking into a quiet cove", "Chèo kayak vào vùng nước yên tĩnh"),
          loc("Sunset on the top deck", "Ngắm hoàng hôn trên boong"),
          loc("Optional sunrise tai chi", "Tập thái cực quyền lúc bình minh (tùy chọn)"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("5-star Cruise", "Du thuyền 5 sao"),
        hotels: [
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("Paradise Elegance Cruise", "Du thuyền Paradise Elegance"), roomType: loc("Deluxe Balcony Cabin", "Cabin Deluxe có ban công") },
        ],
      },
    ],
    hotelsNote: loc("Cabin availability and rates are confirmed by your trip designer with your quotation, based on your travel dates.", "Tình trạng cabin và giá được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "northern-vietnam-escape",
    title: loc("Northern Vietnam Escape", "Bắc Việt Nam Thư Giãn"),
    location: loc("Hanoi, Ninh Binh & Ha Long Bay, Vietnam", "Hà Nội, Ninh Bình & Vịnh Hạ Long, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // First and fourth photos supplied by Unico. The rest are from Pexels (free
    // licence, no attribution required): Nguyen Ngoc Tien, Valeria Drozdova,
    // Vietnam Hidden Light and Stijn Dijkstra.
    heroImages: [
      "/images/tours/ninh-binh-trang-an-boat.jpg",
      "https://images.pexels.com/photos/32381205/pexels-photo-32381205.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/38127389/pexels-photo-38127389.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "/images/tours/ninh-binh-trang-an-river.jpg",
      "https://images.unsplash.com/photo-1675111066042-9baa4c343157?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1764645859246-8c6db98330a7?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("The classic north in four days: Hanoi's Old Quarter, the limestone valleys of Ninh Binh and a night on Ha Long Bay.", "Miền Bắc kinh điển trong bốn ngày: Phố Cổ Hà Nội, thung lũng đá vôi Ninh Bình và một đêm trên Vịnh Hạ Long."),
    description: [
      loc("Four days are enough to see why northern Vietnam draws so many travelers. You begin in Hanoi, head south to the rice fields and karsts of Ninh Binh, and finish on the water at Ha Long Bay.", "Bốn ngày đủ để hiểu vì sao miền Bắc Việt Nam cuốn hút nhiều du khách. Bạn bắt đầu ở Hà Nội, xuống phía nam đến những cánh đồng lúa và núi đá vôi Ninh Bình, rồi kết thúc trên vịnh Hạ Long."),
      loc("A private vehicle and an English-speaking guide stay with you throughout, and every stop can be adjusted to your pace.", "Xe riêng và hướng dẫn viên tiếng Anh đồng hành suốt hành trình, mọi điểm dừng đều có thể điều chỉnh theo nhịp của bạn."),
    ],
    highlights: [
      loc("Hanoi's Old Quarter and Hoan Kiem Lake", "Phố Cổ và Hồ Hoàn Kiếm Hà Nội"),
      loc("Cycling beneath the cliffs of Ninh Binh", "Đạp xe dưới chân vách đá Ninh Bình"),
      loc("Hoa Lu, the ancient capital", "Cố đô Hoa Lư"),
      loc("Boat trip through the caves of Trang An", "Chèo thuyền qua các hang động Tràng An"),
      loc("Overnight cruise on Ha Long Bay", "Du thuyền qua đêm trên Vịnh Hạ Long"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Hanoi", "Đến Hà Nội"),
        description: loc("Welcome to Vietnam! Your guide and driver meet you at Noi Bai International Airport and transfer you to your hotel in Hanoi (about 45 minutes). After check-in, take a gentle afternoon walk around Hoan Kiem Lake and Ngoc Son Temple, then wander the narrow streets of the Old Quarter. If you arrive early, add a visit to the Temple of Literature, Vietnam's first university. Dinner is at your own arrangement; we recommend a bowl of bun cha. An evening water puppet show can be added (own cost). Overnight in Hanoi.", "Welcome to Vietnam! Your guide and driver meet you at Noi Bai International Airport and transfer you to your hotel in Hanoi (about 45 minutes). After check-in, take a gentle afternoon walk around Hoan Kiem Lake and Ngoc Son Temple, then wander the narrow streets of the Old Quarter. If you arrive early, add a visit to the Temple of Literature, Vietnam's first university. Dinner is at your own arrangement; we recommend a bowl of bun cha. An evening water puppet show can be added (own cost). Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Hanoi – Ninh Binh – Trang An (Breakfast, Lunch)", "Hà Nội – Ninh Bình – Tràng An (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, leave Hanoi at 08:00 and drive south to Ninh Binh (about 2 hours). Visit Hoa Lu, the ancient capital of the Dinh and Le dynasties, then enjoy lunch with local specialties. In the afternoon, board a sampan for a peaceful boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a cycle through the village lanes beneath the limestone cliffs. Overnight in Ninh Binh.", "After breakfast, leave Hanoi at 08:00 and drive south to Ninh Binh (about 2 hours). Visit Hoa Lu, the ancient capital of the Dinh and Le dynasties, then enjoy lunch with local specialties. In the afternoon, board a sampan for a peaceful boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a cycle through the village lanes beneath the limestone cliffs. Overnight in Ninh Binh."),
        activityLine: loc("Overnight: Ninh Binh", "Nghỉ đêm: Ninh Bình"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Ninh Binh – Ha Long Cruise (Breakfast, Lunch, Dinner)", "Ninh Bình – Du thuyền Hạ Long (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise.", "After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise."),
        activityLine: loc("Overnight: Ha Long Bay · Cruise", "Nghỉ đêm: Vịnh Hạ Long · Du thuyền"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ha Long Bay – Hanoi – Departure (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội – Tiễn khách (Bữa sáng, Brunch)"),
        description: loc("Join the optional tai chi session on the sundeck at sunrise, then have breakfast and visit a cave before brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive around 16:00; your guide and driver take you to your hotel or Noi Bai Airport. End of services.", "Join the optional tai chi session on the sundeck at sunrise, then have breakfast and visit a cave before brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive around 16:00; your guide and driver take you to your hotel or Noi Bai Airport. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Hanoi", "Hà Nội"),
      loc("Ninh Binh", "Ninh Bình"),
      loc("Ha Long Bay · Cruise", "Vịnh Hạ Long · Du thuyền"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Ninh Binh", "Hà Nội đến Ninh Bình"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ninh Binh", "Ninh Bình")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("2 hr drive", "2 giờ lái xe"),
        description: loc("South to the rice fields and limestone cliffs of Ninh Binh.", "Xuôi nam đến những cánh đồng lúa và vách đá vôi Ninh Bình."),
      },
      {
        title: loc("Ninh Binh to Ha Long", "Ninh Bình đến Hạ Long"),
        stops: [loc("Ninh Binh", "Ninh Bình"), loc("Ha Long", "Hạ Long")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Leave after breakfast to board your cruise by midday.", "Rời đi sau bữa sáng để lên du thuyền vào buổi trưa."),
      },
      {
        title: loc("Ha Long Bay to Hanoi", "Vịnh Hạ Long đến Hà Nội"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Disembark around noon and drive back to the capital.", "Lên bờ vào buổi trưa và lái xe về thủ đô."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (2 nights) + cruise cabin", "Khách sạn (2 đêm) + cabin du thuyền"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
          loc("Overnight cabin on a Ha Long Bay cruise", "Cabin nghỉ đêm trên du thuyền Vịnh Hạ Long"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts, 2 lunches, 1 dinner, 1 brunch", "3 bữa sáng, 2 bữa trưa, 1 bữa tối, 1 brunch"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Hanoi Old Quarter walk", "Dạo Phố Cổ Hà Nội"),
          loc("Cycling in Ninh Binh", "Đạp xe ở Ninh Bình"),
          loc("Hoa Lu ancient capital", "Cố đô Hoa Lư"),
          loc("Trang An boat trip", "Chèo thuyền Tràng An"),
          loc("Overnight Ha Long cruise", "Du thuyền qua đêm Hạ Long"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "ha-giang-mountain-loop",
    title: loc("Ha Giang Mountain Loop", "Vòng Cung Núi Hà Giang"),
    location: loc("Ha Giang, Vietnam", "Hà Giang, Việt Nam"),
    category: loc("Adventure", "Phiêu lưu"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    heroImages: [
      "https://images.unsplash.com/photo-1761985745612-63be0f0ed2f4?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1536511671359-849531c0a576?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1779074470125-914401e1e5c6?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1591815595153-ace4f4f5464c?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1667276298936-bc078b0cad94?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Four days on Vietnam's far northern frontier: the Ma Pi Leng Pass, stone villages and limestone plateaus.", "Bốn ngày nơi biên giới cực Bắc: đèo Mã Pí Lèng, những bản làng đá và cao nguyên đá vôi."),
    description: [
      loc("Ha Giang is the most dramatic landscape in Vietnam: a plateau of limestone peaks, deep valleys and mountain roads that wind for hours.", "Hà Giang là cảnh quan ấn tượng nhất Việt Nam: cao nguyên đá vôi, thung lũng sâu và những con đường núi uốn lượn hàng giờ."),
      loc("You travel by private vehicle with a guide who knows the roads. If you prefer, we can arrange a local Easy Rider to carry you as a passenger.", "Bạn đi bằng xe riêng cùng hướng dẫn viên thông thuộc đường núi. Nếu muốn, chúng tôi có thể sắp xếp tài xế xe máy địa phương (Easy Rider) chở bạn."),
    ],
    highlights: [
      loc("Heaven's Gate viewpoint and the Twin Mountains", "Cổng Trời và núi đôi Quản Bạ"),
      loc("Lung Cu Flag Tower, Vietnam's northernmost point", "Cột cờ Lũng Cú, điểm cực Bắc Việt Nam"),
      loc("The Ma Pi Leng Pass above the Nho Que River", "Đèo Mã Pí Lèng nhìn xuống sông Nho Quế"),
      loc("The Vuong family mansion in Sung La valley", "Dinh thự họ Vương ở thung lũng Sùng Là"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Hanoi – Quan Ba (Lunch, Dinner)", "Hà Nội – Quản Bạ (Bữa trưa, Bữa tối)"),
        description: loc("Welcome to Ha Giang! Depart Hanoi at 07:00 and drive north (about 6 hours with rest stops), with lunch in Ha Giang City. Continue up to Quan Ba and stop at the Heaven's Gate viewpoint, where the valley opens out below you, then see the Twin Mountains along the road. Check in and have dinner at a local guesthouse. Overnight in Quan Ba.", "Welcome to Ha Giang! Depart Hanoi at 07:00 and drive north (about 6 hours with rest stops), with lunch in Ha Giang City. Continue up to Quan Ba and stop at the Heaven's Gate viewpoint, where the valley opens out below you, then see the Twin Mountains along the road. Check in and have dinner at a local guesthouse. Overnight in Quan Ba."),
        activityLine: loc("Overnight: Quan Ba", "Nghỉ đêm: Quản Bạ"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Quan Ba – Yen Minh – Dong Van (Breakfast, Lunch, Dinner)", "Quản Bạ – Yên Minh – Đồng Văn (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("After breakfast, drive through the pine forests of Yen Minh to the Lung Cu Flag Tower, Vietnam's northernmost point, and climb the 140 steps for the view across the border. Walk through Lo Lo Chai, a village of stone and earth houses. In the afternoon, visit the Vuong family mansion in Sung La valley, then arrive in Dong Van and stroll through its old quarter. Overnight in Dong Van.", "After breakfast, drive through the pine forests of Yen Minh to the Lung Cu Flag Tower, Vietnam's northernmost point, and climb the 140 steps for the view across the border. Walk through Lo Lo Chai, a village of stone and earth houses. In the afternoon, visit the Vuong family mansion in Sung La valley, then arrive in Dong Van and stroll through its old quarter. Overnight in Dong Van."),
        activityLine: loc("Overnight: Dong Van", "Nghỉ đêm: Đồng Văn"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Dong Van – Ma Pi Leng – Ha Giang (Breakfast, Lunch, Dinner)", "Đồng Văn – Mã Pí Lèng – Hà Giang (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Cross the Ma Pi Leng Pass, one of Vietnam's most spectacular mountain roads, and stop at the viewpoint above the Nho Que River. If the water level allows, take a boat trip through the Tu San Canyon. Continue via Meo Vac to Ha Giang City (about 4.5 hours of driving in total). If you travel on a Sunday, we stop at the local market in Dong Van or Meo Vac. Overnight in Ha Giang City.", "Cross the Ma Pi Leng Pass, one of Vietnam's most spectacular mountain roads, and stop at the viewpoint above the Nho Que River. If the water level allows, take a boat trip through the Tu San Canyon. Continue via Meo Vac to Ha Giang City (about 4.5 hours of driving in total). If you travel on a Sunday, we stop at the local market in Dong Van or Meo Vac. Overnight in Ha Giang City."),
        activityLine: loc("Overnight: Ha Giang City", "Nghỉ đêm: TP. Hà Giang"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ha Giang – Hanoi (Breakfast)", "Hà Giang – Hà Nội (Bữa sáng)"),
        description: loc("After breakfast, drive back to Hanoi (about 6 hours; lunch on the way at your own arrangement). Arrive in the early evening and transfer to your hotel. End of services.", "After breakfast, drive back to Hanoi (about 6 hours; lunch on the way at your own arrangement). Arrive in the early evening and transfer to your hotel. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Quan Ba", "Quản Bạ"),
      loc("Dong Van", "Đồng Văn"),
      loc("Ha Giang City", "TP. Hà Giang"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Quan Ba", "Hà Nội đến Quản Bạ"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Quan Ba", "Quản Bạ")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("6 hr drive", "6 giờ lái xe"),
        description: loc("North to the mountains, with Heaven's Gate and the Twin Mountains at the end of the day.", "Lên phía bắc vào vùng núi, kết thúc ngày với Cổng Trời và núi đôi Quản Bạ."),
      },
      {
        title: loc("Quan Ba to Dong Van", "Quản Bạ đến Đồng Văn"),
        stops: [loc("Quan Ba", "Quản Bạ"), loc("Dong Van", "Đồng Văn")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("Full-day drive", "Cả ngày di chuyển"),
        description: loc("Pine forests, the Lung Cu Flag Tower and stone villages along the way.", "Rừng thông, cột cờ Lũng Cú và những bản làng đá dọc đường."),
      },
      {
        title: loc("Dong Van to Ha Giang City", "Đồng Văn đến TP. Hà Giang"),
        stops: [loc("Dong Van", "Đồng Văn"), loc("Ha Giang City", "TP. Hà Giang")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("4.5 hr drive", "4,5 giờ lái xe"),
        description: loc("Over the Ma Pi Leng Pass, with a river view far below.", "Qua đèo Mã Pí Lèng, với dòng sông nằm sâu bên dưới."),
      },
      {
        title: loc("Ha Giang to Hanoi", "Hà Giang đến Hà Nội"),
        stops: [loc("Ha Giang", "Hà Giang"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("6 hr drive", "6 giờ lái xe"),
        description: loc("The long drive back to the capital.", "Quãng đường dài trở về thủ đô."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (3 nights)", "Khách sạn (3 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts, 3 lunches, 3 dinners", "3 bữa sáng, 3 bữa trưa, 3 bữa tối"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Heaven's Gate viewpoint", "Cổng Trời"),
          loc("Lung Cu Flag Tower", "Cột cờ Lũng Cú"),
          loc("Ma Pi Leng Pass", "Đèo Mã Pí Lèng"),
          loc("Vuong family mansion", "Dinh thự họ Vương"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Quan Ba", "Quản Bạ"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Dong Van", "Đồng Văn"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Giang City", "TP. Hà Giang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Quan Ba", "Quản Bạ"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Dong Van", "Đồng Văn"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Giang City", "TP. Hà Giang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "saigon-and-mekong",
    title: loc("Saigon & Can Tho Floating Markets", "Sài Gòn & Chợ Nổi Cần Thơ"),
    location: loc("Ho Chi Minh City & Mekong Delta, Vietnam", "TP. Hồ Chí Minh & Đồng bằng sông Cửu Long, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence) and Pexels (Pexels licence): both
    // free to use without attribution.
    heroImages: [
      "https://images.unsplash.com/photo-1624937195771-358add2e0d9d?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/5435082/pexels-photo-5435082.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1543411789-1a67a2ac05c6?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1589562337460-9d825d2cd5a2?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/8280835/pexels-photo-8280835.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("Four days from Saigon's busy streets to the canals, orchards and floating markets of the Mekong Delta.", "Bốn ngày từ những con phố nhộn nhịp của Sài Gòn đến kênh rạch, vườn trái cây và chợ nổi miền Tây."),
    description: [
      loc("Saigon moves fast and the Mekong moves slowly, and this trip gives you both. You start in the city with its landmarks and markets, then slip into the delta by boat.", "Sài Gòn thì nhanh còn miền Tây thì chậm, và chuyến đi này cho bạn cả hai. Bạn bắt đầu ở thành phố với những danh thắng và khu chợ, rồi chuyển sang miền Tây bằng thuyền."),
      loc("You finish with a morning at the Cai Rang floating market, one of the last places where trade still happens on the water.", "Bạn kết thúc bằng một buổi sáng tại chợ nổi Cái Răng, một trong những nơi cuối cùng còn buôn bán trên sông."),
    ],
    highlights: [
      loc("Reunification Palace, Notre-Dame and the Post Office", "Dinh Độc Lập, Nhà thờ Đức Bà và Bưu điện"),
      loc("Canal boat through the Mekong Delta", "Đi thuyền trên kênh rạch miền Tây"),
      loc("Coconut candy workshop and fruit orchard", "Xưởng kẹo dừa và vườn trái cây"),
      loc("Dawn at the Cai Rang floating market", "Bình minh tại chợ nổi Cái Răng"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Ho Chi Minh City", "Đến TP. Hồ Chí Minh"),
        description: loc("Welcome to Saigon! Your guide and driver meet you at Tan Son Nhat Airport and transfer you to your hotel. In the afternoon, visit the Reunification Palace, the red-brick Notre-Dame Cathedral and the Central Post Office, then end at Ben Thanh Market. Dinner is at your own arrangement. Overnight in Ho Chi Minh City.", "Welcome to Saigon! Your guide and driver meet you at Tan Son Nhat Airport and transfer you to your hotel. In the afternoon, visit the Reunification Palace, the red-brick Notre-Dame Cathedral and the Central Post Office, then end at Ben Thanh Market. Dinner is at your own arrangement. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ho Chi Minh City – Mekong Delta – Can Tho (Breakfast, Lunch)", "TP. Hồ Chí Minh – Đồng bằng sông Cửu Long – Cần Thơ (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, drive to the Mekong Delta (about 2 hours) and board a small boat through the canals around Ben Tre or Cai Be. Visit a coconut candy workshop and taste tropical fruit in a family orchard. Enjoy a home-style lunch, then continue to Can Tho (about 2 hours). Overnight in Can Tho.", "After breakfast, drive to the Mekong Delta (about 2 hours) and board a small boat through the canals around Ben Tre or Cai Be. Visit a coconut candy workshop and taste tropical fruit in a family orchard. Enjoy a home-style lunch, then continue to Can Tho (about 2 hours). Overnight in Can Tho."),
        activityLine: loc("Overnight: Can Tho", "Nghỉ đêm: Cần Thơ"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Can Tho – Cai Rang – Ho Chi Minh City (Breakfast)", "Cần Thơ – Cái Răng – TP. Hồ Chí Minh (Bữa sáng)"),
        description: loc("Take an early boat to the Cai Rang floating market, where traders sell fruit and vegetables from their boats at dawn. Visit a rice noodle workshop, then drive back to Ho Chi Minh City (about 3.5 hours). The evening is free. A Vespa food tour can be added (own cost). Overnight in Ho Chi Minh City.", "Take an early boat to the Cai Rang floating market, where traders sell fruit and vegetables from their boats at dawn. Visit a rice noodle workshop, then drive back to Ho Chi Minh City (about 3.5 hours). The evening is free. A Vespa food tour can be added (own cost). Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ho Chi Minh City – Departure (Breakfast)", "TP. Hồ Chí Minh – Tiễn khách (Bữa sáng)"),
        description: loc("Free morning. If your flight is in the afternoon, you can visit the Cu Chi Tunnels (about 4 hours round trip; own cost). Your guide and driver then take you to Tan Son Nhat Airport. End of services.", "Free morning. If your flight is in the afternoon, you can visit the Cu Chi Tunnels (about 4 hours round trip; own cost). Your guide and driver then take you to Tan Son Nhat Airport. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Ho Chi Minh City", "TP. Hồ Chí Minh"),
      loc("Can Tho", "Cần Thơ"),
    ],
    gallerySegments: [
      {
        title: loc("Ho Chi Minh City to Can Tho", "TP. Hồ Chí Minh đến Cần Thơ"),
        stops: [loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), loc("Can Tho", "Cần Thơ")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "boat",
        travelTime: loc("Drive + canal boat", "Xe + thuyền kênh"),
        description: loc("Out of the city and into the delta by road, then by small boat through the canals.", "Rời thành phố vào miền Tây bằng xe, rồi đi thuyền nhỏ qua các kênh rạch."),
      },
      {
        title: loc("Can Tho to Ho Chi Minh City", "Cần Thơ đến TP. Hồ Chí Minh"),
        stops: [loc("Can Tho", "Cần Thơ"), loc("Ho Chi Minh City", "TP. Hồ Chí Minh")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("An early start at the floating market, then back to Saigon.", "Dậy sớm đến chợ nổi, rồi trở về Sài Gòn."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (3 nights)", "Khách sạn (3 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts, 1 lunch", "3 bữa sáng, 1 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Canal boat in the Mekong Delta", "Đi thuyền trên kênh rạch miền Tây"),
          loc("Coconut candy workshop", "Xưởng kẹo dừa"),
          loc("Fruit orchard tasting", "Thưởng thức trái cây trong vườn"),
          loc("Cai Rang floating market", "Chợ nổi Cái Răng"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Can Tho", "Cần Thơ"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Can Tho", "Cần Thơ"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "central-vietnam-escape",
    title: loc("Central Vietnam Escape", "Miền Trung Thư Giãn"),
    location: loc("Hoi An & Hue, Vietnam", "Hội An & Huế, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("5 days / 4 nights", "5 ngày / 4 đêm"),
    days: 5,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    heroImages: [
      "https://images.unsplash.com/photo-1728012046416-a04bcd94b832?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1701397955118-79059690ef50?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1563354860-799d15199ac3?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1700796502868-463e9b8eb52f?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1705823637026-92c0ef6d6222?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1720456485611-a266e43e2bca?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Five days between lantern-lit Hoi An and the imperial city of Hue, crossing the Hai Van Pass along the coast.", "Năm ngày giữa phố cổ Hội An rực đèn lồng và cố đô Huế, băng qua đèo Hải Vân ven biển."),
    description: [
      loc("Central Vietnam holds the country's oldest layers: the Cham towers of My Son, the merchant houses of Hoi An and the citadel of the last emperors in Hue.", "Miền Trung giữ những lớp lịch sử cổ nhất của đất nước: tháp Chăm Mỹ Sơn, nhà thương gia Hội An và kinh thành của các vị vua cuối cùng ở Huế."),
      loc("The drive over the Hai Van Pass is a highlight in itself, with the sea far below and a pause at Lang Co Bay.", "Chặng đi qua đèo Hải Vân tự nó là một điểm nhấn, với biển xa bên dưới và điểm dừng tại vịnh Lăng Cô."),
    ],
    highlights: [
      loc("Hoi An Old Town by lantern light", "Phố cổ Hội An dưới ánh đèn lồng"),
      loc("Sunrise-friendly visit to My Son sanctuary", "Tham quan thánh địa Mỹ Sơn lúc sớm"),
      loc("The Hai Van Pass and Lang Co Bay", "Đèo Hải Vân và vịnh Lăng Cô"),
      loc("Imperial Citadel and a royal tomb in Hue", "Hoàng thành và một lăng tẩm triều Nguyễn ở Huế"),
      loc("Dragon boat on the Perfume River", "Thuyền rồng trên sông Hương"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Da Nang – Hoi An", "Đến Đà Nẵng – Hội An"),
        description: loc("Welcome to Central Vietnam! Your guide and driver meet you at Da Nang International Airport. Stop at the Marble Mountains on the way to Hoi An (about 45 minutes), then check in at your hotel. In the evening, stroll through the Old Town as the lanterns light up along the river. Overnight in Hoi An.", "Welcome to Central Vietnam! Your guide and driver meet you at Da Nang International Airport. Stop at the Marble Mountains on the way to Hoi An (about 45 minutes), then check in at your hotel. In the evening, stroll through the Old Town as the lanterns light up along the river. Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Hoi An – My Son (Breakfast)", "Hội An – Mỹ Sơn (Bữa sáng)"),
        description: loc("After breakfast, drive to My Son (about 1 hour), the Cham sanctuary of red-brick towers set in the forest. Arrive early to enjoy the site before the heat and the crowds. Return to Hoi An and visit the Japanese Covered Bridge, an old merchant house and the assembly halls. Lunch and dinner are at your own arrangement; a lantern boat on the Thu Bon River can be added (own cost). Overnight in Hoi An.", "After breakfast, drive to My Son (about 1 hour), the Cham sanctuary of red-brick towers set in the forest. Arrive early to enjoy the site before the heat and the crowds. Return to Hoi An and visit the Japanese Covered Bridge, an old merchant house and the assembly halls. Lunch and dinner are at your own arrangement; a lantern boat on the Thu Bon River can be added (own cost). Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Hoi An – Hai Van Pass – Hue (Breakfast, Lunch)", "Hội An – Đèo Hải Vân – Huế (Bữa sáng, Bữa trưa)"),
        description: loc("Drive north to Hue (about 4 hours with stops) over the Hai Van Pass, with the sea far below and a photo stop at Lang Co Bay. Lunch is on the way. In the afternoon, visit Thien Mu Pagoda and take a dragon boat along the Perfume River. Overnight in Hue.", "Drive north to Hue (about 4 hours with stops) over the Hai Van Pass, with the sea far below and a photo stop at Lang Co Bay. Lunch is on the way. In the afternoon, visit Thien Mu Pagoda and take a dragon boat along the Perfume River. Overnight in Hue."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Hue Imperial City (Breakfast, Lunch)", "Cố đô Huế (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, visit the Imperial Citadel, home of Vietnam's last dynasty, then drive out to the royal tomb of Khai Dinh or Tu Duc, set among pine trees. Enjoy a Hue royal-style lunch. The afternoon is free to explore at your own pace. Overnight in Hue.", "After breakfast, visit the Imperial Citadel, home of Vietnam's last dynasty, then drive out to the royal tomb of Khai Dinh or Tu Duc, set among pine trees. Enjoy a Hue royal-style lunch. The afternoon is free to explore at your own pace. Overnight in Hue."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Hue – Departure (Breakfast)", "Huế – Tiễn khách (Bữa sáng)"),
        description: loc("Enjoy a leisurely breakfast. Your guide and driver take you to Phu Bai Airport in Hue (about 30 minutes), or to Da Nang if your flight leaves from there (about 2.5 hours). End of services.", "Enjoy a leisurely breakfast. Your guide and driver take you to Phu Bai Airport in Hue (about 30 minutes), or to Da Nang if your flight leaves from there (about 2.5 hours). End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Hoi An", "Hội An"),
      loc("Hue", "Huế"),
    ],
    gallerySegments: [
      {
        title: loc("Da Nang to Hoi An", "Đà Nẵng đến Hội An"),
        stops: [loc("Da Nang", "Đà Nẵng"), loc("Hoi An", "Hội An")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("45 min drive", "45 phút lái xe"),
        description: loc("A short coastal drive, with a stop at the Marble Mountains.", "Quãng đường ven biển ngắn, dừng tại Ngũ Hành Sơn."),
      },
      {
        title: loc("Hoi An to Hue", "Hội An đến Huế"),
        stops: [loc("Hoi An", "Hội An"), loc("Hue", "Huế")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("4 hr drive", "4 giờ lái xe"),
        description: loc("Over the Hai Van Pass, with the sea far below.", "Qua đèo Hải Vân với biển xa bên dưới."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (4 nights)", "Khách sạn (4 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("4 breakfasts, 2 lunches", "4 bữa sáng, 2 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Marble Mountains", "Ngũ Hành Sơn"),
          loc("My Son sanctuary", "Thánh địa Mỹ Sơn"),
          loc("Hai Van Pass", "Đèo Hải Vân"),
          loc("Imperial Citadel in Hue", "Hoàng thành Huế"),
          loc("Dragon boat on the Perfume River", "Thuyền rồng trên sông Hương"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "northern-wonders",
    title: loc("Northern Wonders", "Kỳ Quan Miền Bắc"),
    location: loc("Hanoi, Sapa, Ninh Binh & Ha Long Bay, Vietnam", "Hà Nội, Sa Pa, Ninh Bình & Vịnh Hạ Long, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("8 days / 7 nights", "8 ngày / 7 đêm"),
    days: 8,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-snow",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Sapa photos from Unsplash; Hanoi and Ha Long photos from Pexels (both free
    // to use without attribution). The Trang An and cruise photos were supplied by Unico.
    heroImages: [
      "https://images.unsplash.com/photo-1570366583862-f91883984fde?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1694152363060-cc26bde73872?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/38127389/pexels-photo-38127389.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "/images/tours/ninh-binh-trang-an-boat.jpg",
      "/images/tours/ha-long-cruise-sunset.jpg",
      "https://images.unsplash.com/photo-1675111066042-9baa4c343157?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1764645859246-8c6db98330a7?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Eight days across the north: Sapa's rice terraces, Ninh Binh's valleys and a night on Ha Long Bay.", "Tám ngày khắp miền Bắc: ruộng bậc thang Sa Pa, thung lũng Ninh Bình và một đêm trên Vịnh Hạ Long."),
    description: [
      loc("Eight days give the north room to breathe. You spend time in the highlands of Sapa among the rice terraces, then move down to the limestone valleys of Ninh Binh and the bay at Ha Long.", "Tám ngày cho miền Bắc đủ không gian: bạn dành thời gian ở vùng cao Sa Pa giữa ruộng bậc thang, rồi xuống thung lũng đá vôi Ninh Bình và vịnh Hạ Long."),
      loc("Hanoi is your base at the start and the end, so arrivals and departures are easy to arrange.", "Hà Nội là điểm đầu và điểm cuối, nên việc đến và đi đều dễ sắp xếp."),
    ],
    highlights: [
      loc("Village trek through the Muong Hoa Valley", "Trekking qua các bản làng thung lũng Mường Hoa"),
      loc("Sapa's rice terraces", "Ruộng bậc thang Sa Pa"),
      loc("Village cycling beneath the cliffs of Ninh Binh", "Đạp xe giữa làng dưới chân vách đá Ninh Bình"),
      loc("Overnight cruise on Ha Long Bay", "Du thuyền qua đêm trên Vịnh Hạ Long"),
      loc("Trang An boat trip", "Chèo thuyền Tràng An"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Hanoi", "Đến Hà Nội"),
        description: loc("Welcome to Vietnam! Your guide and driver meet you at Noi Bai Airport and transfer you to your hotel. After check-in, take an easy afternoon walk through the Old Quarter. Dinner is at your own arrangement. Overnight in Hanoi.", "Welcome to Vietnam! Your guide and driver meet you at Noi Bai Airport and transfer you to your hotel. After check-in, take an easy afternoon walk through the Old Quarter. Dinner is at your own arrangement. Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Hanoi – Sapa (Breakfast, Lunch)", "Hà Nội – Sa Pa (Bữa sáng, Bữa trưa)"),
        description: loc("Drive on the expressway to Sapa (about 5.5 hours), with a lunch stop on the way. Check in and take a short walk through Sapa town, with the mist moving across the valley. Overnight in Sapa.", "Drive on the expressway to Sapa (about 5.5 hours), with a lunch stop on the way. Check in and take a short walk through Sapa town, with the mist moving across the valley. Overnight in Sapa."),
        activityLine: loc("Overnight: Sapa", "Nghỉ đêm: Sa Pa"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Sapa – Lao Chai – Ta Van Village Trek (Breakfast, Lunch)", "Sa Pa – Lao Chải – Trekking bản Tả Van (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, meet your local Hmong or Red Dao guide for a walk (about 10 km, mostly downhill) through the rice terraces of the Muong Hoa Valley, passing Lao Chai and Ta Van villages. Lunch is in a village home. A car brings you back to Sapa in the afternoon. The Fansipan cable car can be added (own cost). Overnight in Sapa.", "After breakfast, meet your local Hmong or Red Dao guide for a walk (about 10 km, mostly downhill) through the rice terraces of the Muong Hoa Valley, passing Lao Chai and Ta Van villages. Lunch is in a village home. A car brings you back to Sapa in the afternoon. The Fansipan cable car can be added (own cost). Overnight in Sapa."),
        activityLine: loc("Overnight: Sapa", "Nghỉ đêm: Sa Pa"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Sapa – Hanoi (Breakfast)", "Sa Pa – Hà Nội (Bữa sáng)"),
        description: loc("After breakfast, drive back to Hanoi (about 5.5 hours) and arrive in the late afternoon. An evening water puppet show can be added (own cost). Overnight in Hanoi.", "After breakfast, drive back to Hanoi (about 5.5 hours) and arrive in the late afternoon. An evening water puppet show can be added (own cost). Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Hanoi – Ninh Binh – Trang An (Breakfast, Lunch)", "Hà Nội – Ninh Bình – Tràng An (Bữa sáng, Bữa trưa)"),
        description: loc("Visit the Temple of Literature, then drive to Ninh Binh (about 2 hours). After lunch, board a sampan for a peaceful boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a short cycle through the village lanes beneath the limestone cliffs. Overnight in Ninh Binh.", "Visit the Temple of Literature, then drive to Ninh Binh (about 2 hours). After lunch, board a sampan for a peaceful boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a short cycle through the village lanes beneath the limestone cliffs. Overnight in Ninh Binh."),
        activityLine: loc("Overnight: Ninh Binh", "Nghỉ đêm: Ninh Bình"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Ninh Binh – Ha Long Cruise (Breakfast, Lunch, Dinner)", "Ninh Bình – Du thuyền Hạ Long (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise.", "After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise."),
        activityLine: loc("Overnight: On the cruise", "Nghỉ đêm: Trên du thuyền"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Ha Long Bay – Hanoi (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội (Bữa sáng, Brunch)"),
        description: loc("Join the optional tai chi at sunrise, have breakfast, then enjoy brunch as the boat returns to harbor. Drive to Hanoi (about 3.5 hours) and spend a last evening in the Old Quarter. Overnight in Hanoi.", "Join the optional tai chi at sunrise, have breakfast, then enjoy brunch as the boat returns to harbor. Drive to Hanoi (about 3.5 hours) and spend a last evening in the Old Quarter. Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Hanoi – Departure (Breakfast)", "Hà Nội – Tiễn khách (Bữa sáng)"),
        description: loc("Time for one last egg coffee before your guide and driver take you to Noi Bai Airport. End of services.", "Time for one last egg coffee before your guide and driver take you to Noi Bai Airport. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Hanoi", "Hà Nội"),
      loc("Sapa", "Sa Pa"),
      loc("Ninh Binh", "Ninh Bình"),
      loc("Ha Long Bay · Cruise", "Vịnh Hạ Long · Du thuyền"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Sapa", "Hà Nội đến Sa Pa"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Sapa", "Sa Pa")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("5.5 hr drive", "5,5 giờ lái xe"),
        description: loc("Up the expressway to the mountains and the rice terraces.", "Theo đường cao tốc lên vùng núi và ruộng bậc thang."),
      },
      {
        title: loc("Sapa to Hanoi", "Sa Pa đến Hà Nội"),
        stops: [loc("Sapa", "Sa Pa"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("5.5 hr drive", "5,5 giờ lái xe"),
        description: loc("Back down to the capital after your village trek.", "Trở về thủ đô sau chuyến trekking bản làng."),
      },
      {
        title: loc("Hanoi to Ninh Binh", "Hà Nội đến Ninh Bình"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ninh Binh", "Ninh Bình")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("2 hr drive", "2 giờ lái xe"),
        description: loc("South to the limestone valleys of Ninh Binh.", "Xuôi nam đến thung lũng đá vôi Ninh Bình."),
      },
      {
        title: loc("Ninh Binh to Ha Long", "Ninh Bình đến Hạ Long"),
        stops: [loc("Ninh Binh", "Ninh Bình"), loc("Ha Long", "Hạ Long")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Leave after breakfast to board your cruise by midday.", "Rời đi sau bữa sáng để lên du thuyền vào buổi trưa."),
      },
      {
        title: loc("Ha Long Bay to Hanoi", "Vịnh Hạ Long đến Hà Nội"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Sunrise on the bay, then back to Hanoi for a last evening.", "Bình minh trên vịnh, rồi về Hà Nội cho buổi tối cuối cùng."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (6 nights) + cruise cabin", "Khách sạn (6 đêm) + cabin du thuyền"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
          loc("Overnight cabin on a Ha Long Bay cruise", "Cabin nghỉ đêm trên du thuyền Vịnh Hạ Long"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("7 breakfasts, 4 lunches, 1 dinner, 1 brunch", "7 bữa sáng, 4 bữa trưa, 1 bữa tối, 1 brunch"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Village trek in the Muong Hoa Valley", "Trekking thung lũng Mường Hoa"),
          loc("Trang An boat trip", "Chèo thuyền Tràng An"),
          loc("Village cycling in Ninh Binh", "Đạp xe qua làng ở Ninh Bình"),
          loc("Ha Long Bay overnight cruise", "Du thuyền qua đêm Vịnh Hạ Long"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Sapa", "Sa Pa"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Sapa", "Sa Pa"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "wow-vietnam",
    title: loc("WOW Vietnam", "WOW Việt Nam"),
    location: loc("Ho Chi Minh City, Hoi An, Hanoi & Ha Long Bay, Vietnam", "TP. Hồ Chí Minh, Hội An, Hà Nội & Vịnh Hạ Long, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("10 days / 9 nights", "10 ngày / 9 đêm"),
    days: 10,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Saigon, Hoi An and Hanoi photos from Unsplash; Ha Long aerial from Pexels
    // (both free to use without attribution). The Trang An and cruise photos were
    // supplied by Unico.
    heroImages: [
      "https://images.unsplash.com/photo-1585926449367-64689895b3fe?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1728012046416-a04bcd94b832?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1613131145282-9476375618e1?auto=format&fit=max&w=1600&q=80",
      "/images/tours/ninh-binh-trang-an-boat.jpg",
      "/images/tours/ha-long-cruise-sunset.jpg",
      "https://images.unsplash.com/photo-1764645859246-8c6db98330a7?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Our signature ten days from south to north: Saigon, Hoi An, Hanoi, Ninh Binh and a night on Ha Long Bay.", "Mười ngày đặc trưng của Unico từ Nam ra Bắc: Sài Gòn, Hội An, Hà Nội, Ninh Bình và một đêm trên Vịnh Hạ Long."),
    description: [
      loc("This is the journey we recommend to first-time visitors. It runs from south to north, so you end on the high of Ha Long Bay.", "Đây là hành trình chúng tôi gợi ý cho khách lần đầu đến Việt Nam. Chương trình đi từ Nam ra Bắc, để bạn kết thúc ở Vịnh Hạ Long."),
      loc("Each stop has time to breathe, with a cooking class in Hoi An and free hours built in so the trip never feels like a checklist.", "Mỗi điểm dừng đều có thời gian thong thả, với lớp nấu ăn ở Hội An và những giờ tự do để chuyến đi không giống một bản liệt kê."),
    ],
    highlights: [
      loc("Cu Chi Tunnels and Saigon's landmarks", "Địa đạo Củ Chi và các danh thắng Sài Gòn"),
      loc("Hoi An Old Town and a cooking class", "Phố cổ Hội An và lớp học nấu ăn"),
      loc("Hanoi's Temple of Literature and Old Quarter", "Văn Miếu và Phố Cổ Hà Nội"),
      loc("Hoa Lu, Trang An boat trip and village cycling", "Cố đô Hoa Lư, chèo thuyền Tràng An và đạp xe qua làng"),
      loc("Overnight cruise on Ha Long Bay", "Du thuyền qua đêm trên Vịnh Hạ Long"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Ho Chi Minh City", "Đến TP. Hồ Chí Minh"),
        description: loc("Welcome to Vietnam! Your guide and driver meet you at Tan Son Nhat Airport and transfer you to your hotel. The evening is free; Saigon's street food is only a few steps from the hotel. Overnight in Ho Chi Minh City.", "Welcome to Vietnam! Your guide and driver meet you at Tan Son Nhat Airport and transfer you to your hotel. The evening is free; Saigon's street food is only a few steps from the hotel. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ho Chi Minh City – Cu Chi (Breakfast, Lunch)", "TP. Hồ Chí Minh – Củ Chi (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, drive to the Cu Chi Tunnels (about 1.5 hours each way) and explore the underground network used during the war. Lunch is served. In the afternoon, visit the Reunification Palace, the red-brick Notre-Dame Cathedral and the Central Post Office. Overnight in Ho Chi Minh City.", "After breakfast, drive to the Cu Chi Tunnels (about 1.5 hours each way) and explore the underground network used during the war. Lunch is served. In the afternoon, visit the Reunification Palace, the red-brick Notre-Dame Cathedral and the Central Post Office. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Ho Chi Minh City – Da Nang – Hoi An (Breakfast)", "TP. Hồ Chí Minh – Đà Nẵng – Hội An (Bữa sáng)"),
        description: loc("Transfer to the airport for your flight to Da Nang (flight not included). Your guide meets you on arrival and stops at the Marble Mountains on the way to Hoi An (about 45 minutes). In the evening, stroll through the Old Town as the lanterns come on along the river. Overnight in Hoi An.", "Transfer to the airport for your flight to Da Nang (flight not included). Your guide meets you on arrival and stops at the Marble Mountains on the way to Hoi An (about 45 minutes). In the evening, stroll through the Old Town as the lanterns come on along the river. Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Hoi An (Breakfast, Lunch)", "Hội An (Bữa sáng, Bữa trưa)"),
        description: loc("Spend the morning on a basket boat among the coconut palms or cycling through the rice paddies. Then join a cooking class, learn three local dishes and enjoy them for lunch. The afternoon is free for the tailors, the beach or the Old Town. Overnight in Hoi An.", "Spend the morning on a basket boat among the coconut palms or cycling through the rice paddies. Then join a cooking class, learn three local dishes and enjoy them for lunch. The afternoon is free for the tailors, the beach or the Old Town. Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Hoi An – Da Nang – Hanoi (Breakfast)", "Hội An – Đà Nẵng – Hà Nội (Bữa sáng)"),
        description: loc("Enjoy a relaxed morning in Hoi An for last-minute tailoring or a stroll through the Old Town. Around midday, transfer to Da Nang Airport (about 45 minutes) for your flight to Hanoi (flight not included). Check in at your hotel; the evening is free. Overnight in Hanoi.", "Enjoy a relaxed morning in Hoi An for last-minute tailoring or a stroll through the Old Town. Around midday, transfer to Da Nang Airport (about 45 minutes) for your flight to Hanoi (flight not included). Check in at your hotel; the evening is free. Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Hanoi City Tour (Breakfast, Lunch)", "Tham quan Hà Nội (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, visit the Ho Chi Minh Mausoleum area and the One Pillar Pagoda, then the Temple of Literature. After lunch, explore the Old Quarter on foot or by cyclo. An evening water puppet show can be added (own cost). Overnight in Hanoi.", "After breakfast, visit the Ho Chi Minh Mausoleum area and the One Pillar Pagoda, then the Temple of Literature. After lunch, explore the Old Quarter on foot or by cyclo. An evening water puppet show can be added (own cost). Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Hanoi – Ninh Binh – Trang An (Breakfast, Lunch)", "Hà Nội – Ninh Bình – Tràng An (Bữa sáng, Bữa trưa)"),
        description: loc("Drive south to Ninh Binh (about 2 hours) and visit Hoa Lu, the ancient capital of Vietnam. After lunch, board a sampan for a boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a cycle through the villages beneath the limestone cliffs, or a climb up Mua Cave for the sunset view. Overnight in Ninh Binh.", "Drive south to Ninh Binh (about 2 hours) and visit Hoa Lu, the ancient capital of Vietnam. After lunch, board a sampan for a boat trip through the caves and flooded valleys of Trang An, a UNESCO World Heritage Site (about 2.5 hours). Late afternoon is free for a cycle through the villages beneath the limestone cliffs, or a climb up Mua Cave for the sunset view. Overnight in Ninh Binh."),
        activityLine: loc("Overnight: Ninh Binh", "Nghỉ đêm: Ninh Bình"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Ninh Binh – Ha Long Cruise (Breakfast, Lunch, Dinner)", "Ninh Bình – Du thuyền Hạ Long (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise.", "After a relaxed breakfast, leave at 07:30 and drive to Ha Long (about 3.5 hours, with a rest stop). Check in at the harbor around 12:00, enjoy a welcome drink, and have lunch on board as the boat sets sail. In the afternoon, kayak into a quiet cove and watch the sunset from the top deck. Dinner is served on board. Overnight on the cruise."),
        activityLine: loc("Overnight: On the cruise", "Nghỉ đêm: Trên du thuyền"),
      },
      {
        day: loc("Day 9", "Ngày 9"),
        title: loc("Ha Long Bay – Hanoi (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội (Bữa sáng, Brunch)"),
        description: loc("After breakfast and brunch, the boat returns to harbor. Drive to Hanoi (about 3.5 hours) for a farewell evening in the Old Quarter. Overnight in Hanoi.", "After breakfast and brunch, the boat returns to harbor. Drive to Hanoi (about 3.5 hours) for a farewell evening in the Old Quarter. Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 10", "Ngày 10"),
        title: loc("Hanoi – Departure (Breakfast)", "Hà Nội – Tiễn khách (Bữa sáng)"),
        description: loc("Enjoy a last coffee in the Old Quarter before your transfer to Noi Bai Airport. End of services.", "Enjoy a last coffee in the Old Quarter before your transfer to Noi Bai Airport. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Ho Chi Minh City", "TP. Hồ Chí Minh"),
      loc("Hoi An", "Hội An"),
      loc("Hanoi", "Hà Nội"),
      loc("Ninh Binh", "Ninh Bình"),
      loc("Ha Long Bay · Cruise", "Vịnh Hạ Long · Du thuyền"),
    ],
    gallerySegments: [
      {
        title: loc("Ho Chi Minh City to Hoi An", "TP. Hồ Chí Minh đến Hội An"),
        stops: [loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), loc("Hoi An", "Hội An")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "flight",
        travelTime: loc("Domestic flight + transfer", "Bay nội địa + di chuyển"),
        description: loc("Fly north to Da Nang and on to the lantern-lit lanes of Hoi An.", "Bay ra Đà Nẵng rồi đến những con phố đèn lồng Hội An."),
      },
      {
        title: loc("Hoi An to Hanoi", "Hội An đến Hà Nội"),
        stops: [loc("Hoi An", "Hội An"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "flight",
        travelTime: loc("Domestic flight + transfer", "Bay nội địa + di chuyển"),
        description: loc("From the coast to the capital.", "Từ miền biển ra thủ đô."),
      },
      {
        title: loc("Hanoi to Ninh Binh", "Hà Nội đến Ninh Bình"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ninh Binh", "Ninh Bình")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("2 hr drive", "2 giờ lái xe"),
        description: loc("South to the rice fields and limestone cliffs.", "Xuôi nam đến cánh đồng lúa và vách đá vôi."),
      },
      {
        title: loc("Ninh Binh to Ha Long", "Ninh Bình đến Hạ Long"),
        stops: [loc("Ninh Binh", "Ninh Bình"), loc("Ha Long", "Hạ Long")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Leave after breakfast to board your cruise by midday.", "Rời đi sau bữa sáng để lên du thuyền vào buổi trưa."),
      },
      {
        title: loc("Ha Long Bay to Hanoi", "Vịnh Hạ Long đến Hà Nội"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("Close the trip in the Old Quarter.", "Khép lại hành trình giữa Phố Cổ."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (8 nights) + cruise cabin", "Khách sạn (8 đêm) + cabin du thuyền"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
          loc("Overnight cabin on a Ha Long Bay cruise", "Cabin nghỉ đêm trên du thuyền Vịnh Hạ Long"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("9 breakfasts, 5 lunches, 1 dinner, 1 brunch", "9 bữa sáng, 5 bữa trưa, 1 bữa tối, 1 brunch"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Cu Chi Tunnels", "Địa đạo Củ Chi"),
          loc("Hoi An cooking class", "Lớp học nấu ăn Hội An"),
          loc("Hanoi Temple of Literature", "Văn Miếu Hà Nội"),
          loc("Trang An boat trip", "Chèo thuyền Tràng An"),
          loc("Ha Long Bay overnight cruise", "Du thuyền qua đêm Vịnh Hạ Long"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ninh Binh", "Ninh Bình"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "vietnam-odyssey",
    title: loc("Vietnam Odyssey", "Hành Trình Việt Nam"),
    location: loc("Hanoi to Ho Chi Minh City & Mekong Delta, Vietnam", "Từ Hà Nội đến TP. Hồ Chí Minh & Đồng bằng sông Cửu Long, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("14 days / 13 nights", "14 ngày / 13 đêm"),
    days: 14,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence) and Pexels (Pexels licence): both
    // free to use without attribution.
    heroImages: [
      "https://images.unsplash.com/photo-1772717083265-2d93b89f0b7f?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1599708153386-62bf3f035c78?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1698658989153-a60a73549b4a?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1719461208440-ae18bcc471bb?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1705823637026-92c0ef6d6222?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1728012046416-a04bcd94b832?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.pexels.com/photos/8280835/pexels-photo-8280835.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("Fourteen days from the north to the Mekong: Hanoi, Ha Long Bay, Phong Nha caves, Hue, Hoi An and Saigon.", "Mười bốn ngày từ Bắc vào Nam: Hà Nội, Vịnh Hạ Long, hang động Phong Nha, Huế, Hội An và Sài Gòn."),
    description: [
      loc("The Odyssey follows Vietnam from end to end, at a pace that lets each place sink in. You start in Hanoi and finish in the Mekong Delta, with the caves of Phong Nha and the imperial city of Hue in between.", "Hành trình đi dọc Việt Nam từ đầu đến cuối, với nhịp độ để mỗi nơi đọng lại. Bạn bắt đầu ở Hà Nội và kết thúc ở miền Tây, ở giữa là hang động Phong Nha và cố đô Huế."),
      loc("It is a long trip, so we build in easy mornings and free time, and the whole program can be shortened or extended.", "Đây là chuyến đi dài, nên chúng tôi bố trí những buổi sáng nhẹ nhàng và thời gian tự do; toàn bộ chương trình có thể rút ngắn hoặc kéo dài."),
    ],
    highlights: [
      loc("Hanoi and an overnight cruise on Ha Long Bay", "Hà Nội và du thuyền qua đêm Vịnh Hạ Long"),
      loc("Boat and walk through Phong Nha's caves", "Đi thuyền và đi bộ qua hang động Phong Nha"),
      loc("Hue's Imperial Citadel and the Perfume River", "Hoàng thành Huế và sông Hương"),
      loc("Hoi An cycling and cooking class", "Đạp xe và lớp nấu ăn ở Hội An"),
      loc("Mekong Delta and the Cai Rang floating market", "Miền Tây và chợ nổi Cái Răng"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Hanoi", "Đến Hà Nội"),
        description: loc("Welcome to Vietnam! Your guide and driver meet you at Noi Bai Airport. After check-in, walk around Hoan Kiem Lake and the Old Quarter. Dinner is at your own arrangement. Overnight in Hanoi.", "Welcome to Vietnam! Your guide and driver meet you at Noi Bai Airport. After check-in, walk around Hoan Kiem Lake and the Old Quarter. Dinner is at your own arrangement. Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Hanoi City Tour (Breakfast, Lunch)", "Tham quan Hà Nội (Bữa sáng, Bữa trưa)"),
        description: loc("Visit the Ho Chi Minh Mausoleum area, the One Pillar Pagoda and the Temple of Literature, then explore the Old Quarter after lunch. An evening water puppet show can be added (own cost). Overnight in Hanoi.", "Visit the Ho Chi Minh Mausoleum area, the One Pillar Pagoda and the Temple of Literature, then explore the Old Quarter after lunch. An evening water puppet show can be added (own cost). Overnight in Hanoi."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Hanoi – Ha Long Bay Cruise (Breakfast, Lunch, Dinner)", "Hà Nội – Vịnh Du thuyền Hạ Long (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Drive to the harbor (about 3.5 hours) and board an overnight cruise. After lunch, kayak into a quiet cove, then watch the sunset from the top deck. Dinner is on board. Overnight on the cruise.", "Drive to the harbor (about 3.5 hours) and board an overnight cruise. After lunch, kayak into a quiet cove, then watch the sunset from the top deck. Dinner is on board. Overnight on the cruise."),
        activityLine: loc("Overnight: On the cruise", "Nghỉ đêm: Trên du thuyền"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ha Long Bay – Hanoi – Phong Nha (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội – Phong Nha (Bữa sáng, Brunch)"),
        description: loc("Join the optional tai chi at sunrise, have breakfast and brunch as the boat returns to harbor, and disembark around 12:00. Drive to Hanoi (about 3.5 hours) and continue to Noi Bai Airport for an evening flight to Dong Hoi (about 1 hour 10 minutes; flight not included). On arrival, transfer to Phong Nha (about 45 minutes). Expect a late check-in; this is a long day. Overnight in Phong Nha.", "Join the optional tai chi at sunrise, have breakfast and brunch as the boat returns to harbor, and disembark around 12:00. Drive to Hanoi (about 3.5 hours) and continue to Noi Bai Airport for an evening flight to Dong Hoi (about 1 hour 10 minutes; flight not included). On arrival, transfer to Phong Nha (about 45 minutes). Expect a late check-in; this is a long day. Overnight in Phong Nha."),
        activityLine: loc("Overnight: Phong Nha", "Nghỉ đêm: Phong Nha"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Phong Nha Caves (Breakfast, Lunch)", "Hang động Phong Nha (Bữa sáng, Bữa trưa)"),
        description: loc("Take a boat into Phong Nha Cave, then walk through the long, lit hall of Paradise Cave. After lunch, cycle through the countryside, or join the more active Dark Cave trip (own cost). Overnight in Phong Nha.", "Take a boat into Phong Nha Cave, then walk through the long, lit hall of Paradise Cave. After lunch, cycle through the countryside, or join the more active Dark Cave trip (own cost). Overnight in Phong Nha."),
        activityLine: loc("Overnight: Phong Nha", "Nghỉ đêm: Phong Nha"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Phong Nha – Hue (Breakfast, Lunch)", "Phong Nha – Huế (Bữa sáng, Bữa trưa)"),
        description: loc("Drive south to Hue (about 4 hours), passing the sites of the former demilitarized zone. Arrive in the late afternoon and take an evening walk along the Perfume River. Overnight in Hue.", "Drive south to Hue (about 4 hours), passing the sites of the former demilitarized zone. Arrive in the late afternoon and take an evening walk along the Perfume River. Overnight in Hue."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Hue Imperial City (Breakfast, Lunch)", "Cố đô Huế (Bữa sáng, Bữa trưa)"),
        description: loc("Visit the Imperial Citadel and a royal tomb set in the pines, then Thien Mu Pagoda. Finish with a dragon boat ride on the Perfume River. Overnight in Hue.", "Visit the Imperial Citadel and a royal tomb set in the pines, then Thien Mu Pagoda. Finish with a dragon boat ride on the Perfume River. Overnight in Hue."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Hue – Hai Van Pass – Hoi An (Breakfast)", "Huế – Đèo Hải Vân – Hội An (Bữa sáng)"),
        description: loc("Drive south over the Hai Van Pass (about 4 hours with stops) with photo stops at Lang Co Bay. Arrive in Hoi An and spend the evening in the Old Town among the lanterns. Overnight in Hoi An.", "Drive south over the Hai Van Pass (about 4 hours with stops) with photo stops at Lang Co Bay. Arrive in Hoi An and spend the evening in the Old Town among the lanterns. Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 9", "Ngày 9"),
        title: loc("Hoi An (Breakfast, Lunch)", "Hội An (Bữa sáng, Bữa trưa)"),
        description: loc("Cycle through the rice paddies in the morning, then cook your own lunch in a local class. The rest of the day is free. A sunrise visit to My Son can be added (own cost). Overnight in Hoi An.", "Cycle through the rice paddies in the morning, then cook your own lunch in a local class. The rest of the day is free. A sunrise visit to My Son can be added (own cost). Overnight in Hoi An."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 10", "Ngày 10"),
        title: loc("Hoi An – Da Nang – Ho Chi Minh City (Breakfast)", "Hội An – Đà Nẵng – TP. Hồ Chí Minh (Bữa sáng)"),
        description: loc("Stop at the Marble Mountains and the Lady Buddha on the Da Nang coast, then fly to Ho Chi Minh City (flight not included). Transfer to your hotel; the evening is free. Overnight in Ho Chi Minh City.", "Stop at the Marble Mountains and the Lady Buddha on the Da Nang coast, then fly to Ho Chi Minh City (flight not included). Transfer to your hotel; the evening is free. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 11", "Ngày 11"),
        title: loc("Ho Chi Minh City – Cu Chi (Breakfast, Lunch)", "TP. Hồ Chí Minh – Củ Chi (Bữa sáng, Bữa trưa)"),
        description: loc("Visit the Cu Chi Tunnels in the morning, then return to the city for the Reunification Palace, the Notre-Dame Cathedral and the Central Post Office. Overnight in Ho Chi Minh City.", "Visit the Cu Chi Tunnels in the morning, then return to the city for the Reunification Palace, the Notre-Dame Cathedral and the Central Post Office. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 12", "Ngày 12"),
        title: loc("Ho Chi Minh City – Mekong Delta – Can Tho (Breakfast, Lunch)", "TP. Hồ Chí Minh – Đồng bằng sông Cửu Long – Cần Thơ (Bữa sáng, Bữa trưa)"),
        description: loc("Drive to the Mekong Delta and board a small boat through the canals. Visit a coconut candy workshop and taste fruit in an orchard, then continue to Can Tho. Overnight in Can Tho.", "Drive to the Mekong Delta and board a small boat through the canals. Visit a coconut candy workshop and taste fruit in an orchard, then continue to Can Tho. Overnight in Can Tho."),
        activityLine: loc("Overnight: Can Tho", "Nghỉ đêm: Cần Thơ"),
      },
      {
        day: loc("Day 13", "Ngày 13"),
        title: loc("Can Tho – Cai Rang – Ho Chi Minh City (Breakfast)", "Cần Thơ – Cái Răng – TP. Hồ Chí Minh (Bữa sáng)"),
        description: loc("Take an early boat to the Cai Rang floating market, then drive back to Ho Chi Minh City (about 3.5 hours). Farewell dinner at your own arrangement. Overnight in Ho Chi Minh City.", "Take an early boat to the Cai Rang floating market, then drive back to Ho Chi Minh City (about 3.5 hours). Farewell dinner at your own arrangement. Overnight in Ho Chi Minh City."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 14", "Ngày 14"),
        title: loc("Ho Chi Minh City – Departure (Breakfast)", "TP. Hồ Chí Minh – Tiễn khách (Bữa sáng)"),
        description: loc("Enjoy a last morning in Saigon before your transfer to Tan Son Nhat Airport. End of services.", "Enjoy a last morning in Saigon before your transfer to Tan Son Nhat Airport. End of services."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Accommodation as specified in the quotation", "Chỗ nghỉ theo bảng báo giá"),
      loc("Meals as specified in the itinerary", "Các bữa ăn theo lịch trình"),
      loc("Private vehicle with driver", "Xe riêng kèm tài xế"),
      loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
      loc("Entrance fees and experiences listed in the itinerary", "Vé tham quan và trải nghiệm có trong lịch trình"),
      loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
    ],
    excludes: [
      loc("International flights and airport taxes", "Vé máy bay quốc tế và thuế sân bay"),
      loc("Domestic flights, unless stated in the quotation", "Vé máy bay nội địa, trừ khi có ghi trong báo giá"),
      loc("Vietnam visa fee", "Phí visa Việt Nam"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không có trong lịch trình"),
      loc("Optional activities, single supplement and tips", "Hoạt động tùy chọn, phụ thu phòng đơn và tiền tip"),
    ],
    routeStops: [
      loc("Hanoi", "Hà Nội"),
      loc("Ha Long Bay · Cruise", "Vịnh Hạ Long · Du thuyền"),
      loc("Phong Nha", "Phong Nha"),
      loc("Hue", "Huế"),
      loc("Hoi An", "Hội An"),
      loc("Ho Chi Minh City", "TP. Hồ Chí Minh"),
      loc("Can Tho", "Cần Thơ"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Ha Long Bay", "Hà Nội đến Vịnh Hạ Long"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ha Long Bay", "Vịnh Hạ Long")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("East to the bay for a night on the water.", "Về phía đông đến vịnh cho một đêm trên mặt nước."),
      },
      {
        title: loc("Ha Long Bay to Phong Nha", "Vịnh Hạ Long đến Phong Nha"),
        stops: [loc("Ha Long Bay", "Vịnh Hạ Long"), loc("Phong Nha", "Phong Nha")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "flight",
        travelTime: loc("Drive + 1h10 flight", "Xe + bay 1 giờ 10"),
        description: loc("Back to Hanoi, then a short flight south to the caves.", "Về Hà Nội, rồi bay ngắn vào Nam đến vùng hang động."),
      },
      {
        title: loc("Phong Nha to Hue", "Phong Nha đến Huế"),
        stops: [loc("Phong Nha", "Phong Nha"), loc("Hue", "Huế")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("4 hr drive", "4 giờ lái xe"),
        description: loc("South past the sites of the former DMZ.", "Xuôi nam qua các di tích của vùng phi quân sự cũ."),
      },
      {
        title: loc("Hue to Hoi An", "Huế đến Hội An"),
        stops: [loc("Hue", "Huế"), loc("Hoi An", "Hội An")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("4 hr drive", "4 giờ lái xe"),
        description: loc("Over the Hai Van Pass to Hoi An.", "Qua đèo Hải Vân đến Hội An."),
      },
      {
        title: loc("Hoi An to Ho Chi Minh City", "Hội An đến TP. Hồ Chí Minh"),
        stops: [loc("Hoi An", "Hội An"), loc("Ho Chi Minh City", "TP. Hồ Chí Minh")],
        gradient: "gradient-ocean",
        accent: "#3f7c82",
        transport: "flight",
        travelTime: loc("Domestic flight", "Bay nội địa"),
        description: loc("Fly south to Saigon.", "Bay vào Sài Gòn."),
      },
      {
        title: loc("Ho Chi Minh City to Can Tho", "TP. Hồ Chí Minh đến Cần Thơ"),
        stops: [loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), loc("Can Tho", "Cần Thơ")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "boat",
        travelTime: loc("Drive + canal boat", "Xe + thuyền kênh"),
        description: loc("Into the Mekong Delta by road and canal.", "Vào miền Tây bằng đường bộ và kênh rạch."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (12 nights) + cruise cabin", "Khách sạn (12 đêm) + cabin du thuyền"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
          loc("Overnight cabin on a Ha Long Bay cruise", "Cabin nghỉ đêm trên du thuyền Vịnh Hạ Long"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Domestic flights are quoted separately", "Vé bay nội địa được báo giá riêng"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking local guide", "Hướng dẫn viên địa phương nói tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("13 breakfasts, 8 lunches, 1 dinner, 1 brunch", "13 bữa sáng, 8 bữa trưa, 1 bữa tối, 1 brunch"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Ha Long Bay overnight cruise", "Du thuyền qua đêm Vịnh Hạ Long"),
          loc("Phong Nha and Paradise caves", "Hang động Phong Nha và Thiên Đường"),
          loc("Imperial Citadel in Hue", "Hoàng thành Huế"),
          loc("Hoi An cooking class", "Lớp học nấu ăn Hội An"),
          loc("Cai Rang floating market", "Chợ nổi Cái Răng"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for sights in the itinerary", "Vé tham quan các điểm trong lịch trình"),
          loc("Bottled water during sightseeing", "Nước suối khi tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phong Nha", "Phong Nha"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Can Tho", "Cần Thơ"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phong Nha", "Phong Nha"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Can Tho", "Cần Thơ"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
    ],
  },
  {
    slug: "hanoi-cat-cat-fansipan",
    title: loc("Cat Cat Village & Fansipan", "Bản Cát Cát & Fansipan"),
    subtitle: loc("Private 2-day Sapa tour from Hanoi", "Tour riêng 2 ngày Sa Pa từ Hà Nội"),
    location: loc("Sapa, Lao Cai, Vietnam", "Sa Pa, Lào Cai, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("2 days / 1 night", "2 ngày / 1 đêm"),
    days: 2,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Pexels (free licence, no attribution required). By Linh Tran,
    // Lucas Tran, Haneul Trac and Quý Nguyễn.
    heroImages: [
      "https://images.pexels.com/photos/36561115/pexels-photo-36561115.png?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/27629341/pexels-photo-27629341.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/36913918/pexels-photo-36913918.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/30172036/pexels-photo-30172036.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    summary: loc("Two days in the Hoang Lien Son mountains: a walk through the Black H'mong village of Cat Cat, a night in Sapa and the cable car up Fansipan, the highest peak in Indochina, with a private car from Hanoi.", "Hai ngày giữa dãy Hoàng Liên Sơn: đi bộ qua bản Cát Cát của người H'Mông Đen, một đêm ở Sa Pa và cáp treo lên Fansipan, đỉnh núi cao nhất Đông Dương, có xe riêng từ Hà Nội."),
    description: [
      loc("Sapa sits on a ridge above terraced valleys, and getting there is part of the story. You leave the heat and traffic of Hanoi in the early morning and, a little over five hours later, step out into a mountain town where cloud drifts below the ridge and the air smells of woodsmoke.", "Sa Pa nằm trên một sườn núi phía trên những thung lũng ruộng bậc thang, và hành trình đến đó là một phần của câu chuyện. Bạn rời cái nóng và dòng xe của Hà Nội từ sáng sớm và chỉ hơn năm giờ sau đã bước vào một thị trấn miền núi, nơi mây trôi dưới sườn núi và không khí thoảng mùi khói bếp."),
      loc("On the first afternoon you walk through Cat Cat, a Black H'mong village on a steep slope. Families here still weave and dye cloth by hand, and the path down through the houses to a waterfall is a gentle way to meet the highlands at close range.", "Chiều đầu tiên, bạn đi bộ qua Cát Cát, một bản của người H'Mông Đen trên sườn dốc. Các gia đình ở đây vẫn dệt và nhuộm vải bằng tay, và con đường đi xuống qua các ngôi nhà đến một thác nước là cách nhẹ nhàng để làm quen với vùng cao."),
      loc("The second morning is for Fansipan. A cable car lifts you over the Muong Hoa valley in about 20 minutes, and a short climb of stone steps takes you to the summit at 3,143 metres. The weather in the mountains changes quickly, so your guide chooses the best time on the day, and the program can be adjusted to suit your pace and your group.", "Buổi sáng thứ hai dành cho Fansipan. Cáp treo đưa bạn băng qua thung lũng Mường Hoa trong khoảng 20 phút, và một chặng leo bậc đá ngắn dẫn bạn lên đỉnh ở độ cao 3.143 mét. Thời tiết trên núi thay đổi nhanh, nên hướng dẫn viên sẽ chọn thời điểm tốt nhất trong ngày, và chương trình có thể điều chỉnh theo nhịp và nhóm của bạn."),
    ],
    highlights: [
      loc("Private car from Hanoi, with a rest stop on the way", "Xe riêng từ Hà Nội, có điểm nghỉ dọc đường"),
      loc("Trek through Cat Cat Village, home of the Black H'mong", "Đi bộ qua bản Cát Cát, quê hương người H'Mông Đen"),
      loc("Waterfall and old hydropower station beside the stream", "Thác nước và nhà máy thủy điện cũ bên dòng suối"),
      loc("A night in Sapa, with an evening stroll in town", "Một đêm ở Sa Pa, dạo phố buổi tối"),
      loc("Cable car over the Muong Hoa valley", "Cáp treo băng qua thung lũng Mường Hoa"),
      loc("Summit of Fansipan at 3,143 metres, the Roof of Indochina", "Đỉnh Fansipan 3.143 mét, nóc nhà Đông Dương"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Hanoi – Sapa – Cat Cat Village (Lunch, Dinner)", "Hà Nội – Sa Pa – Bản Cát Cát (Bữa trưa, Bữa tối)"),
        description: loc("Your guide and driver collect you from your hotel in the Old Quarter at 07:00. The new expressway to Lao Cai makes the first half of the journey easy, and the road then climbs through tea hills and pine forest into the Hoang Lien Son range. With a rest stop on the way, you arrive in Sapa around 12:30, when the town is often wrapped in cloud. Lunch is a warm local meal, and you check in and have a short rest. At 14:30 you walk down to Cat Cat, a village of the Black H'mong people. A stone-stepped path winds past houses with loose indigo cloth drying on bamboo poles, looms clicking in open porches and terraces cut into the slope. The walk is about 2.5 km and takes around two hours at a relaxed pace, ending at a small waterfall and an old hydropower station beside the stream. Your car meets you at the exit, because the climb back is the steep part. Dinner is a local menu in town, and the evening is free for a walk around the church square. Overnight in Sapa.", "Hướng dẫn viên và tài xế đón bạn tại khách sạn ở Phố Cổ lúc 07:00. Đường cao tốc mới đến Lào Cai giúp nửa chặng đầu thật dễ chịu, sau đó con đường leo qua đồi chè và rừng thông vào dãy Hoàng Liên Sơn. Có một điểm nghỉ dọc đường, bạn đến Sa Pa khoảng 12:30, lúc thị trấn thường phủ đầy mây. Bữa trưa là một bữa ăn địa phương ấm nóng, sau đó bạn nhận phòng và nghỉ ngắn. Lúc 14:30, bạn đi bộ xuống Cát Cát, bản của người H'Mông Đen. Con đường lát đá đi ngang những ngôi nhà có vải chàm phơi trên sào tre, khung dệt lách cách ngoài hiên và ruộng bậc thang cắt vào sườn núi. Chặng đi bộ dài khoảng 2,5 km, mất khoảng hai giờ theo nhịp thong thả, kết thúc ở một thác nước nhỏ và nhà máy thủy điện cũ bên dòng suối. Xe đón bạn ở cổng ra vì chặng leo về là đoạn dốc nhất. Bữa tối là thực đơn địa phương trong thị trấn, và buổi tối bạn tự do dạo quanh quảng trường nhà thờ. Nghỉ đêm tại Sa Pa."),
        activityLine: loc("Overnight: Sapa", "Nghỉ đêm: Sa Pa"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Sapa – Fansipan – Hanoi (Breakfast, Lunch)", "Sa Pa – Fansipan – Hà Nội (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, your guide takes you to the cable car station at 08:30, early enough to beat the crowds and often the cloud. The ride lasts about 20 minutes and carries you across the Muong Hoa valley, with the terraces far below and the summit ridge ahead. From the upper station, stone steps lead to the top of Fansipan at 3,143 metres, the highest point in Indochina. Allow about an hour for the climb and the photographs at the summit marker. On a clear morning you look out over ridge after ridge; on a misty one you stand inside a cloud, which is its own kind of view. Wear a warm layer, because it can be 10 degrees cooler than in town. After the descent, you have a late lunch in Sapa and leave at about 13:30. The drive back to Hanoi takes around five and a half hours, with one rest stop, and you arrive at your hotel in the early evening. End of services.", "Sau bữa sáng, hướng dẫn viên đưa bạn đến ga cáp treo lúc 08:30, đủ sớm để tránh đông người và thường là cả mây. Chuyến cáp treo kéo dài khoảng 20 phút, đưa bạn băng qua thung lũng Mường Hoa, ruộng bậc thang ở xa bên dưới và dải núi đỉnh phía trước. Từ ga trên, những bậc đá dẫn lên đỉnh Fansipan ở độ cao 3.143 mét, điểm cao nhất Đông Dương. Hãy dành khoảng một giờ cho chặng leo và chụp ảnh ở cột mốc đỉnh. Vào buổi sáng quang đãng, bạn nhìn thấy hết lớp núi này đến lớp núi khác; vào buổi sáng nhiều sương, bạn đứng giữa một đám mây, cũng là một kiểu cảnh đẹp riêng. Hãy mặc thêm một lớp áo ấm vì trên đỉnh có thể lạnh hơn thị trấn khoảng 10 độ. Sau khi xuống núi, bạn ăn trưa muộn ở Sa Pa và khởi hành khoảng 13:30. Chặng về Hà Nội mất khoảng năm tiếng rưỡi, nghỉ một lần, bạn đến khách sạn vào đầu giờ tối. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel in Sapa (1 night), double, twin or triple room", "Khách sạn tại Sa Pa (1 đêm), phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver from Hanoi", "Xe riêng có máy lạnh kèm tài xế từ Hà Nội"),
      loc("English-speaking guide in Sapa", "Hướng dẫn viên tiếng Anh tại Sa Pa"),
      loc("Meals as listed: 1 breakfast, 2 lunches, 1 dinner", "Các bữa ăn như ghi: 1 bữa sáng, 2 bữa trưa, 1 bữa tối"),
      loc("Entrance fees, including the Fansipan cable car and Cat Cat Village", "Vé tham quan, gồm cáp treo Fansipan và bản Cát Cát"),
    ],
    excludes: [
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Public holiday surcharges, where they apply", "Phụ thu ngày lễ, nếu có"),
    ],
    routeStops: [
      loc("Hanoi", "Hà Nội"),
      loc("Sapa", "Sa Pa"),
    ],
    gallerySegments: [
      {
        title: loc("Hanoi to Sapa", "Hà Nội đến Sa Pa"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Sapa", "Sa Pa")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("5.5 hr drive", "5,5 giờ lái xe"),
        description: loc("Up the expressway and into the mountains, with a rest stop on the way.", "Theo cao tốc rồi lên vùng núi, có một điểm nghỉ dọc đường."),
      },
      {
        title: loc("Sapa to Hanoi", "Sa Pa đến Hà Nội"),
        stops: [loc("Sapa", "Sa Pa"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("5.5 hr drive", "5,5 giờ lái xe"),
        description: loc("Back down after Fansipan, arriving in the early evening.", "Xuống núi sau Fansipan, về đến nơi vào đầu giờ tối."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (1 night)", "Khách sạn (1 đêm)"),
        details: [
          loc("Hotel in Sapa, as specified in your quotation", "Khách sạn tại Sa Pa theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Pick-up and drop-off at your Hanoi hotel", "Đón và trả tại khách sạn ở Hà Nội"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide in Sapa", "Hướng dẫn viên tiếng Anh tại Sa Pa"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("1 breakfast, 2 lunches, 1 dinner", "1 bữa sáng, 2 bữa trưa, 1 bữa tối"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Cat Cat Village trek", "Đi bộ bản Cát Cát"),
          loc("Fansipan cable car and summit climb", "Cáp treo và leo đỉnh Fansipan"),
          loc("Evening walk in Sapa", "Dạo phố Sa Pa buổi tối"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Sapa", "Sa Pa"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Sapa", "Sa Pa"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
      {
        question: loc("How cold is it, and what should I pack?", "Trời lạnh thế nào và tôi nên mang gì?"),
        answer: loc("Sapa is usually 8 to 10 degrees cooler than Hanoi, and the Fansipan summit is colder still. Bring a warm layer and a rain jacket in any season, plus shoes with a good grip for the stone steps at Cat Cat.", "Sa Pa thường mát hơn Hà Nội khoảng 8 đến 10 độ, và đỉnh Fansipan còn lạnh hơn. Hãy mang áo ấm và áo mưa vào mọi mùa, cùng giày bám tốt cho các bậc đá ở Cát Cát."),
      },
      {
        question: loc("What if the summit is in cloud?", "Nếu đỉnh núi bị mây che thì sao?"),
        answer: loc("Views change by the hour. Your guide will suggest the best time to go up on the day, and we can swap the order of the days if the forecast favours the second morning.", "Tầm nhìn thay đổi theo từng giờ. Hướng dẫn viên sẽ gợi ý thời điểm tốt nhất để lên núi trong ngày, và chúng tôi có thể đổi thứ tự các ngày nếu dự báo thuận lợi hơn cho sáng hôm sau."),
      },
    ],
  },

  {
    slug: "phu-quoc-beach-holidays",
    title: loc("Phu Quoc Beach Holidays", "Kỳ Nghỉ Biển Phú Quốc"),
    subtitle: loc("Private island holiday, 1 night north, 2 nights south", "Kỳ nghỉ riêng trên đảo, 1 đêm Bắc đảo, 2 đêm Nam đảo"),
    location: loc("Phu Quoc Island, Vietnam", "Đảo Phú Quốc, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1732243395944-cb3ff9311091?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1698809807960-758cf416e96e?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1693282814784-649be45a459b?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1693282815546-f7eeb0fa909b?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1779513694945-ca77ad0c3eaa?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1758657281824-239a1bfb3c92?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1572572216428-91def7b78278?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A slow beach holiday on Vietnam's Pearl Island: one night on the quiet north coast, two nights in the south near Sunset Town, with private transfers and every day left free for you to fill as you like.", "Một kỳ nghỉ biển thong thả trên đảo Ngọc: một đêm ở bờ biển yên tĩnh phía Bắc, hai đêm ở phía Nam gần Sunset Town, có xe riêng đưa đón và mọi ngày để trống cho bạn tự sắp xếp."),
    description: [
      loc("This is a free-for-leisure holiday. Only the transfers are fixed; the day-by-day program below is a suggestion, and you can change, swap or skip anything.", "Đây là kỳ nghỉ tự do. Chỉ các chuyến đưa đón là cố định; chương trình từng ngày bên dưới chỉ là gợi ý, bạn có thể thay đổi, đổi chỗ hoặc bỏ bất cứ hoạt động nào."),
      loc("Phu Quoc is the kind of place where the plan is not to have one. The island has long white beaches, warm clear water, and a coastline that changes character as you travel along it. This holiday is built around that: two very different stays, private transfers between them, and as much free time as you want.", "Phú Quốc là nơi mà kế hoạch tốt nhất là không có kế hoạch. Hòn đảo có những bãi cát trắng dài, nước biển ấm trong và đường bờ biển đổi sắc theo từng đoạn. Kỳ nghỉ này được xây dựng quanh điều đó: hai nơi lưu trú rất khác nhau, xe riêng đưa đón giữa hai nơi và thật nhiều thời gian rảnh."),
      loc("You begin on the north coast, where beaches are quiet, resorts sit among trees and the evenings are slow. Then you move south, closer to Sunset Town, the cable car to Hon Thom and the island's busiest sunset spots, so you can swap peace for a little more to do if you feel like it.", "Bạn bắt đầu ở bờ biển phía Bắc, nơi bãi biển vắng, khu nghỉ dưỡng nằm giữa tán cây và buổi tối trôi chậm. Sau đó bạn di chuyển xuống phía Nam, gần Sunset Town, cáp treo Hòn Thơm và những điểm ngắm hoàng hôn nhộn nhịp nhất đảo, để đổi sự yên tĩnh lấy thêm chút hoạt động nếu bạn muốn."),
      loc("Nothing here is fixed except the transfers. Add a snorkelling day, a cable car ride, a safari park or a cooking class whenever you like, and we will book it for you. As a private holiday, the hotels, areas and pace can be changed to suit your group.", "Không có gì cố định ngoài các chuyến đưa đón. Bạn có thể thêm một ngày lặn ngắm san hô, chuyến cáp treo, công viên safari hay lớp nấu ăn bất cứ lúc nào, và chúng tôi sẽ đặt cho bạn. Là kỳ nghỉ riêng, khách sạn, khu vực và nhịp độ đều có thể thay đổi theo nhóm của bạn."),
    ],
    highlights: [
      loc("Private airport transfers on arrival and departure", "Xe riêng đưa đón sân bay khi đến và khi về"),
      loc("One night on the quiet north coast, two nights in the south", "Một đêm ở bờ biển yên tĩnh phía Bắc, hai đêm ở phía Nam"),
      loc("Private transfer between the two stays, with scenic stops on request", "Xe riêng giữa hai nơi lưu trú, có điểm dừng ngắm cảnh theo yêu cầu"),
      loc("Free days for the beach, pool and spa, with no fixed schedule", "Những ngày tự do cho biển, hồ bơi và spa, không lịch trình cố định"),
      loc("Easy to add: snorkelling, cable car, Sunset Town, safari park", "Dễ thêm vào: lặn ngắm san hô, cáp treo, Sunset Town, công viên safari"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival in Phu Quoc – North Island", "Đến Phú Quốc – Bắc đảo"),
        description: loc("Free for leisure. Only the airport transfer is arranged; the rest of the day is yours.\n\nSuggested plan: Your driver meets you at Phu Quoc International Airport and takes you by private car to your resort on the north coast, a drive of about 40 minutes. Check in whenever your room is ready, and spend the afternoon however you like: the beach is a short walk away, and the pool is usually the first stop after a flight. As the sun goes down, the north coast is at its quietest, and a long dinner by the water is the best way to start. Dinner is not included, so you can eat where you like, and your hotel will recommend places for seafood. Overnight in the north of Phu Quoc.", "Tự do nghỉ dưỡng. Chỉ có xe đón sân bay được sắp xếp; thời gian còn lại là của bạn.\n\nGợi ý lịch trình: Tài xế đón bạn tại sân bay quốc tế Phú Quốc và đưa bạn bằng xe riêng đến khu nghỉ dưỡng ở bờ biển phía Bắc, quãng đường khoảng 40 phút. Bạn nhận phòng khi phòng sẵn sàng và dành buổi chiều tùy ý: bãi biển chỉ cách vài bước chân, và hồ bơi thường là điểm dừng đầu tiên sau chuyến bay. Khi mặt trời lặn, bờ biển phía Bắc yên tĩnh nhất, và một bữa tối dài bên mặt nước là cách tuyệt vời để mở đầu. Bữa tối không bao gồm, nên bạn tự chọn nơi ăn, và khách sạn sẽ gợi ý các quán hải sản. Nghỉ đêm tại Bắc đảo Phú Quốc."),
        activityLine: loc("Free for leisure · Overnight: North Island", "Tự do nghỉ dưỡng · Nghỉ đêm: Bắc đảo"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("North Island – South Island (Breakfast)", "Bắc đảo – Nam đảo (Bữa sáng)"),
        description: loc("Free for leisure. The only fixed point is the transfer south after check-out at 12:00.\n\nSuggested plan: Breakfast is at the hotel, and the morning is yours: a swim, a walk along the sand or a last coffee by the water. Check out at 12:00. Your driver then takes you south by private car, about an hour and a half, along the island's west coast. If you wish, we can add a stop on the way, such as a pepper farm, a fish sauce house or Sao Beach. You arrive at your hotel in the south in the afternoon. In the evening, Sunset Town is close: the clock tower, the colourful streets and the Kiss Bridge, whose two arms reach over the sea at sunset, are worth the walk, and there is a lively night market nearby. Overnight in the south of Phu Quoc.", "Tự do nghỉ dưỡng. Điểm cố định duy nhất là chuyến xe xuống phía Nam sau khi trả phòng lúc 12:00.\n\nGợi ý lịch trình: Bữa sáng tại khách sạn, và buổi sáng là của bạn: bơi, đi dạo trên cát hoặc một ly cà phê cuối cùng bên mặt nước. Trả phòng lúc 12:00. Sau đó tài xế đưa bạn xuống phía Nam bằng xe riêng, khoảng một tiếng rưỡi, dọc bờ biển phía Tây của đảo. Nếu bạn muốn, chúng tôi có thể thêm một điểm dừng trên đường, như vườn tiêu, cơ sở làm nước mắm hoặc Bãi Sao. Bạn đến khách sạn ở phía Nam vào buổi chiều. Buổi tối, Sunset Town ở rất gần: tháp đồng hồ, những con phố đầy màu sắc và Cầu Hôn, hai nhánh vươn ra biển lúc hoàng hôn, rất đáng để đi dạo, và gần đó có chợ đêm sôi động. Nghỉ đêm tại Nam đảo Phú Quốc."),
        activityLine: loc("Free for leisure · Overnight: South Island", "Tự do nghỉ dưỡng · Nghỉ đêm: Nam đảo"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("A free day in the south (Breakfast)", "Một ngày tự do ở phía Nam (Bữa sáng)"),
        description: loc("Free for leisure. Nothing is scheduled today.\n\nSuggested ideas: Today there is nothing on the schedule. Many guests spend it on the sand, by the pool or at the spa. If you want to do something, the south is the island's busiest corner for good reason: ride the Hon Thom cable car, one of the longest over the sea in the world, take a boat trip to snorkel around the An Thoi islands, or visit Sao Beach, known for its soft white sand and calm water. Your trip designer can book any of these as private or shared tours and arrange the transport. Let us know a few days ahead. Overnight in the south of Phu Quoc.", "Tự do nghỉ dưỡng. Hôm nay không có lịch trình nào.\n\nMột vài gợi ý: Hôm nay không có lịch trình nào. Nhiều khách dành ngày này trên bãi cát, bên hồ bơi hoặc ở spa. Nếu muốn làm gì đó, phía Nam là góc nhộn nhịp nhất đảo vì lý do chính đáng: đi cáp treo Hòn Thơm, một trong những tuyến cáp vượt biển dài nhất thế giới, đi thuyền lặn ngắm san hô quanh quần đảo An Thới, hoặc đến Bãi Sao với cát trắng mịn và nước êm. Người thiết kế hành trình có thể đặt các hoạt động này dưới dạng tour riêng hoặc ghép và sắp xếp xe đưa đón. Bạn chỉ cần báo trước vài ngày. Nghỉ đêm tại Nam đảo Phú Quốc."),
        activityLine: loc("Free for leisure · Overnight: South Island", "Tự do nghỉ dưỡng · Nghỉ đêm: Nam đảo"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Departure (Breakfast)", "Tiễn khách (Bữa sáng)"),
        description: loc("Free for leisure until check-out. The airport transfer is arranged.\n\nSuggested plan: Enjoy a last breakfast and a slow morning by the pool or on the beach. Check out at 12:00, or later if your flight is in the evening and the hotel allows. Your driver takes you to Phu Quoc International Airport, about 35 minutes from the south, in time for your flight. End of services.", "Tự do nghỉ dưỡng cho đến giờ trả phòng. Xe ra sân bay được sắp xếp.\n\nGợi ý lịch trình: Thưởng thức bữa sáng cuối cùng và một buổi sáng thong thả bên hồ bơi hoặc trên bãi biển. Trả phòng lúc 12:00, hoặc muộn hơn nếu chuyến bay của bạn vào buổi tối và khách sạn cho phép. Tài xế đưa bạn đến sân bay quốc tế Phú Quốc, khoảng 35 phút từ phía Nam, kịp giờ bay. Kết thúc dịch vụ."),
        activityLine: loc("Free for leisure · End of services", "Tự do nghỉ dưỡng · Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("3 nights' accommodation: 1 night on the north island, 2 nights on the south island", "3 đêm lưu trú: 1 đêm ở Bắc đảo, 2 đêm ở Nam đảo"),
      loc("Daily breakfast at the hotel (3 breakfasts)", "Bữa sáng hằng ngày tại khách sạn (3 bữa sáng)"),
      loc("Private air-conditioned vehicle with driver for airport transfers and the transfer between the two stays", "Xe riêng có máy lạnh kèm tài xế cho đưa đón sân bay và chuyến di chuyển giữa hai nơi lưu trú"),
      loc("Support from your trip designer before and during your stay", "Hỗ trợ từ người thiết kế hành trình trước và trong kỳ nghỉ"),
    ],
    excludes: [
      loc("International and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Lunches and dinners, drinks and personal expenses", "Bữa trưa, bữa tối, đồ uống và chi tiêu cá nhân"),
      loc("Optional excursions and entrance fees (cable car, snorkelling, safari park and others), available on request", "Hoạt động và vé tham quan tùy chọn (cáp treo, lặn ngắm san hô, công viên safari và các hoạt động khác), có thể đặt theo yêu cầu"),
      loc("Tips for the driver", "Tiền tip cho tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Public holiday and peak season surcharges, where they apply", "Phụ thu ngày lễ và mùa cao điểm, nếu có"),
    ],
    routeStops: [
      loc("Phu Quoc North Island", "Bắc đảo Phú Quốc"),
      loc("Phu Quoc South Island", "Nam đảo Phú Quốc"),
    ],
    gallerySegments: [
      {
        title: loc("Airport to the North Island", "Sân bay đến Bắc đảo"),
        stops: [loc("Phu Quoc Airport", "Sân bay Phú Quốc"), loc("North Island", "Bắc đảo")],
        gradient: "gradient-ocean",
        accent: "#3b6b80",
        transport: "car",
        travelTime: loc("40 min drive", "40 phút lái xe"),
        description: loc("A short private drive to the quiet north coast.", "Một chặng xe riêng ngắn đến bờ biển yên tĩnh phía Bắc."),
      },
      {
        title: loc("North Island to the South Island", "Bắc đảo đến Nam đảo"),
        stops: [loc("North Island", "Bắc đảo"), loc("South Island", "Nam đảo")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("1.5 hr drive", "1,5 giờ lái xe"),
        description: loc("Down the west coast, with stops on request.", "Xuôi theo bờ biển phía Tây, có điểm dừng theo yêu cầu."),
      },
      {
        title: loc("South Island to the airport", "Nam đảo đến sân bay"),
        stops: [loc("South Island", "Nam đảo"), loc("Phu Quoc Airport", "Sân bay Phú Quốc")],
        gradient: "gradient-sand",
        accent: "#445340",
        transport: "car",
        travelTime: loc("35 min drive", "35 phút lái xe"),
        description: loc("A relaxed drive back in time for your flight.", "Một chặng xe thong thả, kịp giờ bay."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (3 nights)", "Khách sạn (3 đêm)"),
        details: [
          loc("1 night on the north island and 2 nights on the south island", "1 đêm ở Bắc đảo và 2 đêm ở Nam đảo"),
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
          loc("Private transfer from the north to the south of the island", "Xe riêng từ Bắc đảo xuống Nam đảo"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Driver, trip designer support", "Tài xế, hỗ trợ từ người thiết kế hành trình"),
        details: [
          loc("Private driver for transfers", "Tài xế riêng cho các chặng đưa đón"),
          loc("No guide or vehicle during free time", "Không có hướng dẫn viên và xe trong thời gian tự do"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts", "3 bữa sáng"),
        details: [
          loc("Daily breakfast at the hotel", "Bữa sáng hằng ngày tại khách sạn"),
          loc("Other meals are yours to choose", "Các bữa khác bạn tự chọn"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Free time, optional excursions", "Thời gian tự do, hoạt động tùy chọn"),
        details: [
          loc("Beach, pool and spa days", "Những ngày biển, hồ bơi và spa"),
          loc("Cable car, snorkelling and Sunset Town can be added", "Có thể thêm cáp treo, lặn ngắm san hô và Sunset Town"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Booking and support", "Đặt chỗ và hỗ trợ"),
        details: [
          loc("Booking of optional excursions on request", "Đặt hoạt động tùy chọn theo yêu cầu"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Phu Quoc North Island", "Bắc đảo Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phu Quoc South Island", "Nam đảo Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Phu Quoc North Island", "Bắc đảo Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phu Quoc South Island", "Nam đảo Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
      {
        question: loc("Do I need a visa for Phu Quoc?", "Tôi có cần visa đến Phú Quốc không?"),
        answer: loc("Many visitors can stay on Phu Quoc without a visa for up to 30 days if they arrive on a direct international flight, with a passport valid for at least 6 months and an onward ticket. Rules change, so please check the current requirements for your passport before you book.", "Nhiều du khách có thể ở Phú Quốc không cần visa tối đa 30 ngày nếu đến bằng chuyến bay quốc tế thẳng, hộ chiếu còn hạn ít nhất 6 tháng và có vé đi tiếp. Quy định có thể thay đổi, nên bạn hãy kiểm tra yêu cầu hiện hành cho hộ chiếu của mình trước khi đặt."),
      },
      {
        question: loc("When is the best time to visit?", "Thời điểm nào đi đẹp nhất?"),
        answer: loc("The island is at its best from November to April, with dry weather and calm seas. May to October is greener and quieter, but expect afternoon showers and rougher water for boat trips.", "Đảo đẹp nhất từ tháng 11 đến tháng 4, trời khô ráo và biển êm. Từ tháng 5 đến tháng 10 cây cối xanh hơn và vắng hơn, nhưng thường có mưa chiều và biển động hơn cho các chuyến đi thuyền."),
      },
    ],
  },

  {
    slug: "phu-quoc-family-escape",
    title: loc("Phu Quoc Family Escape", "Phú Quốc Gia Đình"),
    subtitle: loc("Private 4-day family holiday on Phu Quoc", "Kỳ nghỉ gia đình riêng 4 ngày ở Phú Quốc"),
    location: loc("Phu Quoc Island, Vietnam", "Đảo Phú Quốc, Việt Nam"),
    category: loc("Family", "Gia đình"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1779513694945-ca77ad0c3eaa?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1758737922322-b806a5c431a3?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1732243395944-cb3ff9311091?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1609597254239-d9ace3c0b39c?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1758657281824-239a1bfb3c92?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1693294603830-f44c9511d643?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Four days for the whole family on Phu Quoc: Sao Beach and Sunset Town, a cable car ride to Hon Thom, a day at Vinpearl Safari and VinWonders, with a private car and English-speaking guide.", "Bốn ngày cho cả gia đình ở Phú Quốc: Bãi Sao và Sunset Town, cáp treo ra Hòn Thơm, một ngày tại Vinpearl Safari và VinWonders, có xe riêng và hướng dẫn viên tiếng Anh."),
    description: [
      loc("Phu Quoc suits families because it offers something for every age without long journeys. The beaches are gentle, the attractions are close together, and each day has one big highlight so no one is rushed. This program is planned around parents and children travelling together, with a private car and a guide who knows how to keep a day moving.", "Phú Quốc hợp với gia đình vì có hoạt động cho mọi lứa tuổi mà không phải di chuyển xa. Bãi biển êm, các điểm tham quan gần nhau, và mỗi ngày có một điểm nhấn lớn để không ai bị vội. Chương trình được thiết kế cho bố mẹ và con cái đi cùng nhau, với xe riêng và hướng dẫn viên biết cách giữ nhịp cho một ngày vui."),
      loc("The first day is a gentle start: a visit to the rock temple of Dinh Cau, a swim at Sao Beach and sunset at Sunset Town, where the Kiss Bridge reaches out over the sea. On the second day the family rides one of the longest sea-crossing cable cars in the world to Hon Thom Island, for water slides, a beach and lunch by the sea. The third is the big day out: Vinpearl Safari in the morning and VinWonders in the afternoon, ending with an evening show.", "Ngày đầu là một khởi đầu nhẹ nhàng: thăm đền đá Dinh Cậu, tắm biển ở Bãi Sao và ngắm hoàng hôn ở Sunset Town, nơi Cầu Hôn vươn ra biển. Ngày thứ hai, cả nhà đi một trong những tuyến cáp treo vượt biển dài nhất thế giới ra đảo Hòn Thơm, với cầu trượt nước, bãi biển và bữa trưa bên biển. Ngày thứ ba là ngày vui lớn: Vinpearl Safari buổi sáng và VinWonders buổi chiều, kết thúc bằng một chương trình buổi tối."),
      loc("As a private program, it can be adapted to your family: a slower pace for small children, a different mix of attractions, or an extra beach day. Child rates and room types are set out in your quotation.", "Là chương trình riêng, bạn có thể điều chỉnh theo gia đình mình: nhịp chậm hơn cho trẻ nhỏ, kết hợp điểm tham quan khác hoặc thêm một ngày biển. Giá trẻ em và loại phòng được ghi rõ trong báo giá của bạn."),
    ],
    highlights: [
      loc("Private vehicle and English-speaking guide for sightseeing days", "Xe riêng và hướng dẫn viên tiếng Anh cho các ngày tham quan"),
      loc("Sao Beach and sunset at Sunset Town and the Kiss Bridge", "Bãi Sao và hoàng hôn ở Sunset Town, Cầu Hôn"),
      loc("Hon Thom cable car, one of the longest over the sea in the world", "Cáp treo Hòn Thơm, một trong những tuyến cáp vượt biển dài nhất thế giới"),
      loc("Aquatopia Water Park and a buffet lunch on Hon Thom Island", "Công viên nước Aquatopia và bữa trưa buffet trên đảo Hòn Thơm"),
      loc("Vinpearl Safari and VinWonders in one day, with the turtle-shaped aquarium", "Vinpearl Safari và VinWonders trong một ngày, kèm thủy cung hình rùa"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Arrival – Dinh Cau – Sao Beach – Sunset Town (Lunch, Dinner)", "Đến Phú Quốc – Dinh Cậu – Bãi Sao – Sunset Town (Bữa trưa, Bữa tối)"),
        description: loc("Your guide and private driver meet you at Phu Quoc International Airport; a morning arrival is best. First stop is Dinh Cau, the rock temple that has watched over the island's fishermen for generations. After lunch in Duong Dong town, you check in at your hotel. In the afternoon, you head south to the peaceful hillside Su Muon Pagoda, then swim and relax at Sao Beach, known for its soft white sand and calm, clear water. Late in the day you reach Sunset Town to follow the sun: the clock tower, colourful stairways and Mediterranean-style streets, and the Kiss Bridge, whose two arms almost touch over the sea (entrance ticket included). After dinner, the VUI-Fest Bazaar has street shows and fireworks. The Kiss of the Sea show is optional, at your own cost. Overnight in Phu Quoc.", "Hướng dẫn viên và tài xế riêng đón bạn tại sân bay quốc tế Phú Quốc; nên đến vào buổi sáng. Điểm dừng đầu tiên là Dinh Cậu, ngôi đền đá đã dõi theo ngư dân trên đảo qua nhiều thế hệ. Sau bữa trưa ở thị trấn Dương Đông, bạn nhận phòng khách sạn. Buổi chiều, bạn đi xuống phía Nam đến chùa Sư Muôn yên bình trên sườn đồi, rồi tắm biển và nghỉ ngơi ở Bãi Sao, nổi tiếng với cát trắng mịn và nước êm, trong. Cuối ngày bạn đến Sunset Town để đuổi theo mặt trời: tháp đồng hồ, những bậc thang đầy màu sắc, phố phường kiểu Địa Trung Hải, và Cầu Hôn với hai nhánh gần như chạm nhau trên biển (đã gồm vé vào cửa). Sau bữa tối, VUI-Fest Bazaar có biểu diễn đường phố và pháo hoa. Chương trình Kiss of the Sea là tùy chọn, chi phí riêng. Nghỉ đêm tại Phú Quốc."),
        activityLine: loc("Overnight: Phu Quoc", "Nghỉ đêm: Phú Quốc"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Phu Quoc – Hon Thom Island (Breakfast, Lunch, Dinner)", "Phú Quốc – Đảo Hòn Thơm (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("After breakfast, you drive south to the An Thoi cable car station and ride the Hon Thom cable car, one of the longest sea-crossing cable cars in the world at 7,899.9 m. It glides over fishing boats and the islands of the An Thoi archipelago, and children tend to press their faces to the glass the whole way. You spend the day at Sun World Hon Thom: splash down the slides of Aquatopia Water Park, explore Exotica Village and enjoy the beach. A buffet lunch is served at Mango Restaurant on the island. You return to the main island in the afternoon for a rest. Dinner is at a local restaurant, and the evening is free. Overnight in Phu Quoc.", "Sau bữa sáng, bạn đi xuống phía Nam đến ga cáp treo An Thới và đi cáp treo Hòn Thơm, một trong những tuyến cáp vượt biển dài nhất thế giới với 7.899,9 m. Cáp treo lướt qua những chiếc thuyền đánh cá và các đảo của quần đảo An Thới, và trẻ nhỏ thường áp mặt vào kính suốt chặng. Bạn dành cả ngày ở Sun World Hòn Thơm: trượt xuống các cầu trượt của công viên nước Aquatopia, khám phá Exotica Village và thư giãn trên bãi biển. Bữa trưa buffet tại nhà hàng Mango trên đảo. Buổi chiều bạn trở về đảo chính để nghỉ ngơi. Bữa tối tại một nhà hàng địa phương, và buổi tối bạn tự do. Nghỉ đêm tại Phú Quốc."),
        activityLine: loc("Overnight: Phu Quoc", "Nghỉ đêm: Phú Quốc"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Vinpearl Safari – VinWonders (Breakfast, Lunch, Dinner)", "Vinpearl Safari – VinWonders (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Today you head to the north of the island for a full day out. The morning is at Vinpearl Safari, Vietnam's first semi-wild safari park, home to more than 130 rare species. Watch the animal shows and ride the safari bus for a close look at giraffes, zebras and rhinos. After lunch, you continue to VinWonders, with zones inspired by 12 great civilisations of the world, a large water park and thrilling rides. Do not miss the giant turtle-shaped aquarium, where a huge acrylic window opens onto the underwater world. In the evening, you watch Once, a large outdoor show, then have dinner before returning to the hotel. Overnight in Phu Quoc.", "Hôm nay bạn đi lên phía Bắc đảo cho một ngày vui trọn vẹn. Buổi sáng ở Vinpearl Safari, công viên bán hoang dã đầu tiên của Việt Nam với hơn 130 loài quý hiếm. Bạn xem các màn trình diễn thú và đi xe buýt safari để nhìn gần hươu cao cổ, ngựa vằn và tê giác. Sau bữa trưa, bạn tiếp tục đến VinWonders, với các khu lấy cảm hứng từ 12 nền văn minh vĩ đại của thế giới, một công viên nước lớn và các trò chơi cảm giác mạnh. Đừng bỏ lỡ thủy cung khổng lồ hình con rùa, nơi một ô kính acrylic lớn mở ra thế giới dưới nước. Buổi tối, bạn xem Once, một chương trình ngoài trời quy mô lớn, rồi ăn tối trước khi về khách sạn. Nghỉ đêm tại Phú Quốc."),
        activityLine: loc("Overnight: Phu Quoc", "Nghỉ đêm: Phú Quốc"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Departure (Breakfast)", "Tiễn khách (Bữa sáng)"),
        description: loc("Enjoy a free morning to swim, relax by the pool or pick up some last souvenirs. There is no guide or vehicle during free time. Check out at 12:00, then your guide and driver take you to Phu Quoc International Airport for your flight home. Depending on your flight time, a short stop at Grand World for last photos can be arranged. End of services.", "Bạn có buổi sáng tự do để bơi, thư giãn bên hồ bơi hoặc mua thêm quà lưu niệm. Trong thời gian tự do không có hướng dẫn viên và xe. Trả phòng lúc 12:00, sau đó hướng dẫn viên và tài xế đưa bạn ra sân bay quốc tế Phú Quốc cho chuyến bay về. Tùy giờ bay, có thể sắp xếp một điểm dừng ngắn ở Grand World để chụp ảnh lưu niệm. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("3 nights' accommodation in Phu Quoc, family or triple rooms, subject to availability", "3 đêm lưu trú tại Phú Quốc, phòng gia đình hoặc phòng ba người, tùy tình trạng phòng"),
      loc("Meals as listed: 3 breakfasts, 3 lunches and 3 dinners", "Các bữa ăn như ghi: 3 bữa sáng, 3 bữa trưa và 3 bữa tối"),
      loc("Private air-conditioned vehicle with driver for airport transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho đưa đón sân bay và tham quan"),
      loc("English-speaking guide as per itinerary", "Hướng dẫn viên tiếng Anh theo lịch trình"),
      loc("Entrance fees: Kiss Bridge, Hon Thom cable car (round trip) with Aquatopia Water Park and buffet lunch, Vinpearl Safari and VinWonders 1-day combo ticket", "Vé tham quan: Cầu Hôn, cáp treo Hòn Thơm (khứ hồi) kèm công viên nước Aquatopia và bữa trưa buffet, vé combo 1 ngày Vinpearl Safari và VinWonders"),
      loc("Bottled water on touring days", "Nước đóng chai trong các ngày tham quan"),
    ],
    excludes: [
      loc("International and domestic flights, and airport taxes", "Vé máy bay quốc tế và nội địa, thuế sân bay"),
      loc("Kiss of the Sea show (optional)", "Chương trình Kiss of the Sea (tùy chọn)"),
      loc("Meals and drinks not listed in the itinerary", "Bữa ăn và đồ uống không ghi trong lịch trình"),
      loc("Early check-in and late check-out at the hotel", "Nhận phòng sớm và trả phòng muộn tại khách sạn"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance and personal expenses", "Bảo hiểm du lịch và chi tiêu cá nhân"),
    ],
    routeStops: [
      loc("Phu Quoc", "Phú Quốc"),
      loc("Hon Thom Island", "Đảo Hòn Thơm"),
    ],
    gallerySegments: [
      {
        title: loc("Phu Quoc to Hon Thom Island", "Phú Quốc đến đảo Hòn Thơm"),
        stops: [loc("An Thoi Station", "Ga An Thới"), loc("Hon Thom Island", "Đảo Hòn Thơm")],
        gradient: "gradient-ocean",
        accent: "#3b6b80",
        transport: "car",
        travelTime: loc("About 25 min by cable car", "Khoảng 25 phút đi cáp treo"),
        description: loc("Across the sea by cable car, one of the longest in the world.", "Băng qua biển bằng cáp treo, một trong những tuyến dài nhất thế giới."),
      },
      {
        title: loc("Hotel to the North Island", "Khách sạn lên Bắc đảo"),
        stops: [loc("Hotel", "Khách sạn"), loc("Vinpearl Safari and VinWonders", "Vinpearl Safari và VinWonders")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("About 35 min drive", "Khoảng 35 phút lái xe"),
        description: loc("A short private drive for the big day out.", "Một chặng xe riêng ngắn cho ngày vui lớn."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (3 nights)", "Khách sạn (3 đêm)"),
        details: [
          loc("Family or triple rooms, subject to availability", "Phòng gia đình hoặc phòng ba người, tùy tình trạng phòng"),
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide as per itinerary", "Hướng dẫn viên tiếng Anh theo lịch trình"),
          loc("No guide or vehicle during free time", "Không có hướng dẫn viên và xe trong thời gian tự do"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts, 3 lunches, 3 dinners", "3 bữa sáng, 3 bữa trưa, 3 bữa tối"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
          loc("Special diets on request", "Chế độ ăn đặc biệt theo yêu cầu"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated family experiences", "Trải nghiệm chọn lọc cho gia đình"),
        details: [
          loc("Sao Beach and Sunset Town", "Bãi Sao và Sunset Town"),
          loc("Hon Thom cable car and Aquatopia Water Park", "Cáp treo Hòn Thơm và công viên nước Aquatopia"),
          loc("Vinpearl Safari and VinWonders", "Vinpearl Safari và VinWonders"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, water, support", "Vé tham quan, nước uống, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Bottled water on touring days", "Nước đóng chai trong các ngày tham quan"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Phu Quoc", "Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Phu Quoc", "Phú Quốc"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc(
          "Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.",
          "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."
        ),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc(
          "Yes. This itinerary is a starting point. We can adjust the pace, upgrade hotels, or add extra days in any of the destinations.",
          "Được. Lịch trình này chỉ là điểm khởi đầu. Chúng tôi có thể điều chỉnh nhịp độ, nâng cấp khách sạn, hoặc thêm ngày ở bất kỳ điểm đến nào."
        ),
      },
      {
        question: loc("How much deposit is required?", "Cần đặt cọc bao nhiêu?"),
        answer: loc(
          "A 30% deposit confirms your booking, with the balance due 30 days before departure.",
          "Đặt cọc 30% để xác nhận đặt chỗ, phần còn lại thanh toán trước ngày khởi hành 30 ngày."
        ),
      },
      {
        question: loc("What is the cancellation policy?", "Chính sách hủy tour ra sao?"),
        answer: loc(
          "Cancellations more than 30 days before departure receive a full refund minus the deposit. Details vary by season, your trip designer will confirm the exact terms with your quote.",
          "Hủy trước ngày khởi hành hơn 30 ngày sẽ được hoàn tiền toàn bộ trừ tiền cọc. Điều khoản cụ thể tùy mùa, người thiết kế hành trình sẽ xác nhận chi tiết cùng báo giá của bạn."
        ),
      },
      {
        question: loc("What if my flight is delayed?", "Nếu chuyến bay của tôi bị trễ thì sao?"),
        answer: loc(
          "Let your guide know as soon as possible. We build buffer time into every itinerary and will adjust the first day's plan around your new arrival time.",
          "Báo ngay cho hướng dẫn viên khi có thể. Mỗi lịch trình đều có thời gian dự phòng, chúng tôi sẽ điều chỉnh kế hoạch ngày đầu theo giờ đến mới của bạn."
        ),
      },
      {
        question: loc("How are children charged?", "Trẻ em tính giá thế nào?"),
        answer: loc("Children under 2 sharing the parents' bed are free. Rates for older children depend on age and whether an extra bed is needed, and your trip designer sets them out in your quotation.", "Trẻ dưới 2 tuổi ngủ chung giường với bố mẹ được miễn phí. Giá cho trẻ lớn hơn tùy theo độ tuổi và việc có cần giường phụ hay không, và người thiết kế hành trình sẽ ghi rõ trong báo giá của bạn."),
      },
      {
        question: loc("Is the program suitable for young children?", "Chương trình có phù hợp với trẻ nhỏ không?"),
        answer: loc("Yes. Each day has one main highlight, so the pace is easy. If you have very young children, we can shorten the theme park day or add a rest at the hotel.", "Có. Mỗi ngày có một điểm nhấn chính nên nhịp độ khá nhẹ nhàng. Nếu bạn có trẻ rất nhỏ, chúng tôi có thể rút ngắn ngày công viên giải trí hoặc thêm thời gian nghỉ ở khách sạn."),
      },
    ],
  },
  {
    slug: "angkor-express",
    title: loc("Angkor Express", "Angkor Express"),
    subtitle: loc("Private 3-day Siem Reap tour", "Tour riêng 3 ngày Siem Reap"),
    location: loc("Siem Reap, Cambodia", "Siem Reap, Campuchia"),
    category: loc("Cultural", "Văn hóa"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("3 days / 2 nights", "3 ngày / 2 đêm"),
    days: 3,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1566706546199-a93ba33ce9f7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1594036608441-98d9377276da?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1768904532098-7ac5bcee6b65?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1704103259506-6c0ca4d6dca4?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1653959956536-0fe87d1c0ac4?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Three days for the best of Angkor: the stone faces of the Bayon, the roots of Ta Prohm, Angkor Wat in the afternoon light and a boat ride through a floating village on Tonle Sap Lake, with a private car and guide.", "Ba ngày cho những điều đẹp nhất của Angkor: những gương mặt đá của Bayon, rễ cây cổ thụ ở Ta Prohm, Angkor Wat trong ánh chiều và chuyến thuyền qua làng nổi trên Biển Hồ, có xe và hướng dẫn viên riêng."),
    description: [
      loc("Angkor is the largest religious monument complex in the world, and three days is enough to see its heart without rushing. This program keeps things simple: one full day in the temples, one morning on the lake and an evening to wander Siem Reap on foot.", "Angkor là quần thể tôn giáo lớn nhất thế giới, và ba ngày là đủ để thấy trọn phần cốt lõi mà không phải vội vã. Chương trình giữ mọi thứ đơn giản: một ngày trọn vẹn giữa các đền đài, một buổi sáng trên hồ và một buổi tối thong thả dạo bộ ở Siem Reap."),
      loc("The temple day starts early to stay ahead of the heat and the tour buses. You enter Angkor Thom through the South Gate, past rows of stone guardians, and step into the Bayon, where more than 200 carved faces look out over the courtyards. After lunch, Ta Prohm shows what the jungle does to stone, and in the afternoon you reach Angkor Wat when its towers turn gold.", "Ngày tham quan đền bắt đầu sớm để tránh nắng nóng và các đoàn xe buýt. Bạn đi qua Cổng Nam của Angkor Thom, ngang hàng tượng thần hộ vệ bằng đá, rồi bước vào Bayon, nơi hơn 200 gương mặt chạm khắc nhìn ra các sân đền. Sau bữa trưa, Ta Prohm cho thấy khu rừng đã làm gì với đá, và buổi chiều bạn đến Angkor Wat khi những ngọn tháp ngả màu vàng."),
      loc("On the last morning you leave the temples for the water. A wooden boat takes you through a floating community on Tonle Sap Lake, where houses, a school and shops rise and fall with the seasons. Because this is a private tour, any day can be reshaped around you: a sunrise start, a bicycle ride through the countryside or a Khmer cooking class.", "Sáng cuối cùng, bạn rời đền để ra mặt nước. Một chiếc thuyền gỗ đưa bạn qua cộng đồng nổi trên Biển Hồ, nơi nhà cửa, trường học và cửa hàng lên xuống theo mùa nước. Vì đây là tour riêng, bất kỳ ngày nào cũng có thể thay đổi theo ý bạn: dậy sớm đón bình minh, đạp xe qua vùng quê hoặc học nấu món Khmer."),
    ],
    highlights: [
      loc("Private car and guide for the whole stay", "Xe và hướng dẫn viên riêng suốt chuyến đi"),
      loc("The South Gate and the carved faces of the Bayon", "Cổng Nam và những gương mặt chạm khắc của Bayon"),
      loc("Ta Prohm, wrapped in giant tree roots", "Ta Prohm, ôm trọn trong những bộ rễ khổng lồ"),
      loc("Angkor Wat in the afternoon light", "Angkor Wat trong ánh chiều"),
      loc("Wooden-boat cruise through a Tonle Sap floating village", "Đi thuyền gỗ qua làng nổi trên Biển Hồ"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Siem Reap – Arrival", "Siem Reap – Đón khách"),
        description: loc("Your guide and driver meet you at Siem Reap airport and take you to your hotel, a drive of about 20 minutes. Check-in is usually from 14:00, so if you land early you can leave your bags and have a coffee first. In the late afternoon you visit Les Artisans d'Angkor, a workshop where young Cambodians learn to carve stone, work wood and paint silk in the traditional way, a good introduction to the skills behind the temples. The evening is free. The Old Market and Pub Street are a short tuk-tuk ride away, and your guide can suggest a restaurant for Khmer dishes such as fish amok.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Siem Reap và đưa về khách sạn, quãng đường khoảng 20 phút. Giờ nhận phòng thường từ 14:00, nên nếu bạn đến sớm có thể gửi hành lý và uống một ly cà phê trước. Cuối chiều, bạn ghé Les Artisans d'Angkor, xưởng nơi những người trẻ Campuchia học chạm đá, làm gỗ và vẽ lụa theo lối truyền thống, một lời mở đầu hay về tay nghề đứng sau các ngôi đền. Buổi tối tự do. Chợ Cũ và phố Pub Street cách một đoạn tuk-tuk ngắn, và hướng dẫn viên có thể gợi ý nhà hàng món Khmer như cá hấp amok."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Breakfast, Lunch)", "Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast you leave at 08:00 for the Angkor Archaeological Park, a few kilometres from town. You enter Angkor Thom by the South Gate, lined with stone figures pulling a giant serpent, and spend time inside the Bayon, whose towers carry more than 200 serene faces. Close by are the Terrace of the Elephants and the Terrace of the Leper King, with long walls of carving. After lunch you visit Ta Prohm, where silk-cotton and strangler fig roots grip the galleries, then drive on to Angkor Wat, the largest religious building in the world, its galleries carved with scenes from the Hindu epics. Optional: sunset from Phnom Bakheng, which is busy at that hour, so your guide will advise on timing. Please cover shoulders and knees in the temples.", "Sau bữa sáng, bạn khởi hành lúc 08:00 đến Công viên Khảo cổ Angkor, cách thị trấn vài cây số. Bạn vào Angkor Thom qua Cổng Nam, hai bên là hàng tượng thần kéo con rắn khổng lồ, và dành thời gian bên trong Bayon, nơi các ngọn tháp mang hơn 200 gương mặt thanh thản. Gần đó là Sân Voi và Sân Vua Hủi với những bức tường chạm khắc dài. Sau bữa trưa, bạn thăm Ta Prohm, nơi rễ cây gòn và cây đa bóp nghẹt các hành lang, rồi đến Angkor Wat, công trình tôn giáo lớn nhất thế giới, với các hành lang chạm cảnh từ sử thi Ấn Độ giáo. Tùy chọn: ngắm hoàng hôn ở Phnom Bakheng, nơi giờ đó khá đông nên hướng dẫn viên sẽ tư vấn thời điểm. Vui lòng che vai và đầu gối khi vào đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Siem Reap – Tonle Sap Lake & Departure (Breakfast)", "Siem Reap – Biển Hồ & Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast you drive about 30 minutes to a floating village on Tonle Sap Lake, the largest freshwater lake in Southeast Asia. Step onto a wooden boat and cruise slowly between stilted and floating houses, where children paddle to school and fishing nets hang out to dry. Water levels change with the seasons: in the wet months the boat goes deeper into flooded forest, and in the dry months the route is shorter. You are back in Siem Reap by late morning, with time for the Old Market if your flight is later, and then transfer to the airport. End of services.", "Sau bữa sáng, bạn đi xe khoảng 30 phút đến một làng nổi trên Biển Hồ, hồ nước ngọt lớn nhất Đông Nam Á. Bước lên thuyền gỗ và đi chậm giữa những ngôi nhà sàn và nhà nổi, nơi trẻ em chèo xuồng đến trường và lưới đánh cá được phơi khô. Mực nước thay đổi theo mùa: mùa mưa thuyền đi sâu hơn vào rừng ngập, mùa khô lộ trình ngắn hơn. Bạn về lại Siem Reap vào cuối buổi sáng, có thời gian ghé Chợ Cũ nếu chuyến bay muộn hơn, sau đó ra sân bay. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 2 nights, double, twin or triple room", "Khách sạn 2 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 2 breakfasts, 1 lunch", "Các bữa ăn như ghi: 2 bữa sáng, 1 bữa trưa"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Siem Reap", "Siem Reap"),
      loc("Tonle Sap Lake", "Biển Hồ"),
    ],
    gallerySegments: [
      {
        title: loc("Airport to Siem Reap", "Sân bay đến Siem Reap"),
        stops: [loc("Siem Reap Airport", "Sân bay Siem Reap"), loc("Siem Reap", "Siem Reap")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("20 min drive", "20 phút lái xe"),
        description: loc("A short transfer to your hotel.", "Một chặng đưa đón ngắn về khách sạn."),
      },
      {
        title: loc("Siem Reap to Tonle Sap Lake", "Siem Reap đến Biển Hồ"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Tonle Sap Lake", "Biển Hồ")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("30 min drive", "30 phút lái xe"),
        description: loc("Out to the floating village for a morning on the water.", "Ra làng nổi cho một buổi sáng trên mặt nước."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (2 nights)", "Khách sạn (2 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("2 breakfasts, 1 lunch", "2 bữa sáng, 1 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Les Artisans d'Angkor workshop", "Xưởng Les Artisans d'Angkor"),
          loc("Full day in the Angkor temples", "Một ngày trọn vẹn giữa các đền Angkor"),
          loc("Boat cruise on Tonle Sap Lake", "Đi thuyền trên Biển Hồ"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Is three days enough for Angkor?", "Ba ngày có đủ để xem Angkor không?"),
        answer: loc("It is enough for the highlights: Angkor Thom, the Bayon, Ta Prohm and Angkor Wat, plus a morning on the lake. If you would like a sunrise or the outer temples as well, we can add a day and you will see far more with less rushing.", "Đủ để xem những điểm nổi bật: Angkor Thom, Bayon, Ta Prohm và Angkor Wat, cộng thêm một buổi sáng trên hồ. Nếu bạn muốn thêm bình minh hoặc các đền ở xa hơn, chúng tôi có thể thêm một ngày để bạn xem nhiều hơn mà không phải vội."),
      },
      {
        question: loc("What should I wear in the temples?", "Tôi nên mặc gì khi vào đền?"),
        answer: loc("Shoulders and knees should be covered, and comfortable closed shoes help on the stone steps. Bring a hat, sunscreen and water, because much of the day is outdoors.", "Cần che vai và đầu gối, và giày kín thoải mái sẽ giúp ích trên các bậc đá. Hãy mang theo mũ, kem chống nắng và nước, vì phần lớn thời gian là ngoài trời."),
      },
    ],
  },
  {
    slug: "angkor-monk-blessing",
    title: loc("Angkor & Monk Blessing", "Angkor & Lễ Cầu Phúc"),
    subtitle: loc("Private 4-day Siem Reap tour", "Tour riêng 4 ngày Siem Reap"),
    location: loc("Siem Reap, Cambodia", "Siem Reap, Campuchia"),
    category: loc("Cultural", "Văn hóa"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("4 days / 3 nights", "4 ngày / 3 đêm"),
    days: 4,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1638402828376-5762cb098099?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1504639650150-bf773680d8c3?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1551432434-d5f2bdc62ce9?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1551280589-ff6c48d11bb4?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1598411578432-dd694885be3e?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1704103258899-78a73254775a?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Four days around Siem Reap: the great temples of Angkor, the carved pink sandstone of Banteay Srei, a floating village on Tonle Sap Lake and a monk blessing at a village pagoda.", "Bốn ngày quanh Siem Reap: những đền đài lớn của Angkor, các chạm khắc đá sa thạch hồng ở Banteay Srei, làng nổi trên Biển Hồ và lễ cầu phúc của nhà sư tại một ngôi chùa làng."),
    description: [
      loc("This program is for travelers who want Angkor with a little more room to breathe. The temples are spread over four days, so mornings begin at a gentle hour and the afternoons leave space for the lake and the town.", "Chương trình dành cho những ai muốn khám phá Angkor với nhịp thong thả hơn. Các ngôi đền được dàn trải qua bốn ngày, nên buổi sáng bắt đầu ở một giờ nhẹ nhàng và buổi chiều còn chỗ cho hồ nước và thị trấn."),
      loc("You see both the famous and the quiet. Bayon, Ta Prohm and Angkor Wat make up the main circuit, and then Banteay Srei and Banteay Samre, out in the countryside, show the finest carving in Angkor with far fewer visitors.", "Bạn sẽ thấy cả những điểm nổi tiếng lẫn những nơi yên tĩnh. Bayon, Ta Prohm và Angkor Wat tạo thành lộ trình chính, sau đó Banteay Srei và Banteay Samre, nằm giữa vùng quê, cho thấy nghệ thuật chạm khắc tinh xảo nhất của Angkor với ít du khách hơn nhiều."),
      loc("The program ends with something personal. At a village pagoda on Tonle Sap Lake, a monk chants a blessing for good health and a safe journey, and you tie a string bracelet on your wrist to take home. Because the tour is private, any day can be adapted, whether you prefer a sunrise at Angkor Wat, a cooking class or a slow afternoon by the pool.", "Chương trình kết thúc bằng một trải nghiệm rất riêng. Tại một ngôi chùa làng bên Biển Hồ, nhà sư tụng kinh cầu chúc sức khỏe và chuyến đi bình an, và bạn buộc một vòng chỉ lên cổ tay mang về. Vì là tour riêng, bất kỳ ngày nào cũng có thể điều chỉnh, dù bạn thích đón bình minh ở Angkor Wat, học nấu ăn hay một buổi chiều chậm rãi bên hồ bơi."),
    ],
    highlights: [
      loc("Bayon, Ta Prohm and Angkor Wat with a private guide", "Bayon, Ta Prohm và Angkor Wat cùng hướng dẫn viên riêng"),
      loc("Banteay Srei, the \"Citadel of Women\", in pink sandstone", "Banteay Srei, \"Thành trì của phụ nữ\", bằng đá sa thạch hồng"),
      loc("Banteay Samre and the quiet temples of the countryside", "Banteay Samre và những ngôi đền yên tĩnh miền quê"),
      loc("Boat ride through a floating village on Tonle Sap Lake", "Đi thuyền qua làng nổi trên Biển Hồ"),
      loc("Monk blessing at a village pagoda", "Lễ cầu phúc của nhà sư tại chùa làng"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Siem Reap – Arrival", "Siem Reap – Đón khách"),
        description: loc("Your guide and driver meet you at Siem Reap airport and take you to your hotel. The afternoon is yours to rest, swim or walk the shaded streets near the river. If you feel like an easy first outing, your guide can take you by tuk-tuk to the Old Market, where silk scarves, spices and carved wood are sold in narrow lanes. Optional: an Apsara dance performance over a Khmer dinner, a gentle introduction to the dance that appears on the temple walls you will see tomorrow.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Siem Reap và đưa về khách sạn. Buổi chiều dành cho bạn nghỉ ngơi, bơi hoặc dạo những con đường rợp bóng cây gần bờ sông. Nếu muốn một buổi đi chơi nhẹ nhàng đầu tiên, hướng dẫn viên có thể đưa bạn bằng tuk-tuk đến Chợ Cũ, nơi bán khăn lụa, gia vị và đồ gỗ chạm trong những con hẻm nhỏ. Tùy chọn: xem múa Apsara trong bữa tối món Khmer, một lời giới thiệu nhẹ nhàng về điệu múa xuất hiện trên những bức tường đền bạn sẽ thấy ngày mai."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Breakfast, Lunch)", "Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, leave at 08:00 for Angkor Thom. Pass through the South Gate and spend the morning at the Bayon, with its towers of smiling faces, and along the Terrace of the Elephants. Lunch is at a local restaurant, and in the afternoon you visit Ta Prohm, where giant roots grow through the galleries, and Angkor Wat, whose carved galleries are best seen when the afternoon light rakes across them. Allow time to climb to the central tower if the queue is short. Cover shoulders and knees for all temples.", "Sau bữa sáng, khởi hành lúc 08:00 đến Angkor Thom. Đi qua Cổng Nam và dành buổi sáng ở Bayon, với những ngọn tháp mang gương mặt mỉm cười, rồi dọc theo Sân Voi. Bữa trưa tại nhà hàng địa phương, buổi chiều bạn thăm Ta Prohm, nơi rễ cây khổng lồ mọc xuyên qua hành lang, và Angkor Wat, với các hành lang chạm khắc đẹp nhất khi ánh chiều chiếu xiên qua. Hãy dành thời gian leo lên tháp trung tâm nếu hàng chờ không dài. Che vai và đầu gối khi vào mọi ngôi đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Siem Reap – Banteay Srei, Tonle Sap Lake & Monk Blessing (Breakfast, Lunch)", "Siem Reap – Banteay Srei, Biển Hồ & Lễ Cầu Phúc (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for Banteay Srei, about 45 minutes north-east of town, to see the pink sandstone carving up close before the tour groups arrive. Continue to Banteay Samre, a compact 12th-century temple with carvings of Vishnu and Krishna that is rarely crowded. After lunch you drive to Tonle Sap Lake. At about 15:30 board a wooden boat through the floating village, then stop at the pagoda where a monk chants a short blessing for health and a safe journey and ties a thread around your wrist. Return to Siem Reap in the early evening.", "Khởi hành lúc 08:00 đến Banteay Srei, cách thị trấn khoảng 45 phút về phía đông bắc, để ngắm kỹ những chạm khắc đá sa thạch hồng trước khi các đoàn khách đến. Tiếp tục đến Banteay Samre, ngôi đền nhỏ gọn từ thế kỷ 12 với các chạm khắc về thần Vishnu và Krishna, hiếm khi đông khách. Sau bữa trưa, bạn đi xe đến Biển Hồ. Khoảng 15:30, bạn lên thuyền gỗ qua làng nổi, rồi dừng ở ngôi chùa nơi nhà sư tụng một bài kinh ngắn cầu sức khỏe và chuyến đi bình an, buộc sợi chỉ quanh cổ tay bạn. Trở về Siem Reap vào đầu giờ tối."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Siem Reap – Departure (Breakfast)", "Siem Reap – Tiễn khách (Bữa sáng)"),
        description: loc("Enjoy a relaxed breakfast. If time allows before your flight, your guide can take you to the Old Market for last gifts, such as krama scarves, Kampot pepper and palm sugar. Then transfer to Siem Reap airport. End of services.", "Thưởng thức bữa sáng thư thả. Nếu còn thời gian trước chuyến bay, hướng dẫn viên có thể đưa bạn ra Chợ Cũ mua quà cuối cùng như khăn krama, tiêu Kampot và đường thốt nốt. Sau đó ra sân bay Siem Reap. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 3 nights, double, twin or triple room", "Khách sạn 3 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 3 breakfasts, 2 lunches", "Các bữa ăn như ghi: 3 bữa sáng, 2 bữa trưa"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Siem Reap", "Siem Reap"),
      loc("Banteay Srei", "Banteay Srei"),
      loc("Tonle Sap Lake", "Biển Hồ"),
    ],
    gallerySegments: [
      {
        title: loc("Siem Reap to Banteay Srei", "Siem Reap đến Banteay Srei"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Banteay Srei", "Banteay Srei")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("45 min drive", "45 phút lái xe"),
        description: loc("Out through the countryside to the pink-sandstone temple.", "Qua vùng quê đến ngôi đền đá sa thạch hồng."),
      },
      {
        title: loc("Siem Reap to Tonle Sap Lake", "Siem Reap đến Biển Hồ"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Tonle Sap Lake", "Biển Hồ")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("30 min drive", "30 phút lái xe"),
        description: loc("To the floating village for the boat ride and blessing.", "Đến làng nổi để đi thuyền và dự lễ cầu phúc."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (3 nights)", "Khách sạn (3 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("3 breakfasts, 2 lunches", "3 bữa sáng, 2 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Angkor Wat, Bayon and Ta Prohm", "Angkor Wat, Bayon và Ta Prohm"),
          loc("Banteay Srei and Banteay Samre", "Banteay Srei và Banteay Samre"),
          loc("Floating village boat ride and monk blessing", "Đi thuyền làng nổi và lễ cầu phúc"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("What happens at the monk blessing?", "Lễ cầu phúc diễn ra như thế nào?"),
        answer: loc("A monk chants a short blessing in Pali for health and a safe journey, and ties a thread bracelet on your wrist. It is a quiet and respectful moment. Please dress modestly, and women should not touch the monk or hand things to him directly. Your guide will explain what to do.", "Nhà sư tụng một bài kinh ngắn bằng tiếng Pali cầu sức khỏe và chuyến đi bình an, rồi buộc sợi chỉ lên cổ tay bạn. Đó là một khoảnh khắc yên tĩnh và trang trọng. Vui lòng ăn mặc kín đáo, và phụ nữ không nên chạm vào nhà sư hay đưa đồ trực tiếp cho ông. Hướng dẫn viên sẽ hướng dẫn bạn."),
      },
      {
        question: loc("Can we add a sunrise at Angkor Wat?", "Chúng tôi có thể thêm bình minh ở Angkor Wat không?"),
        answer: loc("Yes. It means a 04:45 start, and we usually place it on day 3 or give you a slow morning after. Tell us when you enquire and your trip designer will adjust the program.", "Được. Việc này cần xuất phát lúc 04:45, và chúng tôi thường xếp vào ngày 3 hoặc cho bạn một buổi sáng nhẹ nhàng sau đó. Hãy cho chúng tôi biết khi gửi yêu cầu và người thiết kế hành trình sẽ điều chỉnh chương trình."),
      },
    ],
  },
  {
    slug: "cambodia-essentials",
    title: loc("Cambodia Essentials", "Campuchia Tinh Hoa"),
    subtitle: loc("Private 5-day Siem Reap and Phnom Penh tour", "Tour riêng 5 ngày Siem Reap và Phnom Penh"),
    location: loc("Siem Reap & Phnom Penh, Cambodia", "Siem Reap & Phnom Penh, Campuchia"),
    category: loc("Cultural", "Văn hóa"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("5 days / 4 nights", "5 ngày / 4 đêm"),
    days: 5,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1566706546199-a93ba33ce9f7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1494213768004-d3d0a588de7c?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1704103259506-6c0ca4d6dca4?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1663075039775-c4c05356b8fe?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1706583733600-08e942012484?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Five days across both sides of Cambodia: the temples of Angkor and Tonle Sap Lake in Siem Reap, then the Royal Palace, riverfront and museums of Phnom Penh, with a private guide throughout.", "Năm ngày qua hai gương mặt của Campuchia: đền đài Angkor và Biển Hồ ở Siem Reap, rồi Hoàng cung, bờ sông và các bảo tàng của Phnom Penh, có hướng dẫn viên riêng suốt chuyến đi."),
    description: [
      loc("If you only have five days, this is the way to see Cambodia whole. Three days in Siem Reap give you the great temples and the lake, and two in Phnom Penh give you the capital: its palaces, its markets and the story of the country in the last century.", "Nếu chỉ có năm ngày, đây là cách để thấy trọn Campuchia. Ba ngày ở Siem Reap cho bạn các đền đài lớn và hồ nước, hai ngày ở Phnom Penh cho bạn thủ đô: cung điện, chợ búa và câu chuyện của đất nước trong thế kỷ vừa qua."),
      loc("In Siem Reap the temple days are paced so you are inside the monuments in the cooler hours, with the middle of the day for lunch and a rest. Banteay Srei, 45 minutes out of town, shows carving so fine that it looks like wood, and a boat trip on Tonle Sap Lake adds the life of the water.", "Ở Siem Reap, các ngày tham quan đền được sắp xếp để bạn ở trong các công trình vào những giờ mát hơn, còn giữa ngày dành cho bữa trưa và nghỉ ngơi. Banteay Srei, cách thị trấn 45 phút, có chạm khắc tinh xảo đến mức trông như làm bằng gỗ, và một chuyến thuyền trên Biển Hồ thêm vào nhịp sống trên mặt nước."),
      loc("A short flight then takes you to Phnom Penh, where the program mixes the Royal Palace and the Silver Pagoda with quieter, more reflective visits. The tour is private, so the balance between temples, city and free time is easy to change.", "Một chuyến bay ngắn đưa bạn đến Phnom Penh, nơi chương trình kết hợp Hoàng cung và Chùa Bạc với những điểm tham quan lắng đọng hơn. Tour là riêng, nên việc cân đối giữa đền đài, thành phố và thời gian rảnh rất dễ thay đổi."),
    ],
    highlights: [
      loc("Angkor Wat, Angkor Thom and Ta Prohm with a private guide", "Angkor Wat, Angkor Thom và Ta Prohm cùng hướng dẫn viên riêng"),
      loc("Banteay Srei, the finest carving in Angkor", "Banteay Srei, chạm khắc tinh xảo nhất Angkor"),
      loc("Boat ride through a Tonle Sap floating village", "Đi thuyền qua làng nổi trên Biển Hồ"),
      loc("Royal Palace and the Silver Pagoda in Phnom Penh", "Hoàng cung và Chùa Bạc ở Phnom Penh"),
      loc("The National Museum, the Russian Market and the riverfront", "Bảo tàng Quốc gia, chợ Nga và bờ sông"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Siem Reap – Arrival", "Siem Reap – Đón khách"),
        description: loc("Your guide and driver meet you at Siem Reap airport and take you to your hotel. Check-in is usually from 14:00, so the first hours are yours to settle in. In the late afternoon, if you feel like stretching your legs, your guide can lead you through the Old Market and the lanes behind Pub Street, where it is easy to find a first plate of lok lak or fish amok.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Siem Reap và đưa về khách sạn. Giờ nhận phòng thường từ 14:00, nên những giờ đầu dành cho bạn nghỉ ngơi. Cuối chiều, nếu muốn đi bộ cho giãn người, hướng dẫn viên có thể dẫn bạn qua Chợ Cũ và những con hẻm sau phố Pub Street, nơi dễ tìm một đĩa lok lak hay cá hấp amok đầu tiên."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Breakfast, Lunch)", "Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast you leave at 08:00 for the Angkor Archaeological Park. Enter Angkor Thom through the South Gate and walk into the Bayon, where the towers carry stone faces that seem to follow you around the court. After lunch, Ta Prohm shows the temple as it was found, with strangler fig roots holding up the walls they are tearing down. The afternoon ends at Angkor Wat, the largest religious monument in the world. Its galleries are carved with battles and myths from the Hindu epics, and its five towers glow as the sun lowers. Please cover shoulders and knees in the temples.", "Sau bữa sáng, bạn khởi hành lúc 08:00 đến Công viên Khảo cổ Angkor. Vào Angkor Thom qua Cổng Nam và bước vào Bayon, nơi các ngọn tháp mang những gương mặt đá như dõi theo bạn khắp sân đền. Sau bữa trưa, Ta Prohm cho thấy ngôi đền như khi được tìm thấy, với rễ cây đa vừa nâng vừa phá những bức tường. Buổi chiều kết thúc ở Angkor Wat, công trình tôn giáo lớn nhất thế giới, các hành lang chạm khắc những trận chiến và thần thoại từ sử thi Ấn Độ giáo, năm ngọn tháp rực lên khi mặt trời xuống thấp. Vui lòng che vai và đầu gối khi vào đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Siem Reap – Banteay Srei & Tonle Sap Lake (Breakfast, Lunch)", "Siem Reap – Banteay Srei & Biển Hồ (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:30 for Banteay Srei, 45 minutes north-east of town. Its pink sandstone is carved so deeply and finely that it earned the name \"Citadel of Women\". Continue to Banteay Samre, then have lunch at a local restaurant. In the afternoon you drive to Tonle Sap Lake for a boat ride through a floating village, where houses, shops and a school all rise and fall with the water. If there is a performance that evening, Phare, the Cambodian Circus, is a lively way to end the day (optional).", "Khởi hành lúc 08:30 đến Banteay Srei, cách thị trấn 45 phút về phía đông bắc. Đá sa thạch hồng ở đây được chạm sâu và tinh xảo đến mức có tên \"Thành trì của phụ nữ\". Tiếp tục đến Banteay Samre, rồi ăn trưa tại nhà hàng địa phương. Buổi chiều bạn đi xe ra Biển Hồ để đi thuyền qua làng nổi, nơi nhà cửa, cửa hàng và trường học đều lên xuống theo nước. Nếu tối đó có suất diễn, Phare, rạp xiếc Campuchia, là cách sôi động để khép lại ngày (tùy chọn)."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Siem Reap – Phnom Penh (Breakfast, Lunch)", "Siem Reap – Phnom Penh (Bữa sáng, Bữa trưa)"),
        description: loc("After a relaxed breakfast, you transfer to the airport for the 45-minute flight to Phnom Penh (flight not included). Your guide meets you on arrival and takes you to lunch and your hotel. In the afternoon the Royal Palace and the Silver Pagoda reopen after the midday closing, and you tour the throne hall and the courtyards, and see the pagoda's floor of more than 5,000 silver tiles. A visit to Wat Phnom, the small hill temple that gave the city its name, follows, then a walk or tuk-tuk ride along the riverfront at the hour when the city comes out to exercise and eat.", "Sau bữa sáng thư thả, bạn ra sân bay đi chuyến bay 45 phút đến Phnom Penh (vé bay không bao gồm). Hướng dẫn viên đón bạn khi đến và đưa đi ăn trưa rồi về khách sạn. Buổi chiều, Hoàng cung và Chùa Bạc mở cửa lại sau giờ nghỉ trưa, bạn tham quan điện thờ ngai vàng và các sân, cùng nền chùa lát hơn 5.000 viên gạch bạc. Tiếp theo là Wat Phnom, ngôi đền nhỏ trên đồi đã đặt tên cho thành phố, rồi đi bộ hoặc đi tuk-tuk dọc bờ sông vào giờ cả thành phố ra ngoài tập thể dục và ăn uống."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Phnom Penh – Departure (Breakfast)", "Phnom Penh – Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast, your guide takes you to the National Museum, whose collection of Angkorian sculpture helps put the temples you have seen into context. Choose from here: the Russian Market, good for silks, spices and souvenirs, or a visit to the Tuol Sleng Genocide Museum, the former school used as a prison by the Khmer Rouge. It is an important and sobering place, and we visit it only if you wish to, with your guide giving context. Then transfer to the airport for your flight. End of services.", "Sau bữa sáng, hướng dẫn viên đưa bạn đến Bảo tàng Quốc gia, nơi bộ sưu tập điêu khắc thời Angkor giúp đặt các ngôi đền bạn đã xem vào bối cảnh. Từ đây bạn chọn: chợ Nga, nơi thích hợp để mua lụa, gia vị và quà lưu niệm, hoặc Bảo tàng Diệt chủng Tuol Sleng, ngôi trường cũ bị Khmer Đỏ dùng làm nhà tù. Đây là nơi quan trọng và nặng lòng, chúng tôi chỉ ghé nếu bạn muốn, và hướng dẫn viên sẽ giải thích bối cảnh. Sau đó ra sân bay cho chuyến bay của bạn. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 4 nights, double, twin or triple room", "Khách sạn 4 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 4 breakfasts, 3 lunches", "Các bữa ăn như ghi: 4 bữa sáng, 3 bữa trưa"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Siem Reap", "Siem Reap"),
      loc("Phnom Penh", "Phnom Penh"),
    ],
    gallerySegments: [
      {
        title: loc("Siem Reap to Banteay Srei and the lake", "Siem Reap đến Banteay Srei và Biển Hồ"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Banteay Srei", "Banteay Srei"), loc("Tonle Sap Lake", "Biển Hồ")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("45 min to 1 hr per leg", "45 phút đến 1 giờ mỗi chặng"),
        description: loc("Out to the countryside temple in the morning, then to the lake.", "Ra ngôi đền miền quê vào buổi sáng, rồi đến hồ."),
      },
      {
        title: loc("Siem Reap to Phnom Penh", "Siem Reap đến Phnom Penh"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Phnom Penh", "Phnom Penh")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "flight",
        travelTime: loc("45 min flight", "45 phút bay"),
        description: loc("A short domestic flight over the Tonle Sap plain (not included in the price).", "Chuyến bay nội địa ngắn qua đồng bằng Biển Hồ (chưa bao gồm trong giá)."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (4 nights)", "Khách sạn (4 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("4 breakfasts, 3 lunches", "4 bữa sáng, 3 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Angkor Wat, Angkor Thom and Ta Prohm", "Angkor Wat, Angkor Thom và Ta Prohm"),
          loc("Banteay Srei and a Tonle Sap boat ride", "Banteay Srei và chuyến thuyền trên Biển Hồ"),
          loc("Royal Palace, Silver Pagoda and the National Museum", "Hoàng cung, Chùa Bạc và Bảo tàng Quốc gia"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Is the flight to Phnom Penh included?", "Vé bay đến Phnom Penh có bao gồm không?"),
        answer: loc("The flight is not included, so you can choose the schedule and fare class that suit you. We can also arrange the transfer by road, which takes about 5.5 hours, if you prefer to see the countryside.", "Vé bay chưa bao gồm, để bạn chọn giờ bay và hạng vé phù hợp. Chúng tôi cũng có thể sắp xếp di chuyển bằng đường bộ, mất khoảng 5,5 giờ, nếu bạn muốn ngắm vùng quê."),
      },
      {
        question: loc("Is a visit to Tuol Sleng required?", "Có bắt buộc tham quan Tuol Sleng không?"),
        answer: loc("No. The museum and the Killing Fields at Choeung Ek are heavy but important parts of Cambodia's story, and we include them only if you ask. Your guide will give context and you can stay as long or as briefly as you like.", "Không. Bảo tàng và Cánh đồng Chết Choeung Ek là những phần nặng nề nhưng quan trọng trong câu chuyện của Campuchia, và chúng tôi chỉ đưa vào nếu bạn yêu cầu. Hướng dẫn viên sẽ giải thích bối cảnh, bạn có thể ở lâu hay ngắn tùy ý."),
      },
    ],
  },
  {
    slug: "angkor-family-adventure",
    title: loc("Angkor Family Adventure", "Angkor Gia Đình Khám Phá"),
    subtitle: loc("Private 5-day Siem Reap tour for families", "Tour riêng 5 ngày Siem Reap cho gia đình"),
    location: loc("Siem Reap, Cambodia", "Siem Reap, Campuchia"),
    category: loc("Family", "Gia đình"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("5 days / 4 nights", "5 ngày / 4 đêm"),
    days: 5,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1768904532098-7ac5bcee6b65?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1549463601-da058868e20d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1656554848715-dc195c7484bb?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1740724873371-0c05a17fa819?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1632496515914-da284239a1fd?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1653959956536-0fe87d1c0ac4?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Five days of temples, bicycles, waterfalls and village life around Siem Reap, paced for families, with a private car and a guide who knows how to keep children interested.", "Năm ngày đền đài, xe đạp, thác nước và cuộc sống làng quê quanh Siem Reap, nhịp độ dành cho gia đình, có xe riêng và hướng dẫn viên biết cách giữ trẻ em hứng thú."),
    description: [
      loc("Temples can be a lot for children, so this program breaks them up. Each day has one big sight and something to do with your hands, your feet or the water: a bicycle ride, a swim under a waterfall, a boat through a flooded forest and a cooking class.", "Đền đài có thể quá nhiều với trẻ em, nên chương trình chia nhỏ chúng ra. Mỗi ngày có một điểm lớn và một hoạt động dùng tay, chân hoặc nước: đạp xe, tắm dưới thác, đi thuyền qua rừng ngập và học nấu ăn."),
      loc("Angkor Wat is seen in the morning when it is cooler, and the afternoon is for a bicycle ride along the shaded roads of Angkor Thom to the Bayon. At Phnom Kulen the family can swim at the waterfall and see a giant reclining Buddha carved into the rock, and at the Butterfly Centre children can walk among hundreds of butterflies.", "Angkor Wat được xem vào buổi sáng khi trời còn mát, và buổi chiều dành cho chuyến đạp xe dọc những con đường rợp bóng của Angkor Thom đến Bayon. Ở Phnom Kulen, cả nhà có thể tắm thác và xem tượng Phật nằm khổng lồ chạm vào đá, còn ở Trung tâm Bướm, trẻ em có thể đi giữa hàng trăm con bướm."),
      loc("Because the tour is private, the pace belongs to you. We choose hotels with a pool, keep travel times short and leave room for rests in the middle of the day, and the program can be adjusted for babies, young children and teenagers alike.", "Vì là tour riêng, nhịp độ thuộc về bạn. Chúng tôi chọn khách sạn có hồ bơi, giữ thời gian di chuyển ngắn và để chỗ nghỉ giữa ngày, và chương trình có thể điều chỉnh cho em bé, trẻ nhỏ lẫn thanh thiếu niên."),
    ],
    highlights: [
      loc("Angkor Wat in the cool of the morning", "Angkor Wat vào buổi sáng mát mẻ"),
      loc("Bicycle ride through Angkor Thom to the Bayon", "Đạp xe qua Angkor Thom đến Bayon"),
      loc("Swim at the Phnom Kulen waterfall and the reclining Buddha", "Tắm thác Phnom Kulen và thăm tượng Phật nằm"),
      loc("Butterfly Centre near Banteay Srei", "Trung tâm Bướm gần Banteay Srei"),
      loc("Boat through the flooded forest at Mechrey", "Đi thuyền qua rừng ngập ở Mechrey"),
      loc("Khmer cooking class with a market visit", "Học nấu món Khmer kèm đi chợ"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Siem Reap – Arrival", "Siem Reap – Đón khách"),
        description: loc("Your guide and driver meet you at Siem Reap airport and take you to your hotel. The hotel has a pool, so the first afternoon is for swimming and recovering from the flight. Around 17:00, once the heat eases, a tuk-tuk takes the family to the Old Market. Children usually like the tuk-tuk ride and the stalls of hanging puppets and painted masks, and dinner is a family-friendly restaurant of your choice.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Siem Reap và đưa về khách sạn. Khách sạn có hồ bơi, nên buổi chiều đầu tiên dành cho bơi lội và lấy lại sức sau chuyến bay. Khoảng 17:00, khi nắng dịu bớt, tuk-tuk đưa cả nhà đến Chợ Cũ. Trẻ em thường thích chuyến tuk-tuk và các quầy rối, mặt nạ sơn màu, và bữa tối là một nhà hàng thân thiện với gia đình do bạn chọn."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Siem Reap – Angkor Wat & Angkor Thom by Bicycle (Breakfast, Lunch)", "Siem Reap – Angkor Wat & Angkor Thom bằng xe đạp (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 07:30 for Angkor Wat, so you enter before the heat and the crowds. Your guide tells the stories on the walls in a way children enjoy: monkeys, elephants and gods in battle. After lunch and a rest, the family takes bicycles along the quiet roads of Angkor Thom, with your car following. Stop at the South Gate, the Bayon and its stone faces, and the Terrace of the Elephants. Bicycles and child seats can be arranged, and anyone who prefers can ride in the car.", "Khởi hành lúc 07:30 đến Angkor Wat, để vào trước khi nắng gắt và đông người. Hướng dẫn viên kể những câu chuyện trên tường theo cách trẻ em thích: khỉ, voi và các vị thần giao chiến. Sau bữa trưa và nghỉ ngơi, cả nhà đạp xe dọc những con đường yên tĩnh của Angkor Thom, có xe đi theo. Dừng ở Cổng Nam, Bayon cùng các gương mặt đá và Sân Voi. Có thể chuẩn bị xe đạp và ghế trẻ em, và ai thích có thể đi xe ô tô."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Siem Reap – Phnom Kulen & Butterfly Centre (Breakfast, Lunch)", "Siem Reap – Phnom Kulen & Trung tâm Bướm (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for Phnom Kulen, a sacred mountain about 50 km from town, with a 1.5-hour drive. At the top you see a large reclining Buddha carved into a boulder, then walk to the waterfall, where families can swim in the pool below. There are stone steps to the falls, so shoes with a good grip help. After a picnic-style lunch, you stop at the Butterfly Centre near Banteay Srei, where children walk through a netted garden with hundreds of butterflies. Return to Siem Reap around 16:30. In the evening there may be a show at Phare, the Cambodian Circus (optional).", "Khởi hành lúc 08:00 đến Phnom Kulen, ngọn núi thiêng cách thị trấn khoảng 50 km, đi xe khoảng 1,5 giờ. Trên đỉnh, bạn thấy tượng Phật nằm lớn chạm vào một tảng đá, rồi đi bộ đến thác nước, nơi các gia đình có thể bơi ở hồ bên dưới. Có các bậc đá xuống thác, nên giày bám tốt sẽ giúp ích. Sau bữa trưa kiểu dã ngoại, bạn ghé Trung tâm Bướm gần Banteay Srei, nơi trẻ em đi trong khu vườn có lưới với hàng trăm con bướm. Trở về Siem Reap khoảng 16:30. Buổi tối có thể xem Phare, rạp xiếc Campuchia (tùy chọn)."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Siem Reap – Mechrey Floating Village (Breakfast, Lunch)", "Siem Reap – Làng nổi Mechrey (Bữa sáng, Bữa trưa)"),
        description: loc("A slower morning for rest or the hotel pool, then leave at 10:00 for Mechrey, a floating community on Tonle Sap Lake, 30 minutes from town. A short ride through the village lanes shows how people live along the lake, and the family boards a wooden boat to glide into the flooded forest, where the trees stand in the water in the wet season. Children can try paddling a small boat under supervision. After lunch in the village, you are back in Siem Reap in the late afternoon.", "Một buổi sáng chậm hơn để nghỉ ngơi hoặc ra hồ bơi khách sạn, rồi khởi hành lúc 10:00 đến Mechrey, cộng đồng nổi trên Biển Hồ, cách thị trấn 30 phút. Một đoạn đi dạo qua các con đường làng cho thấy người dân sống ven hồ ra sao, rồi cả nhà lên thuyền gỗ lướt vào rừng ngập, nơi cây đứng trong nước vào mùa mưa. Trẻ em có thể thử chèo một chiếc thuyền nhỏ dưới sự giám sát. Sau bữa trưa ở làng, bạn về lại Siem Reap vào cuối chiều."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Siem Reap – Cooking Class & Departure (Breakfast, Lunch)", "Siem Reap – Lớp nấu ăn & Tiễn khách (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, a guide takes the family to the local market to choose fresh herbs, lemongrass and vegetables, then to a cooking class where everyone makes a Khmer dish such as fish amok or fresh spring rolls, and eats it for lunch. Children usually like the chopping and the wrapping. Then transfer to the airport for your flight. End of services.", "Sau bữa sáng, hướng dẫn viên đưa cả nhà đến chợ địa phương chọn rau thơm, sả và rau củ tươi, rồi đến lớp nấu ăn nơi mọi người cùng làm một món Khmer như cá hấp amok hay gỏi cuốn tươi, và ăn luôn cho bữa trưa. Trẻ em thường thích phần thái và cuốn. Sau đó ra sân bay cho chuyến bay của bạn. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 4 nights, double, twin or triple room", "Khách sạn 4 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 4 breakfasts, 4 lunches", "Các bữa ăn như ghi: 4 bữa sáng, 4 bữa trưa"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Siem Reap", "Siem Reap"),
      loc("Phnom Kulen", "Phnom Kulen"),
      loc("Mechrey", "Mechrey"),
    ],
    gallerySegments: [
      {
        title: loc("Siem Reap to Phnom Kulen", "Siem Reap đến Phnom Kulen"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Phnom Kulen", "Phnom Kulen")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("1.5 hr drive", "1,5 giờ lái xe"),
        description: loc("Up to the sacred mountain, with a stop for the Butterfly Centre on the way back.", "Lên ngọn núi thiêng, ghé Trung tâm Bướm trên đường về."),
      },
      {
        title: loc("Siem Reap to Mechrey", "Siem Reap đến Mechrey"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Mechrey Floating Village", "Làng nổi Mechrey")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("30 min drive", "30 phút lái xe"),
        description: loc("A short drive to the lake for the boat ride.", "Một chặng lái xe ngắn đến hồ để đi thuyền."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (4 nights)", "Khách sạn (4 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("4 breakfasts, 4 lunches", "4 bữa sáng, 4 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Angkor Wat and a bicycle ride through Angkor Thom", "Angkor Wat và đạp xe qua Angkor Thom"),
          loc("Phnom Kulen waterfall and Butterfly Centre", "Thác Phnom Kulen và Trung tâm Bướm"),
          loc("Boat ride at Mechrey and a Khmer cooking class", "Đi thuyền ở Mechrey và lớp nấu ăn Khmer"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("What age is this suitable for?", "Tour phù hợp với độ tuổi nào?"),
        answer: loc("It works for children from about 4 and up, and the days can be shortened for babies and toddlers. Tell us the ages when you enquire so we can choose hotels with a pool and plan a rest in the middle of each day.", "Tour phù hợp với trẻ từ khoảng 4 tuổi trở lên, và các ngày có thể rút ngắn cho em bé và trẻ mới biết đi. Hãy cho chúng tôi biết độ tuổi khi gửi yêu cầu để chọn khách sạn có hồ bơi và sắp xếp nghỉ giữa mỗi ngày."),
      },
      {
        question: loc("Are child seats and bicycles available?", "Có ghế trẻ em và xe đạp không?"),
        answer: loc("Bicycles in several sizes and child seats can be arranged on request. Seat belts in cars follow local standards, so tell us if you plan to bring your own seat.", "Có thể chuẩn bị xe đạp nhiều cỡ và ghế trẻ em theo yêu cầu. Dây an toàn trên xe theo tiêu chuẩn địa phương, nên hãy cho chúng tôi biết nếu bạn định mang theo ghế riêng."),
      },
    ],
  },
  {
    slug: "lake-jungle-eco-adventure",
    title: loc("Lake & Jungle Eco Adventure", "Hồ & Rừng Sinh Thái"),
    subtitle: loc("Private 7-day nature tour from Siem Reap", "Tour thiên nhiên riêng 7 ngày từ Siem Reap"),
    location: loc("Siem Reap, Cambodia", "Siem Reap, Campuchia"),
    category: loc("Nature", "Thiên nhiên"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("7 days / 6 nights", "7 ngày / 6 đêm"),
    days: 7,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1656554848715-dc195c7484bb?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1697142431837-22ca3108768d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1757157037871-ddc9b616f605?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1704103258899-78a73254775a?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1632496515914-da284239a1fd?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1566706546199-a93ba33ce9f7?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("A week away from the usual route: a mountain homestay on Phnom Kulen, nights in floating houses on Tonle Sap Lake, kayaking through flooded forest and the Prek Toal bird sanctuary, with Angkor still on the program.", "Một tuần rời khỏi lộ trình quen thuộc: homestay trên núi Phnom Kulen, những đêm trong nhà nổi trên Biển Hồ, chèo kayak qua rừng ngập và khu bảo tồn chim Prek Toal, và Angkor vẫn nằm trong chương trình."),
    description: [
      loc("Most visitors see Angkor and leave. This program spends its first days on what surrounds it: a sacred mountain, a great lake and the people who live between them. It is slower and simpler, and many travelers say it is the part they remember best.", "Phần lớn du khách xem Angkor rồi rời đi. Chương trình này dành những ngày đầu cho những gì xung quanh: một ngọn núi thiêng, một hồ nước lớn và những người sống giữa chúng. Nhịp độ chậm và giản dị hơn, và nhiều du khách nói đây là phần họ nhớ nhất."),
      loc("You climb Phnom Kulen, where the Khmer Empire was declared in 802, swim below its waterfall and spend a night with a family in a village on the mountain. On Tonle Sap Lake you stay in a floating wooden house, paddle a kayak through the flooded forest and, on the second morning, reach the Prek Toal reserve, where pelicans, storks and darters nest.", "Bạn lên Phnom Kulen, nơi Đế quốc Khmer được tuyên bố vào năm 802, tắm dưới thác nước và ngủ một đêm cùng một gia đình trong làng trên núi. Trên Biển Hồ, bạn ở trong một ngôi nhà gỗ nổi, chèo kayak qua rừng ngập và, vào sáng thứ hai, đến khu bảo tồn Prek Toal, nơi bồ nông, cò và cổ rắn làm tổ."),
      loc("The week ends with the temples, so Ta Prohm, Angkor Wat and Angkor Thom come with a different perspective. Homestay facilities are simple and shared, and we are open about this so you can decide if it suits you. The program is private, and we can swap one night for a hotel if you prefer.", "Tuần kết thúc bằng các đền đài, nên Ta Prohm, Angkor Wat và Angkor Thom hiện ra với một góc nhìn khác. Tiện nghi homestay đơn giản và dùng chung, chúng tôi nói rõ điều này để bạn tự quyết định có phù hợp không. Chương trình là riêng, và chúng tôi có thể đổi một đêm sang khách sạn nếu bạn muốn."),
    ],
    highlights: [
      loc("A night with a family on Phnom Kulen", "Một đêm cùng gia đình trên Phnom Kulen"),
      loc("Reclining Buddha, the River of a Thousand Lingas and the waterfall", "Tượng Phật nằm, Sông Ngàn Linga và thác nước"),
      loc("Two nights in floating houses on Tonle Sap Lake", "Hai đêm trong nhà nổi trên Biển Hồ"),
      loc("Kayaking through flooded forest at Mechrey", "Chèo kayak qua rừng ngập ở Mechrey"),
      loc("Prek Toal bird sanctuary, home to more than 100 water bird species", "Khu bảo tồn chim Prek Toal, nơi có hơn 100 loài chim nước"),
      loc("Ta Prohm, Angkor Wat and Angkor Thom to finish", "Ta Prohm, Angkor Wat và Angkor Thom để khép lại"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Siem Reap – Arrival (Dinner)", "Siem Reap – Đón khách (Bữa tối)"),
        description: loc("Your guide and driver meet you at Siem Reap airport and take you to your hotel. You have the afternoon to rest. In the evening a welcome dinner at a local restaurant introduces Khmer cooking, from fish amok in banana leaf to lemongrass soup, and your guide goes through the week ahead, including what to bring to the mountain and the lake.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Siem Reap và đưa về khách sạn. Buổi chiều bạn nghỉ ngơi. Buổi tối, bữa tối chào mừng tại một nhà hàng địa phương giới thiệu ẩm thực Khmer, từ cá hấp amok gói lá chuối đến canh sả, và hướng dẫn viên trình bày tuần sắp tới, kể cả những thứ cần mang lên núi và ra hồ."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Siem Reap – Phnom Kulen (Breakfast, Lunch, Dinner)", "Siem Reap – Phnom Kulen (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Leave at 08:00 and drive about 1.5 hours to Phnom Kulen, a sacred mountain where King Jayavarman II declared the independence of Khmer lands in 802. At the top you see the view from a modern pagoda, a large reclining Buddha carved into the rock and the River of a Thousand Lingas, where carvings lie under flowing water. Lunch is a picnic by the waterfall, with time to swim. In the afternoon you follow forest trails with your guide, and in the evening you stay with a local family in a village on the mountain, share a home-cooked dinner and sleep under a mosquito net in a simple wooden house.", "Khởi hành lúc 08:00 và đi xe khoảng 1,5 giờ đến Phnom Kulen, ngọn núi thiêng nơi vua Jayavarman II tuyên bố độc lập cho vùng đất Khmer vào năm 802. Trên đỉnh, bạn ngắm cảnh từ một ngôi chùa hiện đại, xem tượng Phật nằm lớn chạm vào đá và Sông Ngàn Linga, nơi những chạm khắc nằm dưới dòng nước chảy. Bữa trưa là dã ngoại cạnh thác nước, có thời gian bơi. Buổi chiều bạn theo hướng dẫn viên đi các lối mòn trong rừng, và buổi tối ở cùng một gia đình trong làng trên núi, dùng bữa tối nấu tại nhà và ngủ trong màn ở một ngôi nhà gỗ đơn giản."),
        activityLine: loc("Overnight: homestay on Phnom Kulen", "Nghỉ đêm: homestay trên Phnom Kulen"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Phnom Kulen – Banteay Srei – Siem Reap (Breakfast, Lunch)", "Phnom Kulen – Banteay Srei – Siem Reap (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast with your hosts, you visit Kbal Spean and the early pre-Angkor sites on the mountain, depending on the time and weather. You then descend towards Siem Reap and stop at Banteay Srei, known for carving in pink sandstone so delicate that it looks as if it was drawn. After lunch, visit Banteay Samre and the village of Preah Dark, where your guide introduces the families who make palm sugar. Return to your hotel in Siem Reap at around 16:00, with time to bathe and rest before dinner on your own.", "Sau bữa sáng cùng gia đình chủ nhà, bạn thăm Kbal Spean và các di tích tiền Angkor trên núi, tùy thời gian và thời tiết. Sau đó xuống núi về Siem Reap và dừng ở Banteay Srei, nổi tiếng với chạm khắc đá sa thạch hồng tinh tế như được vẽ. Sau bữa trưa, ghé Banteay Samre và làng Preah Dark, nơi hướng dẫn viên giới thiệu những gia đình làm đường thốt nốt. Về khách sạn ở Siem Reap khoảng 16:00, có thời gian tắm rửa và nghỉ trước bữa tối tự túc."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Siem Reap – Mechrey Floating Village (Breakfast, Dinner)", "Siem Reap – Làng nổi Mechrey (Bữa sáng, Bữa tối)"),
        description: loc("A slow morning at the hotel, a swim or a walk around town. At 14:00 you drive 30 minutes to Tonle Sap Lake and board a wooden boat to Mechrey, a floating community where houses, a school and a pagoda sit on the water. At the pagoda a monk gives a short blessing. You then kayak through the mangrove-like flooded forest as the sun lowers. In the evening you stay in a floating wooden house with a local family, and a home-cooked dinner is served on the deck as the lights of other houses come on across the water.", "Một buổi sáng chậm ở khách sạn, bơi hoặc đi dạo quanh thị trấn. Lúc 14:00, bạn đi xe 30 phút đến Biển Hồ và lên thuyền gỗ đến Mechrey, cộng đồng nổi nơi nhà cửa, trường học và chùa nằm trên mặt nước. Tại chùa, nhà sư làm lễ cầu phúc ngắn. Sau đó bạn chèo kayak qua rừng ngập như rừng ngập mặn khi mặt trời xuống thấp. Buổi tối bạn ở trong một ngôi nhà gỗ nổi cùng gia đình địa phương, bữa tối nấu tại nhà được dọn trên sàn khi đèn các ngôi nhà khác thắp sáng khắp mặt nước."),
        activityLine: loc("Overnight: floating homestay at Mechrey", "Nghỉ đêm: homestay nổi ở Mechrey"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Mechrey – Prek Toal Bird Sanctuary (Breakfast, Lunch, Dinner)", "Mechrey – Khu bảo tồn chim Prek Toal (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Wake early to the sounds of lake life and have breakfast with your hosts. At about 08:00 you travel by boat for around 45 minutes to Prek Toal, part of the Tonle Sap Biosphere Reserve. From there you switch to a small boat or kayak and glide into the flooded forest, where more than 100 species of water birds, including pelicans, storks and darters, can be seen, especially from December to April when the water is lower and birds gather to nest. Lunch is a packed meal on the water. In the afternoon you paddle along the canals of Prek Toal and watch fishermen at work, then share dinner and a second night with a local family.", "Dậy sớm cùng tiếng sinh hoạt trên hồ và ăn sáng với gia đình chủ nhà. Khoảng 08:00, bạn đi thuyền khoảng 45 phút đến Prek Toal, một phần của Khu Dự trữ Sinh quyển Biển Hồ. Từ đây bạn chuyển sang thuyền nhỏ hoặc kayak và lướt vào rừng ngập, nơi có thể thấy hơn 100 loài chim nước, gồm bồ nông, cò và cổ rắn, đặc biệt từ tháng 12 đến tháng 4 khi nước thấp hơn và chim tụ về làm tổ. Bữa trưa là cơm hộp trên mặt nước. Buổi chiều, bạn chèo dọc các kênh của Prek Toal và xem ngư dân làm việc, rồi dùng bữa tối và nghỉ đêm thứ hai cùng một gia đình địa phương."),
        activityLine: loc("Overnight: floating homestay at Prek Toal", "Nghỉ đêm: homestay nổi ở Prek Toal"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Prek Toal – Siem Reap – Angkor Temples (Breakfast, Lunch)", "Prek Toal – Siem Reap – Đền Angkor (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast, a one-hour boat ride returns you to the pier, where your guide and driver wait. You drive to Siem Reap for a full afternoon among the temples. After a quick change, you visit Ta Prohm, where giant tree roots grip the galleries, and Angkor Wat, whose carved galleries are at their best in the afternoon light. If your energy holds, you also see the Bayon and the South Gate of Angkor Thom before returning to your hotel. Cover shoulders and knees for the temples.", "Sau bữa sáng, một giờ đi thuyền đưa bạn về bến, nơi hướng dẫn viên và tài xế chờ sẵn. Bạn đi xe về Siem Reap cho một buổi chiều dài giữa các đền đài. Sau khi thay đồ nhanh, bạn thăm Ta Prohm, nơi rễ cây khổng lồ ôm lấy hành lang, và Angkor Wat, với các hành lang chạm khắc đẹp nhất trong ánh chiều. Nếu còn sức, bạn xem thêm Bayon và Cổng Nam của Angkor Thom trước khi về khách sạn. Che vai và đầu gối khi vào đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Siem Reap – Departure (Breakfast)", "Siem Reap – Tiễn khách (Bữa sáng)"),
        description: loc("Breakfast at the hotel. If your flight is later, your guide can take you to the Old Market or Les Artisans d'Angkor, a workshop that trains young Cambodians in stone and wood carving. Then transfer to the airport. End of services.", "Ăn sáng tại khách sạn. Nếu chuyến bay muộn hơn, hướng dẫn viên có thể đưa bạn đến Chợ Cũ hoặc Les Artisans d'Angkor, xưởng đào tạo những người trẻ Campuchia nghề chạm đá và gỗ. Sau đó ra sân bay. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 6 nights, double, twin or triple room", "Khách sạn 6 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 6 breakfasts, 4 lunches, 4 dinners", "Các bữa ăn như ghi: 6 bữa sáng, 4 bữa trưa, 4 bữa tối"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Siem Reap", "Siem Reap"),
      loc("Phnom Kulen", "Phnom Kulen"),
      loc("Mechrey", "Mechrey"),
      loc("Prek Toal", "Prek Toal"),
    ],
    gallerySegments: [
      {
        title: loc("Siem Reap to Phnom Kulen", "Siem Reap đến Phnom Kulen"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Phnom Kulen", "Phnom Kulen")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("1.5 hr drive", "1,5 giờ lái xe"),
        description: loc("Up into the sacred mountain north of Angkor.", "Lên ngọn núi thiêng ở phía bắc Angkor."),
      },
      {
        title: loc("Siem Reap to Mechrey", "Siem Reap đến Mechrey"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Mechrey Floating Village", "Làng nổi Mechrey")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("30 min drive", "30 phút lái xe"),
        description: loc("Out to the lake for the first floating-house night.", "Ra hồ cho đêm đầu trong nhà nổi."),
      },
      {
        title: loc("Mechrey to Prek Toal", "Mechrey đến Prek Toal"),
        stops: [loc("Mechrey", "Mechrey"), loc("Prek Toal", "Prek Toal")],
        gradient: "gradient-ocean",
        accent: "#2f5d7a",
        transport: "boat",
        travelTime: loc("45 min by boat", "45 phút đi thuyền"),
        description: loc("Across the lake to the bird sanctuary.", "Băng qua hồ đến khu bảo tồn chim."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (6 nights)", "Khách sạn (6 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("6 breakfasts, 4 lunches, 4 dinners", "6 bữa sáng, 4 bữa trưa, 4 bữa tối"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Homestay on Phnom Kulen and the waterfall", "Homestay trên Phnom Kulen và thác nước"),
          loc("Kayaking through flooded forest at Mechrey", "Chèo kayak qua rừng ngập ở Mechrey"),
          loc("Prek Toal bird sanctuary and Angkor temples", "Khu bảo tồn chim Prek Toal và đền Angkor"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels in Siem Reap and room types are confirmed with your quotation. The three homestay nights (Phnom Kulen, Mechrey and Prek Toal) are simple, with shared facilities, and are described in the itinerary.", "Khách sạn ở Siem Reap và loại phòng được xác nhận cùng báo giá. Ba đêm homestay (Phnom Kulen, Mechrey và Prek Toal) đơn giản, dùng chung tiện nghi, và được mô tả trong lịch trình."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("How basic are the homestays?", "Homestay đơn giản đến mức nào?"),
        answer: loc("Rooms are simple: a mattress with a mosquito net, shared bathroom facilities and a fan. They are clean and the hosts are welcoming, but they are not hotels. If you prefer, we can replace any homestay night with a hotel.", "Phòng đơn giản: nệm có màn chống muỗi, nhà vệ sinh dùng chung và quạt. Chúng sạch sẽ và chủ nhà thân thiện, nhưng không phải khách sạn. Nếu bạn muốn, chúng tôi có thể thay bất kỳ đêm homestay nào bằng khách sạn."),
      },
      {
        question: loc("When is the best time for birds?", "Thời điểm nào tốt nhất để ngắm chim?"),
        answer: loc("The dry season, roughly December to April, when water is lower and birds gather to nest. In the wet season the lake is high and the forest more flooded, which is lovely for kayaking, but there are fewer birds to see.", "Mùa khô, khoảng từ tháng 12 đến tháng 4, khi nước thấp hơn và chim tụ về làm tổ. Mùa mưa, hồ dâng cao và rừng ngập sâu hơn, rất đẹp để chèo kayak nhưng ít chim hơn."),
      },
      {
        question: loc("Is this physically demanding?", "Chuyến đi có vất vả không?"),
        answer: loc("It is easy walking and paddling, with some steps at Phnom Kulen and a few hours a day outdoors in the heat. No special fitness or experience is needed, and your guide will set the pace.", "Đây là chuyến đi bộ và chèo nhẹ nhàng, có vài đoạn bậc thang ở Phnom Kulen và vài giờ mỗi ngày ngoài trời dưới nắng. Không cần thể lực hay kinh nghiệm đặc biệt, và hướng dẫn viên sẽ điều chỉnh nhịp độ."),
      },
    ],
  },
  {
    slug: "cambodia-off-the-beaten-path",
    title: loc("Cambodia Off the Beaten Path", "Campuchia Ngoài Lối Mòn"),
    subtitle: loc("Private 11-day Cambodia tour", "Tour riêng 11 ngày Campuchia"),
    location: loc("Phnom Penh, Kratie, Siem Reap & Battambang, Cambodia", "Phnom Penh, Kratie, Siem Reap & Battambang, Campuchia"),
    category: loc("Nature", "Thiên nhiên"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("11 days / 10 nights", "11 ngày / 10 đêm"),
    days: 11,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1571579544731-ed0957f498da?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1707038346336-ce6789bce61d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1654524830367-e32cbf109daa?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1638402828376-5762cb098099?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1663075039775-c4c05356b8fe?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Eleven days in a loop around Cambodia: the Mekong and its river dolphins, the pre-Angkor ruins of Sambor Prei Kuk, Angkor itself, the remote temple of Banteay Chhmar and the quiet town of Battambang.", "Mười một ngày vòng quanh Campuchia: sông Mekong và cá heo nước ngọt, tàn tích tiền Angkor ở Sambor Prei Kuk, chính Angkor, ngôi đền hẻo lánh Banteay Chhmar và thị trấn yên bình Battambang."),
    description: [
      loc("This is Cambodia for people who have heard of Angkor and want to see the country around it. The loop starts in Phnom Penh, heads up the Mekong to Kratie and Koh Trong, crosses to the pre-Angkor temples at Sambor Prei Kuk, reaches Siem Reap, and returns via Battambang.", "Đây là Campuchia dành cho những ai đã nghe về Angkor và muốn thấy đất nước quanh nó. Vòng đi bắt đầu từ Phnom Penh, ngược sông Mekong đến Kratie và Koh Trong, sang các ngôi đền tiền Angkor ở Sambor Prei Kuk, đến Siem Reap, rồi quay về qua Battambang."),
      loc("You spend a night on Koh Trong, a car-free river island where the day is for cycling between fruit trees and wooden houses. A boat from Kampi gives you a chance to see rare Irrawaddy dolphins surfacing on the Mekong. The ruins at Sambor Prei Kuk, older than Angkor by about 500 years, stand among forest trees, and two days at Angkor follow.", "Bạn nghỉ một đêm ở Koh Trong, đảo sông không xe cộ, nơi ban ngày dành để đạp xe giữa vườn cây ăn trái và những ngôi nhà gỗ. Chuyến thuyền từ Kampi cho bạn cơ hội thấy cá heo Irrawaddy quý hiếm nổi lên trên sông Mekong. Tàn tích ở Sambor Prei Kuk, cổ hơn Angkor khoảng 500 năm, nằm giữa rừng cây, và sau đó là hai ngày ở Angkor."),
      loc("Then the program leaves the usual circuit. Banteay Chhmar is a vast temple on the edge of the northwest where you may be among the few visitors, and Battambang rounds off the trip with colonial streets, a limestone hill and a ride on the bamboo train. This is a long drive-heavy itinerary, so it is private, with a comfortable car and time to stop and stretch.", "Sau đó chương trình rời khỏi lộ trình quen thuộc. Banteay Chhmar là ngôi đền rộng lớn ở rìa phía tây bắc nơi bạn có thể là một trong số ít du khách, và Battambang khép lại chuyến đi với những con phố thuộc địa, ngọn đồi đá vôi và chuyến đi tàu tre. Đây là hành trình nhiều chặng đường dài, nên là tour riêng, với xe thoải mái và thời gian dừng nghỉ."),
    ],
    highlights: [
      loc("Cycling around Koh Trong, a car-free Mekong island", "Đạp xe quanh Koh Trong, đảo sông Mekong không xe cộ"),
      loc("Boat trip for Irrawaddy dolphins at Kampi", "Đi thuyền ngắm cá heo Irrawaddy ở Kampi"),
      loc("Sambor Prei Kuk, the pre-Angkor capital in the forest", "Sambor Prei Kuk, kinh đô tiền Angkor trong rừng"),
      loc("Two days at Angkor, from Ta Prohm to Angkor Wat", "Hai ngày ở Angkor, từ Ta Prohm đến Angkor Wat"),
      loc("Banteay Chhmar, a remote temple with few visitors", "Banteay Chhmar, ngôi đền hẻo lánh ít khách"),
      loc("Battambang, Phnom Sampeau and the bamboo train", "Battambang, Phnom Sampeau và tàu tre"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Phnom Penh – Arrival", "Phnom Penh – Đón khách"),
        description: loc("Your guide and driver meet you at Phnom Penh airport and take you to your hotel in the city centre. The rest of the day is free. If you feel like a walk, the riverfront promenade where the Tonle Sap and Mekong meet is a short distance from most hotels and is lively in the late afternoon.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Phnom Penh và đưa về khách sạn trung tâm. Phần còn lại của ngày là tự do. Nếu muốn đi dạo, con đường dạo bờ sông nơi sông Tonle Sap gặp sông Mekong chỉ cách phần lớn khách sạn một đoạn ngắn và rất sôi động vào cuối chiều."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Phnom Penh – Kampong Cham – Koh Trong (Breakfast)", "Phnom Penh – Kampong Cham – Koh Trong (Bữa sáng)"),
        description: loc("Leave at 08:00 for Kratie, a drive of about six hours with stops. The first stop is Kampong Cham, a riverside town with French colonial buildings, where you walk through the market and cross the bamboo bridge (seasonal, available in the dry season) to Soten Island. Continue to Kratie, a quiet Mekong port, and take a small boat to Koh Trong Island, where the evening is slow and the only traffic is bicycles.", "Khởi hành lúc 08:00 đến Kratie, quãng đường khoảng sáu giờ có dừng chân. Điểm dừng đầu tiên là Kampong Cham, thị trấn ven sông có các tòa nhà thuộc địa Pháp, nơi bạn đi qua chợ và qua cầu tre (theo mùa, có trong mùa khô) sang đảo Soten. Tiếp tục đến Kratie, một cảng sông Mekong yên tĩnh, và đi thuyền nhỏ sang đảo Koh Trong, nơi buổi tối chậm rãi và phương tiện duy nhất là xe đạp."),
        activityLine: loc("Overnight: Koh Trong", "Nghỉ đêm: Koh Trong"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Koh Trong – Kampi Dolphins (Breakfast)", "Koh Trong – Cá heo Kampi (Bữa sáng)"),
        description: loc("After breakfast, cycle the 10 km path around Koh Trong, past fruit gardens, wooden stilt houses and rice fields, with a stop for a coconut. In the afternoon you cross to the mainland and drive to Kampi, one of the best places to see Irrawaddy dolphins, a rare freshwater species. A local boat takes you quietly onto the Mekong, and the best sightings come when the engine is off and the dolphins surface to breathe. Return to Koh Trong for a relaxed evening.", "Sau bữa sáng, đạp xe vòng đường 10 km quanh Koh Trong, qua vườn cây ăn trái, nhà sàn gỗ và ruộng lúa, có dừng uống nước dừa. Buổi chiều bạn sang đất liền và đi xe đến Kampi, một trong những nơi tốt nhất để thấy cá heo Irrawaddy, loài cá heo nước ngọt quý hiếm. Một chiếc thuyền địa phương đưa bạn nhẹ nhàng ra sông Mekong, và những lần thấy đẹp nhất đến khi tắt máy và cá heo trồi lên thở. Trở về Koh Trong cho buổi tối thư thái."),
        activityLine: loc("Overnight: Koh Trong", "Nghỉ đêm: Koh Trong"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Koh Trong – Kratie – Kampong Thom (Breakfast)", "Koh Trong – Kratie – Kampong Thom (Bữa sáng)"),
        description: loc("Take the boat back to Kratie after breakfast, walk the riverfront and market, then drive on to Kampong Thom, around four hours through quiet countryside, small villages and rice fields. You check in with the afternoon at leisure, a good time to rest after the river days.", "Sau bữa sáng, đi thuyền về Kratie, đi dạo bờ sông và chợ, rồi tiếp tục đến Kampong Thom, khoảng bốn giờ qua vùng quê yên tĩnh, những ngôi làng nhỏ và ruộng lúa. Bạn nhận phòng với buổi chiều thư giãn, thời điểm tốt để nghỉ sau những ngày trên sông."),
        activityLine: loc("Overnight: Kampong Thom", "Nghỉ đêm: Kampong Thom"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Kampong Thom – Sambor Prei Kuk – Siem Reap (Breakfast)", "Kampong Thom – Sambor Prei Kuk – Siem Reap (Bữa sáng)"),
        description: loc("Drive 30 minutes to Sambor Prei Kuk, a UNESCO site and the former capital of the Chenla kingdom in the 7th century. Brick towers stand among trees, some wrapped in roots, and the octagonal towers are unique to this site. Walk the forest paths with your guide, with few other people around. Continue to Siem Reap, around two hours, and if time allows, stop at a stilted village on the lake edge before checking in.", "Đi xe 30 phút đến Sambor Prei Kuk, di sản UNESCO và kinh đô cũ của vương quốc Chenla vào thế kỷ 7. Các tháp gạch đứng giữa rừng cây, một số quấn rễ, và các tháp bát giác chỉ có ở khu này. Đi bộ trên lối mòn rừng cùng hướng dẫn viên, ít người xung quanh. Tiếp tục đến Siem Reap, khoảng hai giờ, và nếu còn thời gian, dừng ở một làng nhà sàn bên mép hồ trước khi nhận phòng."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Siem Reap – Small Circuit & Angkor Thom (Breakfast)", "Siem Reap – Tiểu lộ trình & Angkor Thom (Bữa sáng)"),
        description: loc("Start at 08:00 with Ta Prohm, where silk-cotton roots grip the stones, then Preah Khan, a long corridor temple, Banteay Kdei and the reservoir at Srah Srang. After a midday break, you enter Angkor Thom through the South Gate and visit the Bayon, whose towers hold more than 200 faces, the Royal Enclosure, Phimeanakas and the Terrace of the Elephants and the Leper King. Cover shoulders and knees in all temples.", "Bắt đầu lúc 08:00 với Ta Prohm, nơi rễ cây gòn ôm lấy các tảng đá, rồi Preah Khan, ngôi đền hành lang dài, Banteay Kdei và hồ chứa Srah Srang. Sau giờ nghỉ trưa, bạn vào Angkor Thom qua Cổng Nam và thăm Bayon, nơi các ngọn tháp mang hơn 200 gương mặt, Hoàng thành, Phimeanakas cùng Sân Voi và Sân Vua Hủi. Che vai và đầu gối khi vào mọi ngôi đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Siem Reap – Angkor Wat & Banteay Srei (Breakfast)", "Siem Reap – Angkor Wat & Banteay Srei (Bữa sáng)"),
        description: loc("Optional: leave at 04:45 for sunrise over Angkor Wat, with the five towers mirrored in the lotus pond. Return for breakfast, then explore the temple in detail, including the long bas-reliefs of the Hindu epics and the climb to the upper level. In the afternoon, visit Banteay Srei, about 45 minutes out, where pink sandstone is carved so finely that it looks like lace.", "Tùy chọn: khởi hành lúc 04:45 để ngắm bình minh trên Angkor Wat, năm ngọn tháp soi bóng trong hồ sen. Về dùng bữa sáng, rồi khám phá ngôi đền kỹ hơn, gồm các bức phù điêu dài về sử thi Ấn Độ giáo và đoạn leo lên tầng trên. Buổi chiều, thăm Banteay Srei, cách khoảng 45 phút, nơi đá sa thạch hồng được chạm tinh xảo như ren."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Siem Reap – Banteay Chhmar – Battambang (Breakfast)", "Siem Reap – Banteay Chhmar – Battambang (Bữa sáng)"),
        description: loc("This is a long day of about six hours of driving in total, so we leave at 07:30. The road to Banteay Chhmar passes rice fields and small villages, and the temple, built by Jayavarman VII, is a complex with towers of faces and a long wall of carvings, rarely visited and half-overgrown. Allow about two hours to walk it, then continue to Battambang, a colonial riverside town. Check in and take a short walk along the leafy streets to the Provincial Museum.", "Đây là một ngày dài với tổng cộng khoảng sáu giờ lái xe, nên chúng ta khởi hành lúc 07:30. Con đường đến Banteay Chhmar đi qua ruộng lúa và những ngôi làng nhỏ, và ngôi đền do Jayavarman VII xây là quần thể có các tháp mặt người và một bức tường chạm dài, hiếm người đến và phần nào bị cây phủ. Dành khoảng hai giờ đi bộ, rồi tiếp tục đến Battambang, thị trấn thuộc địa ven sông. Nhận phòng và đi dạo ngắn trên những con phố rợp bóng đến Bảo tàng Tỉnh."),
        activityLine: loc("Overnight: Battambang", "Nghỉ đêm: Battambang"),
      },
      {
        day: loc("Day 9", "Ngày 9"),
        title: loc("Battambang – Phnom Sampeau & Bamboo Train (Breakfast)", "Battambang – Phnom Sampeau & Tàu tre (Bữa sáng)"),
        description: loc("Drive to Phnom Sampeau, a limestone hill topped with pagodas and a view over rice paddies and sugar palms. Below it, the Killing Caves are a sober reminder of the Khmer Rouge years. Visit Ksach Puoy village for its traditional houses and farmland, then take a short ride on the bamboo train, a simple platform on wheels that glides through the fields. At dusk, you can watch thousands of bats leave the caves of Phnom Sampeau (seasonal, if timing allows).", "Đi xe đến Phnom Sampeau, ngọn đồi đá vôi có chùa trên đỉnh và tầm nhìn ra ruộng lúa, cây thốt nốt. Bên dưới, Hang Chết là lời nhắc nặng lòng về những năm Khmer Đỏ. Ghé làng Ksach Puoy với nhà truyền thống và đồng ruộng, rồi đi một đoạn ngắn tàu tre, một chiếc bệ đơn giản có bánh lướt qua đồng. Lúc hoàng hôn, bạn có thể xem hàng nghìn con dơi bay ra khỏi các hang ở Phnom Sampeau (theo mùa, nếu thời gian phù hợp)."),
        activityLine: loc("Overnight: Battambang", "Nghỉ đêm: Battambang"),
      },
      {
        day: loc("Day 10", "Ngày 10"),
        title: loc("Battambang – Phnom Penh (Breakfast)", "Battambang – Phnom Penh (Bữa sáng)"),
        description: loc("Drive back to Phnom Penh, about five to six hours with stops. Pass the pottery town of Kampong Chhnang, the floating village of Kampong Luong and Oudong, the former royal capital with its hilltop stupas. You reach Phnom Penh in the late afternoon and have the evening to yourself.", "Trở về Phnom Penh, khoảng năm đến sáu giờ có dừng chân. Đi qua thị trấn gốm Kampong Chhnang, làng nổi Kampong Luong và Oudong, kinh đô hoàng gia cũ với các bảo tháp trên đồi. Bạn đến Phnom Penh vào cuối chiều và có buổi tối tự do."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 11", "Ngày 11"),
        title: loc("Phnom Penh – City Tour & Departure (Breakfast)", "Phnom Penh – Tham quan thành phố & Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast, a half-day city tour starts at 08:30 with the Royal Palace and the Silver Pagoda, then the Independence Monument and the riverfront. If you wish, your guide adds the Tuol Sleng Genocide Museum, a former school used as a prison during the Khmer Rouge period, with context given respectfully. Then transfer to the airport. End of services.", "Sau bữa sáng, chuyến tham quan thành phố nửa ngày bắt đầu lúc 08:30 với Hoàng cung và Chùa Bạc, rồi Tượng đài Độc lập và bờ sông. Nếu bạn muốn, hướng dẫn viên thêm Bảo tàng Diệt chủng Tuol Sleng, ngôi trường cũ bị dùng làm nhà tù thời Khmer Đỏ, với phần giải thích trang trọng. Sau đó ra sân bay. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 10 nights, double, twin or triple room", "Khách sạn 10 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 10 breakfasts", "Các bữa ăn như ghi: 10 bữa sáng"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Phnom Penh", "Phnom Penh"),
      loc("Kratie", "Kratie"),
      loc("Kampong Thom", "Kampong Thom"),
      loc("Siem Reap", "Siem Reap"),
      loc("Battambang", "Battambang"),
    ],
    gallerySegments: [
      {
        title: loc("Phnom Penh to Koh Trong", "Phnom Penh đến Koh Trong"),
        stops: [loc("Phnom Penh", "Phnom Penh"), loc("Kampong Cham", "Kampong Cham"), loc("Koh Trong", "Koh Trong")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("6 hr drive", "6 giờ lái xe"),
        description: loc("Up the Mekong, with a stop in Kampong Cham.", "Ngược sông Mekong, dừng ở Kampong Cham."),
      },
      {
        title: loc("Kratie to Siem Reap", "Kratie đến Siem Reap"),
        stops: [loc("Kratie", "Kratie"), loc("Kampong Thom", "Kampong Thom"), loc("Siem Reap", "Siem Reap")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("4 hr + 2.5 hr drive over two days", "4 giờ + 2,5 giờ lái xe trong hai ngày"),
        description: loc("Across the plains with a morning at Sambor Prei Kuk.", "Băng qua đồng bằng với một buổi sáng ở Sambor Prei Kuk."),
      },
      {
        title: loc("Siem Reap to Battambang", "Siem Reap đến Battambang"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Banteay Chhmar", "Banteay Chhmar"), loc("Battambang", "Battambang")],
        gradient: "gradient-ocean",
        accent: "#2f5d7a",
        transport: "car",
        travelTime: loc("6 hr drive in total", "Tổng cộng 6 giờ lái xe"),
        description: loc("A long day with the remote temple of Banteay Chhmar halfway.", "Một ngày dài với ngôi đền hẻo lánh Banteay Chhmar ở giữa đường."),
      },
      {
        title: loc("Battambang to Phnom Penh", "Battambang đến Phnom Penh"),
        stops: [loc("Battambang", "Battambang"), loc("Phnom Penh", "Phnom Penh")],
        gradient: "gradient-sand",
        accent: "#8a6a3b",
        transport: "car",
        travelTime: loc("5 to 6 hr drive", "5 đến 6 giờ lái xe"),
        description: loc("Back to the capital, stopping at Kampong Chhnang and Oudong.", "Về thủ đô, dừng ở Kampong Chhnang và Oudong."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (10 nights)", "Khách sạn (10 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("10 breakfasts", "10 bữa sáng"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Koh Trong cycling and Kampi dolphin boat", "Đạp xe Koh Trong và thuyền ngắm cá heo Kampi"),
          loc("Sambor Prei Kuk, Angkor and Banteay Chhmar", "Sambor Prei Kuk, Angkor và Banteay Chhmar"),
          loc("Phnom Sampeau and the bamboo train", "Phnom Sampeau và tàu tre"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Koh Trong", "Koh Trong"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Kampong Thom", "Kampong Thom"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Battambang", "Battambang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Koh Trong", "Koh Trong"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Kampong Thom", "Kampong Thom"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Battambang", "Battambang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Is this a lot of driving?", "Chuyến đi có nhiều chặng lái xe không?"),
        answer: loc("Yes, this is the most driving-heavy of our Cambodia programs, with four long days of four to six hours. They are broken up with stops and we use a comfortable private car. If you prefer a lighter pace, we can drop Banteay Chhmar or split the Battambang day.", "Có, đây là chương trình nhiều chặng đường nhất của chúng tôi ở Campuchia, với bốn ngày dài từ bốn đến sáu giờ. Chúng được chia nhỏ bằng các điểm dừng và chúng tôi dùng xe riêng thoải mái. Nếu bạn muốn nhịp nhẹ hơn, chúng tôi có thể bỏ Banteay Chhmar hoặc chia nhỏ ngày ở Battambang."),
      },
      {
        question: loc("Will we really see the dolphins?", "Chúng tôi có chắc thấy cá heo không?"),
        answer: loc("Irrawaddy dolphins are wild and rare, so we cannot promise a sighting. The pool at Kampi is among the most reliable places to see them, and mornings and late afternoons are best.", "Cá heo Irrawaddy là loài hoang dã và quý hiếm nên chúng tôi không thể hứa chắc sẽ thấy. Vùng nước ở Kampi là một trong những nơi đáng tin cậy nhất, và buổi sáng cùng cuối chiều là tốt nhất."),
      },
      {
        question: loc("Which season is best?", "Mùa nào đi tốt nhất?"),
        answer: loc("November to March is cooler and drier, which suits cycling and temples. In the wet season the countryside is green and quiet, but some roads and boat routes change.", "Từ tháng 11 đến tháng 3 mát hơn và khô hơn, phù hợp để đạp xe và tham quan đền. Mùa mưa, vùng quê xanh và yên tĩnh, nhưng một số đường bộ và tuyến thuyền thay đổi."),
      },
    ],
  },
  {
    slug: "cambodia-temples-rivers-beach",
    title: loc("Temples, Rivers & Beach", "Đền Đài, Dòng Sông & Biển"),
    subtitle: loc("Private 14-day Cambodia tour with beach days", "Tour riêng 14 ngày Campuchia có ngày nghỉ biển"),
    location: loc("Phnom Penh, Battambang, Siem Reap & Sihanoukville, Cambodia", "Phnom Penh, Battambang, Siem Reap & Sihanoukville, Campuchia"),
    category: loc("Cultural", "Văn hóa"),
    country: "cambodia",
    serviceType: "tailor-made",
    duration: loc("14 days / 13 nights", "14 ngày / 13 đêm"),
    days: 14,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (free to use, no attribution needed).
    heroImages: [
      "https://images.unsplash.com/photo-1504639650150-bf773680d8c3?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1566706546199-a93ba33ce9f7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1663075039775-c4c05356b8fe?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1571579544731-ed0957f498da?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1651510689604-4d2d85daa479?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1674017062593-8d4e8e5f5be7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1661487906939-aea1f059b84f?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Two weeks across Cambodia from the capital to the coast: Phnom Penh, Battambang, the temples of Angkor over four days, the pre-Angkor ruins of Sambor Prei Kuk, and three days of rest on the beach at Sihanoukville.", "Hai tuần xuyên Campuchia từ thủ đô đến bờ biển: Phnom Penh, Battambang, các đền Angkor trong bốn ngày, tàn tích tiền Angkor ở Sambor Prei Kuk và ba ngày nghỉ ngơi trên bãi biển Sihanoukville."),
    description: [
      loc("This is the full Cambodia trip for travelers with time. It begins with the royal city of Phnom Penh, moves north to the colonial town of Battambang, and then spends four days in and around Angkor, long enough to see the great temples and the outer ones without rushing.", "Đây là chuyến đi Campuchia trọn vẹn cho những ai có thời gian. Chuyến đi bắt đầu ở kinh đô Phnom Penh, đi lên phía bắc đến thị trấn thuộc địa Battambang, rồi dành bốn ngày trong và quanh Angkor, đủ lâu để xem các đền lớn lẫn các đền xa mà không vội."),
      loc("On the way you see what most itineraries skip: the pottery and silversmith villages near Kampong Chhnang, the countryside of the Sangker River, Beng Mealea, a temple of fallen towers half buried in jungle, the Roluos group of 9th-century temples, and the 7th-century brick towers of Sambor Prei Kuk.", "Trên đường đi, bạn thấy những gì phần lớn lịch trình bỏ qua: các làng gốm và làng bạc gần Kampong Chhnang, vùng quê dọc sông Sangker, Beng Mealea, ngôi đền với những tháp đổ nửa chìm trong rừng, cụm đền Roluos từ thế kỷ 9 và các tháp gạch thế kỷ 7 ở Sambor Prei Kuk."),
      loc("The journey ends on the coast, where you have three days with no schedule to swim, rest and, if you like, take a boat to one of the islands. It is a private tour, so the beach days can be moved, shortened or replaced by an island hotel.", "Hành trình kết thúc ở bờ biển, nơi bạn có ba ngày không lịch trình để bơi, nghỉ ngơi và, nếu muốn, đi thuyền ra một hòn đảo. Vì là tour riêng, các ngày nghỉ biển có thể dời, rút ngắn hoặc thay bằng khách sạn trên đảo."),
    ],
    highlights: [
      loc("Royal Palace and Silver Pagoda in Phnom Penh", "Hoàng cung và Chùa Bạc ở Phnom Penh"),
      loc("Battambang by bicycle, with the bamboo train and Phnom Banan", "Battambang bằng xe đạp, tàu tre và Phnom Banan"),
      loc("Four days at Angkor, including sunrise at Angkor Wat", "Bốn ngày ở Angkor, gồm bình minh ở Angkor Wat"),
      loc("Beng Mealea, the Roluos group and Banteay Srei", "Beng Mealea, cụm đền Roluos và Banteay Srei"),
      loc("Sambor Prei Kuk, the 7th-century brick temples", "Sambor Prei Kuk, các đền gạch thế kỷ 7"),
      loc("Three beach days in Sihanoukville", "Ba ngày nghỉ biển ở Sihanoukville"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Phnom Penh – Arrival, Royal Palace & Silver Pagoda (Lunch)", "Phnom Penh – Đón khách, Hoàng cung & Chùa Bạc (Bữa trưa)"),
        description: loc("Your guide and driver meet you at Phnom Penh airport and take you to your hotel. After lunch, you visit the Royal Palace, with its golden spires and throne hall, and the Silver Pagoda next door, where the floor is laid with more than 5,000 silver tiles. Shoulders and knees must be covered. Later, you walk the riverfront where the Tonle Sap meets the Mekong, in the hour when the city comes out for the evening.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Phnom Penh và đưa về khách sạn. Sau bữa trưa, bạn thăm Hoàng cung với những ngọn tháp vàng và điện ngai vàng, và Chùa Bạc bên cạnh, nơi nền được lát hơn 5.000 viên gạch bạc. Cần che vai và đầu gối. Sau đó, bạn đi dạo bờ sông nơi sông Tonle Sap gặp sông Mekong, vào giờ cả thành phố ra ngoài buổi tối."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Phnom Penh – Battambang (Breakfast, Lunch)", "Phnom Penh – Battambang (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for Battambang, about five hours (290 km) by road. On the way stop at the silversmith village near Kampong Chhnang, watch potters shape clay and visit a busy fish market. Lunch is on the road. You reach Battambang in the afternoon, check in and walk its French-era streets in the cooler hours.", "Khởi hành lúc 08:00 đến Battambang, khoảng năm giờ (290 km) đường bộ. Dọc đường, dừng ở làng bạc gần Kampong Chhnang, xem thợ gốm nặn đất và ghé chợ cá nhộn nhịp. Bữa trưa trên đường. Bạn đến Battambang vào buổi chiều, nhận phòng và đi dạo những con phố thời Pháp trong những giờ mát hơn."),
        activityLine: loc("Overnight: Battambang", "Nghỉ đêm: Battambang"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Battambang – Phnom Banan & Bamboo Train (Breakfast, Lunch)", "Battambang – Phnom Banan & Tàu tre (Bữa sáng, Bữa trưa)"),
        description: loc("In the morning, follow the Sangker River to Wat Slaket and Wat Ek Phnom, a quiet temple among rice fields, and stop to see how prahoc fish paste is made. After lunch you drive to Phnom Banan, where a stairway of about 350 steps climbs to five sandstone towers with views over the plains. Back in town, you take a ride on the bamboo train, a simple platform that glides through the fields.", "Buổi sáng, theo dòng sông Sangker đến Wat Slaket và Wat Ek Phnom, ngôi đền yên tĩnh giữa ruộng lúa, và dừng xem cách làm mắm prahoc. Sau bữa trưa, bạn đi xe đến Phnom Banan, nơi cầu thang khoảng 350 bậc leo lên năm ngọn tháp sa thạch nhìn ra đồng bằng. Trở lại thị trấn, bạn đi tàu tre, chiếc bệ đơn giản lướt qua đồng ruộng."),
        activityLine: loc("Overnight: Battambang", "Nghỉ đêm: Battambang"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Battambang – Siem Reap (Breakfast, Lunch)", "Battambang – Siem Reap (Bữa sáng, Bữa trưa)"),
        description: loc("Between roughly August and December, when the river is high, you can take a speedboat along the Sangker River and across Tonle Sap Lake, passing floating villages, which takes about six hours. At other times of year the transfer is by road, about three hours. Either way, you check in to your hotel in Siem Reap in the afternoon. A tuk-tuk then takes you to Les Artisans d'Angkor, where young Cambodians learn the traditional arts, and to the Old Market in the evening.", "Khoảng từ tháng 8 đến tháng 12, khi nước sông dâng cao, bạn có thể đi xuồng máy dọc sông Sangker và băng qua Biển Hồ, đi qua các làng nổi, mất khoảng sáu giờ. Vào những thời điểm khác trong năm, đường di chuyển là đường bộ, khoảng ba giờ. Dù cách nào, bạn nhận phòng khách sạn ở Siem Reap vào buổi chiều. Sau đó tuk-tuk đưa bạn đến Les Artisans d'Angkor, nơi những người trẻ Campuchia học nghệ thuật truyền thống, và đến Chợ Cũ vào buổi tối."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Siem Reap – Angkor Wat & Angkor Thom (Breakfast, Lunch)", "Siem Reap – Angkor Wat & Angkor Thom (Bữa sáng, Bữa trưa)"),
        description: loc("Optional: start at 04:45 for sunrise over Angkor Wat, reflected in the lotus ponds. Return to the hotel for breakfast, then enter Angkor Thom through the South Gate and spend the morning at the Bayon, the Royal Enclosure, Phimeanakas and the Terrace of the Elephants and Leper King. After lunch, you return to Angkor Wat to walk the galleries and climb the central tower, in the afternoon light.", "Tùy chọn: khởi hành lúc 04:45 để ngắm bình minh trên Angkor Wat, soi bóng trong hồ sen. Về khách sạn ăn sáng, rồi vào Angkor Thom qua Cổng Nam và dành buổi sáng ở Bayon, Hoàng thành, Phimeanakas cùng Sân Voi và Sân Vua Hủi. Sau bữa trưa, bạn trở lại Angkor Wat để đi các hành lang và leo tháp trung tâm trong ánh chiều."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Siem Reap – Banteay Srei & Ta Prohm (Breakfast, Lunch)", "Siem Reap – Banteay Srei & Ta Prohm (Bữa sáng, Bữa trưa)"),
        description: loc("Drive 45 minutes to Banteay Srei, whose pink sandstone is among the finest carving in Angkor, then stop at Preah Dark village and Banteay Samre, with carvings of Vishnu and Krishna. After lunch, visit Ta Prohm, where silk-cotton and strangler fig roots cover the galleries and the jungle seems to be reclaiming the temple.", "Đi xe 45 phút đến Banteay Srei, nơi đá sa thạch hồng là một trong những chạm khắc tinh xảo nhất ở Angkor, rồi dừng ở làng Preah Dark và Banteay Samre với các chạm khắc về thần Vishnu và Krishna. Sau bữa trưa, thăm Ta Prohm, nơi rễ cây gòn và cây đa phủ kín hành lang và khu rừng như đang lấy lại ngôi đền."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Siem Reap – Beng Mealea & Roluos Group (Breakfast, Lunch)", "Siem Reap – Beng Mealea & cụm đền Roluos (Bữa sáng, Bữa trưa)"),
        description: loc("Start in the east with the Roluos group, Preah Ko, Bakong and Lolei, the earliest great temples of the Khmer Empire, from the 9th century. Continue to Beng Mealea, about an hour away, a huge temple of collapsed towers and fallen galleries threaded with jungle, where you climb over stones on wooden walkways. Return to Siem Reap in the late afternoon.", "Bắt đầu ở phía đông với cụm đền Roluos, Preah Ko, Bakong và Lolei, những ngôi đền lớn đầu tiên của Đế quốc Khmer, từ thế kỷ 9. Tiếp tục đến Beng Mealea, cách khoảng một giờ, ngôi đền khổng lồ với tháp đổ và hành lang sập xen lẫn rừng, nơi bạn đi trên lối gỗ giữa những tảng đá. Trở về Siem Reap vào cuối chiều."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Siem Reap – Kampong Thom (Breakfast, Dinner)", "Siem Reap – Kampong Thom (Bữa sáng, Bữa tối)"),
        description: loc("A slow morning with time to shop at the Old Market, swim or rest. After lunch on your own, you leave at about 13:00 for Kampong Thom, around two and a half hours along National Road 6 through villages and rice fields. Dinner is at a local restaurant.", "Một buổi sáng chậm có thời gian mua sắm ở Chợ Cũ, bơi hoặc nghỉ ngơi. Sau bữa trưa tự túc, bạn khởi hành khoảng 13:00 đến Kampong Thom, khoảng hai tiếng rưỡi dọc Quốc lộ 6 qua làng mạc và ruộng lúa. Bữa tối tại nhà hàng địa phương."),
        activityLine: loc("Overnight: Kampong Thom", "Nghỉ đêm: Kampong Thom"),
      },
      {
        day: loc("Day 9", "Ngày 9"),
        title: loc("Kampong Thom – Sambor Prei Kuk – Phnom Penh (Breakfast, Lunch)", "Kampong Thom – Sambor Prei Kuk – Phnom Penh (Bữa sáng, Bữa trưa)"),
        description: loc("Explore Sambor Prei Kuk after breakfast, a UNESCO site of 7th-century brick towers, some octagonal, standing among forest trees. It is the capital of the Chenla kingdom, centuries older than Angkor. After lunch in Kampong Thom, drive south to Phnom Penh, about three and a half hours, and check in.", "Khám phá Sambor Prei Kuk sau bữa sáng, di sản UNESCO với các tháp gạch thế kỷ 7, một số hình bát giác, đứng giữa rừng cây. Đây là kinh đô của vương quốc Chenla, cổ hơn Angkor nhiều thế kỷ. Sau bữa trưa ở Kampong Thom, đi xe về phía nam đến Phnom Penh, khoảng ba tiếng rưỡi, và nhận phòng."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 10", "Ngày 10"),
        title: loc("Phnom Penh – Sihanoukville (Breakfast, Lunch)", "Phnom Penh – Sihanoukville (Bữa sáng, Bữa trưa)"),
        description: loc("Visit the National Museum, which holds more than 5,000 Angkor-period artifacts, then, if you wish, the Choeung Ek memorial, which honors the victims of the Khmer Rouge. It is a sober and important stop, and we include it only if you want to. After lunch, drive about four and a half hours to Sihanoukville, Cambodia's coast.", "Thăm Bảo tàng Quốc gia, nơi lưu giữ hơn 5.000 hiện vật thời Angkor, rồi, nếu bạn muốn, đài tưởng niệm Choeung Ek, nơi tưởng nhớ các nạn nhân của Khmer Đỏ. Đây là điểm dừng nặng lòng và quan trọng, chúng tôi chỉ đưa vào nếu bạn muốn. Sau bữa trưa, đi xe khoảng bốn tiếng rưỡi đến Sihanoukville, bờ biển của Campuchia."),
        activityLine: loc("Overnight: Sihanoukville", "Nghỉ đêm: Sihanoukville"),
      },
      {
        day: loc("Day 11-13", "Ngày 11-13"),
        title: loc("Sihanoukville – Beach Days (Breakfast)", "Sihanoukville – Những ngày nghỉ biển (Bữa sáng)"),
        description: loc("Three days with no schedule. Swim in clear water, walk along the sand and eat fresh seafood by the shore. If you want more, your guide can arrange a boat trip to nearby islands, snorkeling or a sunset cruise at an extra cost. The hotel, the beach and the pace are yours.", "Ba ngày không lịch trình. Bơi trong làn nước trong, đi dạo trên cát và ăn hải sản tươi ngay bờ biển. Nếu muốn thêm, hướng dẫn viên có thể sắp xếp chuyến thuyền ra các đảo gần đó, lặn ngắm san hô hoặc du thuyền ngắm hoàng hôn với chi phí thêm. Khách sạn, bãi biển và nhịp độ là của bạn."),
        activityLine: loc("Overnight: Sihanoukville (3 nights)", "Nghỉ đêm: Sihanoukville (3 đêm)"),
      },
      {
        day: loc("Day 14", "Ngày 14"),
        title: loc("Sihanoukville – Phnom Penh – Departure (Breakfast)", "Sihanoukville – Phnom Penh – Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast, your private car takes you back to Phnom Penh airport, about four to five hours, so we choose a flight in the late afternoon or evening. If you prefer, we can arrange an earlier flight from Sihanoukville. End of services.", "Sau bữa sáng, xe riêng đưa bạn về sân bay Phnom Penh, khoảng bốn đến năm giờ, nên chúng tôi chọn chuyến bay vào cuối chiều hoặc tối. Nếu bạn muốn, chúng tôi có thể sắp xếp chuyến bay sớm hơn từ Sihanoukville. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 13 nights, double, twin or triple room", "Khách sạn 13 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 13 breakfasts, 9 lunches, 1 dinner", "Các bữa ăn như ghi: 13 bữa sáng, 9 bữa trưa, 1 bữa tối"),
      loc("Entrance fees for the sights listed, including the Angkor temple pass where visited", "Vé tham quan các điểm trong chương trình, gồm vé vào các đền Angkor nếu có ghé"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Cambodia visa fees", "Phí visa Campuchia"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Phnom Penh", "Phnom Penh"),
      loc("Battambang", "Battambang"),
      loc("Siem Reap", "Siem Reap"),
      loc("Kampong Thom", "Kampong Thom"),
      loc("Sihanoukville", "Sihanoukville"),
    ],
    gallerySegments: [
      {
        title: loc("Phnom Penh to Battambang", "Phnom Penh đến Battambang"),
        stops: [loc("Phnom Penh", "Phnom Penh"), loc("Kampong Chhnang", "Kampong Chhnang"), loc("Battambang", "Battambang")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("5 hr drive", "5 giờ lái xe"),
        description: loc("Past silversmith and pottery villages.", "Qua các làng bạc và làng gốm."),
      },
      {
        title: loc("Battambang to Siem Reap", "Battambang đến Siem Reap"),
        stops: [loc("Battambang", "Battambang"), loc("Siem Reap", "Siem Reap")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "boat",
        travelTime: loc("6 hr by boat (seasonal) or 3 hr by road", "6 giờ đi xuồng (theo mùa) hoặc 3 giờ đường bộ"),
        description: loc("By speedboat across Tonle Sap Lake when the water is high, otherwise by road.", "Đi xuồng máy qua Biển Hồ khi nước cao, còn lại đi đường bộ."),
      },
      {
        title: loc("Siem Reap to Phnom Penh", "Siem Reap đến Phnom Penh"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Kampong Thom", "Kampong Thom"), loc("Phnom Penh", "Phnom Penh")],
        gradient: "gradient-ocean",
        accent: "#2f5d7a",
        transport: "car",
        travelTime: loc("2.5 hr + 3.5 hr drive over two days", "2,5 giờ + 3,5 giờ lái xe trong hai ngày"),
        description: loc("South via Kampong Thom and Sambor Prei Kuk.", "Về phía nam qua Kampong Thom và Sambor Prei Kuk."),
      },
      {
        title: loc("Phnom Penh to Sihanoukville", "Phnom Penh đến Sihanoukville"),
        stops: [loc("Phnom Penh", "Phnom Penh"), loc("Sihanoukville", "Sihanoukville")],
        gradient: "gradient-sand",
        accent: "#8a6a3b",
        transport: "car",
        travelTime: loc("4.5 hr drive", "4,5 giờ lái xe"),
        description: loc("Down to the coast for the beach days.", "Xuống bờ biển cho những ngày nghỉ biển."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (13 nights)", "Khách sạn (13 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("13 breakfasts, 9 lunches, 1 dinner", "13 bữa sáng, 9 bữa trưa, 1 bữa tối"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Four days at Angkor, from Ta Prohm to Beng Mealea", "Bốn ngày ở Angkor, từ Ta Prohm đến Beng Mealea"),
          loc("Battambang by river, bamboo train and Phnom Banan", "Battambang: sông, tàu tre và Phnom Banan"),
          loc("Sambor Prei Kuk and three beach days", "Sambor Prei Kuk và ba ngày nghỉ biển"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Battambang", "Battambang"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Kampong Thom", "Kampong Thom"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Sihanoukville", "Sihanoukville"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Battambang", "Battambang"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Kampong Thom", "Kampong Thom"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Sihanoukville", "Sihanoukville"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Cambodia?", "Tôi có cần visa đi Campuchia không?"),
        answer: loc("Most visitors need a visa, and many nationalities can apply for an e-visa online before they travel. Rules change, so please check the official Cambodian e-visa site or your embassy, and your trip designer can help with the details.", "Phần lớn du khách cần visa, và nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Campuchia hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Do we have to spend three days at the beach?", "Chúng tôi có bắt buộc ở biển ba ngày không?"),
        answer: loc("No. The beach days are flexible. We can shorten them, move them to a quieter island hotel or fly you out of Sihanoukville to save the long drive on the last day.", "Không. Các ngày nghỉ biển linh hoạt. Chúng tôi có thể rút ngắn, chuyển sang khách sạn đảo yên tĩnh hơn hoặc cho bạn bay từ Sihanoukville để tránh chặng đường dài vào ngày cuối."),
      },
      {
        question: loc("Is the speedboat from Battambang always available?", "Xuồng máy từ Battambang có luôn chạy không?"),
        answer: loc("No. It runs when the river is high, roughly from August to December. In other months the transfer is by road, which is shorter, and your guide will choose the best option for your dates.", "Không. Xuồng chạy khi nước sông cao, khoảng từ tháng 8 đến tháng 12. Các tháng khác, chặng này đi đường bộ, ngắn hơn, và hướng dẫn viên sẽ chọn phương án tốt nhất cho ngày đi của bạn."),
      },
      {
        question: loc("Can we shorten the trip?", "Chúng tôi có thể rút ngắn chuyến đi không?"),
        answer: loc("Yes. The trip is built from blocks. Our 5-day Cambodia Essentials and 11-day Off the Beaten Path programs use many of the same places, and your trip designer can combine them to fit your time.", "Được. Chuyến đi được ghép từ các khối. Chương trình Campuchia Tinh Hoa 5 ngày và Ngoài Lối Mòn 11 ngày dùng nhiều điểm giống nhau, và người thiết kế hành trình có thể kết hợp chúng cho vừa thời gian của bạn."),
      },
    ],
  },
  {
    slug: "taste-of-vietnam",
    title: loc("Taste of Vietnam", "Hương Vị Việt Nam"),
    subtitle: loc("Private 11-day food journey from south to north", "Hành trình ẩm thực riêng 11 ngày từ Nam ra Bắc"),
    location: loc("Ho Chi Minh City, Hoi An, Hue, Hanoi & Ha Long Bay, Vietnam", "TP. Hồ Chí Minh, Hội An, Huế, Hà Nội & Vịnh Hạ Long, Việt Nam"),
    category: loc("Culinary", "Ẩm thực"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("11 days / 10 nights", "11 ngày / 10 đêm"),
    days: 11,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    // Photos 1, 2, 4, 6 and 7 are from partner Vespa Adventures (used with permission).
    heroImages: [
      "/images/tours/vespa-tour-saigon-street.jpg",
      "/images/tours/vespa-tour-orange-convoy.jpg",
      "https://images.pexels.com/photos/34523696/pexels-photo-34523696.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://vespaadv.sgp1.cdn.digitaloceanspaces.com/banner/17613/conversions/16844338-web.webp",
      "https://images.pexels.com/photos/36321114/pexels-photo-36321114.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://vespaadv.sgp1.cdn.digitaloceanspaces.com/banner/17625/conversions/15817842-web.webp",
      "https://vespaadv.sgp1.cdn.digitaloceanspaces.com/banner/17628/conversions/19327077-web.webp",
      "https://images.unsplash.com/photo-1583316175701-0bc5f25a0a44?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1566784728921-a4f99a0f15b4?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Eleven days eating your way up the country: a Vespa food tour in Saigon, the Mekong's fruit and canals, Hoi An's lanterns and coconut village, a Hue cooking class and a cyclo food tour, then Hanoi and a night on Ha Long Bay.", "Mười một ngày ăn dọc đất nước: tour ẩm thực bằng Vespa ở Sài Gòn, trái cây và kênh rạch Mê Kông, đèn lồng và làng dừa Hội An, lớp nấu ăn và tour ẩm thực xích lô ở Huế, rồi Hà Nội và một đêm trên Vịnh Hạ Long."),
    description: [
      loc("Vietnam is a country you taste before you understand it. Every region cooks differently: Saigon is sweet and fast, Hue is delicate and royal, Hanoi is balanced and quiet, and this program follows that map from south to north with food at the centre of each day.", "Việt Nam là đất nước bạn nếm trước khi hiểu. Mỗi vùng nấu theo một cách: Sài Gòn ngọt và nhanh, Huế tinh tế và cung đình, Hà Nội cân bằng và trầm, và chương trình đi theo tấm bản đồ đó từ Nam ra Bắc với ẩm thực là trung tâm của mỗi ngày."),
      loc("You eat street food from the back of a Vespa on your first night, learn to cook in Hue beside the Perfume River, ride a cyclo past the citadel for an evening tasting tour and drift in a basket boat through a coconut village. Between the meals there are real sights: the Cu Chi Tunnels, the Mekong Delta, Hoi An's old town and the limestone islands of Ha Long Bay.", "Bạn ăn đồ ăn đường phố từ yên sau xe Vespa ngay tối đầu tiên, học nấu ăn ở Huế bên sông Hương, ngồi xích lô qua Kinh thành trong buổi tối nếm thử, và trôi trong thuyền thúng qua làng dừa. Giữa các bữa ăn là những điểm tham quan thật sự: địa đạo Củ Chi, đồng bằng sông Cửu Long, phố cổ Hội An và các đảo đá vôi trên Vịnh Hạ Long."),
      loc("As a private tour, it adapts easily. Tell us about vegetarian or other dietary needs, how adventurous you want to be, and whether you prefer cooking classes or eating out, and your trip designer will shape the days around you.", "Là tour riêng, chương trình dễ dàng điều chỉnh. Hãy cho chúng tôi biết nhu cầu ăn chay hoặc chế độ ăn khác, mức độ phiêu lưu bạn muốn và bạn thích học nấu ăn hay đi ăn ngoài, và người thiết kế hành trình sẽ chỉnh các ngày theo bạn."),
    ],
    highlights: [
      loc("Night-time street food tour by Vespa in Saigon", "Tour ẩm thực đêm bằng Vespa ở Sài Gòn"),
      loc("Cu Chi Tunnels and a day in the Mekong Delta", "Địa đạo Củ Chi và một ngày ở đồng bằng sông Cửu Long"),
      loc("Basket boat in Cam Thanh coconut village and a lantern workshop in Hoi An", "Thuyền thúng ở làng dừa Cẩm Thanh và xưởng làm đèn lồng ở Hội An"),
      loc("Cyclo food tour and a river cooking class in Hue", "Tour ẩm thực xích lô và lớp nấu ăn trên sông ở Huế"),
      loc("Hanoi's Old Quarter and an overnight cruise on Ha Long Bay", "Phố cổ Hà Nội và một đêm trên du thuyền Vịnh Hạ Long"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Ho Chi Minh City – Arrival & Vespa Food Tour (Dinner)", "TP. Hồ Chí Minh – Đón khách & Tour ẩm thực Vespa (Bữa tối)"),
        description: loc("Your guide meets you at the airport and takes you to your hotel. After a rest, in the early evening you meet your Vespa riders and set off through the back streets for a street food tour: grilled meats on charcoal, fresh seafood, broken rice and sweet soups at the places where locals eat, with a stop for a drink on a rooftop. Each rider keeps to a safe pace, and you ride as a passenger. The tour finishes at about 21:30 back at your hotel.", "Hướng dẫn viên đón bạn tại sân bay và đưa về khách sạn. Sau khi nghỉ ngơi, đầu buổi tối bạn gặp các tài xế Vespa và lên đường qua những con hẻm cho tour ẩm thực đường phố: thịt nướng than, hải sản tươi, cơm tấm và chè ngọt ở những nơi người dân địa phương ăn, có một điểm dừng uống nước trên sân thượng. Mỗi tài xế giữ tốc độ an toàn, bạn ngồi sau như hành khách. Tour kết thúc khoảng 21:30 và đưa bạn về khách sạn."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ho Chi Minh City – Cu Chi Tunnels (Breakfast, Lunch)", "TP. Hồ Chí Minh – Địa đạo Củ Chi (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for the Cu Chi Tunnels, travelling up the Saigon River by speedboat (about an hour), then back by road. At the site you see the narrow tunnels, hidden entrances and the underground rooms used during the war, and taste boiled cassava with sesame salt as the villagers did. After lunch, the afternoon is free in the city, and your guide can suggest the Ben Thanh market, the Post Office and Notre-Dame Cathedral, all within walking distance of each other.", "Khởi hành lúc 08:00 đến địa đạo Củ Chi, đi ngược sông Sài Gòn bằng cano (khoảng một giờ), rồi về bằng đường bộ. Tại di tích, bạn thấy các đường hầm hẹp, cửa hầm ngụy trang và những căn phòng ngầm dùng trong chiến tranh, và nếm khoai mì luộc chấm muối mè như người dân từng ăn. Sau bữa trưa, buổi chiều tự do trong thành phố, hướng dẫn viên có thể gợi ý chợ Bến Thành, Bưu điện và Nhà thờ Đức Bà, đều đi bộ được giữa các điểm."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Ho Chi Minh City – Mekong Delta (Breakfast, Lunch)", "TP. Hồ Chí Minh – Đồng bằng sông Cửu Long (Bữa sáng, Bữa trưa)"),
        description: loc("Drive about two hours to My Tho or Ben Tre, where the Mekong splits into a maze of green canals. Take a boat between islands and a small rowing boat under the coconut palms, visit a workshop making coconut candy and taste tropical fruit with honey tea. Lunch is a local meal of elephant-ear fish or a similar river dish. Return to Ho Chi Minh City in the late afternoon.", "Đi xe khoảng hai giờ đến Mỹ Tho hoặc Bến Tre, nơi sông Mê Kông tách thành mê cung kênh rạch xanh. Đi thuyền giữa các cù lao và xuồng chèo nhỏ dưới tán dừa, thăm xưởng làm kẹo dừa và nếm trái cây nhiệt đới với trà mật ong. Bữa trưa là món ăn địa phương như cá tai tượng hoặc món sông tương tự. Trở về TP. Hồ Chí Minh vào cuối chiều."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ho Chi Minh City – Da Nang – Hoi An (Breakfast)", "TP. Hồ Chí Minh – Đà Nẵng – Hội An (Bữa sáng)"),
        description: loc("After breakfast, transfer to the airport for the flight to Da Nang (about 1 hour 20 minutes, not included in the price). Your guide and driver meet you on arrival and drive 45 minutes to Hoi An. Check in and spend the afternoon exploring the old town: yellow-walled shophouses, the Japanese Covered Bridge and the assembly halls. In the evening the town lights up with lanterns, and you try cao lau noodles and white rose dumplings, which are specialities found only here.", "Sau bữa sáng, ra sân bay đi chuyến bay đến Đà Nẵng (khoảng 1 giờ 20 phút, chưa bao gồm trong giá). Hướng dẫn viên và tài xế đón bạn khi đến và đi xe 45 phút đến Hội An. Nhận phòng và dành buổi chiều khám phá phố cổ: những dãy nhà tường vàng, Chùa Cầu Nhật Bản và các hội quán. Buổi tối, thị trấn thắp sáng đèn lồng, và bạn thử mì Quảng cao lầu và bánh bao bánh vạc, những đặc sản chỉ có ở đây."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Hoi An – Cam Thanh Coconut Village & Lantern Workshop (Breakfast, Lunch)", "Hội An – Làng dừa Cẩm Thanh & Xưởng đèn lồng (Bữa sáng, Bữa trưa)"),
        description: loc("Take a short ride to the Cam Thanh water coconut village. Climb into a round basket boat and paddle between the palms, and your boatman may demonstrate how to spin it. Local women explain how crabs are caught, and you can try your hand at it. Lunch is a fresh seafood meal in the village. After a rest, you join a lantern-making workshop in the old town, where you shape and decorate a silk lantern to take home, and finish the day by releasing a candle on the river.", "Đi xe ngắn đến làng dừa nước Cẩm Thanh. Bước vào chiếc thuyền thúng tròn và chèo giữa những hàng dừa, người lái thuyền có thể trình diễn cách xoay thuyền. Phụ nữ địa phương giải thích cách bắt cua, và bạn có thể thử. Bữa trưa là hải sản tươi trong làng. Sau khi nghỉ, bạn tham gia lớp làm đèn lồng trong phố cổ, nơi bạn tạo hình và trang trí một chiếc đèn lồng lụa mang về, và kết thúc ngày bằng việc thả nến hoa đăng trên sông."),
        activityLine: loc("Overnight: Hoi An", "Nghỉ đêm: Hội An"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Hoi An – Hue & Cyclo Food Tour (Breakfast, Dinner)", "Hội An – Huế & Tour ẩm thực xích lô (Bữa sáng, Bữa tối)"),
        description: loc("Leave at 08:30 for Hue, about four hours by road, crossing the Hai Van Pass, with views of the coast and a stop at Lang Co lagoon. Check in and rest. In the late afternoon you ride a cyclo through the old streets near the citadel and stop at small restaurants to taste Hue's specialities: banh khoai pancakes, nem lui lemongrass skewers and banh beo, tiny steamed rice cakes. Dinner is part of the tour, so you do not need to book anywhere else.", "Khởi hành lúc 08:30 đến Huế, khoảng bốn giờ đường bộ, vượt đèo Hải Vân, ngắm bờ biển và dừng ở đầm Lăng Cô. Nhận phòng và nghỉ ngơi. Cuối chiều, bạn ngồi xích lô qua các con phố cổ gần Kinh thành và dừng ở những quán nhỏ để nếm đặc sản Huế: bánh khoái, nem lụi sả và bánh bèo, những chiếc bánh gạo hấp nhỏ xíu. Bữa tối nằm trong tour nên bạn không cần đặt chỗ nơi khác."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Hue – Perfume River Cruise & Cooking Class (Breakfast, Lunch)", "Huế – Du thuyền sông Hương & Lớp nấu ăn (Bữa sáng, Bữa trưa)"),
        description: loc("After breakfast you board a dragon boat on the Perfume River and cruise to Thien Mu Pagoda, the seven-storey tower that watches over the river. Then you go to a family house on the riverbank for a cooking class: shop for herbs, learn to fold the delicate dishes of the old royal kitchen and sit down to eat what you have made, which counts as lunch. The afternoon is free, and your guide can arrange a visit to the Imperial City if you wish.", "Sau bữa sáng, bạn lên thuyền rồng trên sông Hương đến chùa Thiên Mụ, ngọn tháp bảy tầng canh giữ dòng sông. Sau đó bạn đến một ngôi nhà gia đình bên bờ sông cho lớp nấu ăn: đi chợ mua rau thơm, học gói những món tinh tế của ngự thiện xưa và ngồi ăn thành quả, đó là bữa trưa của bạn. Buổi chiều tự do, và hướng dẫn viên có thể sắp xếp thăm Hoàng thành nếu bạn muốn."),
        activityLine: loc("Overnight: Hue", "Nghỉ đêm: Huế"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Hue – Flight to Hanoi – Half-Day City Tour (Breakfast)", "Huế – Bay ra Hà Nội – Tham quan nửa ngày (Bữa sáng)"),
        description: loc("Transfer to Hue airport for a morning flight to Hanoi (about 1 hour 15 minutes, not included). Your guide meets you and takes you to your hotel, then begins a half-day city tour: the Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple and the narrow streets of the Old Quarter, where each lane once belonged to a different guild. Stop for egg coffee and a bowl of bun cha for a first taste of Hanoi. The evening is free; a water puppet show is optional.", "Ra sân bay Huế đi chuyến bay buổi sáng đến Hà Nội (khoảng 1 giờ 15 phút, chưa bao gồm). Hướng dẫn viên đón bạn và đưa về khách sạn, rồi bắt đầu chuyến tham quan thành phố nửa ngày: Văn Miếu, hồ Hoàn Kiếm, đền Ngọc Sơn và những con phố hẹp của Phố Cổ, nơi mỗi phố xưa thuộc một phường nghề khác nhau. Dừng uống cà phê trứng và ăn một tô bún chả để nếm thử Hà Nội lần đầu. Buổi tối tự do; múa rối nước là tùy chọn."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 9", "Ngày 9"),
        title: loc("Hanoi – Ha Long Bay Cruise (Breakfast, Lunch, Dinner)", "Hà Nội – Du thuyền Vịnh Hạ Long (Bữa sáng, Bữa trưa, Bữa tối)"),
        description: loc("Leave Hanoi at 08:00 by shuttle bus to Ha Long, about 3.5 hours with a rest stop. You board your cruise at around noon and have lunch as you sail between the limestone islands. In the afternoon you can kayak, swim or visit a cave, then watch the sunset from the deck. Dinner on board is a seafood meal, and some cruises offer a short cooking demonstration. Overnight on the boat.", "Rời Hà Nội lúc 08:00 bằng xe buýt đưa đón đến Hạ Long, khoảng 3,5 giờ có một điểm nghỉ. Bạn lên du thuyền khoảng giữa trưa và dùng bữa trưa khi tàu lướt giữa các đảo đá vôi. Buổi chiều bạn có thể chèo kayak, bơi hoặc thăm hang động, rồi ngắm hoàng hôn từ boong tàu. Bữa tối trên tàu là hải sản, và một số du thuyền có phần trình diễn nấu ăn ngắn. Nghỉ đêm trên tàu."),
        activityLine: loc("Overnight: cruise on Ha Long Bay", "Nghỉ đêm: du thuyền Vịnh Hạ Long"),
      },
      {
        day: loc("Day 10", "Ngày 10"),
        title: loc("Ha Long Bay – Hanoi (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội (Bữa sáng, Bữa nửa buổi)"),
        description: loc("You may start with a morning tai chi session on deck, followed by breakfast and a last cruise past the islands. Check-out is at about 10:30, brunch is served before you disembark, and you board the shuttle bus back to Hanoi, arriving at around 16:00. The evening is free: for a farewell meal, your guide can suggest a restaurant for Hanoi's classic dishes such as cha ca and bun rieu.", "Bạn có thể bắt đầu bằng buổi tập thái cực quyền trên boong, tiếp theo là bữa sáng và một vòng cuối qua các đảo. Trả phòng khoảng 10:30, bữa nửa buổi được dọn trước khi lên bờ, rồi lên xe buýt về Hà Nội, đến nơi khoảng 16:00. Buổi tối tự do: cho bữa ăn chia tay, hướng dẫn viên có thể gợi ý nhà hàng món Hà Nội cổ điển như chả cá và bún riêu."),
        activityLine: loc("Overnight: Hanoi", "Nghỉ đêm: Hà Nội"),
      },
      {
        day: loc("Day 11", "Ngày 11"),
        title: loc("Hanoi – Departure (Breakfast)", "Hà Nội – Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast, transfer to the airport at the time that suits your flight. If you have spare hours, your guide can take you to a nearby market for coffee, tea and sweets to take home. End of services.", "Sau bữa sáng, ra sân bay vào giờ phù hợp chuyến bay của bạn. Nếu còn thời gian, hướng dẫn viên có thể đưa bạn đến một khu chợ gần đó mua cà phê, trà và bánh kẹo mang về. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 10 nights, double, twin or triple room", "Khách sạn 10 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 10 breakfasts, 5 lunches, 3 dinners, 1 brunch", "Các bữa ăn như ghi: 10 bữa sáng, 5 bữa trưa, 3 bữa tối, 1 bữa nửa buổi"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Visa fees", "Phí visa"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Ho Chi Minh City", "TP. Hồ Chí Minh"),
      loc("Hoi An", "Hội An"),
      loc("Hue", "Huế"),
      loc("Hanoi", "Hà Nội"),
      loc("Ha Long Bay", "Vịnh Hạ Long"),
    ],
    gallerySegments: [
      {
        title: loc("Ho Chi Minh City to Hoi An", "TP. Hồ Chí Minh đến Hội An"),
        stops: [loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), loc("Hoi An", "Hội An")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "flight",
        travelTime: loc("1 hr 20 min flight", "1 giờ 20 phút bay"),
        description: loc("Fly to Da Nang, then 45 minutes by car (flight not included).", "Bay đến Đà Nẵng, rồi 45 phút đi xe (chưa gồm vé bay)."),
      },
      {
        title: loc("Hoi An to Hue", "Hội An đến Huế"),
        stops: [loc("Hoi An", "Hội An"), loc("Hue", "Huế")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("4 hr drive", "4 giờ lái xe"),
        description: loc("Over the Hai Van Pass, with a stop at Lang Co.", "Qua đèo Hải Vân, dừng ở Lăng Cô."),
      },
      {
        title: loc("Hue to Hanoi", "Huế đến Hà Nội"),
        stops: [loc("Hue", "Huế"), loc("Hanoi", "Hà Nội")],
        gradient: "gradient-ocean",
        accent: "#2f5d7a",
        transport: "flight",
        travelTime: loc("1 hr 15 min flight", "1 giờ 15 phút bay"),
        description: loc("A morning flight north (not included).", "Chuyến bay sáng ra Bắc (chưa bao gồm)."),
      },
      {
        title: loc("Hanoi to Ha Long Bay", "Hà Nội đến Vịnh Hạ Long"),
        stops: [loc("Hanoi", "Hà Nội"), loc("Ha Long Bay", "Vịnh Hạ Long")],
        gradient: "gradient-sand",
        accent: "#8a6a3b",
        transport: "car",
        travelTime: loc("3.5 hr drive", "3,5 giờ lái xe"),
        description: loc("By shuttle bus to the harbour for the overnight cruise.", "Bằng xe buýt đưa đón đến cảng cho chuyến du thuyền qua đêm."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (10 nights)", "Khách sạn (10 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("10 breakfasts, 5 lunches, 3 dinners, 1 brunch", "10 bữa sáng, 5 bữa trưa, 3 bữa tối, 1 bữa nửa buổi"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Vespa street food tour and the Mekong Delta", "Tour ẩm thực Vespa và đồng bằng sông Cửu Long"),
          loc("Coconut village, lantern workshop and Hue cooking class", "Làng dừa, xưởng đèn lồng và lớp nấu ăn ở Huế"),
          loc("Cyclo food tour and a night on Ha Long Bay", "Tour xích lô ẩm thực và một đêm trên Vịnh Hạ Long"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay (cruise)", "Vịnh Hạ Long (du thuyền)"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hoi An", "Hội An"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hue", "Huế"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Hanoi", "Hà Nội"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Ha Long Bay (cruise)", "Vịnh Hạ Long (du thuyền)"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Vietnam?", "Tôi có cần visa đi Việt Nam không?"),
        answer: loc("Many nationalities can apply for an e-visa online before travel, and some are exempt for short stays. Rules change, so please check the official Vietnamese e-visa site or your embassy, and your trip designer can help with the details.", "Nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi, và một số được miễn visa khi lưu trú ngắn. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Việt Nam hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Can you cater for vegetarians and allergies?", "Có phục vụ người ăn chay và dị ứng không?"),
        answer: loc("Yes. Vietnam has a strong vegetarian tradition, and we will tell every kitchen and cooking class in advance about vegetarian, vegan, gluten-free or allergy needs. Please let us know when you enquire.", "Có. Việt Nam có truyền thống ăn chay mạnh, và chúng tôi sẽ báo trước cho mọi nhà bếp và lớp nấu ăn về nhu cầu ăn chay, thuần chay, không gluten hoặc dị ứng. Vui lòng cho chúng tôi biết khi gửi yêu cầu."),
      },
      {
        question: loc("Is the street food safe to eat?", "Đồ ăn đường phố có an toàn không?"),
        answer: loc("We choose busy places where food is cooked fresh in front of you, and your guide will advise what to order. If you have a sensitive stomach, tell us and we can choose gentler stops.", "Chúng tôi chọn những nơi đông khách, nơi món ăn được nấu tươi ngay trước mặt bạn, và hướng dẫn viên sẽ tư vấn nên gọi gì. Nếu bạn có dạ dày nhạy cảm, hãy cho chúng tôi biết để chọn những điểm dừng nhẹ nhàng hơn."),
      },
    ],
  },
  {
    slug: "highlands-and-sea",
    title: loc("Highlands & Sea", "Cao Nguyên & Biển"),
    subtitle: loc("Private 5-day Da Lat and Nha Trang tour", "Tour riêng 5 ngày Đà Lạt và Nha Trang"),
    location: loc("Da Lat & Nha Trang, Vietnam", "Đà Lạt & Nha Trang, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("5 days / 4 nights", "5 ngày / 4 đêm"),
    days: 5,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    heroImages: [
      "https://images.unsplash.com/photo-1678099006439-dba9e4d3f9f5?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1626608017817-211d7c48177d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1609424360486-c5b2636741d1?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1617857995575-d102f16fd3e7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1533002832-1721d16b4bb9?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Five days from cool pine hills to warm sea: two days in Da Lat for gardens, waterfalls and coffee, then a drive down to Nha Trang for its Cham towers and a day among the islands of the bay.", "Năm ngày từ đồi thông mát lạnh xuống biển ấm: hai ngày ở Đà Lạt với vườn hoa, thác nước và cà phê, rồi xuống Nha Trang với tháp Chàm và một ngày giữa các đảo trong vịnh."),
    description: [
      loc("Da Lat sits at 1,500 metres, with French-era villas, pine forests and a spring-like climate all year, which is why Vietnamese couples come here to honeymoon. Nha Trang, four hours down the mountain, is the opposite: warm water, a long beach and boats to the islands.", "Đà Lạt nằm ở độ cao 1.500 mét, với những biệt thự thời Pháp, rừng thông và khí hậu như mùa xuân quanh năm, nên các cặp đôi Việt Nam thường đến đây đi trăng mật. Nha Trang, bốn giờ xuống núi, thì ngược lại: nước ấm, bãi biển dài và thuyền ra đảo."),
      loc("In Da Lat you visit the quirky Crazy House, the Truc Lam Zen Monastery above the lake and a coffee farm where you see how beans are grown and roasted. The road down to Nha Trang winds through the Khanh Le Pass, with long views over forest and valleys, before reaching the coast.", "Ở Đà Lạt, bạn thăm Biệt thự Hằng Nga độc đáo, Thiền viện Trúc Lâm trên hồ và một trang trại cà phê nơi bạn xem cách hạt cà phê được trồng và rang. Con đường xuống Nha Trang uốn lượn qua đèo Khánh Lê, tầm nhìn dài qua rừng và thung lũng, trước khi đến bờ biển."),
      loc("In Nha Trang, you see the 8th-century Cham towers of Po Nagar and then spend a day by boat in the bay with time to snorkel, swim and eat lunch on the water. The tour is private, so we can lengthen the beach days or swap the boat day for a quieter beach.", "Ở Nha Trang, bạn thăm các tháp Chàm Po Nagar từ thế kỷ 8 rồi dành một ngày đi thuyền trong vịnh, có thời gian lặn ngắm san hô, bơi và ăn trưa trên mặt nước. Vì là tour riêng, chúng tôi có thể kéo dài ngày nghỉ biển hoặc đổi ngày đi thuyền thành một bãi biển yên tĩnh hơn."),
    ],
    highlights: [
      loc("Crazy House and the Truc Lam Zen Monastery in Da Lat", "Biệt thự Hằng Nga và Thiền viện Trúc Lâm ở Đà Lạt"),
      loc("A coffee farm visit and tasting", "Thăm và nếm thử cà phê tại trang trại"),
      loc("The Khanh Le Pass between Da Lat and the coast", "Đèo Khánh Lê giữa Đà Lạt và bờ biển"),
      loc("Po Nagar Cham Towers in Nha Trang", "Tháp Chàm Po Nagar ở Nha Trang"),
      loc("A day on the islands of Nha Trang Bay", "Một ngày trên các đảo trong vịnh Nha Trang"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Da Lat – Arrival", "Đà Lạt – Đón khách"),
        description: loc("Your guide and driver meet you at Lien Khuong airport and drive about 40 minutes up to Da Lat. Check in and rest, then in the evening walk around Xuan Huong Lake and the night market, where you can try grilled rice paper and warm soy milk, the town's favourite street snacks. Bring a light jacket, as evenings are cool.", "Hướng dẫn viên và tài xế đón bạn tại sân bay Liên Khương và lái khoảng 40 phút lên Đà Lạt. Nhận phòng và nghỉ ngơi, buổi tối đi dạo quanh hồ Xuân Hương và chợ đêm, nơi bạn có thể thử bánh tráng nướng và sữa đậu nành nóng, những món ăn vặt được yêu thích nhất của thành phố. Hãy mang áo khoác nhẹ vì buổi tối trời mát."),
        activityLine: loc("Overnight: Da Lat", "Nghỉ đêm: Đà Lạt"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Da Lat – Full-Day City Tour (Breakfast)", "Đà Lạt – Tham quan thành phố cả ngày (Bữa sáng)"),
        description: loc("After breakfast, visit Crazy House, a fairy-tale building of tree-trunk towers, winding stairs and hidden rooms, then the Truc Lam Zen Monastery, high above Tuyen Lam Lake, with a cable car ride over pine forest. After lunch on your own, visit a coffee farm to see the beans, roasting and a tasting, and then the Linh Phuoc Pagoda, covered in mosaics of broken pottery and glass. Optional: Datanla Waterfall with its forest alpine coaster.", "Sau bữa sáng, thăm Biệt thự Hằng Nga, tòa nhà cổ tích với tháp thân cây, cầu thang xoắn và những căn phòng ẩn, rồi Thiền viện Trúc Lâm cao trên hồ Tuyền Lâm, đi cáp treo qua rừng thông. Sau bữa trưa tự túc, thăm một trang trại cà phê để xem hạt cà phê, quy trình rang và nếm thử, rồi chùa Linh Phước phủ đầy mảnh khảm sành sứ và thủy tinh. Tùy chọn: thác Datanla với đường trượt xuyên rừng."),
        activityLine: loc("Overnight: Da Lat", "Nghỉ đêm: Đà Lạt"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Da Lat – Nha Trang (Breakfast)", "Đà Lạt – Nha Trang (Bữa sáng)"),
        description: loc("Leave Da Lat at 08:30 for Nha Trang, about four hours over the Khanh Le Pass. Stop at lookouts over the pine forest and, if you like, at a rural market. Lunch is on your own. After checking in, you visit Po Nagar, a group of brick towers built by the Cham people from the 8th century and still used for worship. Late afternoon is for the beach and an evening seafood dinner along the seafront.", "Rời Đà Lạt lúc 08:30 đến Nha Trang, khoảng bốn giờ qua đèo Khánh Lê. Dừng ở các điểm ngắm cảnh rừng thông và, nếu muốn, ở một khu chợ quê. Bữa trưa tự túc. Sau khi nhận phòng, bạn thăm Po Nagar, cụm tháp gạch do người Chăm xây từ thế kỷ 8 và vẫn dùng để thờ cúng. Cuối chiều dành cho bãi biển và bữa tối hải sản dọc bờ biển."),
        activityLine: loc("Overnight: Nha Trang", "Nghỉ đêm: Nha Trang"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Nha Trang – Island Tour (Breakfast, Lunch)", "Nha Trang – Tour đảo (Bữa sáng, Bữa trưa)"),
        description: loc("Board a boat at 08:30 for a day among the islands of Nha Trang Bay. You stop to snorkel over coral reefs, swim off a quiet beach and have lunch on the water or on an island, depending on the day's sea conditions. The boat returns around 16:00. In the evening you can take a walk on the seafront. Optional: a mud bath at a hot spring spa.", "Lên thuyền lúc 08:30 cho một ngày giữa các đảo trong vịnh Nha Trang. Bạn dừng lặn ngắm san hô, bơi ở bãi biển yên tĩnh và ăn trưa trên mặt nước hoặc trên đảo, tùy điều kiện biển trong ngày. Thuyền về khoảng 16:00. Buổi tối bạn có thể đi dạo bờ biển. Tùy chọn: tắm bùn tại khu suối khoáng nóng."),
        activityLine: loc("Overnight: Nha Trang", "Nghỉ đêm: Nha Trang"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Nha Trang – Departure (Breakfast)", "Nha Trang – Tiễn khách (Bữa sáng)"),
        description: loc("Have a relaxed breakfast, with time for a last swim or coffee on the seafront. Then transfer to Cam Ranh airport, about 40 minutes from town. End of services.", "Dùng bữa sáng thư thả, có thời gian bơi lần cuối hoặc uống cà phê bên bờ biển. Sau đó ra sân bay Cam Ranh, cách thành phố khoảng 40 phút. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 4 nights, double, twin or triple room", "Khách sạn 4 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 4 breakfasts, 1 lunch", "Các bữa ăn như ghi: 4 bữa sáng, 1 bữa trưa"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Visa fees", "Phí visa"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Da Lat", "Đà Lạt"),
      loc("Nha Trang", "Nha Trang"),
    ],
    gallerySegments: [
      {
        title: loc("Lien Khuong airport to Da Lat", "Sân bay Liên Khương đến Đà Lạt"),
        stops: [loc("Lien Khuong Airport", "Sân bay Liên Khương"), loc("Da Lat", "Đà Lạt")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "car",
        travelTime: loc("40 min drive", "40 phút lái xe"),
        description: loc("Up into the cool highlands.", "Lên cao nguyên mát lạnh."),
      },
      {
        title: loc("Da Lat to Nha Trang", "Đà Lạt đến Nha Trang"),
        stops: [loc("Da Lat", "Đà Lạt"), loc("Khanh Le Pass", "Đèo Khánh Lê"), loc("Nha Trang", "Nha Trang")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("4 hr drive", "4 giờ lái xe"),
        description: loc("Down the mountain to the sea.", "Xuống núi ra biển."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (4 nights)", "Khách sạn (4 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("4 breakfasts, 1 lunch", "4 bữa sáng, 1 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Crazy House, Truc Lam Monastery and a coffee farm", "Biệt thự Hằng Nga, Thiền viện Trúc Lâm và trang trại cà phê"),
          loc("Po Nagar Cham Towers", "Tháp Chàm Po Nagar"),
          loc("Island boat day with snorkeling", "Ngày đi thuyền ra đảo, lặn ngắm san hô"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Da Lat", "Đà Lạt"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Nha Trang", "Nha Trang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Da Lat", "Đà Lạt"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Nha Trang", "Nha Trang"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need a visa for Vietnam?", "Tôi có cần visa đi Việt Nam không?"),
        answer: loc("Many nationalities can apply for an e-visa online before travel, and some are exempt for short stays. Rules change, so please check the official Vietnamese e-visa site or your embassy, and your trip designer can help with the details.", "Nhiều quốc tịch có thể nộp e-visa trực tuyến trước chuyến đi, và một số được miễn visa khi lưu trú ngắn. Quy định có thể thay đổi, nên hãy kiểm tra trang e-visa chính thức của Việt Nam hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ chi tiết."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("What should I pack?", "Tôi nên mang theo gì?"),
        answer: loc("A light jacket for Da Lat evenings, which can be 10 degrees cooler than the coast, plus swimwear, sun protection and reef-safe sunscreen for Nha Trang. Comfortable shoes help in the gardens and the monastery.", "Một áo khoác nhẹ cho buổi tối ở Đà Lạt, có thể mát hơn bờ biển khoảng 10 độ, cùng đồ bơi, đồ chống nắng và kem chống nắng an toàn cho rạn san hô ở Nha Trang. Giày thoải mái sẽ giúp ích trong các khu vườn và thiền viện."),
      },
      {
        question: loc("What if the sea is rough on the island day?", "Nếu biển động trong ngày đi đảo thì sao?"),
        answer: loc("Boat trips depend on the weather. If the sea is rough, we will swap the day for a sheltered beach, a spa or a city tour, or move it to another day.", "Chuyến đi thuyền phụ thuộc thời tiết. Nếu biển động, chúng tôi sẽ đổi ngày đó sang bãi biển kín gió, spa hoặc tham quan thành phố, hoặc dời sang ngày khác."),
      },
    ],
  },
  {
    slug: "saigon-mekong-angkor",
    title: loc("Saigon, Mekong & Angkor", "Sài Gòn, Mê Kông & Angkor"),
    subtitle: loc("Private 8-day Vietnam and Cambodia tour", "Tour riêng 8 ngày Việt Nam và Campuchia"),
    location: loc("Ho Chi Minh City, Mekong Delta, Siem Reap & Phnom Penh", "TP. Hồ Chí Minh, đồng bằng sông Cửu Long, Siem Reap & Phnom Penh"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("8 days / 7 nights", "8 ngày / 7 đêm"),
    days: 8,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-dusk",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    // Photos from Unsplash (Unsplash licence: free to use, no attribution required).
    heroImages: [
      "https://images.unsplash.com/photo-1566706546199-a93ba33ce9f7?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1624937195771-358add2e0d9d?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1653959864991-c828b72c82a8?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1650347648000-b9a0581a147f?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1549757678-87688a7402a2?auto=format&fit=max&w=1600&q=80",
      "https://images.unsplash.com/photo-1672858818088-73d0996c569e?auto=format&fit=max&w=1600&q=80",
    ],
    summary: loc("Eight days across two countries: Saigon's history and food, a day in the Mekong Delta, then a flight to Cambodia for Angkor Wat, a floating village and the capital, Phnom Penh.", "Tám ngày qua hai đất nước: lịch sử và ẩm thực Sài Gòn, một ngày ở đồng bằng sông Cửu Long, rồi bay sang Campuchia xem Angkor Wat, làng nổi và thủ đô Phnom Penh."),
    description: [
      loc("The Mekong River links Vietnam and Cambodia, and this program follows it from its delta to its temples. You begin in Saigon, a fast, warm city that carries its past openly, and end in Phnom Penh, where the river bends past the royal palace.", "Sông Mê Kông nối Việt Nam và Campuchia, và chương trình đi theo nó từ đồng bằng đến các đền đài. Bạn bắt đầu ở Sài Gòn, thành phố nhanh và ấm, mang quá khứ của mình một cách cởi mở, và kết thúc ở Phnom Penh, nơi dòng sông uốn qua cung điện hoàng gia."),
      loc("In Vietnam you spend three days: the Cu Chi Tunnels, the landmarks of old Saigon and a day in the Mekong Delta among canals and orchards. A short flight takes you to Siem Reap, where you cruise through a floating village on Tonle Sap Lake and spend a full day at Angkor Thom, Ta Prohm and Angkor Wat.", "Ở Việt Nam, bạn dành ba ngày: địa đạo Củ Chi, các điểm nổi bật của Sài Gòn xưa và một ngày ở đồng bằng sông Cửu Long giữa kênh rạch và vườn cây. Một chuyến bay ngắn đưa bạn đến Siem Reap, nơi bạn đi thuyền qua làng nổi trên Biển Hồ và dành trọn một ngày ở Angkor Thom, Ta Prohm và Angkor Wat."),
      loc("The tour ends overland to Phnom Penh, with a stop at a medieval stone bridge on the old royal road. As a private tour, this can be reshaped: extra nights at Angkor, a beach stay in Phu Quoc before you go or a different order of cities.", "Tour kết thúc bằng đường bộ về Phnom Penh, có dừng ở một cây cầu đá cổ trên con đường hoàng gia xưa. Là tour riêng, chương trình có thể thay đổi: thêm đêm ở Angkor, nghỉ biển ở Phú Quốc trước khi đi hoặc đổi thứ tự thành phố."),
    ],
    highlights: [
      loc("Cu Chi Tunnels and the landmarks of old Saigon", "Địa đạo Củ Chi và các điểm nổi bật của Sài Gòn xưa"),
      loc("A day on the canals of the Mekong Delta", "Một ngày trên kênh rạch đồng bằng sông Cửu Long"),
      loc("A boat through a floating village on Tonle Sap Lake", "Đi thuyền qua làng nổi trên Biển Hồ"),
      loc("Angkor Thom, Ta Prohm and Angkor Wat", "Angkor Thom, Ta Prohm và Angkor Wat"),
      loc("The Royal Palace and the National Museum in Phnom Penh", "Hoàng cung và Bảo tàng Quốc gia ở Phnom Penh"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Ho Chi Minh City – Arrival", "TP. Hồ Chí Minh – Đón khách"),
        description: loc("Your guide and driver meet you at the airport and take you to your hotel. The afternoon is free to rest. In the early evening your guide can take you on a short walk around Nguyen Hue walking street and the old Opera House, where you can pick a place to eat and see the city's evening rhythm.", "Hướng dẫn viên và tài xế đón bạn tại sân bay và đưa về khách sạn. Buổi chiều tự do nghỉ ngơi. Đầu buổi tối, hướng dẫn viên có thể đưa bạn đi dạo ngắn quanh phố đi bộ Nguyễn Huệ và Nhà hát Thành phố, nơi bạn chọn một chỗ ăn tối và thấy nhịp sống buổi tối của thành phố."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ho Chi Minh City – Cu Chi Tunnels & City Sights (Breakfast, Lunch)", "TP. Hồ Chí Minh – Địa đạo Củ Chi & Thành phố (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for the Cu Chi Tunnels, about 1.5 hours by road, and spend the morning in the underground network used during the war. Return to the city for lunch, then visit the Reunification Palace, the War Remnants Museum, the Central Post Office and Notre-Dame Cathedral. Your guide explains the history in context, and the museum visit can be shortened or skipped if you prefer.", "Khởi hành lúc 08:00 đến địa đạo Củ Chi, khoảng 1,5 giờ đường bộ, và dành buổi sáng trong hệ thống đường hầm dùng thời chiến tranh. Về thành phố ăn trưa, rồi thăm Dinh Độc Lập, Bảo tàng Chứng tích Chiến tranh, Bưu điện Trung tâm và Nhà thờ Đức Bà. Hướng dẫn viên giải thích lịch sử trong bối cảnh, và chuyến thăm bảo tàng có thể rút ngắn hoặc bỏ nếu bạn muốn."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 3", "Ngày 3"),
        title: loc("Ho Chi Minh City – Mekong Delta (Breakfast, Lunch)", "TP. Hồ Chí Minh – Đồng bằng sông Cửu Long (Bữa sáng, Bữa trưa)"),
        description: loc("Drive about two hours to My Tho or Ben Tre. Cruise between river islands, ride a small rowing boat along a shaded canal and visit a workshop making coconut candy and a family orchard where you can taste tropical fruit. Lunch is a local meal in the delta. Return to the city in the late afternoon and prepare for tomorrow's flight.", "Đi xe khoảng hai giờ đến Mỹ Tho hoặc Bến Tre. Đi thuyền giữa các cù lao, ngồi xuồng chèo nhỏ dọc kênh rợp bóng và thăm xưởng làm kẹo dừa cùng vườn cây gia đình nơi bạn nếm trái cây nhiệt đới. Bữa trưa là món địa phương trong vùng đồng bằng. Trở về thành phố vào cuối chiều và chuẩn bị cho chuyến bay ngày mai."),
        activityLine: loc("Overnight: Ho Chi Minh City", "Nghỉ đêm: TP. Hồ Chí Minh"),
      },
      {
        day: loc("Day 4", "Ngày 4"),
        title: loc("Ho Chi Minh City – Siem Reap & Floating Village (Breakfast)", "TP. Hồ Chí Minh – Siem Reap & Làng nổi (Bữa sáng)"),
        description: loc("Transfer to the airport for the flight to Siem Reap (about 1 hour 20 minutes, not included). Your Cambodian guide meets you on arrival and takes you to your hotel. In the afternoon you drive to Tonle Sap Lake for a boat ride through a floating village, where houses, shops and a school rise and fall with the water, and watch the sunset over the lake.", "Ra sân bay đi chuyến bay đến Siem Reap (khoảng 1 giờ 20 phút, chưa bao gồm). Hướng dẫn viên Campuchia đón bạn khi đến và đưa về khách sạn. Buổi chiều bạn đi xe ra Biển Hồ để đi thuyền qua làng nổi, nơi nhà cửa, cửa hàng và trường học lên xuống theo nước, và ngắm hoàng hôn trên hồ."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 5", "Ngày 5"),
        title: loc("Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Breakfast, Lunch)", "Siem Reap – Angkor Thom, Ta Prohm & Angkor Wat (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for the Angkor Archaeological Park. Enter Angkor Thom by the South Gate and visit the Bayon, whose towers carry more than 200 faces, and the Terrace of the Elephants. After lunch, you walk through Ta Prohm, where giant roots grip the walls, and then reach Angkor Wat, the largest religious monument in the world. Cover shoulders and knees in all temples. Optional: start at 04:45 for sunrise over Angkor Wat.", "Khởi hành lúc 08:00 đến Công viên Khảo cổ Angkor. Vào Angkor Thom qua Cổng Nam và thăm Bayon, nơi các ngọn tháp mang hơn 200 gương mặt, cùng Sân Voi. Sau bữa trưa, bạn đi qua Ta Prohm, nơi rễ cây khổng lồ ôm lấy các bức tường, rồi đến Angkor Wat, công trình tôn giáo lớn nhất thế giới. Che vai và đầu gối khi vào mọi ngôi đền. Tùy chọn: khởi hành lúc 04:45 để ngắm bình minh trên Angkor Wat."),
        activityLine: loc("Overnight: Siem Reap", "Nghỉ đêm: Siem Reap"),
      },
      {
        day: loc("Day 6", "Ngày 6"),
        title: loc("Siem Reap – Phnom Penh (Breakfast, Lunch)", "Siem Reap – Phnom Penh (Bữa sáng, Bữa trưa)"),
        description: loc("Leave at 08:00 for Phnom Penh, about 5.5 to 6 hours by road. Stop at the old stone bridge of Spean Praptos at Kampong Kdei, built in the 12th century and still carrying traffic, and have lunch at a roadside restaurant. You reach Phnom Penh in the late afternoon and walk along the riverfront in the evening.", "Khởi hành lúc 08:00 đến Phnom Penh, khoảng 5,5 đến 6 giờ đường bộ. Dừng ở cây cầu đá cổ Spean Praptos ở Kampong Kdei, xây từ thế kỷ 12 và vẫn còn xe qua lại, và ăn trưa tại nhà hàng ven đường. Bạn đến Phnom Penh vào cuối chiều và đi dạo bờ sông vào buổi tối."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 7", "Ngày 7"),
        title: loc("Phnom Penh – Royal Palace & National Museum (Breakfast, Lunch)", "Phnom Penh – Hoàng cung & Bảo tàng Quốc gia (Bữa sáng, Bữa trưa)"),
        description: loc("Start at 08:30 with the Royal Palace and the Silver Pagoda, whose floor is covered in more than 5,000 silver tiles, then visit the National Museum, which shows the sculpture of the Angkor period. After lunch, you visit the Russian Market for silks, spices and souvenirs. If you wish, your guide can add the Tuol Sleng Genocide Museum, a heavy but important place, and we visit it only if you ask.", "Bắt đầu lúc 08:30 với Hoàng cung và Chùa Bạc, nơi nền được lát hơn 5.000 viên gạch bạc, rồi thăm Bảo tàng Quốc gia, nơi trưng bày điêu khắc thời Angkor. Sau bữa trưa, bạn thăm chợ Nga để mua lụa, gia vị và quà lưu niệm. Nếu bạn muốn, hướng dẫn viên có thể thêm Bảo tàng Diệt chủng Tuol Sleng, nơi nặng lòng nhưng quan trọng, và chúng tôi chỉ ghé nếu bạn yêu cầu."),
        activityLine: loc("Overnight: Phnom Penh", "Nghỉ đêm: Phnom Penh"),
      },
      {
        day: loc("Day 8", "Ngày 8"),
        title: loc("Phnom Penh – Departure (Breakfast)", "Phnom Penh – Tiễn khách (Bữa sáng)"),
        description: loc("After breakfast, transfer to Phnom Penh airport at the time that suits your flight. End of services.", "Sau bữa sáng, ra sân bay Phnom Penh vào giờ phù hợp chuyến bay của bạn. Kết thúc dịch vụ."),
        activityLine: loc("End of services", "Kết thúc dịch vụ"),
      },
    ],
    includes: [
      loc("Hotel accommodation for 7 nights, double, twin or triple room", "Khách sạn 7 đêm, phòng đôi, hai giường đơn hoặc ba người"),
      loc("Private air-conditioned vehicle with driver for all transfers and sightseeing", "Xe riêng có máy lạnh kèm tài xế cho mọi chặng đưa đón và tham quan"),
      loc("English-speaking guide throughout", "Hướng dẫn viên tiếng Anh suốt chuyến đi"),
      loc("Meals as listed: 7 breakfasts, 5 lunches", "Các bữa ăn như ghi: 7 bữa sáng, 5 bữa trưa"),
      loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
      loc("Activities as listed in the itinerary", "Các hoạt động như ghi trong lịch trình"),
    ],
    excludes: [
      loc("International flights and domestic flights", "Vé máy bay quốc tế và nội địa"),
      loc("Visa fees", "Phí visa"),
      loc("Drinks and personal expenses", "Đồ uống và chi tiêu cá nhân"),
      loc("Tips for guide and driver", "Tiền tip cho hướng dẫn viên và tài xế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Optional activities marked \"optional\"", "Các hoạt động tùy chọn ghi là \"optional\""),
    ],
    routeStops: [
      loc("Ho Chi Minh City", "TP. Hồ Chí Minh"),
      loc("Siem Reap", "Siem Reap"),
      loc("Phnom Penh", "Phnom Penh"),
    ],
    gallerySegments: [
      {
        title: loc("Ho Chi Minh City to Siem Reap", "TP. Hồ Chí Minh đến Siem Reap"),
        stops: [loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), loc("Siem Reap", "Siem Reap")],
        gradient: "gradient-sunset",
        accent: "#c1622d",
        transport: "flight",
        travelTime: loc("1 hr 20 min flight", "1 giờ 20 phút bay"),
        description: loc("Across the border by air (flight not included in the price).", "Qua biên giới bằng đường hàng không (chưa gồm vé bay)."),
      },
      {
        title: loc("Siem Reap to Phnom Penh", "Siem Reap đến Phnom Penh"),
        stops: [loc("Siem Reap", "Siem Reap"), loc("Kampong Kdei", "Kampong Kdei"), loc("Phnom Penh", "Phnom Penh")],
        gradient: "gradient-forest",
        accent: "#445340",
        transport: "car",
        travelTime: loc("5.5 to 6 hr drive", "5,5 đến 6 giờ lái xe"),
        description: loc("Overland with a stop at the Spean Praptos bridge.", "Đường bộ, dừng ở cầu Spean Praptos."),
      },
    ],
    inclusionsGrid: [
      {
        icon: "bed",
        category: loc("Accommodation", "Chỗ nghỉ"),
        summary: loc("Hotel (7 nights)", "Khách sạn (7 đêm)"),
        details: [
          loc("Hotels as specified in your quotation", "Khách sạn theo bảng báo giá của bạn"),
        ],
      },
      {
        icon: "car",
        category: loc("Transport", "Di chuyển"),
        summary: loc("Private vehicle", "Xe riêng"),
        details: [
          loc("Private air-conditioned vehicle with driver", "Xe riêng có máy lạnh kèm tài xế"),
          loc("Airport pick-up and drop-off", "Đón và tiễn sân bay"),
        ],
      },
      {
        icon: "users",
        category: loc("Team", "Đội ngũ"),
        summary: loc("Private guide, driver", "Hướng dẫn viên và tài xế riêng"),
        details: [
          loc("English-speaking guide", "Hướng dẫn viên tiếng Anh"),
          loc("Dedicated private driver", "Tài xế riêng đồng hành"),
        ],
      },
      {
        icon: "utensils",
        category: loc("Meals", "Bữa ăn"),
        summary: loc("7 breakfasts, 5 lunches", "7 bữa sáng, 5 bữa trưa"),
        details: [
          loc("Meals as marked on each day of the itinerary", "Các bữa ăn như ghi trong từng ngày của lịch trình"),
        ],
      },
      {
        icon: "camera",
        category: loc("Experiences", "Trải nghiệm"),
        summary: loc("Curated experiences", "Trải nghiệm được chọn lọc"),
        details: [
          loc("Cu Chi Tunnels and a Mekong Delta day", "Địa đạo Củ Chi và một ngày ở đồng bằng sông Cửu Long"),
          loc("Tonle Sap floating village and Angkor", "Làng nổi Biển Hồ và Angkor"),
          loc("Royal Palace and National Museum in Phnom Penh", "Hoàng cung và Bảo tàng Quốc gia ở Phnom Penh"),
        ],
      },
      {
        icon: "shield",
        category: loc("Services", "Dịch vụ hỗ trợ"),
        summary: loc("Entrance fees, support", "Vé tham quan, hỗ trợ"),
        details: [
          loc("Entrance fees for the sights listed", "Vé tham quan các điểm trong chương trình"),
          loc("Support from your trip designer", "Hỗ trợ từ người thiết kế hành trình của bạn"),
        ],
      },
    ],
    hotels: [
      {
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
          { city: loc("Ho Chi Minh City", "TP. Hồ Chí Minh"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Siem Reap", "Siem Reap"), hotel: loc("", ""), roomType: loc("", "") },
          { city: loc("Phnom Penh", "Phnom Penh"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
    ],
    hotelsNote: loc("Hotels and room types are confirmed by your trip designer with your quotation, based on your travel dates and availability.", "Khách sạn và loại phòng được người thiết kế hành trình xác nhận cùng báo giá, tùy theo ngày đi và tình trạng phòng."),
    faqs: [
      {
        question: loc("How do I reserve this tour?", "Làm sao để đặt tour này?"),
        answer: loc("Send an enquiry through our contact form with your preferred dates and number of travelers. A trip designer will follow up within 1-2 business days with a tailored quote.", "Gửi yêu cầu qua form liên hệ kèm ngày dự kiến và số lượng khách. Người thiết kế hành trình sẽ phản hồi trong 1-2 ngày làm việc kèm báo giá phù hợp với bạn."),
      },
      {
        question: loc("Can the itinerary be customized?", "Tôi có thể tùy chỉnh lịch trình không?"),
        answer: loc("Yes. Every tour we offer is private, and this itinerary is a starting point. Tell us what you would like to change, such as the pace, the hotels, the sights or the number of days, and we will adjust it.", "Được. Mọi tour của chúng tôi đều là tour riêng, và lịch trình này chỉ là điểm khởi đầu. Hãy cho chúng tôi biết bạn muốn đổi gì, như nhịp độ, khách sạn, điểm tham quan hoặc số ngày, chúng tôi sẽ điều chỉnh."),
      },
      {
        question: loc("Do I need visas for both countries?", "Tôi có cần visa cho cả hai nước không?"),
        answer: loc("Most visitors need a visa for Cambodia, and many nationalities need one for Vietnam, though some are exempt for short stays. Both countries offer e-visas for many passports. Rules change, so please check the official sites or your embassy, and your trip designer can help.", "Phần lớn du khách cần visa Campuchia, và nhiều quốc tịch cần visa Việt Nam, dù một số được miễn khi lưu trú ngắn. Cả hai nước đều có e-visa cho nhiều hộ chiếu. Quy định có thể thay đổi, nên hãy kiểm tra các trang chính thức hoặc đại sứ quán, và người thiết kế hành trình có thể hỗ trợ."),
      },
      {
        question: loc("How does payment and cancellation work?", "Thanh toán và hủy tour được tính ra sao?"),
        answer: loc("Payment and cancellation terms depend on the season, hotels and flights involved, and are set out clearly in your quotation before you confirm anything.", "Điều khoản thanh toán và hủy tour phụ thuộc vào mùa, khách sạn và chuyến bay liên quan, và được ghi rõ trong bảng báo giá trước khi bạn xác nhận."),
      },
      {
        question: loc("Are the flight and border crossing included?", "Vé bay và thủ tục qua biên giới có bao gồm không?"),
        answer: loc("The flight to Siem Reap is not included, so you can choose the schedule and fare that suit you. Your guides meet you at each airport, and your trip designer can help with visas and entry forms for both countries.", "Vé bay đến Siem Reap chưa bao gồm, để bạn chọn giờ bay và hạng vé phù hợp. Hướng dẫn viên đón bạn tại mỗi sân bay, và người thiết kế hành trình có thể hỗ trợ visa và tờ khai nhập cảnh cho cả hai nước."),
      },
    ],
  },
];

export function getTourBySlug(slug: string) {
  return tours.find((t) => t.slug === slug);
}
