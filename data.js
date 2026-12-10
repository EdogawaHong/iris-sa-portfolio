// Complete Portfolio Data for Contemporary Vietnamese Artist Iris Sa (Phượng Nguyễn)
// All 34 artworks & metadata mapped directly from:
// 1) Official Exhibition Catalogue "Where Shadows Breathe" (Mơ Art Space, curated by Đỗ Tường Linh)
// 2) Artist high-resolution artwork archive (Google Drive JPG folder)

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
          "Thực hành của Iris Sa (Phượng Nguyễn, sinh năm 1998 tại Hà Nội) được xây dựng trên sự giao thoa giữa hiện thực huyền ảo, giấc mơ và những hình thức tưởng tượng mang tính vũ trụ học — nơi phụ nữ, động vật, thực vật và các sinh thể lai cùng tồn tại trong hội họa sơn dầu và gốm vẽ tay.",
        readMore: "XEM THÊM",
        featuredLabel: "TÁC PHẨM TIÊU BIỂU",
        viewAll: "Xem tất cả (37 tác phẩm)",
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
        label: "TIỂU SỬ & TUYÊN NGÔN NGHỆ THUẬT",
        title: "Iris Sa (Phượng Nguyễn)",
        subtitle: "Sinh năm 1998 · Sống và làm việc tại Hà Nội, Việt Nam",
        bioParagraphs: [
          "Iris Sa (Phượng Nguyễn, sinh năm 1998) là nghệ sĩ thị giác đang sinh sống và làm việc tại Hà Nội, Việt Nam. Thực hành của cô khám phá sự giao thoa giữa chủ nghĩa hiện thực huyền ảo và thế giới của những giấc mơ, với mối quan tâm xuyên suốt tới tiềm thức, trạng thái vô thức trong khi ngủ và khả năng kiến tạo những thế giới song song.",
          "Nguồn cảm hứng sâu sắc khác của Iris Sa đến từ nghệ thuật đương đại châu Á, nơi cô dành nhiều thời gian tìm hiểu vùng giao thoa giữa thực tại và thần thoại cũng như khái niệm thuyết vật linh (animism). Trong các tác phẩm hội họa sơn dầu và gốm nung vẽ tay, con người, động vật, thực vật và những sinh thể lai có thể chuyển hóa màu da, tính cách, bản chất hay thậm chí cả loài.",
          "Iris Sa xem mỗi tác phẩm như một “cuộc đối thoại nội tâm” — nơi cô khảo sát bản thể, ký ức gia đình, hình ảnh người mẹ và thân phận người phụ nữ Á Đông bằng cách trượt qua nhiều lớp nhân cách. “Nghệ thuật cho phép tôi đối diện với cảm xúc, tìm thấy bản ngã và tạo ra vũ trụ học của riêng mình — nơi người phụ nữ và vạn vật luôn được trân trọng và tôn kính.”"
        ],
        curatorialLabel: "GÓC NHÌN GIÁM TUYỂN · ĐỖ TƯỜNG LINH",
        curatorialHeading: "Kiến tạo một vũ trụ nữ tính",
        curatorialQuote:
          "“Thế giới ấy không được tìm thấy. Nó được tạo ra. Và chính hành động tạo ra thế giới đó trở thành cách Iris Sa hiểu về sự tồn tại của mình.”",
        curatorialAuthor: "— Đỗ Tường Linh, trích bài viết giám tuyển “Kiến tạo một vũ trụ nữ tính” (Catalogue Where Shadows Breathe)",
        soloTitle: "Triển lãm cá nhân",
        groupTitle: "Triển lãm nhóm & Hội chợ nghệ thuật",
        downloadCv: "Xem / Tải CV nghệ sĩ (PDF)"
      },
      featured: {
        label: "TÁC PHẨM TIÊU BIỂU",
        intro: "Danh mục đầy đủ 34 tác phẩm sơn dầu và gốm vẽ tay từ triển lãm cá nhân “Nơi bóng tối thở” (Where Shadows Breathe, 2023–2026) cùng ảnh không gian trưng bày. Nhấn vào từng tác phẩm để xem kích thước đầy đủ và chú giải từ catalogue.",
        filters: {
          all: "Tất cả",
          painting: "Hội họa (29)",
          ceramic: "Gốm & Điêu khắc (5)",
          installation: "Sắp đặt & Triển lãm (3)"
        }
      },
      collections: {
        label: "BỘ SƯU TẬP",
        intro: "Các chuỗi sáng tác theo chủ đề và giai đoạn của Iris Sa (2023–2026). Chọn một bộ sưu tập để khám phá không gian trưng bày chi tiết.",
        backToCollections: "QUAY LẠI BỘ SƯU TẬP",
        worksCount: "tác phẩm"
      },
      library: {
        label: "THƯ VIỆN & CATALOGUE",
        newsroom: "BÀI VIẾT GIÁM TUYỂN & TUYÊN NGÔN",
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
        successText: "Tin nhắn của bạn đã được lưu vào hệ thống quản trị studio Iris Sa.",
        sendAnother: "Gửi tin nhắn khác"
      },
      footer: {
        studioLabel: "Địa chỉ",
        studioAddress: "Hà Nội · Việt Nam",
        representation: "Thực hành hội họa & gốm đương đại",
        contactLabel: "Liên hệ & Mạng xã hội",
        inquiryLink: "Gửi yêu cầu sưu tầm / triển lãm",
        cvLabel: "Hồ sơ nghệ sĩ",
        downloadCv: "Xem / Tải CV nghệ sĩ",
        copyright: "©2026 Iris Sa (Phượng Nguyễn). Bảo lưu mọi quyền."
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
          "The practice of Iris Sa (Phuong Nguyen, b. 1998 in Hanoi) is grounded in an intersection of magical realism, dreams, and cosmological imagination—constructing worlds across oil painting and hand-painted ceramics where women, animals, plants, and hybrid beings coexist beyond fixed laws of reality.",
        readMore: "READ MORE",
        featuredLabel: "FEATURED WORKS",
        viewAll: "View all (37 works)",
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
        label: "BIOGRAPHY & ARTIST STATEMENT",
        title: "Iris Sa (Phượng Nguyễn)",
        subtitle: "Born 1998 · Lives and works in Hanoi, Vietnam",
        bioParagraphs: [
          "Iris Sa (Phuong Nguyen, b. 1998) is an artist based in Hanoi, Vietnam. She explores the intersection of magical realism and the world of dreams, sharing a core interest in the subconscious, dreaming, and the creation of new worlds through an ongoing inquiry into our sleeping unconsciousness.",
          "Another deep source of inspiration for her is contemporary Asian art, where she explores the territory between reality and mythology as well as the concept of animism. Across her large-scale oil paintings and hand-painted glazed ceramics, humans, animals, and plants can all shift their skin, temperament, essence, or even their very species.",
          "Iris Sa views each artwork as an inner dialogue—a way to explore her own being by gliding through multiple layers of personality while reflecting on family memory, motherhood, and Asian womanhood. “Art allows me to confront my emotions, discover my true self, and construct my very own cosmology—where women and all living things are always cherished and revered.”"
        ],
        curatorialLabel: "CURATORIAL ESSAY · ĐỖ TƯỜNG LINH",
        curatorialHeading: "Constructing a Feminine Cosmos",
        curatorialQuote:
          "“This world is not found. It is made. And it is precisely through the act of making this world that Iris Sa comes to understand her own existence.”",
        curatorialAuthor: "— Do Tuong Linh, from “Constructing a Feminine Cosmos” (Where Shadows Breathe Catalogue)",
        soloTitle: "Solo Exhibitions",
        groupTitle: "Group Exhibitions & Art Fairs",
        downloadCv: "View / Print Artist CV (PDF)"
      },
      featured: {
        label: "FEATURED WORKS",
        intro: "Complete archive of 34 oil paintings and hand-painted ceramics from the solo exhibition “Where Shadows Breathe” (2023–2026), together with exhibition installation views. Click any artwork for full-resolution inspection and catalogue notes.",
        filters: {
          all: "All Works",
          painting: "Paintings (29)",
          ceramic: "Ceramics (5)",
          installation: "Installations (3)"
        }
      },
      collections: {
        label: "COLLECTIONS",
        intro: "Thematic painting series, sculptural ceramics, and exhibition archives by Iris Sa (2023–2026). Select a series to enter its viewing room.",
        backToCollections: "BACK TO COLLECTIONS",
        worksCount: "works"
      },
      library: {
        label: "LIBRARY & CATALOGUE",
        newsroom: "CURATORIAL ESSAYS & STATEMENT",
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
        successText: "Your inquiry has been saved to Iris Sa’s studio archive.",
        sendAnother: "Send another message"
      },
      footer: {
        studioLabel: "Location",
        studioAddress: "Hanoi · Vietnam",
        representation: "Contemporary Painting & Ceramics",
        contactLabel: "Email & Social",
        inquiryLink: "Collector & Exhibition Inquiries",
        cvLabel: "Curriculum Vitae",
        downloadCv: "View / Download Artist CV",
        copyright: "©2026 Iris Sa (Phượng Nguyễn). All rights reserved."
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
        vi: "Thế giới ấy không được tìm thấy.\nNó được tạo ra.",
        en: "This world is not found.\nIt is made."
      },
      caption: {
        vi: "Triển lãm cá nhân “Nơi bóng tối thở” (Where Shadows Breathe) — Mơ Art Space, Hà Nội",
        en: "Solo Exhibition “Where Shadows Breathe” — Mơ Art Space, Hanoi"
      }
    },
    {
      image: "assets/images/works/20-where-shadows-breathe-02.jpg",
      alt: "Nơi bóng tối thở 02 / Where Shadows Breathe 02 — Oil on canvas, 175 x 405 cm, 2026",
      quote: {
        vi: "Trong khoảng chập chờn giữa thực và mơ,\nbóng tối bắt đầu thở.",
        en: "In the twilight between reality and dream,\nshadows begin to breathe."
      },
      caption: {
        vi: "Nơi bóng tối thở 02 (Where Shadows Breathe 02) · Sơn dầu trên toan, 175 × 405 cm, 2026",
        en: "Where Shadows Breathe 02 · Oil on canvas, 175 × 405 cm, 2026"
      }
    },
    {
      image: "assets/images/works/17-within-that-water-softly.jpg",
      alt: "Trong mặt nước ấy, rất khẽ / Within That Water, Softly — Oil on canvas, 135 x 350 cm, 2026",
      quote: {
        vi: "Ranh giới giữa cơ thể và cảnh quan,\ngiữa con người và tự nhiên dần trở nên mơ hồ.",
        en: "The boundary between body and landscape,\nbetween the human and the natural, softly dissolves."
      },
      caption: {
        vi: "Trong mặt nước ấy, rất khẽ (Within That Water, Softly) · Sơn dầu trên toan, 135 × 350 cm, 2026",
        en: "Within That Water, Softly · Oil on canvas, 135 × 350 cm, 2026"
      }
    }
  ],

  // Complete 37-work catalogue: 29 oil paintings + 5 hand-painted ceramics + 3 exhibition installation views
  artworks: [
    // --- Monumental & Key Paintings from "Where Shadows Breathe" ---
    {
      id: "20-where-shadows-breathe-02",
      order: 1,
      image: "assets/images/works/20-where-shadows-breathe-02.jpg",
      fullImage: "assets/images/works/20-where-shadows-breathe-02.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: true,
      title: { vi: "Nơi bóng tối thở 02", en: "Where Shadows Breathe 02" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 405 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm khổ lớn trung tâm (175 × 405 cm) của triển lãm cá nhân “Nơi bóng tối thở” tại Mơ Art Space, Hà Nội.",
        en: "Monumental centerpiece canvas (175 × 405 cm) from the debut solo exhibition “Where Shadows Breathe” at Mơ Art Space, Hanoi."
      }
    },
    {
      id: "17-within-that-water-softly",
      order: 2,
      image: "assets/images/works/17-within-that-water-softly.jpg",
      fullImage: "assets/images/works/17-within-that-water-softly.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: true,
      title: { vi: "Trong mặt nước ấy, rất khẽ", en: "Within That Water, Softly" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "135 × 350 cm",
      year: "2026",
      note: {
        vi: "Nước và biển trở thành một phần khuôn mặt người phụ nữ vô danh — có thể là Mẹ Tự nhiên hay thực thể khởi sinh vũ trụ, gợi nhắc sự sinh nở, tái sinh và thanh tẩy.",
        en: "Water and sea merge into the face of an anonymous woman—perhaps Mother Nature or a primordial origin—evoking birth, regeneration, amniotic shelter, and purification."
      }
    },
    {
      id: "10-between-flesh-and-dream",
      order: 3,
      image: "assets/images/works/10-between-flesh-and-dream.jpg",
      fullImage: "assets/images/works/10-between-flesh-and-dream.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: true,
      title: { vi: "Giữa da thịt và giấc mơ", en: "Between Flesh and Dream" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 135 cm",
      year: "2023",
      note: {
        vi: "“Làm sao vượt sinh tử / Đạt được thân Kim Cương...” — Người phụ nữ nửa người nửa thú mang đôi cánh nhẹ nhàng trao bông hoa trắng cho đứa trẻ trong lòng người mẹ; cơ thể, thiên nhiên và giấc mơ đan xen không tách biệt.",
        en: "“How to transcend birth and death, to attain the Diamond body?” — A winged hybrid figure gently offers a white lotus to a child in its mother’s arms, dissolving the boundary between body, nature, and dream."
      }
    },
    {
      id: "07-the-mirror-of-illusions",
      order: 4,
      image: "assets/images/works/07-the-mirror-of-illusions.jpg",
      fullImage: "assets/images/works/07-the-mirror-of-illusions.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: true,
      title: { vi: "Gương huyễn mộng", en: "The Mirror of Illusions" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 125 cm",
      year: "2023",
      note: {
        vi: "“Chánh niệm là đài gương / Gương soi hình tứ đại...” — Chúng ta luôn mơ về một phép lạ trên không khí hay mặt nước mà quên rằng hiện thực xung quanh mới đáng trân trọng nhất. Linh hồn của vịt xuất hiện để đánh thức và nhắc nhớ về chân như.",
        en: "“Mindfulness is the mirror-altar, reflecting the four great elements...” — The duck’s spirit appears to awaken us from chasing distant miracles, reminding us that the mirror of mindfulness reflects suchness (tathatā)."
      }
    },
    {
      id: "09-is-there-anybody-out-there",
      order: 5,
      image: "assets/images/works/09-is-there-anybody-out-there.jpg",
      fullImage: "assets/images/works/09-is-there-anybody-out-there.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: true,
      title: { vi: "Có ai ở ngoài đó không?", en: "Is There Anybody Out There?" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 135 cm",
      year: "2023",
      note: {
        vi: "Nơi không có ranh giới rạch ròi giữa sự sống và cái chết, dịu dàng và đe dọa, cái đẹp và sự dị dạng — hoa vẫn nở ra từ những nhánh cây có gai xuyên qua thân thể.",
        en: "Where tenderness and threat, pleasure and pain, beauty and monstrosity intertwine without fixed boundaries—flowers blooming directly from thorned branches."
      }
    },
    {
      id: "19-sacred-bloom",
      order: 6,
      image: "assets/images/works/19-sacred-bloom.jpg",
      fullImage: "assets/images/works/19-sacred-bloom.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: true,
      title: { vi: "Sự nở rộ thiêng liêng", en: "Sacred Bloom" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 270 cm",
      year: "2024",
      note: {
        vi: "Tác phẩm khổ lớn (175 × 270 cm) nằm trong triển lãm cá nhân “Nơi bóng tối thở” (Catalogue trang 15).",
        en: "Large-scale canvas (175 × 270 cm) featured in the “Where Shadows Breathe” exhibition catalogue (page 15)."
      }
    },
    {
      id: "18-the-eternal-bond",
      order: 7,
      image: "assets/images/works/18-the-eternal-bond.jpg",
      fullImage: "assets/images/works/18-the-eternal-bond.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: true,
      title: { vi: "Mối liên kết vĩnh cửu", en: "The Eternal Bond" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 270 cm",
      year: "2023",
      note: {
        vi: "Chuyển hóa ký ức về người mẹ và người phụ nữ Á Đông thành hình ảnh ẩn dụ tâm lý đầy nội lực giữa không gian nước và vô thức (Catalogue trang 19 & 23).",
        en: "Transforms memories of the mother and Asian womanhood into psychological metaphor immersed in water and the unconscious (Catalogue pp. 19 & 23)."
      }
    },
    {
      id: "13-on-the-back-of-a-dream",
      order: 8,
      image: "assets/images/works/13-on-the-back-of-a-dream.jpg",
      fullImage: "assets/images/works/13-on-the-back-of-a-dream.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: true,
      title: { vi: "Trên lưng một giấc mơ", en: "On the Back of a Dream" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "135 × 175 cm",
      year: "2025",
      note: {
        vi: "Tác phẩm trưng bày tại ART021 Shanghai và triển lãm “Nơi bóng tối thở” (Catalogue trang 6).",
        en: "Exhibited at ART021 Shanghai and “Where Shadows Breathe” at Mơ Art Space (Catalogue p. 6)."
      }
    },
    {
      id: "32-ceramic-breathing-the-between",
      order: 9,
      image: "assets/images/works/32-ceramic-breathing-the-between.jpg",
      fullImage: "assets/images/works/32-ceramic-breathing-the-between.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      featuredOnHome: true,
      title: { vi: "Thở ở giữa", en: "Breathing The Between" },
      medium: { vi: "Gốm nung, men thủ công, vẽ tay bằng màu và chất liệu hỗn hợp", en: "Fired ceramic, handmade glaze, hand-painted mixed media" },
      dimensions: "50 × 30 cm",
      year: "2025",
      note: {
        vi: "Tác phẩm gốm vẽ tay trong chuỗi điêu khắc “Nơi bóng tối thở” — nơi đất, nước, lửa và cơ thể cùng kể câu chuyện về sự chuyển hóa (Catalogue trang 28).",
        en: "Hand-painted sculptural ceramic vessel from “Where Shadows Breathe”, retelling stories of transformation through earth, water, fire, and body (Catalogue p. 28)."
      }
    },
    {
      id: "33-ceramic-stillwomb",
      order: 10,
      image: "assets/images/works/33-ceramic-stillwomb.jpg",
      fullImage: "assets/images/works/33-ceramic-stillwomb.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      featuredOnHome: true,
      title: { vi: "Tĩnh thai", en: "Stillwomb" },
      medium: { vi: "Gốm nung, men thủ công, vẽ tay bằng màu và chất liệu hỗn hợp", en: "Fired ceramic, handmade glaze, hand-painted mixed media" },
      dimensions: "25 × 35 cm",
      year: "2025",
      note: {
        vi: "Hình khối tròn đầy gợi nhớ bụng mẹ và tử cung — một chiếc bình ôm chứa thế giới đang hình thành, từng trưng bày tại ART021 Thượng Hải và Mơ Art Space (Catalogue trang 26–27).",
        en: "Rounded, swelling vessel evoking the maternal womb—a tangible vessel containing a world in formation, shown at ART021 Shanghai and Mơ Art Space (Catalogue pp. 26–27)."
      }
    },

    // --- Additional Major Canvases (2023–2026) ---
    {
      id: "12-where-shadows-breathe-01",
      order: 11,
      image: "assets/images/works/12-where-shadows-breathe-01.jpg",
      fullImage: "assets/images/works/12-where-shadows-breathe-01.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Nơi bóng tối thở 01", en: "Where Shadows Breathe 01" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 135 cm",
      year: "2023",
      note: {
        vi: "Tác phẩm khởi nguồn cho tên gọi triển lãm cá nhân “Nơi bóng tối thở”, chứa đựng những câu hỏi triết học, hiện sinh và bản thể học (Catalogue trang 13 & 23).",
        en: "Namesake painting of “Where Shadows Breathe”, imbued with philosophical, existential, and ontological inquiry (Catalogue pp. 13 & 23)."
      }
    },
    {
      id: "14-where-nothing-remains-whole",
      order: 12,
      image: "assets/images/works/14-where-nothing-remains-whole.jpg",
      fullImage: "assets/images/works/14-where-nothing-remains-whole.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Nơi không còn nguyên vẹn", en: "Where Nothing Remains Whole" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "135 × 175 cm",
      year: "2026",
      note: {
        vi: "Khảo sát ranh giới mong manh giữa cơ thể, biển nước và thế giới vô thức (Catalogue trang 12 & 23).",
        en: "Explores the fragile frontier between body, water, and the unconscious (Catalogue pp. 12 & 23)."
      }
    },
    {
      id: "08-shadowless",
      order: 13,
      image: "assets/images/works/08-shadowless.jpg",
      fullImage: "assets/images/works/08-shadowless.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: false,
      title: { vi: "Vô ảnh", en: "Shadowless" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 135 cm",
      year: "2023",
      note: {
        vi: "Tác phẩm mở đầu chuỗi hình ảnh trong Catalogue triển lãm “Nơi bóng tối thở” (trang 4).",
        en: "Opening painting in the “Where Shadows Breathe” exhibition catalogue (page 4)."
      }
    },
    {
      id: "11-the-hidden-lament",
      order: 14,
      image: "assets/images/works/11-the-hidden-lament.jpg",
      fullImage: "assets/images/works/11-the-hidden-lament.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: false,
      title: { vi: "Lời than thở ẩn giấu", en: "The Hidden Lament" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "175 × 135 cm",
      year: "2023",
      note: {
        vi: "“Chúng ta lùi vào một cánh cửa phía sau chiếc rèm để tránh ánh sáng... tiếng rên rỉ của con cò với đôi chân khẳng khiu đeo trên lưng tảng đá, vất vả và tần tảo. Sự cô độc không thể giãi bày.” (Catalogue trang 21).",
        en: "“We step backward through a door behind a curtain to escape the light... the groaning of the egret with spindly legs carrying a heavy stone upon its back, striving, enduring—an unspeakable solitude.” (Catalogue p. 21)."
      }
    },
    {
      id: "15-the-weight-of-air",
      order: 15,
      image: "assets/images/works/15-the-weight-of-air.jpg",
      fullImage: "assets/images/works/15-the-weight-of-air.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: false,
      title: { vi: "Sức nặng của không khí", en: "The Weight of Air" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "110 × 185 cm",
      year: "2023",
      note: {
        vi: "Lấy cảm hứng từ bài thơ “Thương vợ” của Trần Tế Xương: “Những con sông bạc mỏng từ xa dưới những đám mây lỏng lẻo... Tiếng kêu mệt mỏi của đàn cò trắng. Áp lực và sự miễn cưỡng.” (Catalogue trang 17).",
        en: "Inspired by Trần Tế Xương’s classic poem “Love for My Wife”: “Silver rivers thinning out beneath drifting clouds... The weary cries of white egrets. Pressure and reluctance.” (Catalogue p. 17)."
      }
    },
    {
      id: "16-gaze",
      order: 16,
      image: "assets/images/works/16-gaze.jpg",
      fullImage: "assets/images/works/16-gaze.jpg",
      category: "painting",
      collection: "early-mythologies",
      featuredOnHome: false,
      title: { vi: "Ánh nhìn", en: "Gaze" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "110 × 185 cm",
      year: "2023",
      note: {
        vi: "Đối thoại giữa ánh nhìn quan sát và sự hiện diện đa diện của chủ thể nữ trong không gian huyền ảo (Catalogue trang 8).",
        en: "A meditation on the observing gaze and the multifaceted presence of the female subject (Catalogue p. 8)."
      }
    },

    // --- Mid-size 2026 Paintings ---
    {
      id: "01-dream-of-the-hollow",
      order: 17,
      image: "assets/images/works/01-dream-of-the-hollow.jpg",
      fullImage: "assets/images/works/01-dream-of-the-hollow.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Giấc mơ của khoảng trống", en: "Dream of the Hollow" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "70 × 50 cm",
      year: "2026",
      note: {
        vi: "Chuỗi tranh sáng tác năm 2026 cho triển lãm “Nơi bóng tối thở” (Catalogue trang 39).",
        en: "From the 2026 painting series for “Where Shadows Breathe” (Catalogue p. 39)."
      }
    },
    {
      id: "02-between-the-two-silent-shores",
      order: 18,
      image: "assets/images/works/02-between-the-two-silent-shores.jpg",
      fullImage: "assets/images/works/02-between-the-two-silent-shores.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Giữa hai bờ im lặng", en: "Between the Two Silent Shores" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "70 × 50 cm",
      year: "2026",
      note: {
        vi: "Chuỗi tranh sáng tác năm 2026 cho triển lãm “Nơi bóng tối thở” (Catalogue trang 37).",
        en: "From the 2026 painting series for “Where Shadows Breathe” (Catalogue p. 37)."
      }
    },
    {
      id: "03-bloom",
      order: 19,
      image: "assets/images/works/03-bloom.jpg",
      fullImage: "assets/images/works/03-bloom.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Nở rộ", en: "Bloom" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "70 × 50 cm",
      year: "2026",
      note: {
        vi: "Chuỗi tranh sáng tác năm 2026 cho triển lãm “Nơi bóng tối thở” (Catalogue trang 39).",
        en: "From the 2026 painting series for “Where Shadows Breathe” (Catalogue p. 39)."
      }
    },
    {
      id: "04-echoes-of-silence-01",
      order: 20,
      image: "assets/images/works/04-echoes-of-silence-01.jpg",
      fullImage: "assets/images/works/04-echoes-of-silence-01.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Tiếng vọng của tĩnh lặng 01", en: "Echoes of Silence 01" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "70 × 50 cm",
      year: "2026",
      note: {
        vi: "Song hành cùng tác phẩm gốm “Tiếng vọng của tĩnh lặng 02” trong triển lãm cá nhân (Catalogue trang 37).",
        en: "Companion painting to the ceramic vessel “Echoes of Silence 02” (Catalogue p. 37)."
      }
    },
    {
      id: "05-source",
      order: 21,
      image: "assets/images/works/05-source.jpg",
      fullImage: "assets/images/works/05-source.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Nguồn", en: "Source" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "76.8 × 51 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm trưng bày tại triển lãm “Nơi bóng tối thở” (Catalogue trang 34).",
        en: "Exhibited in “Where Shadows Breathe” (Catalogue p. 34)."
      }
    },
    {
      id: "06-birth-of-a-new-world",
      order: 22,
      image: "assets/images/works/06-birth-of-a-new-world.jpg",
      fullImage: "assets/images/works/06-birth-of-a-new-world.jpg",
      category: "painting",
      collection: "where-shadows-breathe",
      featuredOnHome: false,
      title: { vi: "Sự ra đời của một thế giới mới", en: "Birth of a New World" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "51 × 61 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm trưng bày tại triển lãm “Nơi bóng tối thở” (Catalogue trang 34).",
        en: "Exhibited in “Where Shadows Breathe” (Catalogue p. 34)."
      }
    },

    // --- Intimate Small Studies Series (30.5 × 25.4 cm, 2026) ---
    {
      id: "21-carrying-along",
      order: 23,
      image: "assets/images/works/21-carrying-along.jpg",
      fullImage: "assets/images/works/21-carrying-along.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Mang theo", en: "Carrying Along" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ (30.5 × 25.4 cm) sáng tác năm 2026 (Catalogue trang 41).",
        en: "From the 2026 series of nine intimate canvases (30.5 × 25.4 cm) (Catalogue p. 41)."
      }
    },
    {
      id: "22-emergence",
      order: 24,
      image: "assets/images/works/22-emergence.jpg",
      fullImage: "assets/images/works/22-emergence.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Chớm", en: "Emergence" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 42).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 42)."
      }
    },
    {
      id: "23-passing",
      order: 25,
      image: "assets/images/works/23-passing.jpg",
      fullImage: "assets/images/works/23-passing.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Qua", en: "Passing" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 45).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 45)."
      }
    },
    {
      id: "24-retaining",
      order: 26,
      image: "assets/images/works/24-retaining.jpg",
      fullImage: "assets/images/works/24-retaining.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Giữ", en: "Retaining" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 41).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 41)."
      }
    },
    {
      id: "25-shrinking-inward",
      order: 27,
      image: "assets/images/works/25-shrinking-inward.jpg",
      fullImage: "assets/images/works/25-shrinking-inward.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Nhỏ lại", en: "Shrinking Inward" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 41).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 41)."
      }
    },
    {
      id: "26-the-dance",
      order: 28,
      image: "assets/images/works/26-the-dance.jpg",
      fullImage: "assets/images/works/26-the-dance.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Khiêu vũ", en: "The Dance" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 44).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 44)."
      }
    },
    {
      id: "27-the-netherworld",
      order: 29,
      image: "assets/images/works/27-the-netherworld.jpg",
      fullImage: "assets/images/works/27-the-netherworld.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Tầng dưới", en: "The Netherworld" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 42).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 42)."
      }
    },
    {
      id: "28-there",
      order: 30,
      image: "assets/images/works/28-there.jpg",
      fullImage: "assets/images/works/28-there.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Ở đó", en: "There" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 44).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 44)."
      }
    },
    {
      id: "29-threshold",
      order: 31,
      image: "assets/images/works/29-threshold.jpg",
      fullImage: "assets/images/works/29-threshold.jpg",
      category: "painting",
      collection: "small-studies-2026",
      featuredOnHome: false,
      title: { vi: "Ngưỡng", en: "Threshold" },
      medium: { vi: "Sơn dầu trên toan", en: "Oil on canvas" },
      dimensions: "30.5 × 25.4 cm",
      year: "2026",
      note: {
        vi: "Thuộc chuỗi 9 bức sơn dầu khổ nhỏ sáng tác năm 2026 (Catalogue trang 45).",
        en: "From the 2026 series of nine intimate canvases (Catalogue p. 45)."
      }
    },

    // --- Remaining 3 Hand-Painted Ceramics (5 total with Stillwomb & Breathing The Between) ---
    {
      id: "30-ceramic-hollow-face",
      order: 32,
      image: "assets/images/works/30-ceramic-hollow-face.jpg",
      fullImage: "assets/images/works/30-ceramic-hollow-face.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      featuredOnHome: false,
      title: { vi: "Gương mặt rỗng", en: "Hollow Face" },
      medium: { vi: "Gốm nung, men thủ công, vẽ tay bằng màu và chất liệu hỗn hợp", en: "Fired ceramic, handmade glaze, hand-painted mixed media" },
      dimensions: "45 × 20 cm",
      year: "2025",
      note: {
        vi: "Tác phẩm gốm vẽ tay trong triển lãm “Nơi bóng tối thở” — gốm trở thành dạng ký ức vật chất kể câu chuyện khởi nguyên bằng đất, nước, lửa và cơ thể (Catalogue trang 26–27).",
        en: "Hand-painted ceramic vessel in “Where Shadows Breathe”—ceramic as material memory retelling origins through earth, water, fire, and body (Catalogue pp. 26–27)."
      }
    },
    {
      id: "31-ceramic-dancing-02",
      order: 33,
      image: "assets/images/works/31-ceramic-dancing-02.jpg",
      fullImage: "assets/images/works/31-ceramic-dancing-02.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      featuredOnHome: false,
      title: { vi: "Khiêu vũ 02", en: "Dancing 02" },
      medium: { vi: "Gốm nung, men thủ công, vẽ tay bằng màu và chất liệu hỗn hợp", en: "Fired ceramic, handmade glaze, hand-painted mixed media" },
      dimensions: "25 × 35 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm gốm vẽ tay đối thoại cùng bức tranh “Khiêu vũ” trong chuỗi sáng tác năm 2026 (Catalogue trang 28).",
        en: "Hand-painted sculptural vessel conversing with the 2026 painting “The Dance” (Catalogue p. 28)."
      }
    },
    {
      id: "34-ceramic-echoes-of-silence-02",
      order: 34,
      image: "assets/images/works/34-ceramic-echoes-of-silence-02.jpg",
      fullImage: "assets/images/works/34-ceramic-echoes-of-silence-02.jpg",
      category: "ceramic",
      collection: "painted-ceramics",
      featuredOnHome: false,
      title: { vi: "Tiếng vọng của tĩnh lặng 02", en: "Echoes of Silence 02" },
      medium: { vi: "Gốm nung, men thủ công, vẽ tay bằng màu và chất liệu hỗn hợp", en: "Fired ceramic, handmade glaze, hand-painted mixed media" },
      dimensions: "30 × 40 cm",
      year: "2026",
      note: {
        vi: "Tác phẩm gốm vẽ tay song hành cùng bức tranh “Tiếng vọng của tĩnh lặng 01” (Catalogue trang 28).",
        en: "Hand-painted ceramic vessel paired with the painting “Echoes of Silence 01” (Catalogue p. 28)."
      }
    },

    // --- Exhibition Installation Views ---
    {
      id: "installation-view-mo-1",
      order: 35,
      image: "assets/images/installation-triptych.jpg",
      fullImage: "assets/images/installation-triptych.jpg",
      category: "installation",
      collection: "exhibition-views",
      featuredOnHome: false,
      title: { vi: "Không gian triển lãm “Nơi bóng tối thở” I", en: "“Where Shadows Breathe” Installation View I" },
      medium: { vi: "Sắp đặt hội họa & gốm tại Mơ Art Space", en: "Painting & ceramic spatial installation, Mơ Art Space" },
      dimensions: "Site-specific installation",
      year: "2026",
      note: {
        vi: "Bức tranh khổ lớn “Trong mặt nước ấy, rất khẽ” treo cao phía trên dải bục uốn lượn trưng bày 5 tác phẩm gốm vẽ tay tại Mơ Art Space, Hà Nội.",
        en: "The panoramic painting “Within That Water, Softly” suspended above the serpentine plinth displaying five hand-painted ceramic vessels at Mơ Art Space, Hanoi."
      }
    },
    {
      id: "installation-view-mo-2",
      order: 36,
      image: "assets/images/installation-nocturne.jpg",
      fullImage: "assets/images/installation-nocturne.jpg",
      category: "installation",
      collection: "exhibition-views",
      featuredOnHome: false,
      title: { vi: "Không gian triển lãm “Nơi bóng tối thở” II", en: "“Where Shadows Breathe” Installation View II" },
      medium: { vi: "Sắp đặt hội họa & gốm tại Mơ Art Space", en: "Painting & ceramic spatial installation, Mơ Art Space" },
      dimensions: "Site-specific installation",
      year: "2026",
      note: {
        vi: "Góc nhìn không gian kết hợp tranh tường và năm tác phẩm gốm: Gương mặt rỗng, Tĩnh thai, Thở ở giữa, Khiêu vũ 02 và Tiếng vọng của tĩnh lặng 02.",
        en: "Gallery view pairing wall canvas with all five ceramic vessels: Hollow Face, Stillwomb, Breathing The Between, Dancing 02, and Echoes of Silence 02."
      }
    },
    {
      id: "art021-shanghai-view",
      order: 37,
      image: "assets/images/exhibition-art021.jpg",
      fullImage: "assets/images/exhibition-art021.jpg",
      category: "installation",
      collection: "exhibition-views",
      featuredOnHome: false,
      title: { vi: "Không gian trưng bày ART021 Thượng Hải", en: "ART021 Shanghai Presentation View" },
      medium: { vi: "Hội họa sơn dầu & gốm trên bục trắng", en: "Oil paintings & ceramic sculpture on plinth" },
      dimensions: "Booth presentation",
      year: "2025",
      note: {
        vi: "Trưng bày kết hợp tác phẩm “Trên lưng một giấc mơ” (135 × 175 cm) và bình gốm “Tĩnh thai” (Stillwomb) tại ART021 Shanghai Contemporary Art Fair.",
        en: "Curated booth presentation featuring “On the Back of a Dream” (135 × 175 cm) alongside the sculptural ceramic “Stillwomb” at ART021 Shanghai Contemporary Art Fair."
      }
    }
  ],

  collections: [
    {
      slug: "where-shadows-breathe",
      cover: "assets/images/works/20-where-shadows-breathe-02.jpg",
      year: "2024–2026",
      title: { vi: "Nơi bóng tối thở", en: "Where Shadows Breathe" },
      subtitle: { vi: "Hội họa chủ đạo · Mơ Art Space", en: "Key Canvases · Solo Exhibition" },
      description: {
        vi: "Những bức sơn dầu khổ lớn và trung tâm của triển lãm cá nhân đầu tay “Nơi bóng tối thở” (giám tuyển Đỗ Tường Linh), nơi biển nước, vô thức và những giấc mơ giao thoa thành một vũ trụ nữ tính đầy nội lực.",
        en: "Signature large- and mid-scale canvases from Iris Sa’s debut solo exhibition “Where Shadows Breathe” (curated by Đỗ Tường Linh), where sea, unconscious memory, and dreams coalesce into a luminous feminine cosmos."
      },
      artworkIds: [
        "20-where-shadows-breathe-02",
        "17-within-that-water-softly",
        "19-sacred-bloom",
        "13-on-the-back-of-a-dream",
        "14-where-nothing-remains-whole",
        "12-where-shadows-breathe-01",
        "01-dream-of-the-hollow",
        "02-between-the-two-silent-shores",
        "03-bloom",
        "04-echoes-of-silence-01",
        "05-source",
        "06-birth-of-a-new-world"
      ]
    },
    {
      slug: "early-mythologies",
      cover: "assets/images/works/10-between-flesh-and-dream.jpg",
      year: "2023",
      title: { vi: "Thần thoại sơ khởi (2023)", en: "Early Mythologies (2023)" },
      subtitle: { vi: "Sơn dầu khổ lớn · Ký ức & Bản thể", en: "Large-Scale Oil Paintings" },
      description: {
        vi: "Loạt tác phẩm sơn dầu khổ lớn năm 2023 đặt nền móng cho ngôn ngữ hiện thực huyền ảo của Iris Sa — đối thoại với văn chương, thi kệ và ký ức về người mẹ, người phụ nữ Á Đông.",
        en: "Foundational 2023 large-scale oil paintings establishing Iris Sa’s magical-realist lexicon—conversing with poetry, Buddhist verses, and memories of Asian motherhood and resilience."
      },
      artworkIds: [
        "10-between-flesh-and-dream",
        "07-the-mirror-of-illusions",
        "09-is-there-anybody-out-there",
        "18-the-eternal-bond",
        "11-the-hidden-lament",
        "15-the-weight-of-air",
        "08-shadowless",
        "16-gaze"
      ]
    },
    {
      slug: "painted-ceramics",
      cover: "assets/images/works/32-ceramic-breathing-the-between.jpg",
      year: "2025–2026",
      title: { vi: "Gốm vẽ tay", en: "Painted Ceramics" },
      subtitle: { vi: "5 tác phẩm gốm nung & men thủ công", en: "5 Glazed Sculptural Vessels" },
      description: {
        vi: "“Nếu biển là một dạng tử cung khổng lồ của tự nhiên, thì gốm là phiên bản thu nhỏ, hữu hình của không gian ấy.” Năm tác phẩm gốm nung, men thủ công và vẽ tay kể câu chuyện về khởi nguyên bằng đất, nước, lửa và cơ thể.",
        en: "“If the sea is a vast natural womb, then ceramics become its smaller, tangible counterpart.” Five fired, handmade-glazed, and hand-painted vessels retelling origin myths through earth, water, fire, and body."
      },
      artworkIds: [
        "32-ceramic-breathing-the-between",
        "33-ceramic-stillwomb",
        "30-ceramic-hollow-face",
        "31-ceramic-dancing-02",
        "34-ceramic-echoes-of-silence-02"
      ]
    },
    {
      slug: "small-studies-2026",
      cover: "assets/images/works/29-threshold.jpg",
      year: "2026",
      title: { vi: "Những mảnh thì thầm (30.5 × 25.4 cm)", en: "Intimate Studies (30.5 × 25.4 cm)" },
      subtitle: { vi: "9 bức sơn dầu khổ nhỏ · 2026", en: "9 Small-Format Oil Canvases" },
      description: {
        vi: "Chín bức sơn dầu khổ nhỏ (30.5 × 25.4 cm) sáng tác năm 2026 — như những mảnh nhật ký tâm tưởng ghi lại các trạng thái chuyển hóa tinh tế: Giữ, Mang theo, Nhỏ lại, Chớm, Tầng dưới, Ở đó, Khiêu vũ, Qua và Ngưỡng.",
        en: "Nine intimate oil paintings (30.5 × 25.4 cm, 2026) functioning as visual diary fragments capturing subtle states of becoming: Retaining, Carrying Along, Shrinking Inward, Emergence, The Netherworld, There, The Dance, Passing, and Threshold."
      },
      artworkIds: [
        "24-retaining",
        "21-carrying-along",
        "25-shrinking-inward",
        "22-emergence",
        "27-the-netherworld",
        "28-there",
        "26-the-dance",
        "23-passing",
        "29-threshold"
      ]
    },
    {
      slug: "exhibition-views",
      cover: "assets/images/installation-triptych.jpg",
      year: "2025–2026",
      title: { vi: "Không gian trưng bày", en: "Exhibition Views" },
      subtitle: { vi: "Mơ Art Space & ART021 Thượng Hải", en: "Mơ Art Space & ART021 Shanghai" },
      description: {
        vi: "Tư liệu sắp đặt không gian triển lãm cá nhân “Nơi bóng tối thở” tại Mơ Art Space (Hà Nội) và không gian trưng bày tại Hội chợ Nghệ thuật Đương đại ART021 Thượng Hải.",
        en: "Installation documentation from the debut solo exhibition “Where Shadows Breathe” at Mơ Art Space (Hanoi) and the booth presentation at ART021 Shanghai Contemporary Art Fair."
      },
      artworkIds: [
        "installation-view-mo-1",
        "installation-view-mo-2",
        "art021-shanghai-view"
      ]
    }
  ],

  articles: [
    {
      id: "constructing-a-feminine-cosmos",
      date: "10.2026",
      source: "Đỗ Tường Linh · Catalogue Where Shadows Breathe",
      title: {
        vi: "Kiến tạo một vũ trụ nữ tính: Cơ thể, ký ức và thế giới khác trong thực hành của Iris Sa",
        en: "Constructing a Feminine Cosmos: Body, Memory, and Other Worlds in the Practice of Iris Sa"
      },
      excerpt: {
        vi: "Thực hành của Iris Sa được xây dựng trên sự giao thoa giữa hiện thực huyền ảo, giấc mơ và những hình thức tưởng tượng mang tính vũ trụ học. Thế giới ấy không được tìm thấy — nó được tạo ra.",
        en: "The practice of Iris Sa is grounded in an intersection of magical realism, dreams, and cosmological imagination. This world is not found—it is made."
      },
      body: {
        vi: [
          "Thực hành của Iris Sa (Phượng Nguyễn, sinh năm 1998) được xây dựng trên sự giao thoa giữa hiện thực huyền ảo, giấc mơ và những hình thức tưởng tượng mang tính vũ trụ học. Trong các tác phẩm hội họa và gốm, nghệ sĩ kiến tạo một thế giới trong đó phụ nữ, động vật, thực vật và những sinh thể lai tồn tại bên ngoài những quy luật ổn định của thực tại.",
          "Một trong những đặc điểm nổi bật của thế giới ấy là sự hiện diện áp đảo của phụ nữ. Họ xuất hiện trong nhiều trạng thái tâm lý và hình thái tồn tại khác nhau: khi là người mẹ, khi là một cơ thể bị tổn thương, khi là chủ thể quan sát, khi là một sinh vật gần với tự nhiên, hoặc như một phiên bản khác của chính nghệ sĩ. Đặt trong đối thoại với “I Who Have Never Known Men” của Jacqueline Harpman và “My Dreadful Body” của Egana Djabbarova, Iris Sa kiến tạo một thế giới mới bao quanh những cơ thể ấy.",
          "Trong các tác phẩm “Nơi không còn nguyên vẹn”, “Nơi bóng tối thở 01”, “Mối liên kết vĩnh cửu”, “Trong mặt nước ấy, rất khẽ” và “Sức nặng của không khí”, biển và nước trở thành motif xuyên suốt — vừa là cảnh quan, vừa là vô thức nơi sự sống khởi sinh và tái sinh. Không chỉ trong hội họa, Iris còn tìm đến gốm như một phiên bản thu nhỏ, hữu hình của không gian ấy: đất, nước và lửa cùng kể câu chuyện khởi nguyên.",
          "Các tác phẩm không chỉ kể câu chuyện về phụ nữ, mà đặt ra câu hỏi về khả năng kiến tạo thế giới từ vị trí của một chủ thể nữ. Thế giới ấy không được tìm thấy. Nó được tạo ra. Và chính hành động tạo ra thế giới đó trở thành cách Iris Sa hiểu về sự tồn tại của mình. — Đỗ Tường Linh"
        ],
        en: [
          "The practice of Iris Sa (Phuong Nguyen, b. 1998) is grounded in an intersection of magical realism, dreams, and forms of cosmological imagination. Across her paintings and ceramic works, the artist constructs a world in which women, animals, plants, and hybrid beings exist beyond the stable laws of reality.",
          "One of the most striking characteristics of this world is the overwhelming presence of women appearing in multiple psychological states and modes of existence: as mothers, wounded bodies, observing subjects, beings attuned to nature, or alternative versions of the artist herself. Placed in dialogue with Jacqueline Harpman’s “I Who Have Never Known Men” and Egana Djabbarova’s “My Dreadful Body”, Iris Sa constructs a new world around these bodies.",
          "Across “Where Nothing Remains Whole”, “Where Shadows Breathe 01”, “The Eternal Bond”, “Within That Water, Softly”, and “The Weight of Air”, the sea becomes a recurring image of the unconscious—both nourishing origin and primordial depth. Extending into ceramics, her rounded, hand-painted vessels become a tangible, touchable counterpart to the sea: material memory retold through earth, water, fire, and the body.",
          "Her works ask what it means for a female subject to construct a world from her own position. This world is not found. It is made. And it is precisely through the act of making this world that Iris Sa comes to understand her own existence. — Do Tuong Linh"
        ]
      }
    },
    {
      id: "artist-statement-iris-sa",
      date: "10.2026",
      source: "Iris Sa · Tuyên ngôn nghệ thuật / Artist Statement",
      title: {
        vi: "Tuyên ngôn nghệ thuật: “Đằng sau những câu chuyện của bạn là chính câu chuyện của mẹ”",
        en: "Artist Statement: “Behind your story is your mother's story”"
      },
      excerpt: {
        vi: "Sinh ra và lớn lên trong gia đình nơi người phụ nữ luôn chiếm số lượng ưu thế, hình ảnh người phụ nữ Á Đông và người mẹ trở thành nguồn cảm hứng vô tận để Iris Sa kiến tạo vũ trụ học của riêng mình.",
        en: "Born and raised in a family where women formed the majority, the image of the Asian woman and the mother became an endless source of inspiration for Iris Sa’s personal cosmology."
      },
      body: {
        vi: [
          "“Đằng sau những câu chuyện của bạn là chính câu chuyện của mẹ, vì mẹ là nơi bạn bắt đầu.” (Mitch Albom, For One More Day). Sinh ra và lớn lên trong gia đình mà người phụ nữ luôn chiếm số lượng ưu thế, hình ảnh người phụ nữ Á Đông, đặc biệt hình ảnh người mẹ luôn là nguồn cảm hứng vô tận trong tôi.",
          "Tôi mô tả người phụ nữ của mình với cơ thể tròn đầy, được định hình bởi các sắc thái màu trơn đồng điệu cùng thiên nhiên bằng những nét vẽ mềm mại và mảng màu mịn. Việc sử dụng các gam màu xanh, tím, hồng nhằm kích thích trí tưởng tượng; đối lập với vẻ đẹp đầy chất thơ ấy là những gương mặt đôi khi xa cách, đầy thách thức, lúc lại được che đi bởi chiếc mặt nạ không biểu hiện cảm xúc.",
          "Lấy cảm hứng từ chủ nghĩa hiện thực huyền ảo, tôi tạo ra thế giới mới qua việc tiếp tục đặt câu hỏi về trạng thái vô thức trong khi ngủ của chúng ta. Thiên nhiên cũng đóng vai trò quan trọng và được nhấn mạnh bằng những thân cây khổng lồ tạo cảm giác mênh mông, gợi lên cả vẻ đẹp đồng quê lẫn sự hoang dã tiềm ẩn.",
          "Nghệ thuật cho phép tôi đối diện với cảm xúc, tìm thấy bản ngã và tạo ra “vũ trụ học” của riêng mình. Cho dù ở thế giới thực, người phụ nữ tìm thấy sự yên bình, phấn khích hay cô đơn, đau khổ, thì trong thế giới của tôi, người phụ nữ và vạn vật luôn được trân trọng và tôn kính."
        ],
        en: [
          "“Behind your story is your mother's story, because your mother is where you start.” (Mitch Albom, For One More Day). Born and raised in a family where women always formed the majority, the image of the Asian woman, especially the figure of the mother, has been an endless source of inspiration for me.",
          "I depict my women with full, rounded bodies, defined by solid fields of color in harmony with nature, rendered through soft lines and smooth tones to evoke a dreamlike setting. My deliberate choice of blues, purples, and pinks is intended to stimulate the imagination, contrasting with faces that are at times distant and defiant or concealed behind expressionless masks.",
          "Drawing inspiration from magical realism, I create new worlds through an ongoing inquiry into our sleeping unconsciousness. Nature plays an equally vital role, emphasized by oversized trees and organic forms that evoke both pastoral beauty and an unmistakable latent wildness.",
          "Art allows me to confront my emotions, discover my true self, and construct my very own cosmology. Within my world, women and all living things are always cherished and revered."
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
        vi: "Góp mặt cùng hơn 100 tác phẩm trong dự án triển lãm liên không gian “Dạ Lửa” do Mơ Art Space, Vin Gallery và Gallery Medium đồng tổ chức, Iris Sa mang đến một nốt trầm huyền ảo về ký ức và sự tái sinh.",
        en: "Participating alongside 100 works in the multi-venue project “Womb of Fire” co-organized by Mơ Art Space, Vin Gallery, and Gallery Medium, Iris Sa contributes a luminous nocturnal meditation on memory and renewal."
      },
      body: {
        vi: [
          "Dự án “Dạ Lửa” (Womb of Fire, 2025) do giám tuyển Đỗ Tường Linh khởi xướng và đồng tổ chức bởi Vin Gallery, Gallery Medium & Mơ Art Space kết nối nhiều thế hệ nghệ sĩ nữ và phi nhị nguyên tại Việt Nam và hải ngoại.",
          "Giữa bức tranh đa thanh ấy, tác phẩm của Iris Sa nổi bật nhờ bầu không khí trầm lắng và khả năng chuyển hóa những trải nghiệm riêng tư thành biểu tượng phổ quát — nơi nỗi mong manh và sức mạnh nội tại cùng song hành."
        ],
        en: [
          "Initiated by curator Đỗ Tường Linh and co-organized by Vin Gallery, Gallery Medium & Mơ Art Space (2025), “Womb of Fire” gathers generations of Vietnamese, diasporic, and non-binary artists into a living counter-archive of feminine resilience and creative labor.",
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
        vi: "Triển lãm cá nhân đầu tiên của Iris Sa quy tụ 29 tác phẩm sơn dầu trên toan và 5 tác phẩm gốm nung vẽ tay (2023–2026) trong một không gian sắp đặt giàu tính điện ảnh do Đỗ Tường Linh giám tuyển.",
        en: "Iris Sa’s debut solo exhibition brings together 29 oil paintings on canvas and 5 hand-painted sculptural ceramic vessels (2023–2026) in an atmospheric spatial installation curated by Đỗ Tường Linh."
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
        vi: "Không gian trưng bày giới thiệu sự đối thoại giữa hội họa sơn dầu (“Trên lưng một giấc mơ”) và điêu khắc gốm vẽ tay (“Tĩnh thai”) của Iris Sa tới các nhà sưu tầm và giám tuyển châu Á.",
        en: "A focused presentation introducing the dialogue between Iris Sa’s oil painting (“On the Back of a Dream”) and painted ceramic sculpture (“Stillwomb”) to collectors and curators across Asia."
      }
    },
    {
      id: "womb-of-fire-exh",
      type: { vi: "Triển lãm nhóm liên không gian", en: "Multi-Venue Group Exhibition" },
      title: { vi: "Dạ Lửa (Womb of Fire)", en: "Womb of Fire (Dạ Lửa)" },
      curator: "Đỗ Tường Linh",
      venue: { vi: "Mơ Art Space · Vin Gallery · Gallery Medium", en: "Mơ Art Space · Vin Gallery · Gallery Medium" },
      date: { vi: "2025", en: "2025" },
      image: "assets/images/works/10-between-flesh-and-dream.jpg",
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
        year: "2025",
        vi: "Dạ Lửa (Womb of Fire), Giám tuyển: Đỗ Tường Linh — Vin Gallery, Gallery Medium & Mơ Art Space, Việt Nam",
        en: "Womb of Fire (Dạ Lửa), Curated by Đỗ Tường Linh — Vin Gallery, Gallery Medium & Mơ Art Space, Vietnam"
      },
      {
        year: "2025",
        vi: "ART021 Shanghai Contemporary Art Fair, Thượng Hải, Trung Quốc",
        en: "ART021 Shanghai Contemporary Art Fair, Shanghai, China"
      }
    ],
    press: [
      { publication: "Mơ Art Space", title: "Catalogue “Where Shadows Breathe” — Essay by Đỗ Tường Linh & Artist Statement", year: "2026" },
      { publication: "Saigoneer", title: "Where Shadows Breathe — Iris Sa’s Debut Solo Exhibition at Mơ Art Space", year: "2026" },
      { publication: "Hanoi Grapevine", title: "Solo Exhibition “Where Shadows Breathe” by Iris Sa", year: "2026" },
      { publication: "L’Officiel Vietnam / Art Nation", title: "Womb of Fire (Dạ Lửa) — Contemporary Women & Non-Binary Artists", year: "2025" }
    ]
  }
};
