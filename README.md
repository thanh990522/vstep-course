# VSTEP Preparation · Teacher Hà Chí Thanh

Khóa luyện thi VSTEP dạng web tĩnh (HTML thuần, không cần build).

## Cấu trúc

```
index.html                  Trang chủ: đủ 21 unit theo 3 giai đoạn (unit có bài thì vào học được)
syllabus.html               Đề cương 21 unit: mục tiêu, ngữ pháp, 24 từ vựng, số buổi
data/syllabus.js            Dữ liệu 21 unit, sinh tự động từ sheet "Syllabus 21 unit"
data/lessons.js             Danh sách unit đã có bài học (sửa tay)
tools/build_syllabus.py     Script chuyển file Excel → data/syllabus.js
units/                      Các bài học (Unit 1–5)
```

Mỗi bài gồm 7 phần: Vocabulary · Grammar · Listening · Speaking · Reading · Writing · Unit Test.

## Thêm bài học mới (ví dụ Unit 6)

1. Đặt file vào `units/` (ví dụ `units/unit-06-describing-things.html`).
2. Thêm một dòng vào `data/lessons.js`: `6:"units/unit-06-describing-things.html",`

Thẻ Unit 6 trên trang chủ và trang đề cương sẽ tự chuyển từ "Sắp có" sang "Vào học".

## Cập nhật đề cương

Khi sửa file Excel, chạy lại:

```bash
pip install openpyxl
python3 tools/build_syllabus.py đường/dẫn/Syllabus_VSTEP_21_unit.xlsx
```

Script chỉ đọc sheet "Syllabus 21 unit" và lấy: giai đoạn, chủ đề, mục tiêu, ngữ pháp (kèm ôn nối tiếp),
từ vựng 3 set, số buổi. Ký hiệu ✔ ✎ ◆ được bỏ đi. File Excel gốc không nằm trong repo.

## Xem trực tuyến

Bật GitHub Pages (Settings → Pages → Deploy from a branch → chọn nhánh, thư mục `/`).
