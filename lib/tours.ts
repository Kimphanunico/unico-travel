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
];

export function getTourBySlug(slug: string) {
  return tours.find((t) => t.slug === slug);
}
