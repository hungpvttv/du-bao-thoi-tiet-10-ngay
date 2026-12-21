# Infographics Interactive – Dự báo thời tiết Thanh Hóa 10 ngày

Website tĩnh, có thể xuất bản trực tiếp bằng GitHub Pages.

## Chạy thử

Mở `index.html` bằng trình duyệt. Website tải ECharts 5.5.1 và font Be Vietnam Pro/Playfair Display từ CDN, vì vậy cần kết nối Internet để hiển thị biểu đồ và font. Các tệp dữ liệu và giao diện còn lại nằm trong thư mục này.

## Xuất bản GitHub Pages

1. Tạo repository mới hoặc dùng repository hiện có.
2. Tải lên toàn bộ tệp trong thư mục này (`index.html`, `style.css`, `data.js`, `app.js`, `README.md`).
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)` rồi lưu.

## Thành phần tương tác

- Chọn 1 trong 27 điểm dự báo.
- Biểu đồ đường nhiệt độ thấp nhất/cao nhất theo 11 mốc thời gian.
- Chọn ngày để cập nhật bảng và biểu đồ so sánh 27 điểm.
- Chuyển chỉ số nhiệt độ cao nhất/thấp nhất.
- Chọn cột hoặc dòng dữ liệu để chuyển điểm dự báo.

## Nguồn và lưu ý dữ liệu

Dữ liệu được nhập từ bản tin PDF **DIEM-710/15h20/THOA**, Đài Khí tượng Thủy văn tỉnh Thanh Hóa, phát lúc 15h20 ngày 21/12/2026. Các trường không có trong bản tin được để trống; không nội suy. Các biểu tượng thời tiết được đối chiếu với bảng hình ảnh trong PDF. Bản tin ghi xác suất mưa 55% ngày 25/12 và 5% ở các mốc còn lại.

Trước khi sử dụng như một sản phẩm xuất bản chính thức, cần biên tập viên đối chiếu lần cuối các số liệu bảng với PDF gốc.
