# VSTEP Preparation · Teacher Hà Chí Thanh

Khóa luyện thi VSTEP dạng web tĩnh (HTML thuần, không cần build).

## Cấu trúc

```
index.html                  Trang chủ với 21 bài học theo 3 giai đoạn
syllabus.html               Đề cương 21 unit: mục tiêu, ngữ pháp, 24 từ vựng, số buổi
data/syllabus.js            Dữ liệu 21 unit, sinh tự động từ sheet "Syllabus 21 unit"
data/Syllabus_VSTEP_21_unit.xlsx  File Excel đề cương gốc (đủ 7 sheet)
data/lessons.js             Đường dẫn đến từng bài học
tools/build_syllabus.py     Script chuyển file Excel → data/syllabus.js
units/                      Các bài học (Unit 1–21)
homework/unit-01/           Hai đề Listening và Reading về tính cách
practice/speaking/          Luyện nói B1 theo Part 1, 2 và 3
practice/writing/           Lý thuyết Task 1, Task 2 và luyện viết có chấm điểm
```

Mỗi bài gồm 7 phần Vocabulary · Grammar · Listening · Speaking · Reading · Writing · Unit Test.

Unit 14–21 dùng giao diện và các chức năng của [Unit 13 · Travel](units/unit-13-travel.html).
Mỗi bài giữ 24 mục từ, nghĩa tiếng Việt, cụm từ ví dụ và tiêu đề bài đọc đầu tiên theo
[đề cương Excel](data/Syllabus_VSTEP_21_unit.xlsx). Các bài đọc, kịch bản nghe, câu hỏi và bài mẫu
được biên soạn mới theo mục tiêu và trọng tâm ngữ pháp của từng unit. Phần Listening dùng
giọng đọc của trình duyệt và có bản chép lời.

## Homework · Unit 1

Chọn **Homework · Listening & Reading** ở đầu [Unit 1](units/unit-01-personality.html)
hoặc [mở trang bài tập](homework/unit-01/index.html). Mỗi đề có đồng hồ riêng, lưu bài
trên trình duyệt và tự nộp khi hết giờ. Thời gian vẫn trôi nếu đóng trang. Khi mở lại,
trang kiểm tra thời hạn trước khi cho làm tiếp.

Hai đề luyện tổng hợp cho chủ đề **Personality** trích từ
[Đề Thi Trắc Nghiệm](https://dethitracnghiem.vn/thi-thu-vstep/) và
[Làm Trắc Nghiệm](https://lamtracnghiem.com/luyen-thi-vstep/). Mục **Nguồn học liệu và cấu trúc đề**
ghi số đề, khoảng câu gốc và mốc nghe. Đáp án và lời giải tiếng Việt được biên soạn theo
dẫn chứng trong bản thu và bài đọc. Một số lựa chọn được chỉnh cho rõ nghĩa và đổi thứ tự.

- Listening có 35 câu trong 40 phút. Tám đoạn ngắn luyện nghe chi tiết trong đời sống.
  Ba hội thoại và ba bài nói khai thác sự đúng giờ, cảm xúc nhất thời, tính độc lập,
  ấn tượng ban đầu, động cơ hành vi và giao tiếp phi ngôn ngữ. Trang phát 14 đoạn từ
  5 tệp MP3 trực tuyến trên hai trang nguồn. Học viên cần kết nối mạng và có thể nghe lại.
- Reading có 40 câu trong 60 phút. Mỗi bài có 10 câu. Bốn văn bản về sự tận tâm,
  tính khiêm tốn, sự kiên trì và cảm xúc được trích gọn. Số đoạn cùng vị trí chèn câu
  được đánh theo bản hiển thị trên web.
- Sau khi nộp, chọn một câu để xem giải thích, chuyển đến đoạn văn hoặc nghe lại từ
  mốc tương ứng. Mục **Personality** liên hệ từng đoạn với nội dung Unit 1.

Khi chỉnh đề, `cue` trong `listening.js` là số giây từ đầu tệp gốc. Trong `reading.js`,
`cue` là số thứ tự đoạn văn, dùng 0 cho câu hỏi toàn bài. `answer` đánh số từ 0 đến 3.
Khi đổi thứ tự câu hỏi hoặc lựa chọn, tăng phiên bản khóa lưu bài trong `homework.js`.

## Practice · Luyện kỹ năng B1

Chọn **Speaking** hoặc **Writing** trong mục [Practice](index.html#practice) trên trang chủ.
Hai phần chạy trực tiếp từ repo này, không cần tải dữ liệu từ hai repo gốc khi triển khai.

- [Speaking](practice/speaking/index.html) có 45 câu hỏi chủ đề Hobbies. Chỉnh ngân hàng câu hỏi trong `practice/speaking/questions.js` theo trường `part`.
- [Writing](practice/writing/index.html) có 16 đề Task 1 và 18 đề Task 2. Chỉnh `task1` và `task2` trong `practice/writing/questions.js`. Hai trang lý thuyết nằm trong `task1-theory.html` và `task2-theory.html` cùng thư mục.

Giữ nguyên `id` của các đề hiện có để bản nháp và bản ghi trên trình duyệt vẫn gắn với đúng đề. Khi thêm đề, dùng `id` mới và cập nhật số lượng trên trang chủ và trang Writing.

Để thử trên máy, chạy `python3 -m http.server 3000 --bind 127.0.0.1` từ thư mục gốc của repo.
Ghi âm cần HTTPS hoặc localhost và quyền dùng micro. Tính năng chuyển giọng nói thành văn bản dùng nhận dạng của trình duyệt hoặc tải mô hình Whisper qua mạng.

Dữ liệu được nhập từ `thanh990522/vstep-b1-speaking-lab` (`549b263`, gồm cả dữ liệu Writing) và `thanh990522/vstep-b1-writing` (`715ed30`, giao diện Writing). Các thay đổi sau này ở hai repo gốc không tự đồng bộ.

## Định dạng bài học theo đề VSTEP

Áp dụng cho mọi unit. Unit 1–5 (bài gốc của giáo viên) đã được cập nhật theo định dạng này;
riêng 4 bài đọc của Unit 1–5 giữ nguyên bản gốc, dài 442–515 từ.

| Kỹ năng | Định dạng |
|---|---|
| Listening | 35 câu: Part 1 · 8 thông báo ngắn × 1 câu; Part 2 · 3 hội thoại × 4 câu; Part 3 · 3 bài nói × 5 câu |
| Reading | 4 bài đọc, mỗi bài 400–500 từ, 10 câu, 15 phút một bài |
| Speaking | Part 1 · 2 chủ đề × 3 câu; Part 2 · tình huống, chọn 1 trong 3 phương án; Part 3 · chủ đề có sơ đồ ý + câu hỏi phụ |
| Writing | 4 đề: **Task 1A, 1B** là thư / email (ít nhất 120 từ, khoảng 20 phút), hai dạng khác nhau (ví dụ thân mật và trang trọng); **Task 2A, 2B** là bài luận (ít nhất 250 từ, khoảng 40 phút), hai dạng khác nhau (opinion, discussion, advantages – disadvantages, causes – solutions, two-part question) |
| Unit Test | 50 câu: 25 từ vựng chỉ dùng Set 1–2 (không dùng từ Set 3, kể cả làm phương án nhiễu) + 25 ngữ pháp |

Gợi ý Speaking dùng từ và cụm từ phù hợp với trình độ B1–B2. Tránh từ thuộc Set 3 của cả 21 unit
trong ngân hàng từ, khung câu, phương án lựa chọn, sơ đồ ý và câu trả lời mẫu, kể cả ở mục Practice.

Vị trí đáp án trắc nghiệm (Listening, Reading, bài tập ngữ pháp, Unit Test): mỗi unit một bộ đáp án riêng;
bốn chữ A–D xuất hiện đều nhau, không quá 3 câu liền nhau cùng một đáp án và không lặp theo chu kỳ kiểu ABCD.

Lời dẫn đề Writing theo khuôn VSTEP: thời gian gợi ý, số từ tối thiểu và câu
"Your response will be evaluated in terms of Task Fulfillment, Organization, Vocabulary and Grammar."

## Cập nhật bài học

Chỉnh file HTML tương ứng trong `units/`. Nếu đổi tên file, cập nhật đường dẫn trong
`data/lessons.js` để trang chủ và trang đề cương cùng mở đúng bài.

## Kiểm thử bài học

Các file HTML vẫn chạy độc lập. Khi sửa giao diện hoặc chức năng dùng chung, đối chiếu với
[Unit 13 · Travel](units/unit-13-travel.html). Giữ nội dung, thứ tự đáp án và tiền tố lưu dữ liệu
của từng bài (ví dụ `vstep01-` cho Unit 1).

Để chạy kiểm thử, dùng Node.js và Playwright tại thư mục gốc của repo.

```bash
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tools/test_lessons.cjs
node tools/test_homework.cjs
node tools/test_homework.cjs --audio
```

Bộ kiểm thử so sánh CSS và các đoạn mã dùng chung, kiểm tra liên kết từ trang chủ và đề cương,
đối chiếu tiêu đề và từng nhóm từ với đề cương, rồi thử 7 phần của mỗi bài trên Chromium.
Các bước kiểm tra bao gồm độ dài bài đọc và bài viết mẫu, chấm điểm, lưu nháp và bố cục màn hình nhỏ.
Phần nghe trong 7 tab mô phỏng dịch vụ đọc văn bản để kiểm tra các nút điều khiển.
Kiểm thử Homework mặc định kiểm tra khi mất kết nối. Tùy chọn `--audio` tải và phát
14 đoạn nghe thật trên Chromium, kiểm tra tạm dừng, tua và nghe lại theo dẫn chứng.

## Cập nhật đề cương

File Excel gốc nằm ở `data/Syllabus_VSTEP_21_unit.xlsx`. Khi sửa file này, chạy lại:

```bash
pip install openpyxl
python3 tools/build_syllabus.py data/Syllabus_VSTEP_21_unit.xlsx
```

Script chỉ đọc sheet "Syllabus 21 unit" và lấy: giai đoạn, chủ đề, mục tiêu, ngữ pháp (kèm ôn nối tiếp),
từ vựng 3 set, số buổi. Ký hiệu ✔ ✎ ◆ được bỏ đi. Các trang web chỉ dùng sheet này.
Lưu ý: repo đang công khai nên ai cũng tải được cả file Excel, kể cả các sheet không hiển thị trên web.

## Xem trực tuyến

Bật GitHub Pages (Settings → Pages → Deploy from a branch → chọn nhánh, thư mục `/`).
