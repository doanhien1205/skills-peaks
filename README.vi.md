# Skills Peaks

[English](README.md) · **Tiếng Việt** · [Mở trang](https://skills.dat.edu.vn)

![Tìm kiếm, lọc theo bảng xếp hạng, mở lệnh cài của một skill, rồi đổi ngôn ngữ và giao diện tối](docs/media/demo.gif)

Những skill mạnh nhất cho AI agent, gom về một chỗ. Mỗi chợ skill có bảng xếp hạng riêng; Skills Peaks đặt chúng cạnh nhau: lấy ảnh chụp dữ liệu hằng ngày của [Best Skills](https://github.com/LinklyAI/best-skills) về **skills.sh**, **ClawHub** và **SkillHub CN**, gộp bảy bảng Top 100 thành một dòng cho mỗi skill, và cho bạn một bảng duy nhất để chọn.

Ảnh chụp ngày 11/12/2026 kèm trong kho có **444 skill**, **100 repo skill nhiều sao nhất** và **74 nhà phát hành chính chủ**.

Đây là một trang tĩnh: không máy chủ, không tài khoản, không theo dõi người dùng.

## Tính năng

| | |
| --- | --- |
| Một catalog, bảy bảng xếp hạng | Best 100, cài nhiều nhất, tăng nhanh 7 ngày, mới nổi, chính chủ, cập nhật tích cực, được bàn tán |
| Tìm, lọc, sắp xếp | Tìm theo chữ, lọc theo bảng xếp hạng, nhóm và nền tảng, bấm tên cột để sắp xếp |
| Cài bằng một lần bấm | Bấm một dòng để xem lệnh cài, nút sao chép, số liệu từng nền tảng và liên kết |
| Repo và nhà phát hành | 100 repo nhiều sao nhất, và các nhà phát hành chính chủ kèm lối tắt về catalog |
| Nhóm | Biểu đồ 14 nhóm, bấm một cột để mở bảng đã lọc |
| 13 ngôn ngữ | Tự chọn theo trình duyệt và ghi nhớ; tiếng Ả Rập lật bố cục sang phải-qua-trái |
| Sáng và tối | Theo giao diện của hệ thống |
| Tự cập nhật | Mỗi lần mở, trang tự tìm ảnh chụp mới hơn ở nguồn; không tới được nguồn thì dùng bản kèm sẵn |

## Chạy thử

Chỉ cần Python 3:

```bash
git clone https://github.com/doanhien1205/skills-peaks.git
cd skills-peaks
python3 tools/build.py                      # dựng trang tĩnh vào dist/
python3 -m http.server 8000 -d dist         # http://localhost:8000
```

`node tools/check.mjs` kiểm tra bản dựng, dữ liệu kèm theo và việc mọi ngôn ngữ có đủ mọi chuỗi. CI chạy đúng lệnh này.

## Làm mới dữ liệu kèm theo

Trang đang chạy đã tự lấy dữ liệu mới mỗi ngày. Để cập nhật bản nằm trong `data/`:

```bash
git clone --depth 1 https://github.com/LinklyAI/best-skills /tmp/best-skills
python3 tools/merge.py /tmp/best-skills YYYY-MM-DD data/catalog.json
cp /tmp/best-skills/data/YYYY-MM-DD/rankings/top-repos.csv data/repos.csv
cp /tmp/best-skills/data/YYYY-MM-DD/rankings/official-vendors.csv data/vendors.csv
```

## Triển khai

Thư mục `dist/` chạy được trên mọi dịch vụ lưu trữ trang tĩnh. Với Cloudflare Pages, chọn một trong hai cách:

1. **Nối kho trong bảng điều khiển Cloudflare** — lệnh build `python3 tools/build.py`, thư mục xuất `dist`.
2. **Dùng workflow có sẵn** — `.github/workflows/deploy.yml` triển khai mỗi lần đẩy vào `main`, sau khi kho có secret `CLOUDFLARE_API_TOKEN` và variable `CLOUDFLARE_ACCOUNT_ID`. Chưa đủ hai giá trị này thì job được bỏ qua. Tên dự án mặc định là `skills-peaks`; đặt variable `CLOUDFLARE_PAGES_PROJECT` để đổi.

## Cấu trúc

```
src/index.src.html   giao diện, kiểu dáng và mã của trang trong một tệp
src/i18n.js          toàn bộ chuỗi giao diện của 13 ngôn ngữ
src/shim.js          phần tải dữ liệu: bản kèm sẵn trước, rồi tìm bản mới hơn
tools/merge.py       gộp bảy tệp CSV xếp hạng thành data/catalog.json
tools/build.py       dựng dist/, kèm các header bảo mật
tools/check.mjs      kiểm tra bản dựng, dữ liệu và bản dịch
data/                ảnh chụp dữ liệu kèm theo
docs/media/          ảnh và GIF cho README
```

## Cách đọc số liệu

- Phép gộp không đổi con số nào. Mỗi skill giữ đúng số mà nền tảng của nó báo.
- Lượt cài trên skills.sh và lượt tải trên ClawHub hay SkillHub là hai phép đo khác nhau, nên chỉ so sánh trong cùng một nền tảng.
- Chân trang ghi rõ bạn đang xem ảnh chụp ngày nào.

## Ghi công và giấy phép

- Dữ liệu: [Best Skills](https://github.com/LinklyAI/best-skills) của @BlueeonY (CC BY 4.0).
- D3 (ISC), phông Be Vietnam Pro (OFL).
- Mã nguồn theo giấy phép [MIT](LICENSE). Dữ liệu trong `data/` vẫn theo CC BY 4.0. Thay đổi được ghi trong [changelog](CHANGELOG.md).

Thứ hạng và số liệu là ảnh chụp những gì mỗi chợ skill báo trong ngày ghi ở chân trang. Hãy đọc mã nguồn của một skill trước khi cài.
