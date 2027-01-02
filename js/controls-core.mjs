// Lõi điều khiển bàn phím — hàm thuần, test được.
// Đang gõ trong ô nhập liệu thì WASD/mũi tên thuộc về ô nhập, không
// điều khiển bản đồ (lỗi P1 audit 01/01/2027).
export function isTypingTarget(target) {
  if (!target) return false;
  const tag = String(target.tagName || '').toUpperCase();
  return tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' ||
    target.isContentEditable === true;
}
export function resetKeys(keys) {
  for (const k of Object.keys(keys)) keys[k] = false;
  return keys;
}
