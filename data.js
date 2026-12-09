// Portfolio data for contemporary Vietnamese visual artist Iris Sa (Phượng Nguyễn)
// Images use the 5 provided photographs + clean borderless crops for gallery demo display.

const SITE_DATA = {
  artist: {
    name: "Iris Sa",
    fullName: "Phượng Nguyễn",
    birthYear: 1998,
    city: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" }
  },

  ui: {
    vi: {
      nav: {
        home: "Trang chủ",
        about: "Giới thiệu",
        featured: "Tác phẩm",
        collections: "Bộ sưu tập",
        library: "Thư viện",
        exhibitions: "Triển lãm",
        contact: "Liên hệ"
      },
      home: {
        aboutLabel: "GIỚI THIỆU",
        aboutLead:
          "Iris Sa (Phượng Nguyễn, sinh năm 1998 tại Hà Nội) là nghệ sĩ thị giác đương đại. Rẽ hướng sang nghệ thuật từ cuối năm 2022, thực hành hội họa và gốm của cô nằm ở giao điểm giữa hiện thực huyền ảo, thế giới giấc mơ và những hình dung mang tính vũ trụ học.",
        readMore: "XEM THÊM",
        featuredLabel: "TÁC PHẨM TIÊU BIỂU",
        viewAll: "Xem tất cả",
        newsroomLabel: "TIN TỨC & BÀI VIẾT",
        viewAllArticlesPrefix: "Xem toàn bộ bài viết",
        here: "tại đây",
        announcementsLabel: "TRIỂN LÃM & SỰ KIỆN",
        announcementType: "Triển lãm cá nhân đầu tay",
        announcementTitle: "Nơi bóng tối thở",
        announcementSub: "Where Shadows Breathe · Giám tuyển: Đỗ Tường Linh",
        announcementVenue: "Mơ Art Space · Tầng B3, 136 Hàng Trống, Hoàn Kiếm, Hà Nội",
        announcementDate: "04/10 – 15/11/2026",
        announcementCta: "CHI TIẾT TRIỂN LÃM",
        galleryView1: "Không gian I",
        galleryView2: "Không gian II",
        galleryView3: "ART021 Thượng Hải"
      },
      about: {
        label: "TIỂU SỬ NGHỆ SĨ",
        title: "Iris Sa (Phượng Nguyễn)",
        subtitle: "Sinh năm 1998 · Sống và làm việc tại Hà Nội, Việt Nam",
        bioParagraphs: [
          "Iris Sa (tên thật là Phượng Nguyễn, sinh năm 1998) là nữ nghệ sĩ thị giác đương đại hiện sinh sống và sáng tác tại Hà Nội. Từng theo học ngành thời trang trước khi chính thức rẽ hướng sang thực hành nghệ thuật thị giác vào cuối năm 2022, cô nhanh chóng định hình một ngôn ngữ tạo hình riêng biệt, đậm chất thơ và giàu nội lực dù không đi qua lối mòn đào tạo hàn lâm truyền thống.",
          "Thực hành của Iris Sa trải rộng từ tranh sơn dầu khổ lớn đến các tác phẩm gốm vẽ tay và sắp đặt không gian. Tác phẩm của cô mở ra một cõi chập chờn giờ chạng vạng — nơi hiện thực huyền ảo giao thoa với những giấc mơ và trí tưởng tượng vũ trụ học. Qua hình ảnh người phụ nữ, loài chim nước (cò, thiên nga, vịt), lá sen và những sinh thể lai mang mặt nạ cáo hay đôi cánh, cô kiến tạo một thứ thần thoại cá nhân để khảo sát bản thể, ký ức, thân phận nữ giới và sợi dây liên kết sâu thẳm giữa con người với tự nhiên.",
          "Thế giới tạo hình của cô thường xuyên đối thoại với văn chương viết về điều kiện tồn tại và thân xác nữ giới — gợi nhắc tinh thần của tiểu thuyết “I Who Have Never Known Men” (Jacqueline Harpman) hay “My Dreadful Body” (Egana Djabbarova). Bằng lớp màu lam trầm, tím sương và ánh sáng phát lộ từ bóng tối, mỗi bức họa và bình gốm của Iris Sa như một thực thể sống biết thở trong tĩnh lặng."
        ],
        curatorialLabel: "GÓC NHÌN GIÁM TUYỂN",
        curatorialHeading: "Về thế giới của Iris Sa",
        curatorialQuote:
          "“Trong tranh và gốm của Iris Sa, bóng tối không phải là khoảng trống của nỗi sợ, mà là một sinh cảnh màu mỡ nơi ký ức, bản năng và những sinh thể mộng du cùng cất tiếng thở. Cô dẫn người xem bước qua lằn ranh mong manh giữa thực tại và huyền thoại.”",
        curatorialAuthor: "— Trích ghi chú giám tuyển cho triển lãm “Nơi bóng tối thở” (Where Shadows Breathe)",
        soloTitle: "Triển lãm cá nhân",
        groupTitle: "Triển lãm nhóm & Hội chợ nghệ thuật",
        downloadCv: "Xem / Tải CV nghệ sĩ (PDF)"
      },
      featured: {
        label: "TÁC PHẨM TIÊU BIỂU",
        intro: "Tuyển tập hội họa khổ lớn, tác phẩm gốm vẽ tay và không gian sắp đặt của Iris Sa (2024–2026). Nhấn vào từng tác phẩm để xem kích thước đầy đủ.",
        filters: {
          all: "Tất cả",
          painting: "Hội họa",
          ceramic: "Gốm & Điêu khắc",
          installation: "Sắp đặt & Triển lãm"
        }
      },
      collections: {
        label: "BỘ SƯU TẬP",
        intro: "Các chuỗi sáng tác theo chủ đề và triển lãm của Iris Sa. Chọn một bộ sưu tập để khám phá không gian trưng bày chi tiết.",
        backToCollections: "QUAY LẠI BỘ SƯU TẬP",
        worksCount: "tác phẩm"
      },
      library: {
        label: "THƯ VIỆN & BÁO CHÍ",
        newsroom: "BÀI VIẾT & PHÊ BÌNH",
        pressLinksTitle: "BÁO CHÍ & TƯ LIỆU NỔI BẬT",
        readMore: "ĐỌC BÀI VIẾT",
        viewSource: "XEM THÔNG TIN"
      },
      exhibitions: {
        label: "TRIỂN LÃM & HỘI CHỢ NGHỆ THUẬT",
        intro: "Hành trình trưng bày của Iris Sa tại các không gian nghệ thuật đương đại trong nước và hội chợ quốc tế.",
        curatorLabel: "Giám tuyển",
        venueLabel: "Địa điểm",
        dateLabel: "Thời gian",
        inquireCta: "LIÊN HỆ VỀ TÁC PHẨM TRƯNG BÀY"
      },
      contact: {
        label: "LIÊN HỆ",
        heading: "Kết nối với studio của Iris Sa",
        intro: "Mọi yêu cầu về sưu tầm tác phẩm, mời triển lãm, hợp tác giám tuyển hoặc phỏng vấn báo chí, vui lòng gửi lời nhắn qua biểu mẫu dưới đây.",
        firstName: "Tên",
        lastName: "Họ",
        email: "Email *",
        subject: "Chủ đề (Sưu tầm / Triển lãm / Báo chí)",
        message: "Nội dung lời nhắn",
        submit: "Gửi tin nhắn",
        successTitle: "Cảm ơn bạn đã liên hệ.",
        successText: "Tin nhắn của bạn đã được ghi nhận trên bản demo. Khi xuất bản chính thức, biểu mẫu này có thể kết nối trực tiếp tới email của nghệ sĩ (qua Formspree hoặc Web3Forms) hoàn toàn miễn phí.",
        sendAnother: "Gửi tin nhắn khác"
      },
      footer: {
        studioLabel: "Studio",
        studioAddress: "Hà Nội · Việt Nam",
        representation: "Thực hành hội họa & gốm đương đại",
        contactLabel: "Liên hệ & Mạng xã hội",
        inquiryLink: "Gửi yêu cầu sưu tầm / triển lãm",
        cvLabel: "Hồ sơ nghệ sĩ",
        downloadCv: "Xem / Tải CV nghệ sĩ",
        copyright: "©2026 Iris Sa (Phượng Nguyễn). Bảo lưu mọi quyền. Bản xem trước Portfolio."
      },
      modal: {
        printCv: "In / Lưu PDF",
        cvKicker: "HỒ SƠ NGHỆ SĨ · CURRICULUM VITAE"
      }
    },

    en: {
      nav: {
        home: "Home",
        about: "About",
        featured: "Featured Works",
        collections: "Collections",
        library: "Library",
        exhibitions: "Exhibitions",
        contact: "Contact"
      },
      home: {
        aboutLabel: "ABOUT",
        aboutLead:
          "Iris Sa (Phượng Nguyễn, b. 1998 in Hanoi) is a contemporary Vietnamese visual artist. Turning to painting and ceramics in late 2022, her practice inhabits the threshold between magical realism, dreamscapes, and cosmological imagination.",
        readMore: "READ MORE",
        featuredLabel: "FEATURED WORKS",
        viewAll: "View all",
        newsroomLabel: "NEWSROOM",
        viewAllArticlesPrefix: "View all articles",
        here: "here",
        announcementsLabel: "ANNOUNCEMENTS",
        announcementType: "Debut Solo Exhibition",
        announcementTitle: "Where Shadows Breathe",
        announcementSub: "Nơi bóng tối thở · Curated by Đỗ Tường Linh",
        announcementVenue: "Mơ Art Space · B3 Floor, 136 Hang Trong, Hoan Kiem, Hanoi",
        announcementDate: "Oct 4 – Nov 15, 2026",
        announcementCta: "EXHIBITION DETAILS",
        galleryView1: "Installation I",
        galleryView2: "Installation II",
        galleryView3: "ART021 Shanghai"
      },
      about: {
        label: "BIOGRAPHY",
        title: "Iris Sa (Phượng Nguyễn)",
        subtitle: "Born 1998 · Lives and works in Hanoi, Vietnam",
        bioParagraphs: [
          "Iris Sa (born Phượng Nguyễn, 1998) is a Hanoi-based contemporary visual artist. After studying fashion, she pivoted to visual art in late 2022, rapidly establishing an unmistakable painterly voice defined by poetic restraint, mythic atmosphere, and psychological depth.",
          "Working across large-scale oil paintings on canvas, hand-painted glazed ceramics, and spatial installations, Iris Sa builds twilight realms where magical realism merges with dreamscapes and alternative cosmologies. Populated by female figures, waterfowl, lotus leaves, and winged or fox-masked hybrid beings, her personal mythology investigates identity, memory, womanhood, and the porous bond between human bodies and the natural world.",
          "Her visual narratives converse with contemporary literature on female embodiment and existential solitude—echoing works such as Jacqueline Harpman’s “I Who Have Never Known Men” and Egana Djabbarova’s “My Dreadful Body”. Through luminous layers of nocturnal indigo, misty violet, and emerald teal, her canvases and ceramic vessels seem to breathe quietly within the dark."
        ],
        curatorialLabel: "CURATORIAL NOTE",
        curatorialHeading: "On the world of Iris Sa",
        curatorialQuote:
          "“In Iris Sa’s paintings and ceramics, darkness is never an empty void—it is a fertile habitat where memory, instinct, and dreamlike creatures quietly inhale. She invites viewers across the delicate frontier between lived reality and personal myth.”",
        curatorialAuthor: "— Exhibition note for “Where Shadows Breathe” (Nơi bóng tối thở)",
        soloTitle: "Solo Exhibitions",
        groupTitle: "Group Exhibitions & Art Fairs",
        downloadCv: "View / Print Artist CV (PDF)"
      },
      featured: {
        label: "FEATURED WORKS",
        intro: "Selected large-scale oil paintings, hand-painted ceramics, and exhibition installations by Iris Sa (2024–2026). Click any work to inspect full resolution.",
        filters: {
          all: "All Works",
          painting: "Paintings",
          ceramic: "Ceramics",
          installation: "Installations"
        }
      },
      collections: {
        label: "COLLECTIONS",
        intro: "Thematic painting series, ceramic editions, and exhibition archives by Iris Sa. Select a series to enter its dedicated viewing room.",
        backToCollections: "BACK TO COLLECTIONS",
        worksCount: "works"
      },
      library: {
        label: "LIBRARY & PRESS",
        newsroom: "NEWSROOM",
        pressLinksTitle: "SELECTED PRESS & PUBLICATIONS",
        readMore: "READ MORE",
        viewSource: "VIEW MORE"
      },
      exhibitions: {
        label: "EXHIBITIONS & ART FAIRS",
        intro: "Selected solo presentations, multi-venue curatorial projects, and international art fair showcases.",
        curatorLabel: "Curator",
        venueLabel: "Venue",
        dateLabel: "Dates",
        inquireCta: "INQUIRE ABOUT EXHIBITED WORKS"
      },
      contact: {
        label: "CONTACT",
        heading: "Studio & Collector Inquiries",
        intro: "For artwork availability, exhibition proposals, curatorial inquiries, or press requests, please write using the form below.",
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email *",
        subject: "Subject (Acquisition / Exhibition / Press)",
        message: "Write a message",
        submit: "Submit",
        successTitle: "Thank you for your message.",
        successText: "Your inquiry has been recorded in this demo preview. When published live, this form can forward directly to the artist’s email for free via Formspree or Web3Forms.",
        sendAnother: "Send another message"
      },
      footer: {
        studioLabel: "Studio",
        studioAddress: "Hanoi · Vietnam",
        representation: "Contemporary Painting & Ceramics",
        contactLabel: "Email & Social",
        inquiryLink: "Collector & Exhibition Inquiries",
        cvLabel: "Curriculum Vitae",
        downloadCv: "View / Download Artist CV",
        copyright: "©2026 Iris Sa (Phượng Nguyễn). All rights reserved. Demo Portfolio."
      },
      modal: {
        printCv: "Print / Save PDF",
        cvKicker: "ARTIST DOSSIER · CURRICULUM VITAE"
      }
    }
  },

  heroSlides: [
    {
      image: "assets/images/installation-triptych.jpg",
      alt: "Where Shadows Breathe — Triptych and Ceramic Installation View, Mơ Art Space",
      quote: {
        vi: "Trong khoảng chập chờn giữa thực và mơ,\nbóng tối bắt đầu thở.",
        en: "In the twilight between the real and the dreamed,\nshadows begin to breathe."
      },
      caption: {
        vi: "Triển lãm cá nhân “Nơi bóng tối thở” — Mơ Art Space, Hà Nội",
        en: "Solo Exhibition “Where Shadows Breathe” — Mơ Art Space, Hanoi"
      }
    },
    {
      image: "assets/images/installation-nocturne.jpg",
      alt: "Nocturnal Painting and Painted Ceramic Vessels Installation View",
      quote: {
        vi: "Mỗi hình hài là một ký ức đang hóa thân\ngiữa dòng chảy của tự nhiên và huyền thoại.",
        en: "Every figure is a memory in metamorphosis\nbetween nature and personal myth."
      },
      caption: {
        vi: "Hội họa & Sắp đặt gốm vẽ tay — Iris Sa",
        en: "Oil Painting & Hand-Painted Ceramics Installation — Iris Sa"
      }
    },
    {
      image: "assets/images/exhibition-art021.jpg",
      alt: "ART021 Shanghai Contemporary Art Fair Exhibition View",
      quote: {
        vi: "Thế giới chạng vạng nơi những giấc mơ\nđối thoại cùng thân phận và vũ trụ.",
        en: "A dusk horizon where inner dreams\nconverse with embodiment and cosmos."
      },
      caption: {
        vi: "Không gian trưng bày tại ART021 Shanghai Contemporary Art Fair",
        en: "Exhibition View at ART021 Shanghai Contemporary Art Fair"
      }
    }
  ],

  // 10 curated entries for 5x2 Homepage Featured Grid & 3-column Featured Works page
  // Thoughtfully uses the 5 uploaded photographs + clean detail crops for a cohesive gallery demo.
  artworks: [
    {
      id: "where-shadows-breathe-triptych",
      image: "assets/images/painting-triptych-waves.jpg",
      fullImage: "assets/images/installation-triptych.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      title: { vi: "Nơi bóng tối thở (Bộ ba)", en: "Where Shadows Breathe (Triptych)" },
      medium: { vi: "Sơn dầu trên toan (3 tấm)", en: "Oil on canvas (Triptych)" },
      dimensions: "180 × 420 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm trung tâm tại triển lãm cá nhân “Nơi bóng tối thở”, Mơ Art Space, Hà Nội.",
        en: "Centerpiece triptych from the debut solo exhibition “Where Shadows Breathe” at Mơ Art Space, Hanoi."
      }
    },
    {
      id: "winged-offering",
      image: "assets/images/painting-winged-offering.jpg",
      fullImage: "assets/images/painting-winged-offering.jpg",
      category: "painting",
      collection: "nocturnal-lotus",
      title: { vi: "Lời dâng dưới trăng khuyết", en: "Offering Beneath the Crescent" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "140 × 110 cm",
      year: "2025",
      note: {
        vi: "Sinh thể có cánh mang mặt nạ cáo trao đóa sen trắng phát sáng trong không gian huyền ảo về tình mẫu tử và sự chở che.",
        en: "A winged fox-masked being offers a luminous white lotus in a nocturnal allegory of tenderness and shelter."
      }
    },
    {
      id: "lotus-pond-nocturne",
      image: "assets/images/painting-lotus-pond.jpg",
      fullImage: "assets/images/painting-lotus-pond.jpg",
      category: "painting",
      collection: "nocturnal-lotus",
      title: { vi: "Đầm sen giờ chạng vạng", en: "Twilight Lotus Sanctuary" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "130 × 170 cm",
      year: "2025",
      note: {
        vi: "Trưng bày tại ART021 Shanghai Contemporary Art Fair; đối thoại giữa hình thể nữ, cò trắng và sinh thể ánh sáng.",
        en: "Exhibited at ART021 Shanghai Contemporary Art Fair; a nocturnal dialogue between female figures, cranes, and bioluminescent forms."
      }
    },
    {
      id: "ceramics-serpentine",
      image: "assets/images/ceramics-installation.jpg",
      fullImage: "assets/images/ceramics-installation.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      title: { vi: "Dòng chảy của năm chiếc bình", en: "River of Five Vessels" },
      medium: { vi: "Gốm vẽ men thủ công & bục sắp đặt", en: "Hand-painted glazed ceramics & plinth" },
      dimensions: "Kích thước biến thiên / Dimensions variable",
      year: "2026",
      note: {
        vi: "Chuỗi 5 bình gốm vẽ tay uốn lượn theo đường cong sàn triển lãm, tiếp nối câu chuyện huyền ảo từ tranh ra không gian ba chiều.",
        en: "Five hand-painted glazed ceramic vessels arranged along a serpentine floor plinth, extending painterly myths into three-dimensional space."
      }
    },
    {
      id: "fox-mask-shore",
      image: "assets/images/painting-fox-reclining.jpg",
      fullImage: "assets/images/installation-nocturne.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      title: { vi: "Giấc nghỉ bên bờ núi lam", en: "Reclining by the Indigo Ridge" },
      medium: { vi: "Sơn dầu trên toan, khung bạc", en: "Oil on canvas, custom silver frame" },
      dimensions: "110 × 150 cm",
      year: "2026",
      note: {
        vi: "Nhân vật mang mặt nạ cáo nghỉ ngơi bên hồ núi chạng vạng giữa muôn hoa tím và cánh chim lam.",
        en: "A fox-masked figure resting against twilight mountains amidst violet flora and a hovering bird."
      }
    },
    {
      id: "egg-vessel-iridescent",
      image: "assets/images/ceramic-egg-vessel.jpg",
      fullImage: "assets/images/ceramic-egg-vessel.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      title: { vi: "Quả trứng bình minh", en: "Vessel of Dawn (Egg Form)" },
      medium: { vi: "Gốm men màu thủ công", en: "Hand-painted glazed ceramic" },
      dimensions: "48 × 32 × 32 cm",
      year: "2025",
      note: {
        vi: "Tác phẩm gốm dáng trứng chuyển sắc từ đỏ thẫm, tím sương đến xanh ngọc, từng trưng bày tại ART021 Thượng Hải và Mơ Art Space.",
        en: "Ovoid ceramic sculpture transitioning from crimson base through misty lavender to celadon crown, shown at ART021 Shanghai and Mơ Art Space."
      }
    },
    {
      id: "moon-voyage",
      image: "assets/images/painting-moon-voyage.jpg",
      fullImage: "assets/images/painting-moon-voyage.jpg",
      category: "painting",
      collection: "cosmic-tides",
      title: { vi: "Chuyến du hành trên vầng trăng", en: "Crescent Moon Voyage" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "50 × 60 cm",
      year: "2025",
      note: {
        vi: "Những lữ khách mộng du lướt qua thung lũng tím trên cỗ xe hình vầng trăng khuyết.",
        en: "Dream travelers gliding across twilight hills atop a wheeled crescent moon."
      }
    },
    {
      id: "installation-view-mo-1",
      image: "assets/images/installation-triptych.jpg",
      fullImage: "assets/images/installation-triptych.jpg",
      category: "installation",
      collection: "where-shadows-breathe",
      title: { vi: "Không gian triển lãm “Nơi bóng tối thở” I", en: "“Where Shadows Breathe” Installation View I" },
      medium: { vi: "Sắp đặt hội họa & gốm tại Mơ Art Space", en: "Painting & ceramic spatial installation, Mơ Art Space" },
      dimensions: "Site-specific installation",
      year: "2026",
      note: {
        vi: "Ánh sáng tập trung làm nổi bật đối thoại thị giác giữa bộ tranh ba tấm treo cao và dòng bình gốm dưới sàn.",
        en: "Focused gallery lighting highlighting the dialogue between the suspended triptych and the serpentine ceramic floor ensemble."
      }
    },
    {
      id: "installation-view-mo-2",
      image: "assets/images/installation-nocturne.jpg",
      fullImage: "assets/images/installation-nocturne.jpg",
      category: "installation",
      collection: "where-shadows-breathe",
      title: { vi: "Không gian triển lãm “Nơi bóng tối thở” II", en: "“Where Shadows Breathe” Installation View II" },
      medium: { vi: "Sắp đặt hội họa & gốm tại Mơ Art Space", en: "Painting & ceramic spatial installation, Mơ Art Space" },
      dimensions: "Site-specific installation",
      year: "2026",
      note: {
        vi: "Góc nhìn cận cảnh năm tác phẩm gốm vẽ tay trong tương quan với bức tranh tường mang sắc lam tím.",
        en: "Intimate gallery perspective pairing the five hand-painted ceramic vessels with the illuminated nocturnal canvas."
      }
    },
    {
      id: "art021-shanghai-view",
      image: "assets/images/exhibition-art021.jpg",
      fullImage: "assets/images/exhibition-art021.jpg",
      category: "installation",
      collection: "art021-showcase",
      title: { vi: "Không gian trưng bày ART021 Thượng Hải", en: "ART021 Shanghai Presentation View" },
      medium: { vi: "Hội họa sơn dầu & gốm trên bục trắng", en: "Oil paintings & ceramic sculpture on plinth" },
      dimensions: "Booth presentation",
      year: "2025",
      note: {
        vi: "Trưng bày kết hợp tranh khổ lớn “Đầm sen giờ chạng vạng”, gốm dáng trứng và tranh “Chuyến du hành trên vầng trăng” tại ART021 Thượng Hải.",
        en: "Curated presentation bringing together “Twilight Lotus Sanctuary”, the ovoid ceramic vessel, and “Crescent Moon Voyage” at ART021 Shanghai."
      }
    }
  ],

  collections: [
    {
      slug: "where-shadows-breathe",
      cover: "assets/images/installation-triptych.jpg",
      year: "2026",
      title: { vi: "Nơi bóng tối thở", en: "Where Shadows Breathe" },
      subtitle: { vi: "Triển lãm cá nhân · Mơ Art Space", en: "Solo Exhibition · Mơ Art Space" },
      description: {
        vi: "Chuỗi tác phẩm hội họa khổ lớn và sắp đặt gốm từ triển lãm cá nhân đầu tay của Iris Sa do Đỗ Tường Linh giám tuyển. Không gian bóng tối được tiết chế ánh sáng để từng đường nét, sắc lam tím và lớp men gốm khẽ lên tiếng.",
        en: "Large-scale canvases and spatial ceramic installations from Iris Sa’s debut solo exhibition curated by Đỗ Tường Linh. Dimmed architectural lighting lets indigo pigments and glazed surfaces resonate in stillness."
      },
      artworkIds: [
        "installation-view-mo-1",
        "where-shadows-breathe-triptych",
        "installation-view-mo-2",
        "fox-mask-shore",
        "ceramics-serpentine"
      ]
    },
    {
      slug: "nocturnal-lotus",
      cover: "assets/images/painting-winged-offering.jpg",
      year: "2024–2026",
      title: { vi: "Đầm sen & Sinh thể lai", en: "Nocturnal Lotus & Hybrids" },
      subtitle: { vi: "Sơn dầu trên toan", en: "Oil on Canvas Series" },
      description: {
        vi: "Những câu chuyện ngụ ngôn hiện đại về thân phận nữ giới, tình mẫu tử và mối giao cảm giữa con người với loài vật. Hình tượng mặt nạ cáo, đôi cánh trắng và đầm sen đêm trở thành ngôn ngữ biểu tượng xuyên suốt của Iris Sa.",
        en: "Modern fables of womanhood, tenderness, and interspecies kinship. Fox masks, luminous wings, cranes, and midnight lotus ponds form Iris Sa’s recurring symbolic lexicon."
      },
      artworkIds: [
        "winged-offering",
        "lotus-pond-nocturne",
        "fox-mask-shore"
      ]
    },
    {
      slug: "painted-ceramics",
      cover: "assets/images/ceramics-installation.jpg",
      year: "2025–2026",
      title: { vi: "Gốm vẽ tay", en: "Painted Ceramics" },
      subtitle: { vi: "Điêu khắc & Bình gốm men màu", en: "Glazed Ceramic Vessels" },
      description: {
        vi: "Bên cạnh mặt phẳng toan, Iris Sa chuyển dịch các hình tượng mộng mị lên bề mặt cong của bình gốm. Mỗi chiếc bình mang một dáng hình hữu cơ khác nhau — từ dáng trứng bình minh đến bình cổ cao — tạo nên một hệ sinh thái điêu khắc giàu chất hội họa.",
        en: "Extending her painterly universe beyond flat canvas, Iris Sa renders dreamlike motifs onto organic ceramic silhouettes—from iridescent ovoids to tall necked vessels—forming sculptural companions to her paintings."
      },
      artworkIds: [
        "ceramics-serpentine",
        "egg-vessel-iridescent",
        "installation-view-mo-2"
      ]
    },
    {
      slug: "art021-showcase",
      cover: "assets/images/exhibition-art021.jpg",
      year: "2025",
      title: { vi: "ART021 Thượng Hải", en: "ART021 Shanghai" },
      subtitle: { vi: "Hội chợ Nghệ thuật Đương đại", en: "Contemporary Art Fair Showcase" },
      description: {
        vi: "Không gian trưng bày đối thoại giữa hội họa và gốm của Iris Sa trên nền tường trắng tinh giản tại Hội chợ Nghệ thuật Đương đại ART021 Thượng Hải.",
        en: "A crisp white-cube dialogue between Iris Sa’s canvases and ceramic sculpture presented at ART021 Shanghai Contemporary Art Fair."
      },
      artworkIds: [
        "art021-shanghai-view",
        "lotus-pond-nocturne",
        "egg-vessel-iridescent",
        "moon-voyage"
      ]
    },
    {
      slug: "cosmic-tides",
      cover: "assets/images/painting-triptych-waves.jpg",
      year: "2025–2026",
      title: { vi: "Sóng vũ trụ & Vầng trăng", en: "Cosmic Tides & Moons" },
      subtitle: { vi: "Cảnh quan huyền ảo", en: "Cosmological Dreamscapes" },
      description: {
        vi: "Những dải sóng lam tím trải dài vô tận, vầng trăng khuyết và đường chân trời hồng sương mở ra cảm thức vũ trụ học mang đậm tính nữ và sự chữa lành.",
        en: "Sweeping ribbons of cerulean and plum tides, glowing crescents, and rose-tinted horizons unfold into an intimate, restorative cosmology."
      },
      artworkIds: [
        "where-shadows-breathe-triptych",
        "moon-voyage",
        "installation-view-mo-1"
      ]
    }
  ],

  articles: [
    {
      id: "where-shadows-breathe-review",
      date: "10.2026",
      source: "Mơ Art Space · Exhibition Essay",
      title: {
        vi: "Nơi bóng tối thở: Thần thoại cá nhân của Iris Sa",
        en: "Where Shadows Breathe: The Personal Mythology of Iris Sa"
      },
      excerpt: {
        vi: "Triển lãm cá nhân đầu tiên của nữ nghệ sĩ sinh năm 1998 tại Mơ Art Space (Hà Nội), do Đỗ Tường Linh giám tuyển, mở ra một cõi chạng vạng nơi tranh khổ lớn và gốm vẽ tay đối thoại cùng nhau trong ánh sáng tiết chế.",
        en: "Curated by Đỗ Tường Linh at Mơ Art Space in Hanoi, the 1998-born artist’s debut solo show opens a twilight sanctuary where large-scale canvases and painted ceramics quietly converse in sculptural darkness."
      },
      body: {
        vi: [
          "Bước vào không gian tầng B3 của Mơ Art Space (136 Hàng Trống, Hà Nội), người xem lập tức rời bỏ nhịp điệu ồn ã của phố thị để tiến vào một khoảng lặng gần như nghi lễ. Dưới ánh đèn rọi có chủ đích, những bức sơn dầu khổ lớn mang sắc lam trầm, tím khói và hồng hoàng hôn của Iris Sa hiện lên như những cánh cửa dẫn vào giấc mơ.",
          "Dưới sàn triển lãm, năm tác phẩm gốm vẽ tay đặt dọc theo một dải bục uốn lượn mềm mại như dòng suối. Không dừng lại ở vai trò phụ trợ cho hội họa, những chiếc bình gốm của Iris Sa mang dáng vẻ của những sinh thể trầm mặc — khi như quả trứng chứa mầm sáng bình minh, khi mang họa tiết đêm rừng và sinh vật huyền ảo.",
          "Được giám tuyển Đỗ Tường Linh đặt trong cuộc đối thoại mở với các tác phẩm văn chương nữ giới đương đại như “I Who Have Never Known Men” của Jacqueline Harpman hay “My Dreadful Body” của Egana Djabbarova, triển lãm “Nơi bóng tối thở” khẳng định sự chín muồi đáng ngạc nhiên của một tiếng nói trẻ rẽ hướng sang nghệ thuật từ cuối năm 2022."
        ],
        en: [
          "Stepping into the B3 gallery of Mơ Art Space (136 Hang Trong, Hanoi), visitors leave behind the bustle of the Old Quarter for an almost ceremonial stillness. Under tightly focused spotlights, Iris Sa’s large-scale oil paintings—steeped in nocturnal teal, misty violet, and dusky rose—emerge like thresholds into dream.",
          "Across the gallery floor, five hand-painted glazed ceramic vessels trace a sinuous grey plinth like a quiet stream. Far from serving as secondary ornaments to painting, the vessels stand as contemplative beings in their own right—ranging from an iridescent dawn-hued ovoid to midnight-painted silhouettes.",
          "Placed by curator Đỗ Tường Linh in dialogue with contemporary literature on female solitude and embodiment—including Jacqueline Harpman’s “I Who Have Never Known Men” and Egana Djabbarova’s “My Dreadful Body”—“Where Shadows Breathe” marks a remarkably assured debut by an artist who turned to visual art only in late 2022."
        ]
      }
    },
    {
      id: "fashion-to-magical-realism",
      date: "09.2026",
      source: "Artist Profile · Contemporary Voices",
      title: {
        vi: "Từ thời trang đến hiện thực huyền ảo: Hành trình thị giác của Phượng Nguyễn",
        en: "From Fashion to Magical Realism: Inside Iris Sa’s Visual Journey"
      },
      excerpt: {
        vi: "Khởi nguồn từ nền tảng thiết kế thời trang trước khi chạm cọ vẽ toàn thời gian cuối năm 2022, Iris Sa mang đến mỹ thuật đương đại Việt Nam một cảm thức tạo hình vừa mộng mị, vừa giàu cấu trúc không gian.",
        en: "Coming from a fashion background before dedicating herself to painting in late 2022, Iris Sa brings to contemporary Vietnamese art a sensibility at once dreamlike, tactile, and spatially attuned."
      },
      body: {
        vi: [
          "Không xuất thân từ lò đào tạo mỹ thuật hàn lâm, hành trình đến với hội họa của Iris Sa (Phượng Nguyễn) bắt đầu từ nhu cầu tự sự sâu sắc bên trong. Chính sự tự do khỏi những quy ước cứng nhắc đã giúp cô xây dựng một thế giới hình tượng giàu tính trực giác: những người phụ nữ mang sắc da lam nhạt, chiếc mặt nạ cáo dịu dàng hơn là đe dọa, đàn cò và lá sen trải rộng trong ánh sáng lân tinh.",
          "Tư duy từ thời trang vẫn hiện diện tinh tế trong cách cô xử lý nhịp điệu bề mặt, bảng màu chuyển sắc mượt mà và những chiếc khung bạc ánh nhũ bọc lấy tác phẩm. Khi mở rộng thực hành sang chất liệu gốm, Iris Sa cho thấy khả năng làm chủ cả hai chiều phẳng và khối, biến triển lãm thành một tổng thể thị giác hoàn chỉnh."
        ],
        en: [
          "Untethered from rigid academic formulas, Iris Sa’s turn toward painting in late 2022 grew out of an urgent inner need for storytelling. That freedom shines through her intuitive lexicon: cerulean-tinted female figures, fox masks that feel protective rather than menacing, white cranes, and twilight lotus leaves bathed in quiet luminescence.",
          "Subtle traces of her fashion sensibility persist in her mastery of silhouette, nuanced tonal transitions, and bespoke silver frames. Expanding into hand-painted ceramics, she bridges two-dimensional painting and tactile object-making into a unified poetic universe."
        ]
      }
    },
    {
      id: "womb-of-fire-dialogue",
      date: "2025",
      source: "Curatorial Archive · Womb of Fire",
      title: {
        vi: "Dạ Lửa (Womb of Fire) và tiếng nói thế hệ nữ nghệ sĩ đương đại",
        en: "Womb of Fire and a New Archive of Vietnamese Women Artists"
      },
      excerpt: {
        vi: "Góp mặt cùng hơn 100 tác phẩm trong dự án triển lãm liên không gian “Dạ Lửa” do Mơ Art Space, Vin Gallery và Gallery Medium phối hợp thực hiện, Iris Sa mang đến một nốt trầm huyền ảo về ký ức và sự tái sinh.",
        en: "Participating alongside 100 works in the multi-venue project “Womb of Fire” presented by Mơ Art Space, Vin Gallery, and Gallery Medium, Iris Sa contributes a luminous nocturnal meditation on memory and renewal."
      },
      body: {
        vi: [
          "Dự án “Dạ Lửa” (Womb of Fire) do giám tuyển Đỗ Tường Linh khởi xướng kết nối nhiều thế hệ nghệ sĩ nữ và phi nhị nguyên tại Việt Nam và hải ngoại, tạo nên một kho lưu trữ sống về sức bền, lao động nghệ thuật và thân thể nữ giới.",
          "Giữa bức tranh đa thanh ấy, tác phẩm của Iris Sa nổi bật nhờ bầu không khí trầm lắng và khả năng chuyển hóa những trải nghiệm riêng tư thành biểu tượng phổ quát — nơi nỗi mong manh và sức mạnh nội tại cùng song hành."
        ],
        en: [
          "Initiated by curator Đỗ Tường Linh across Mơ Art Space, Vin Gallery, and Gallery Medium, “Womb of Fire” gathers generations of Vietnamese, diasporic, and non-binary artists into a living counter-archive of feminine resilience and creative labor.",
          "Within this polyphonic chorus, Iris Sa’s work stands out for its quiet atmospheric pull, distilling personal vulnerability and inner strength into timeless symbolic imagery."
        ]
      }
    }
  ],

  exhibitionsList: [
    {
      id: "where-shadows-breathe-exh",
      type: { vi: "Triển lãm cá nhân", en: "Solo Exhibition" },
      title: { vi: "Nơi bóng tối thở (Where Shadows Breathe)", en: "Where Shadows Breathe (Nơi bóng tối thở)" },
      curator: "Đỗ Tường Linh",
      venue: { vi: "Mơ Art Space, Tầng B3, 136 Hàng Trống, Hoàn Kiếm, Hà Nội", en: "Mơ Art Space, B3 Floor, 136 Hang Trong, Hoan Kiem, Hanoi" },
      date: { vi: "04/10 – 15/11/2026", en: "Oct 4 – Nov 15, 2026" },
      image: "assets/images/installation-triptych.jpg",
      secondaryImage: "assets/images/installation-nocturne.jpg",
      description: {
        vi: "Triển lãm cá nhân đầu tiên của Iris Sa giới thiệu loạt tranh sơn dầu khổ lớn và các tác phẩm gốm vẽ tay trong một bố cục sắp đặt giàu tính điện ảnh. Triển lãm khám phá bản thể nữ giới, ký ức và mối liên kết giữa con người với thế giới tự nhiên thông qua ngôn ngữ hiện thực huyền ảo.",
        en: "Iris Sa’s debut solo exhibition brings together large-scale oil paintings and hand-painted ceramic vessels in an atmospheric spatial installation. The show explores female identity, memory, and human–nature kinship through a deeply personal language of magical realism."
      }
    },
    {
      id: "art021-shanghai-exh",
      type: { vi: "Hội chợ nghệ thuật quốc tế", en: "International Art Fair" },
      title: { vi: "ART021 Shanghai Contemporary Art Fair", en: "ART021 Shanghai Contemporary Art Fair" },
      curator: "Showcase Presentation",
      venue: { vi: "Shanghai Exhibition Center, Thượng Hải", en: "Shanghai Exhibition Center, Shanghai" },
      date: { vi: "2025", en: "2025" },
      image: "assets/images/exhibition-art021.jpg",
      description: {
        vi: "Không gian trưng bày giới thiệu sự kết hợp giữa hội họa sơn dầu và điêu khắc gốm vẽ tay của Iris Sa tới công chúng và các nhà sưu tầm nghệ thuật đương đại châu Á.",
        en: "A focused presentation introducing the interplay of Iris Sa’s oil paintings and painted ceramic sculptures to international collectors and curators across Asia."
      }
    },
    {
      id: "womb-of-fire-exh",
      type: { vi: "Triển lãm nhóm liên không gian", en: "Multi-Venue Group Exhibition" },
      title: { vi: "Dạ Lửa (Womb of Fire)", en: "Womb of Fire (Dạ Lửa)" },
      curator: "Đỗ Tường Linh",
      venue: { vi: "Mơ Art Space · Vin Gallery · Gallery Medium", en: "Mơ Art Space · Vin Gallery · Gallery Medium" },
      date: { vi: "2025 – 2026", en: "2025 – 2026" },
      image: "assets/images/painting-winged-offering.jpg",
      description: {
        vi: "Dự án triển lãm quy mô lớn quy tụ 100 tác phẩm của các nghệ sĩ nữ và phi nhị nguyên Việt Nam, kiến tạo kho lưu trữ sống động về sáng tạo, ký ức và sức bền của người phụ nữ trong nghệ thuật đương đại.",
        en: "A landmark collaborative exhibition assembling 100 works by Vietnamese, diasporic, and non-binary artists to form a living counter-archive of feminine resilience, memory, and creative agency."
      }
    }
  ],

  cvData: {
    solo: [
      {
        year: "2026",
        vi: "Nơi bóng tối thở (Where Shadows Breathe), Giám tuyển: Đỗ Tường Linh, Mơ Art Space, Hà Nội, Việt Nam",
        en: "Where Shadows Breathe (Nơi bóng tối thở), Curated by Đỗ Tường Linh, Mơ Art Space, Hanoi, Vietnam"
      }
    ],
    group: [
      {
        year: "2025–2026",
        vi: "Dạ Lửa (Womb of Fire), Mơ Art Space, Vin Gallery & Gallery Medium, Việt Nam",
        en: "Womb of Fire (Dạ Lửa), Mơ Art Space, Vin Gallery & Gallery Medium, Vietnam"
      },
      {
        year: "2025",
        vi: "ART021 Shanghai Contemporary Art Fair, Thượng Hải, Trung Quốc",
        en: "ART021 Shanghai Contemporary Art Fair, Shanghai, China"
      }
    ],
    press: [
      { publication: "Saigoneer", title: "Where Shadows Breathe — Iris Sa’s Debut Solo Exhibition at Mơ Art Space", year: "2026" },
      { publication: "Hanoi Grapevine", title: "Solo Exhibition “Where Shadows Breathe” by Iris Sa", year: "2026" },
      { publication: "L’Officiel Vietnam / Art Nation", title: "Womb of Fire (Dạ Lửa) — Contemporary Women & Non-Binary Artists", year: "2025–2026" },
      { publication: "Mơ Art Space", title: "Curatorial Dossier & Exhibition Archive — Iris Sa", year: "2026" }
    ]
  }
};
