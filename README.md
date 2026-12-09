# VSTEP Preparation · Teacher Hà Chí Thanh

Khóa luyện thi VSTEP dạng web tĩnh (HTML thuần, không cần build).

## Cấu trúc

```
index.html                  Trang chủ khóa học (danh sách bài, đề cương)
syllabus.html               Đề cương 21 unit (đọc dữ liệu từ data/syllabus.js)
data/syllabus.js            Dữ liệu đề cương, sinh tự động từ file Excel
tools/build_syllabus.py     Script chuyển file Excel syllabus → data/syllabus.js
units/
  unit-01-personality.html
  unit-02-appearance.html
  unit-03-actions.html
  unit-04-relationships.html
  unit-05-homes-and-buildings.html
```

Mỗi bài gồm 7 phần: Vocabulary · Grammar · Listening · Speaking · Reading · Writing · Unit Test.

## Thêm bài mới

1. Đặt file vào `units/` (ví dụ `units/unit-06-....html`).
2. Thêm một dòng vào mảng `UNITS` trong `index.html`.

## Cập nhật đề cương (Syllabus)

Khi sửa file Excel syllabus, chạy lại:

```bash
pip install openpyxl
python3 tools/build_syllabus.py đường/dẫn/Syllabus_VSTEP_21_unit.xlsx
```

Script chỉ đưa lên web nội dung dành cho học viên:
- mục ✔ (có sẵn) được hiển thị; dòng ✎ (cần soạn) bị bỏ qua;
- dạng bài viết ◆ (đề xuất chờ duyệt) hiển thị kèm nhãn "dự kiến"; đề bài ◆ bị bỏ qua;
- không đưa lên: học phí, sheet "Tiến độ soạn bài", sheet "Nguồn", cột "Đã dạy".

File Excel gốc không nằm trong repo (repo công khai).
Khi thêm file bài học mới, khai báo trong `LESSONS` của script và `UNITS` của `index.html`.

## Xem trực tuyến

Bật GitHub Pages (Settings → Pages → Deploy from a branch → chọn nhánh, thư mục `/`).
