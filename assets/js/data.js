/*
 * Dữ liệu quán ăn. Thêm / sửa quán chỉ cần chỉnh file này.
 *
 * - branches: danh sách địa chỉ. Mỗi chi nhánh có địa chỉ sẽ có nút Google Maps.
 *   Để trống `branches` (hoặc không có `address`) => KHÔNG hiển thị nút bản đồ.
 * - photos: ảnh nằm ở assets/img/<slug>/<n>.webp (bản lớn) và <n>-sm.webp (bản mobile).
 *   `illustrative: true` => gắn nhãn "Ảnh minh họa" (không phải ảnh chụp tại quán).
 */
window.CUISINES = [
  {
    id: "han",
    index: "01",
    name: "Hàn Quốc",
    native: "한식",
    blurb: "Gà rán sốt sánh, tokbokki kéo sợi phô mai và những bữa cơm Hàn giá sinh viên.",
  },
  {
    id: "hoa",
    index: "02",
    name: "Người Hoa",
    native: "華菜",
    blurb: "Chợ Lớn trong từng sợi mì trứng, xửng há cảo và xe khổ qua cà ớt giữa chợ.",
  },
  {
    id: "viet",
    index: "03",
    name: "Việt Nam",
    native: "Món Việt",
    blurb: "Bún cá miền Tây, bún Thái chua cay và bánh khọt vàng giòn kiểu Vũng Tàu.",
  },
];

window.PLACES = [
  /* ───────────── HÀN ───────────── */
  {
    slug: "kokoria",
    cuisine: "han",
    name: "Kokoria",
    tagline: "Chicken & Cheese",
    desc: "Chuỗi gà rán Hàn nổi tiếng với gà sốt kem hành béo nhẹ, gà sốt cay ngọt và chảo gà phô mai kéo sợi. Ăn kèm củ cải muối, kim chi và cơm trắng.",
    dishes: ["Gà sốt kem hành", "Chảo gà phô mai", "Gà sốt cay", "Tokbokki"],
    price: "~50k – 180k / người",
    note: "Nhiều chi nhánh khắp TP.HCM (Q.10, Bình Thạnh, Tân Bình, Gò Vấp, Thủ Đức…). Ghé chi nhánh gần bạn nhất.",
    branches: [],
    photos: [
      { alt: "Gà rán sốt cay và gà rán giòn kèm tokbokki tại Kokoria", kind: "food" },
      { alt: "Biển hiệu Kokoria Chicken & Cheese, 106 Lê Văn Duyệt (Bình Thạnh)", kind: "sign" },
      { alt: "Không gian quán tông gỗ, tường gạch tại Kokoria Bình Thạnh", kind: "space" },
      { alt: "Phòng ăn rộng, đông khách tại Kokoria Sư Vạn Hạnh", kind: "space", credit: { label: "emdoi.vn", url: "https://emdoi.vn/kokoria-su-van-hanh/" } },
      { alt: "Gà sốt kem hành và gà sốt cay cùng tokbokki, củ cải muối", kind: "food", credit: { label: "emdoi.vn", url: "https://emdoi.vn/kokoria-su-van-hanh/" } },
      { alt: "Gà sốt cay phủ mè", kind: "food" },
      { alt: "Gà rán giòn với sốt kem hành, kim chi và cơm", kind: "food" },
      { alt: "Mì tương đen và salad", kind: "food" },
    ],
    credit: { label: "emdoi.vn", url: "https://emdoi.vn/kokoria-binh-thanh/" },
  },
  {
    slug: "hanuri",
    cuisine: "han",
    name: "Hanuri",
    tagline: "Korean Fast Food",
    desc: "Quán Hàn “quốc dân” của sinh viên: phần ăn nhanh, giá mềm, kim chi và canh được thêm thoải mái. Thực đơn rộng từ cơm trộn, kimbap đến mì cay, lẩu.",
    dishes: ["Tokbokki phô mai", "Cơm trộn", "Kimbap", "Mì cay", "Canh kim chi"],
    price: "~40k – 100k / người",
    branches: [
      {
        label: "Chi nhánh Nguyễn Đình Chiểu",
        address: "284A Nguyễn Đình Chiểu, P. Xuân Hòa (Quận 3 cũ), TP.HCM",
        query: "Hanuri 284A Nguyễn Đình Chiểu, Hồ Chí Minh",
      },
      {
        label: "Chi nhánh Cộng Hòa",
        address: "51 Cộng Hòa, P. Tân Sơn Nhất (Tân Bình cũ), TP.HCM",
        query: "Hanuri 51 Cộng Hòa, Tân Bình, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Mâm món Hàn: canh kim chi, tokbokki, cơm trộn, kimbap", kind: "food" },
      { alt: "Không gian quán Hanuri với bàn ghế màu sắc và tivi", kind: "space" },
      { alt: "Bàn ăn trong quán Hanuri: mì tương đen, kimbap, cơm trộn, bảng đèn Hanuri phía sau", kind: "space", credit: { label: "MyTour", url: "https://mytour.vn/vi/blog/bai-viet/danh-sach-16-nha-hang-han-quoc-sai-gon-dang-thu-hut-su-chu-y.html" } },
      { alt: "Cơm trộn thố đá, gà sốt, kimbap, mì lạnh và kim chi", kind: "food", credit: { label: "Mia.vn", url: "https://mia.vn/cam-nang-du-lich/top-nha-hang-han-quoc-sieu-ngon-15872" } },
      { alt: "Gà sốt, cơm trộn, tokbokki và mì xào", kind: "food" },
    ],
    credit: {
      label: "MyTour",
      url: "https://mytour.vn/en/blog/bai-viet/top-11-famous-and-delicious-korean-restaurants-in-tan-binh-district-ho-chi-minh-city-mytour.html",
    },
  },
  {
    slug: "sinhdoi",
    cuisine: "han",
    name: "Sinh Đôi Korean Eats",
    tagline: "쌍둥이 코리안 이츠",
    desc: "Tiệm Hàn nhỏ trong hẻm Nguyễn Gia Trí, giá sinh viên mà phần ăn đầy đặn: mandu, tok phô mai, cơm trộn heo xào cay, gà lửa phô mai và sườn om cho nhóm.",
    dishes: ["Mandu", "Tok phô mai", "Cơm trộn heo cay", "Gà lửa phô mai", "Sườn om"],
    price: "~60k – 120k / người",
    hours: "10:30 – 21:30 (nhận order đến 21:00)",
    branches: [
      {
        address: "29/26 Nguyễn Gia Trí, P. Thạnh Mỹ Tây (Bình Thạnh cũ), TP.HCM",
        query: "Sinh Doi Korean Eats, 29/26 Nguyễn Gia Trí, Bình Thạnh, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Tokbokki sốt cay với trứng (ảnh minh họa)", kind: "food", illustrative: true, credit: { label: "Wikimedia Commons — Kimseoeun2023079825 (CC0)", url: "https://commons.wikimedia.org/wiki/File:Garaetteok_Tteokbokki.jpg" } },
      { alt: "Kimbap cuộn (ảnh minh họa)", kind: "food", illustrative: true, credit: { label: "Wikimedia Commons — ProjectManhattan (CC0)", url: "https://commons.wikimedia.org/wiki/File:Gimbap.jpg" } },
      { alt: "Lẩu quân đội budae jjigae (ảnh minh họa)", kind: "food", illustrative: true, credit: { label: "Wikimedia Commons — Dlunch (CC BY-SA 2.5)", url: "https://commons.wikimedia.org/wiki/File:Budae_jjigae_after_boiling.jpg" } },
    ],
    credit: {
      label: "Wikimedia Commons (ảnh minh họa)",
      url: "https://commons.wikimedia.org/wiki/File:Garaetteok_Tteokbokki.jpg",
    },
  },

  /* ───────────── HOA ───────────── */
  {
    slug: "thieuky",
    cuisine: "hoa",
    name: "Thiệu Ký Mì Gia",
    tagline: "紹記 · hơn 70 năm",
    desc: "Bắt đầu từ một xe mì rong, Thiệu Ký giữ nghề làm mì trứng thủ công với nước tro nên sợi dai, giòn. Ngôi sao là mì khô dầu hào, ăn kèm xá xíu, hoành thánh và chén súp nóng.",
    dishes: ["Mì khô dầu hào", "Xá xíu", "Hoành thánh", "Há cảo"],
    price: "từ ~35k / tô",
    branches: [
      {
        address: "66/5 Lê Đại Hành, P. Minh Phụng (Quận 11 cũ), TP.HCM",
        query: "Thiệu Ký Mì Gia, 66/5 Lê Đại Hành, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Gắp sợi mì trứng vàng ươm", kind: "food" },
      { alt: "Biển hiệu Thiệu Ký 紹記 và quầy mì trong hẻm Lê Đại Hành", kind: "sign" },
      { alt: "Phòng ăn trong nhà, sạch sẽ với ghế nhựa đỏ", kind: "space" },
      { alt: "Đầu bếp trụng mì và chan súp ở quầy", kind: "space" },
      { alt: "Làm mì thủ công bằng máy cán", kind: "space" },
      { alt: "Bảng menu Thiệu Ký trên bàn cùng há cảo, xíu mại", kind: "menu" },
      { alt: "Mì xá xíu và chén súp", kind: "food" },
      { alt: "Tô mì khô dầu hào", kind: "food" },
    ],
    credit: { label: "Mia.vn", url: "https://mia.vn/cam-nang-du-lich/thieu-ky-mi-gia-sai-gon-17663" },
  },
  {
    slug: "khoqua",
    cuisine: "hoa",
    name: "Khổ Qua Cà Ớt",
    tagline: "Hương vị Khách Gia giữa chợ",
    desc: "Xe đẩy trong chợ Phùng Hưng bán món nhồi kiểu Hakka: khổ qua, cà tím, ớt, đậu hũ nhồi chả cá, chan nước sốt sệt đậm đà. Ăn khô, ăn với mì hay cơm đều hợp.",
    dishes: ["Khổ qua nhồi", "Ớt nhồi chả cá", "Cà tím nhồi", "Đậu hũ nhồi"],
    price: "~25k – 60k / phần",
    branches: [
      {
        address: "222 Phùng Hưng, P. Chợ Lớn (Quận 5 cũ), TP.HCM",
        query: "Khổ qua cà ớt, 222 Phùng Hưng, Chợ Lớn, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Gắp ớt nhồi chả cá từ tô khổ qua cà ớt", kind: "food" },
      { alt: "Bảng hiệu “Quán Khổ Qua Cà Ớt” và xe bán giữa chợ Phùng Hưng", kind: "sign" },
      { alt: "Chủ xe khổ qua cà ớt bên nồi nước sốt", kind: "space" },
      { alt: "Đĩa khổ qua, cà tím, ớt nhồi chan nước sốt", kind: "food" },
      { alt: "Khay ớt đỏ nhồi chả cá", kind: "food" },
      { alt: "Khay chả cá và đậu hũ nhồi trên xe", kind: "food" },
      { alt: "Phần ăn khô rắc đậu phộng", kind: "food" },
      { alt: "Mì vàng chan nước sốt với khổ qua, cà tím nhồi", kind: "food" },
    ],
    credit: {
      label: "Saigoneer",
      url: "https://saigoneer.com/saigon-street-food-restaurants/19729-h%E1%BA%BBm-gems-saigon-s-hakka-culture-lives-in-d5-s-kh%E1%BB%95-qua-c%C3%A0-%E1%BB%9Bt",
    },
  },
  {
    slug: "hacao",
    cuisine: "hoa",
    name: "Há Cảo Kiều Ký",
    tagline: "Xe há cảo gia truyền",
    desc: "Xe há cảo hơn 20 năm trong khu chợ đường Lão Tử. Xửng đầy đủ nhân: tôm, cua, sò điệp, hẹ, bó xôi, rong biển… cùng bánh bao, chấm hắc xì dầu và tương ớt.",
    dishes: ["Há cảo tôm", "Há cảo sò điệp", "Bánh xếp hẹ", "Bánh bao"],
    price: "~5k – 10k / viên",
    hours: "khoảng 7:00 – 18:00",
    branches: [
      {
        address: "43 Lão Tử, P. Chợ Lớn (Quận 5 cũ), TP.HCM",
        query: "Há Cảo Kiều Ký, 43 Lão Tử, Quận 5, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Xửng há cảo nhiều loại nhân", kind: "food" },
      { alt: "Xe đẩy với bảng hiệu “Điểm Tâm Kiều Ký” và danh sách món", kind: "sign", credit: { label: "Kenh14", url: "https://kenh14.vn/hang-ha-cao-kieu-singapore-cua-nang-dau-viet-o-sai-gon-an-trong-cho-ma-ngon-hon-nhieu-nha-hang-that-la-20170815153816615.chn" } },
      { alt: "Xe há cảo và mấy bộ bàn ghế nhựa trên vỉa hè Lão Tử", kind: "space", credit: { label: "Kenh14", url: "https://kenh14.vn/hang-ha-cao-kieu-singapore-cua-nang-dau-viet-o-sai-gon-an-trong-cho-ma-ngon-hon-nhieu-nha-hang-that-la-20170815153816615.chn" } },
      { alt: "Chủ quán lấy há cảo cho khách mua mang về", kind: "space", credit: { label: "Kenh14", url: "https://kenh14.vn/hang-ha-cao-kieu-singapore-cua-nang-dau-viet-o-sai-gon-an-trong-cho-ma-ngon-hon-nhieu-nha-hang-that-la-20170815153816615.chn" } },
      { alt: "Nồi hấp há cảo và xíu mại", kind: "food" },
      { alt: "Các xửng há cảo, xíu mại vừa hấp trên xe", kind: "food", credit: { label: "Kenh14", url: "https://kenh14.vn/hang-ha-cao-kieu-singapore-cua-nang-dau-viet-o-sai-gon-an-trong-cho-ma-ngon-hon-nhieu-nha-hang-that-la-20170815153816615.chn" } },
      { alt: "Bánh bao nhân xá xíu", kind: "food" },
      { alt: "Há cảo hẹ xanh", kind: "food" },
    ],
    credit: {
      label: "GrabFood Blog",
      url: "https://www.grab.com/vn/en/food-blog/talk-of-the-town/tphcm-xe-ha-cao-gia-truyen-hon-20-nam-o-khu-cho-lon/",
    },
  },
  {
    slug: "phanh",
    cuisine: "hoa",
    name: "Há Cảo Phánh",
    tagline: "Xe há cảo trong chung cư",
    desc: "Xe hàng gia truyền của người Hoa nằm trong khu chung cư Nguyễn Trãi, bán từ năm 1993. Há cảo vỏ mỏng nhân tôm thịt, xíu mại, bánh xếp hẹ; món tủ là hoành thánh lá nước dùng thanh, ngoài ra còn bánh bột, mì xào.",
    dishes: ["Hoành thánh lá", "Há cảo hẹ – thịt", "Xíu mại", "Bánh xếp", "Mì xào"],
    price: "bình dân, ~10k – 12k / phần",
    hours: "khoảng 7:00 – 18:00",
    branches: [
      {
        address: "12 Lô B, Chung cư Nguyễn Trãi, P. An Đông (Quận 5 cũ), TP.HCM",
        query: "Há Cảo Phánh, Lô B Chung cư Nguyễn Trãi, An Đông, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Nồi hấp đầy há cảo, xíu mại và bánh xếp hẹ", kind: "food" },
      { alt: "Hai mẹ con chủ quán bên xe há cảo", kind: "space" },
      { alt: "Quầy xe với mì, rau hẹ và các nồi nguyên liệu", kind: "space" },
      { alt: "Nồi hoành thánh lá đang sôi", kind: "food" },
      { alt: "Hai tô hoành thánh lá cùng tương ớt", kind: "food" },
      { alt: "Há cảo chấm tương ớt bên ly nước", kind: "food" },
      { alt: "Gắp mì xào với cải và đậu phộng", kind: "food" },
      { alt: "Mâm món đồng giá: mì xào, bánh đúc, há cảo", kind: "food" },
    ],
    credit: {
      label: "GrabFood Blog (@foodholicvn)",
      url: "https://www.grab.com/vn/food-blog/merchant-story/tp-hcm-dong-gia-10k-mon-nguoi-hoa-no-ne-ca-ngay/",
    },
  },

  /* ───────────── VIỆT ───────────── */
  {
    slug: "bunca",
    cuisine: "viet",
    name: "Bún Cá Châu Đốc",
    tagline: "Vị miền Tây giữa phố",
    desc: "Tô bún nước lèo vàng ươm màu nghệ, thơm ngải bún, cá lóc chắc thịt. Ăn kèm bông điên điển, rau muống bào và chút mắm ớt cho đúng điệu An Giang.",
    dishes: ["Bún cá lóc", "Thịt heo quay", "Bông điên điển", "Rau muống bào"],
    branches: [
      {
        address: "1138 Cách Mạng Tháng Tám, P. Tân Sơn Nhất, TP.HCM",
        query: "Bún cá Châu Đốc, 1138 Cách Mạng Tháng Tám, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Tô bún cá Châu Đốc (ảnh minh họa)", kind: "food", illustrative: true },
      { alt: "Nồi nước lèo nghệ sả (ảnh minh họa)", kind: "food", illustrative: true },
      { alt: "Cá lóc nhuộm nghệ (ảnh minh họa)", kind: "food", illustrative: true },
    ],
    credit: { label: "VnExpress", url: "https://vnexpress.net/bun-ca-chau-doc-dung-vi-giua-sai-gon-3681877.html" },
  },
  {
    slug: "bunthai",
    cuisine: "viet",
    name: "Bún Thái Út Nhất",
    tagline: "Bún Thái kiểu Hong Kong",
    desc: "Quán nhỏ trong chung cư Ấn Quang với tô bún Thái lạ miệng: nước dùng chua cay nhẹ, thêm nước cốt dừa béo. Đầy tôm, mực, bò, cá viên và rau muống giòn.",
    dishes: ["Bún Thái hải sản", "Tôm", "Mực", "Bò", "Cá viên"],
    price: "~35k / tô",
    hours: "6:00 – 13:00 & 16:00 – 22:00",
    branches: [
      {
        address: "Lô E, Chung cư Ấn Quang, P. Vườn Lài (Q.10 cũ), TP.HCM",
        query: "Bún Thái Út Nhất, Lô E Chung cư Ấn Quang, Quận 10, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Tô bún Thái với tôm, mực, cá viên", kind: "food" },
      { alt: "Hai tô bún Thái và nước chấm xanh", kind: "food" },
      { alt: "Cận cảnh tô bún Thái hải sản", kind: "food" },
    ],
    credit: {
      label: "GrabFood Blog (@damanfood, @chanlovefoods)",
      url: "https://www.grab.com/vn/food-blog/talk-of-the-town/tphcm-co-gi-o-to-bun-thai-huong-vi-hong-kong-nay/",
    },
  },
  {
    slug: "banhkhot",
    cuisine: "viet",
    name: "Bánh Khọt Vũng Tàu Khanh",
    tagline: "Hơn 30 năm đổ khuôn",
    desc: "Quán bánh khọt lâu năm trong cư xá Bắc Hải. Bánh vàng giòn rìa, nhân tôm, rắc ruốc tôm và hành phi; cuốn cải xanh, rau sống, đu đủ bào rồi chấm nước mắm chua ngọt.",
    dishes: ["Bánh khọt tôm", "Cải xanh cuốn", "Đu đủ bào", "Nước mắm chua ngọt"],
    branches: [
      {
        address: "7 Đồng Nai, Cư xá Bắc Hải, P. Hòa Hưng, TP.HCM",
        query: "Bánh Khọt Vũng Tàu Khanh, 7 Đồng Nai, Cư xá Bắc Hải, Hồ Chí Minh",
      },
    ],
    photos: [
      { alt: "Bánh khọt quán Khanh ăn kèm cải xanh và rau sống", kind: "food" },
      { alt: "Phần bánh khọt tôm mực của quán Khanh với đu đủ bào, rau sống và nước mắm", kind: "food", credit: { label: "Mia.vn (ảnh: yuchuan wu)", url: "https://mia.vn/cam-nang-du-lich/top-quan-banh-khot-tai-sai-gon-17985" } },
      { alt: "Đĩa bánh khọt vàng giòn (ảnh minh họa)", kind: "food", illustrative: true, credit: { label: "Wikimedia Commons — Phương Huy (CC0)", url: "https://commons.wikimedia.org/wiki/File:Phan_Thi%E1%BA%BFt_ng24th7n2023_(b%C3%A1nh_kh%E1%BB%8Dt)_(1).jpg" } },
      { alt: "Bánh khọt nhân tôm (ảnh minh họa)", kind: "food", illustrative: true, credit: { label: "Wikimedia Commons — Baoothersks (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_kh%E1%BB%8Dt_by_Baoothersks.jpg" } },
    ],
    credit: { label: "VinWonders", url: "https://vinwonders.com/vi/wonderpedia/news/banh-khot-sai-gon/" },
  },
];
