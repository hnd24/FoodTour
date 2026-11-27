# Ăn Gì Sài Gòn

Sổ tay ăn uống nhỏ cho TP. Hồ Chí Minh: **10 quán** chia theo 3 nền ẩm thực **Hàn · Hoa · Việt**.
Mỗi quán có ảnh (vuốt / thumbnail / xem toàn màn hình), món nổi bật, giá, giờ mở cửa và nút
**Mở Google Maps** cho từng chi nhánh có địa chỉ.

Trang tĩnh thuần HTML/CSS/JS, **không cần build**. Hiệu ứng dùng GSAP 3 + ScrollTrigger và cuộn
mượt bằng Lenis (đều nằm sẵn trong `assets/vendor/`, không gọi CDN). Không có GSAP thì trang vẫn
hiển thị đầy đủ, chỉ không có hiệu ứng; bật "giảm chuyển động" trên máy cũng tắt hết hiệu ứng.

## Chạy trên máy

```bash
cd FoodTour
python3 -m http.server 5173
# mở http://127.0.0.1:5173/
```

Nên mở qua một web server như trên thay vì nhấp đúp `index.html` (`file://`), để ảnh và script
tải giống khi chạy thật.

## Cấu trúc thư mục

```
index.html            khung trang: loader, topbar, dock Hàn/Hoa/Việt, hero, footer, lightbox
assets/
  css/style.css       toàn bộ giao diện (mobile-first, breakpoint 600 / 900 / 1200)
  js/data.js          DỮ LIỆU: window.CUISINES + window.PLACES  ← sửa quán ở đây
  js/main.js          render thẻ quán từ data.js, carousel, lightbox, scrollspy, hiệu ứng
  img/<slug>/         ảnh của từng quán: 1.webp, 1-sm.webp, 2.webp, 2-sm.webp, …
  vendor/             gsap.min.js, ScrollTrigger.min.js, lenis.min.js (Lenis 1.3.x)
```

Thẻ quán được tạo bằng JavaScript nên trình duyệt tắt JS chỉ thấy một dòng nhắc (`<noscript>`).
Số quán trên hero ("03 quán Hàn"…) và trên đầu mỗi nhóm được tính lại từ `data.js` khi trang chạy.
Riêng thẻ `<meta>` mô tả / OG trong `index.html` là chữ cố định: nhớ sửa tay khi đổi số quán.

## Thêm / sửa một quán

Mở `assets/js/data.js` rồi thêm một object vào `window.PLACES`. Thứ tự trong mảng là thứ tự hiển
thị; quán đầu tiên của mỗi nền ẩm thực là thẻ lớn (feature).

```js
{
  slug: "tenquan",                 // id duy nhất, cũng là tên thư mục ảnh assets/img/tenquan/
  cuisine: "viet",                 // "han" | "hoa" | "viet" (id trong window.CUISINES)
  name: "Tên Quán",
  tagline: "Một dòng giới thiệu",  // tùy chọn
  desc: "Mô tả 1–2 câu.",
  dishes: ["Món 1", "Món 2"],      // tùy chọn, món đầu được tô màu
  price: "~40k – 80k / người",     // tùy chọn
  hours: "7:00 – 21:00",           // tùy chọn
  note: "Ghi chú thêm…",           // tùy chọn, hiện trong khung xám
  branches: [
    {
      label: "Chi nhánh Quận 3",   // tùy chọn
      address: "123 Đường ABC, P. X, TP.HCM",
      query: "Tên Quán, 123 Đường ABC, Hồ Chí Minh", // tùy chọn: chuỗi tìm trên Google Maps
    },
  ],
  photos: [
    { alt: "Tô bún nóng hổi" },                                    // kind mặc định "food"
    { alt: "Biển hiệu trước quán", kind: "sign" },
    { alt: "Bảng giá", kind: "menu" },
    { alt: "Bàn ghế trong quán", kind: "space" },
    { alt: "Đĩa bánh (ảnh minh họa)", illustrative: true,
      credit: { label: "Wikimedia Commons — Tác giả (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/…" } },
  ],
  credit: { label: "Tên nguồn", url: "https://…" },   // nguồn ảnh chung của quán
}
```

### Quy tắc

- **Nút Google Maps chỉ xuất hiện cho chi nhánh có `address`.** Quán không có địa chỉ cố định
  (ví dụ Kokoria có nhiều chi nhánh) để `branches: []` và ghi hướng dẫn vào `note`: thẻ sẽ không
  có nút bản đồ.
- Link bản đồ dùng `query` nếu có, nếu không thì dùng `"<name>, <address>"`.
- `photos[i]` tương ứng với file `assets/img/<slug>/<i+1>.webp` và `<i+1>-sm.webp`, nên thứ tự
  trong mảng phải khớp số thứ tự file.
- `photo.kind` (tùy chọn): `food` (mặc định, không gắn nhãn), `sign` → "Biển hiệu",
  `menu` → "Menu", `space` → "Không gian". Nhãn hiện trên ảnh, trên thumbnail và trong lightbox.
- `photo.illustrative: true`: gắn nhãn **"Ảnh minh họa"** cho ảnh không chụp tại quán.
- `photo.credit` (tùy chọn): nguồn riêng của một ảnh, ghi đè `place.credit` trong chú thích
  lightbox. Dòng "Ảnh: …" dưới mỗi thẻ chỉ ghi nguồn chung `place.credit`, kèm "+ N nguồn khác"
  nếu có ảnh mang nguồn riêng; nguồn chi tiết của từng ảnh xem trong chú thích lightbox.
- Thêm nền ẩm thực mới: thêm vào `window.CUISINES` (`id`, `index`, `name`, `native`, `blurb`),
  thêm link `<a class="dock__link" href="#<id>" data-target="<id>">` vào dock trong `index.html`
  và màu `--c` tương ứng trong CSS.
- Link sâu: `index.html#han`, `#hoa`, `#viet` hoặc `#<slug>` (vd. `#thieuky`) sẽ mở thẳng tới
  phần đó (bỏ qua màn mở đầu).

## Quy trình ảnh

Mỗi ảnh xuất ra **2 bản WebP**:

| File          | Cạnh dài tối đa | Dùng cho                                 |
|---------------|-----------------|------------------------------------------|
| `N.webp`      | 1280px          | màn lớn, lightbox                        |
| `N-sm.webp`   | 640px           | mobile, thumbnail, `src` mặc định        |

Ví dụ với ImageMagick / cwebp:

```bash
mkdir -p assets/img/tenquan
magick goc.jpg -auto-orient -resize '1280x1280>' -strip -quality 78 assets/img/tenquan/1.webp
magick goc.jpg -auto-orient -resize '640x640>'   -strip -quality 74 assets/img/tenquan/1-sm.webp
# hoặc: cwebp -q 78 -resize 1280 0 goc.jpg -o assets/img/tenquan/1.webp
```

Khung ảnh trên thẻ cắt theo tỉ lệ cố định (`object-fit: cover`), nên chọn ảnh có chủ thể ở giữa.
Ảnh đầu tiên là ảnh bìa của thẻ, nên là ảnh món ăn đẹp nhất.

## Bản quyền ảnh

Ảnh **thuộc về các nguồn được ghi** dưới mỗi thẻ quán và trong chú thích lightbox (blog ẩm thực,
báo, Wikimedia Commons…). Dự án chỉ dùng cho mục đích **cá nhân, phi thương mại** (chia sẻ với bạn
bè). Nếu đăng công khai hoặc dùng cho mục đích khác, hãy xin phép chủ ảnh hoặc thay bằng ảnh tự
chụp / ảnh giấy phép mở (CC0, CC BY, CC BY-SA, nhớ ghi đúng tác giả và giấy phép). Ảnh không
chụp tại quán phải có `illustrative: true`.

Địa chỉ, giờ mở cửa và giá chỉ để tham khảo, nên kiểm tra lại trên Google Maps trước khi đi.

## Deploy

Trang hoàn toàn tĩnh: chỉ cần đưa nguyên thư mục (có `index.html` ở gốc) lên bất kỳ static host nào.

- **GitHub Pages:** push repo lên GitHub → *Settings → Pages* → *Deploy from a branch* → chọn
  `main` / `/ (root)`. Trang sẽ ở `https://<user>.github.io/<repo>/` (đường dẫn trong code đều
  tương đối nên chạy được dưới thư mục con).
- **Netlify:** kéo thả thư mục vào app.netlify.com/drop, hoặc kết nối repo với build command để
  trống, publish directory là `.`.
- **Vercel:** `npx vercel` trong thư mục dự án, chọn framework "Other", không cần build command,
  output directory là `.`.

Sau khi có tên miền, đổi `og:image` trong `index.html` thành URL tuyệt đối để ảnh xem trước hiện
đúng khi chia sẻ link lên Facebook / Zalo / Messenger.
