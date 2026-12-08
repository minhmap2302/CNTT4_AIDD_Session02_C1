/**
 * Phần D. Dòng ba thẻ lọc của màn hình;
 * thẻ đang chọn đặt trong ngoặc vuông.
 */
function renderTabs(tasks, current) {
  let status = typeof current === 'string'
    ? current.trim().toLowerCase()
    : 'all';

  if (!['all', 'active', 'done'].includes(status)) {
    status = 'all';
  }

  const all = tasks.length;
  const active = tasks.filter(t => t.done !== true).length;
  const done = tasks.filter(t => t.done === true).length;

  const tabs = [
    { key: 'all', text: `Tất cả (${all})` },
    { key: 'active', text: `Đang làm (${active})` },
    { key: 'done', text: `Đã xong (${done})` }
  ];

  return tabs
    .map(t => t.key === status ? `[${t.text}]` : t.text)
    .join(' · ');
}

module.exports = { renderTabs };