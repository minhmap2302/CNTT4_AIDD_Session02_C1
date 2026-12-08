/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;

  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    if (!t.due || t.due === '') continue;
    if (t.due >= today) continue;
    const raw = (typeof t.assignee === 'string') ? t.assignee.trim() : '';
    const name = raw || 'Chưa giao';
    result[name] = (result[name] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
