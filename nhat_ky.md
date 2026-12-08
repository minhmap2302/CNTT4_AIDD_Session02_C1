# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `b8ca7d6` | Autopilot (Kiro) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm 3 dòng thân hàm trong `src/filters.js`; 3 test phần A qua; `' Done '`→T3, không truyền→6 việc, `null`→6 việc, `123`→6 việc, `'ACTIVE'`→T1,T2,T4,T5,T6; mảng gốc không bị đổi khi push vào kết quả |
| 2 | B | `a2fbb5d` | Autopilot (Kiro) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm trong `src/report.js`; 2 test phần B qua; ngày địa phương tính bằng `getFullYear/getMonth/getDate` từ `now` truyền vào (không dùng `new Date()`) nên đúng mọi múi giờ; `new Date(2026,11,7,9,0)`→`{"Nam":2,"Chưa giao":1}`, `new Date(2026,11,8,0,30)`→`{"Nam":2,"Linh":1,"Chưa giao":1}`, tương lai 2025→`{}`, T2 hạn đúng 07/12 lúc 09:00 ngày 07/12 chưa quá hạn; `now` chuỗi/Invalid Date/null ném `Thời điểm không hợp lệ` |
| 3 | C | `63623c3` | Autopilot (Kiro) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm trong `src/tasks.js`; 3 test phần C qua; đổi tên T2 bình thường→title mới đúng, gốc giữ `'Họp nhóm'`, trường khác (due, assignee) không đổi; `'   '`→`Tiêu đề phải là chuỗi khác rỗng`, `123`→`Tiêu đề phải là chuỗi khác rỗng`, `null`→`Tiêu đề phải là chuỗi khác rỗng`, `'T9'`→`Không có việc T9`, 61 ký tự→`Tiêu đề tối đa 60 ký tự`, 60 ký tự→chấp nhận, `'  Tiêu đề mới  '`→lưu `"Tiêu đề mới"` (đã trim); fail 2 còn lại là phần D chưa làm |
| - | D | `d93b49f` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Thêm và sửa hàm renderTask |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Yêu cầu tổng hợp giao toàn bộ bài (Phần A, B, C) trong một prompt duy nhất. Nội dung bao gồm: thông tin dự án (workspace, repo, branch, commit khởi đầu 7cfd78d, kết quả test ban đầu 14 tests/4 pass/10 fail); nguyên tắc bắt buộc (đọc de_bai.md trước, thực hiện lần lượt A→B→C, không sửa gộp, không sửa test/package.json/app.js/render.js, không cài npm, không thực hiện phần D); quy trình chi tiết cho từng phần (kiểm tra git status+log, đọc yêu cầu, chỉ sửa đúng tệp cho phép, chạy test, kiểm tra biên bằng node -e, trình bày diff+kết quả để người dùng duyệt, cập nhật nhat_ky.md, commit+push sau khi được duyệt); yêu cầu nhật ký (ghi lượt giao, phần, commit trước khi giao, chế độ Kiro thực tế, tệp agent đổi, kết quả npm test thực tế, quyết định, lý do+bằng chứng, nguyên văn yêu cầu đã gửi); và chỉ thị bắt đầu Phần A ngay.

### Lượt 2

Tôi duyệt Phần B với quyết định Giữ. Hãy thực hiện ngay: 1. Cập nhật nhat_ky.md đúng khung đề bài. 2. Ghi commit trước khi giao: 23b4fb1. 3. Ghi kết quả thực tế: tests 14, pass 9, fail 5. 4. Ghi đầy đủ bằng chứng kiểm thử và cách xử lý ngày địa phương thực tế trong diff. 5. Commit với tiêu đề "Phần B: đếm việc quá hạn theo người phụ trách". 6. Push lên origin main. 7. Kiểm tra HEAD và origin/main đã đồng bộ, Git sạch. 8. Tiếp tục thực hiện Phần C theo yêu cầu trong de_bai.md. 9. Chỉ sửa src/tasks.js và cập nhật nhật ký theo quy trình. 10. Chạy npm test, kiểm tra các trường hợp biên và trình bày diff để tôi duyệt. Không sửa lại phần A, B. Không sửa test, không cài thêm thư viện, không làm gộp các commit.

### Lượt 3

Tôi duyệt Phần C với quyết định Giữ. Hãy thực hiện ngay: 1. Cập nhật nhat_ky.md đúng khung đề bài. 2. Ghi commit trước khi giao: 57a3f50. 3. Ghi kết quả thực tế: tests 14, pass 12, fail 2. 4. Ghi đầy đủ bằng chứng kiểm thử các trường hợp biên. 5. Commit với tiêu đề "Phần C: đổi tên việc có kiểm tra dữ liệu nhập". 6. Push lên origin main. 7. Kiểm tra HEAD và origin/main đồng bộ, Git sạch. Sau đó, nếu được phép sử dụng AI cho Phần D: 8. Đọc yêu cầu Phần D trong de_bai.md. 9. Chỉ sửa src/tabs.js để hoàn thiện hàm renderTabs(tasks, current). 10. Chạy npm test và kiểm tra các trường hợp biên. 11. Trình bày diff và kết quả kiểm thử để tôi duyệt. 12. Cập nhật nhat_ky.md trung thực về việc sử dụng Kiro ở Phần D. Không sửa lại Phần A, B, C. Không sửa test, package.json hoặc bộ tự kiểm. Không gộp commit.

