/* Bổ sung câu hỏi vào ngân hàng có sẵn mà không sửa các tệp dữ liệu gốc.
 * Các tệp js/ext-*.js gọi EXT.items / EXT.passages / EXT.prompts / EXT.topic.
 * Câu trùng nội dung câu hỏi (q) trong cùng chủ đề sẽ bị bỏ qua. */
window.EXT = window.EXT || {};
(function () {
const bankOf = (subj, g) => (subj === "vi" ? (window.VI || {}).grades : (window.QB || {})[subj] || {})[g];
const topicOf = (subj, g, id) => { const b = bankOf(subj, g); return b && b.topics.find((t) => t.id === id); };
const warn = (m) => { if (window.console) console.warn("[EXT] " + m); };

// Thêm câu trắc nghiệm / điền đáp án vào chủ đề kind "quiz"
EXT.items = (subj, g, topicId, items) => {
  const t = topicOf(subj, g, topicId);
  if (!t || !Array.isArray(t.items)) return warn(`Không có chủ đề quiz ${subj} L${g} ${topicId}`);
  const seen = new Set(t.items.map((i) => i.q));
  for (const it of items) if (it && it.q && !seen.has(it.q)) { seen.add(it.q); t.items.push(it); }
};
// Thêm bài đọc hiểu vào chủ đề kind "read": { title, text, qs: [item, ...] }
EXT.passages = (subj, g, topicId, passages) => {
  const t = topicOf(subj, g, topicId);
  if (!t || !Array.isArray(t.passages)) return warn(`Không có chủ đề read ${subj} L${g} ${topicId}`);
  const seen = new Set(t.passages.map((p) => p.title));
  for (const p of passages) if (p && p.title && !seen.has(p.title)) { seen.add(p.title); t.passages.push(p); }
};
// Thêm đề viết vào chủ đề kind "write": { title, ask, tips, outline, sample }
EXT.prompts = (subj, g, topicId, prompts) => {
  const t = topicOf(subj, g, topicId);
  if (!t || !Array.isArray(t.prompts)) return warn(`Không có chủ đề write ${subj} L${g} ${topicId}`);
  const seen = new Set(t.prompts.map((p) => p.title));
  for (const p of prompts) if (p && p.title && !seen.has(p.title)) { seen.add(p.title); t.prompts.push(p); }
};
// Thêm một chủ đề mới (đặt trước các chủ đề nâng cao nếu adv = false)
EXT.topic = (subj, g, topic) => {
  const b = bankOf(subj, g);
  if (!b) return warn(`Không có ngân hàng ${subj} L${g}`);
  if (b.topics.some((t) => t.id === topic.id)) return;
  const firstAdv = b.topics.findIndex((t) => t.adv);
  if (topic.adv || firstAdv < 0) b.topics.push(topic); else b.topics.splice(firstAdv, 0, topic);
};
})();
