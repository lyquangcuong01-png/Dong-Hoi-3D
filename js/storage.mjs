// Lưu trữ trên máy an toàn: mọi lỗi localStorage (chế độ riêng tư,
// hết dung lượng) đều nuốt tại đây, không làm hỏng bản đồ.
// Chỉ lưu trên máy; không gửi máy chủ, không vào link chia sẻ.
export function storageGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw;
  } catch (e) { return fallback; }
}
export function storageSet(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (e) { return false; }
}
export function storageGetJSON(key, fallback = null) {
  const raw = storageGet(key, null);
  if (raw === null) return fallback;
  try { return JSON.parse(raw); } catch (e) { return fallback; }
}
export function storageSetJSON(key, value) {
  return storageSet(key, JSON.stringify(value));
}
