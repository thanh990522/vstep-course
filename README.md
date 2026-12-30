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
homework/                   Danh sách bài tập và trình làm bài dùng chung
homework/unit-01/ … unit-21/   Đề Listening và Reading của từng Unit
practice/speaking/          Luyện nói B1 theo Part 1, 2 và 3
practice/writing/           Lý thuyết Task 1, Task 2 và luyện viết có chấm điểm
```

Mỗi bài gồm 7 phần Vocabulary · Grammar · Listening · Speaking · Reading · Writing · Unit Test.

Unit 14–21 dùng giao diện và các chức năng của [Unit 13 · Travel](units/unit-13-travel.html).
Mỗi bài giữ 24 mục từ, nghĩa tiếng Việt, cụm từ ví dụ và tiêu đề bài đọc đầu tiên theo
[đề cương Excel](data/Syllabus_VSTEP_21_unit.xlsx). Các bài đọc, kịch bản nghe, câu hỏi và bài mẫu
được biên soạn mới theo mục tiêu và trọng tâm ngữ pháp của từng unit. Phần Listening dùng
giọng đọc của trình duyệt và có bản chép lời.

## Homework · 21 Unit

Chọn **Homework** trên thẻ từng Unit ở [trang chủ](index.html#units) hoặc [đề cương](syllabus.html).
Bạn cũng có thể mở [danh sách Homework](homework/index.html) hoặc chọn **Homework · Listening & Reading**
ở đầu mỗi bài học. Mỗi Unit có hai đề độc lập. Đồng hồ vẫn chạy khi rời trang.
Trang lưu câu trả lời theo từng Unit và kỹ năng trên trình duyệt, tự nộp khi hết giờ
và kiểm tra thời hạn khi mở lại.

- **Listening** có 35 câu trong 40 phút. Phần 1 gồm 8 đoạn ngắn, phần 2 gồm 3 hội thoại
  với 4 câu mỗi đoạn và phần 3 gồm 3 bài nghe dài với 5 câu mỗi bài.
  Cần kết nối mạng để phát trực tiếp bản thu gốc. Nếu số câu trong bản thu khác với
  số trên trang, hãy theo số trên phiếu trả lời của trang.
- **Reading** có 40 câu trong 60 phút. Bốn văn bản có độ dài khác nhau, mỗi bài có
  10 câu. Số đoạn và vị trí chèn câu theo bản hiển thị trên web.
- Sau khi nộp, chọn một câu để xem đáp án, giải thích bằng tiếng Việt và nghe lại
  từ mốc gợi ý hoặc xem đoạn văn liên quan.

Các đề được ghép theo chủ đề từ
[Đề Thi Trắc Nghiệm](https://dethitracnghiem.vn/thi-thu-vstep/) và
[Làm Trắc Nghiệm](https://lamtracnghiem.com/luyen-thi-vstep/). Mục **Nguồn học liệu và cấu trúc đề**
ghi tên bài thi, khoảng câu gốc và mốc nghe. Một số đoạn nghe và bài đọc được dùng lại
ở các chủ đề liên quan. Các câu hỏi và lựa chọn có chỉnh sửa để rõ nghĩa, khớp dữ kiện
và cân bằng thứ tự đáp án. Khóa học biên soạn đáp án và giải thích theo bản thu và văn bản.

Từng thư mục Unit chứa trang giới thiệu và hai tệp đề. Trong `listening.js`, `cue` là
số giây từ đầu tệp gốc. Trong `reading.js`, `cue` là số thứ tự đoạn văn, dùng 0 cho
câu hỏi toàn bài. `answer` đánh số từ 0 đến 3. Nếu đổi thứ tự câu hỏi hoặc lựa chọn,
hãy đổi phiên bản khóa lưu bài cho đề bị thay đổi trong `homework/homework.js`.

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

Từ vựng · Practice 1B / 2B / 3B (Complete the sentences): thứ tự các câu (`gaps`) và các ô từ (`bank`) trong dữ liệu `SETS`
khác thứ tự danh sách từ: không từ nào giữ vị trí cũ, không có hai từ đứng cạnh nhau như trong danh sách (xuôi hay ngược),
và chép các ô từ từ trái sang phải không đúng câu nào. Mỗi unit một thứ tự câu riêng.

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
node tools/test_homework_course.cjs
node tools/test_homework_course.cjs --audio
```

Bộ kiểm thử so sánh CSS và các đoạn mã dùng chung, kiểm tra liên kết từ trang chủ và đề cương,
đối chiếu tiêu đề và từng nhóm từ với đề cương, rồi thử 7 phần của mỗi bài trên Chromium.
Các bước kiểm tra bao gồm độ dài bài đọc và bài viết mẫu, chấm điểm, lưu nháp và bố cục màn hình nhỏ.
Phần nghe trong 7 tab mô phỏng dịch vụ đọc văn bản để kiểm tra các nút điều khiển.
Kiểm thử Homework mặc định kiểm tra khi mất kết nối. Tùy chọn `--audio` tải và phát
14 đoạn nghe thật của Unit 1 trên Chromium, kiểm tra tạm dừng, tua và nghe lại theo dẫn chứng.
Bộ `test_homework_course.cjs` kiểm tra cấu trúc, nguồn, liên kết, lưu bài, chấm điểm, xem lại,
làm lại và hết giờ trên cả 21 Unit. Khi thêm `--audio`, bộ này phát thử và tua đến cuối
đoạn có mốc kết thúc muộn nhất trên từng tệp MP3 riêng biệt.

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
