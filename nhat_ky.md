# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `7cfd78d` | Autopilot (Kiro) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm 3 dòng thân hàm trong `src/filters.js`; 3 test phần A qua; `' Done '`→T3, không truyền→6 việc, `null`→6 việc, `123`→6 việc, `'ACTIVE'`→T1,T2,T4,T5,T6; mảng gốc không bị đổi khi push vào kết quả |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Yêu cầu tổng hợp giao toàn bộ bài (Phần A, B, C) trong một prompt duy nhất. Nội dung bao gồm: thông tin dự án (workspace, repo, branch, commit khởi đầu 7cfd78d, kết quả test ban đầu 14 tests/4 pass/10 fail); nguyên tắc bắt buộc (đọc de_bai.md trước, thực hiện lần lượt A→B→C, không sửa gộp, không sửa test/package.json/app.js/render.js, không cài npm, không thực hiện phần D); quy trình chi tiết cho từng phần (kiểm tra git status+log, đọc yêu cầu, chỉ sửa đúng tệp cho phép, chạy test, kiểm tra biên bằng node -e, trình bày diff+kết quả để người dùng duyệt, cập nhật nhat_ky.md, commit+push sau khi được duyệt); yêu cầu nhật ký (ghi lượt giao, phần, commit trước khi giao, chế độ Kiro thực tế, tệp agent đổi, kết quả npm test thực tế, quyết định, lý do+bằng chứng, nguyên văn yêu cầu đã gửi); và chỉ thị bắt đầu Phần A ngay.
