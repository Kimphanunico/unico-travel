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
    slug: "japan-cherry-blossom-journey",
    title: loc("Japan Cherry Blossom Journey", "Hành Trình Hoa Anh Đào Nhật Bản"),
    location: loc("Tokyo, Kyoto & Hakone, Japan", "Tokyo, Kyoto & Hakone, Nhật Bản"),
    category: loc("Cultural", "Văn hóa"),
    country: "japan",
    serviceType: "luxury",
    duration: loc("10 days / 9 nights", "10 ngày / 9 đêm"),
    days: 10,
    price: "$3,250",
    groupSize: loc("6 - 10 travelers", "6 - 10 khách"),
    gradient: "gradient-sunset",
    summary: loc(
      "Temples, tea ceremonies, and blossom-lined streets timed to Japan's most photogenic season.",
      "Đền chùa, trà đạo và những con phố hoa anh đào nở rộ đúng mùa đẹp nhất của Nhật Bản."
    ),
    description: [
      loc(
        "This spring itinerary follows the bloom from Tokyo's parks to Kyoto's temple gardens, with a soak in Hakone's hot springs along the way.",
        "Hành trình mùa xuân này theo dấu hoa nở từ các công viên Tokyo đến những khu vườn đền chùa Kyoto, dừng chân ngâm mình tại suối nước nóng Hakone."
      ),
      loc(
        "Small-group access to a traditional tea ceremony and a private ryokan stay make this a trip of quiet, considered moments.",
        "Nhóm nhỏ được tham gia một buổi trà đạo truyền thống và nghỉ đêm riêng tư tại ryokan, mang đến một hành trình đầy những khoảnh khắc lắng đọng, tinh tế."
      ),
    ],
    highlights: [
      loc("Private tea ceremony in Kyoto", "Trà đạo riêng tại Kyoto"),
      loc("Ryokan stay with onsen access", "Nghỉ tại ryokan có suối nước nóng onsen"),
      loc("Shinkansen bullet train experience", "Trải nghiệm tàu cao tốc Shinkansen"),
      loc("Blossom viewing at Maruyama Park", "Ngắm hoa anh đào tại công viên Maruyama"),
    ],
    itinerary: [
      { day: loc("Day 1-3", "Ngày 1-3"), title: loc("Tokyo", "Tokyo"), description: loc("Shibuya, Asakusa, Meiji Shrine, sushi-making class.", "Shibuya, Asakusa, đền Meiji, lớp học làm sushi.") },
      { day: loc("Day 4-5", "Ngày 4-5"), title: loc("Hakone", "Hakone"), description: loc("Mt. Fuji views, ryokan stay, hot spring bathing.", "Ngắm núi Phú Sĩ, nghỉ tại ryokan, tắm suối nước nóng.") },
      { day: loc("Day 6-9", "Ngày 6-9"), title: loc("Kyoto", "Kyoto"), description: loc("Fushimi Inari, Arashiyama bamboo grove, tea ceremony.", "Đền Fushimi Inari, rừng tre Arashiyama, trà đạo.") },
      { day: loc("Day 10", "Ngày 10"), title: loc("Departure", "Khởi hành"), description: loc("Transfer to Osaka for international flights.", "Di chuyển đến Osaka để bay quốc tế.") },
    ],
    includes: [
      loc("Accommodation", "Chỗ nghỉ"),
      loc("Daily breakfast", "Ăn sáng hàng ngày"),
      loc("Rail passes", "Vé tàu"),
      loc("Local guide", "Hướng dẫn viên địa phương"),
      loc("Tea ceremony", "Trà đạo"),
    ],
    excludes: [
      loc("International flights", "Vé máy bay quốc tế"),
      loc("Travel insurance", "Bảo hiểm du lịch"),
      loc("Some dinners", "Một số bữa tối"),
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
    title: loc("Luxury Halong Bay 1 Day Tour", "Du Thuyền Sang Trọng Vịnh Hạ Long 1 Ngày"),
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
        title: loc("Board the cruise and lunch on the bay", "Lên tàu và ăn trưa trên vịnh"),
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
  },
  {
    slug: "private-perfume-pagoda-1-day",
    title: loc("Private Perfume Pagoda 1 Day Tour", "Chùa Hương 1 Ngày - Tour Riêng"),
    location: loc("Hanoi, Vietnam", "Hà Nội, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "private-bai-dinh-trang-an-full-day",
    title: loc("Private Bai Dinh Pagoda and Trang An Full-Day", "Bái Đính và Tràng An Trọn Ngày - Tour Riêng"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "private-hoa-lu-tam-coc-full-day",
    title: loc("Private Hoa Lu - Tam Coc Full-Day", "Hoa Lư - Tam Cốc Trọn Ngày - Tour Riêng"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "private-hanoi-city-tour-full-day",
    title: loc("Private Hanoi City Tour Full-Day", "Tham Quan Hà Nội Trọn Ngày - Tour Riêng"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "hanoi-private-motorbike-tour",
    title: loc("Hanoi Private Motorbike Tour", "Tour Xe Máy Riêng Tại Hà Nội"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "bana-hills-tour",
    title: loc("Ba Na Hills Tour", "Tour Bà Nà Hills"),
    location: loc("Da Nang, Vietnam", "Đà Nẵng, Việt Nam"),
    category: loc("Family", "Gia đình"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "danang-city-tour",
    title: loc("Da Nang City Tour", "Tham Quan Thành Phố Đà Nẵng"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "hoi-an-ancient-town-full-day",
    title: loc("Hoi An Ancient Town Full-Day", "Phố Cổ Hội An Trọn Ngày"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "hoi-an-cycling-tour",
    title: loc("Hoi An Cycling Tour", "Tour Đạp Xe Hội An"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "hoi-an-cooking-class-half-day",
    title: loc("Hoi An Cooking Class (Half Day)", "Lớp Học Nấu Ăn Hội An (Nửa Ngày)"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "mekong-delta-1-day-tour",
    title: loc("Mekong Delta 1 Day Tour", "Đồng Bằng Sông Cửu Long 1 Ngày"),
    location: loc("Mekong Delta, Vietnam", "Đồng Bằng Sông Cửu Long, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private or shared group", "Nhóm riêng hoặc ghép đoàn"),
    gradient: "gradient-snow",
    tourType: loc("Private or group tour", "Tour riêng hoặc tour ghép đoàn"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "ho-chi-minh-city-tour-1-day",
    title: loc("Ho Chi Minh City Tour (1 Day)", "Tham Quan Thành Phố Hồ Chí Minh 1 Ngày"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "ho-chi-minh-cu-chi-tunnels-full-day",
    title: loc("Ho Chi Minh City and Cu Chi Tunnels Full-Day", "TP. Hồ Chí Minh và Địa Đạo Củ Chi Trọn Ngày"),
    location: loc("Ho Chi Minh City, Vietnam", "TP. Hồ Chí Minh, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-forest",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "cao-dai-temple-cu-chi-tunnels-day-tour",
    title: loc("Cao Dai Temple and Cu Chi Tunnels Day Tour", "Tòa Thánh Cao Đài và Địa Đạo Củ Chi"),
    location: loc("Tay Ninh, Vietnam", "Tây Ninh, Việt Nam"),
    category: loc("Cultural", "Văn hóa"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sand",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "can-gio-ecological-full-day-tour",
    title: loc("Can Gio Ecological Full-Day Tour", "Rừng Ngập Mặn Cần Giờ Trọn Ngày"),
    location: loc("Can Gio, Vietnam", "Cần Giờ, Việt Nam"),
    category: loc("Nature", "Thiên nhiên"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-sunset",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "ho-chi-minh-motorbike-tour",
    title: loc("Ho Chi Minh City Motorbike Tour", "Tour Xe Máy TP. Hồ Chí Minh"),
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
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "nha-trang-cruise-sic-tour",
    title: loc("Discover Nha Trang with Cruise", "Khám Phá Nha Trang Bằng Du Thuyền"),
    location: loc("Nha Trang, Vietnam", "Nha Trang, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Small shared group", "Nhóm nhỏ ghép đoàn"),
    gradient: "gradient-snow",
    tourType: loc("SIC tour", "Tour ghép đoàn (SIC)"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
  },
  {
    slug: "nha-trang-island-private-tailored-tour",
    title: loc("Nha Trang Island Private and Tailored Tour", "Đảo Nha Trang - Tour Riêng Thiết Kế Theo Yêu Cầu"),
    location: loc("Nha Trang, Vietnam", "Nha Trang, Việt Nam"),
    category: loc("Coastal", "Ven biển"),
    country: "vietnam",
    serviceType: "tailor-made",
    duration: loc("1 Day", "1 Ngày"),
    days: 1,
    price: "Contact Us",
    groupSize: loc("Private group", "Nhóm riêng"),
    gradient: "gradient-ocean",
    tourType: loc("Private and tailored tour", "Riêng tư và thiết kế theo yêu cầu"),
    summary: loc(
      "Full itinerary details are being finalized -- enquire and our team will share the complete plan.",
      "Chi tiết chương trình đang được hoàn thiện - liên hệ để được đội ngũ tư vấn gửi lịch trình đầy đủ."
    ),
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
    summary: loc("A night on the water: kayak into a quiet cove, watch the sunset from the top deck and wake to sunrise over the limestone islands.", "Một đêm trên vịnh: chèo kayak vào vùng nước yên tĩnh, ngắm hoàng hôn trên boong và thức dậy cùng bình minh giữa những đảo đá vôi."),
    description: [
      loc("Ha Long Bay is at its best when the day-trippers have gone. This overnight cruise gives you the quiet hours: sunset on deck, dinner under the stars and a calm morning among the islands.", "Vịnh Hạ Long đẹp nhất khi khách đi trong ngày đã rời đi. Chuyến du thuyền qua đêm mang đến những giờ yên tĩnh: hoàng hôn trên boong, bữa tối dưới trời sao và buổi sáng thanh bình giữa các đảo đá."),
      loc("Everything is arranged for you, from the hotel pick-up in Hanoi to the return transfer, so you can simply enjoy the bay.", "Mọi thứ đều được sắp xếp, từ xe đón tại khách sạn ở Hà Nội đến xe đưa về, để bạn chỉ việc tận hưởng vịnh."),
    ],
    highlights: [
      loc("Overnight on a Ha Long Bay cruise", "Nghỉ đêm trên du thuyền Vịnh Hạ Long"),
      loc("Kayaking into a quiet cove", "Chèo kayak vào vùng nước yên tĩnh"),
      loc("Surprise Cave visit", "Tham quan hang Sửng Sốt"),
      loc("Sunset on the top deck and optional sunrise tai chi", "Ngắm hoàng hôn trên boong và tập thái cực quyền lúc bình minh (tùy chọn)"),
    ],
    itinerary: [
      {
        day: loc("Day 1", "Ngày 1"),
        title: loc("Hanoi – Ha Long Bay (Lunch, Dinner)", "Hà Nội – Vịnh Hạ Long (Bữa trưa, Bữa tối)"),
        description: loc("Welcome aboard! Your guide and driver pick you up at your Old Quarter hotel at 08:00 and drive to Tuan Chau Harbor (about 3.5 hours, with a short rest stop). Check in around 12:00, enjoy a welcome drink and the safety briefing, and settle into your cabin as the boat leaves the pier. Lunch is served while you cruise among the limestone islands. In the afternoon, visit Surprise Cave and paddle a kayak into a quiet cove (weather permitting). Watch the sunset from the top deck, join the cooking demonstration, then have dinner on board. Overnight on the cruise.", "Welcome aboard! Your guide and driver pick you up at your Old Quarter hotel at 08:00 and drive to Tuan Chau Harbor (about 3.5 hours, with a short rest stop). Check in around 12:00, enjoy a welcome drink and the safety briefing, and settle into your cabin as the boat leaves the pier. Lunch is served while you cruise among the limestone islands. In the afternoon, visit Surprise Cave and paddle a kayak into a quiet cove (weather permitting). Watch the sunset from the top deck, join the cooking demonstration, then have dinner on board. Overnight on the cruise."),
        activityLine: loc("Overnight: On the cruise", "Nghỉ đêm: Trên du thuyền"),
      },
      {
        day: loc("Day 2", "Ngày 2"),
        title: loc("Ha Long Bay – Hanoi (Breakfast, Brunch)", "Vịnh Hạ Long – Hà Nội (Bữa sáng, Brunch)"),
        description: loc("Join the optional tai chi session on the sundeck at sunrise, then have breakfast as the boat passes the floating villages. Check out around 09:30 and enjoy brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive at your hotel in the Old Quarter around 16:00, or continue to Noi Bai Airport if your flight is later. End of services.", "Join the optional tai chi session on the sundeck at sunrise, then have breakfast as the boat passes the floating villages. Check out around 09:30 and enjoy brunch on the way back to the harbor. Disembark around 11:30-12:00 and drive to Hanoi (about 3.5 hours). You arrive at your hotel in the Old Quarter around 16:00, or continue to Noi Bai Airport if your flight is later. End of services."),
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
        summary: loc("Cruise cabin (1 night)", "Cabin du thuyền (1 đêm)"),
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
        tierLabel: loc("Superior Category / 4-star Hotel", "Hạng tiêu chuẩn cao / Khách sạn 4 sao"),
        hotels: [
          { city: loc("Ha Long Bay", "Vịnh Hạ Long"), hotel: loc("", ""), roomType: loc("", "") },
        ],
      },
      {
        tierLabel: loc("Deluxe Category / 5-star Hotel", "Hạng sang / Khách sạn 5 sao"),
        hotels: [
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
    title: loc("Saigon & Mekong", "Sài Gòn & Miền Tây"),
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
];

export function getTourBySlug(slug: string) {
  return tours.find((t) => t.slug === slug);
}
