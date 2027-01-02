// Auto-quality theo FPS — máy trạng thái thuần, test được.
// Người dùng chọn tay mức trần (manualCap); tự động chỉ giảm xuống dưới
// trần khi FPS thấp kéo dài và tăng lại tối đa tới trần khi FPS cao bền.
// qi = -1 nghĩa là mức tự giảm dưới Nhẹ (AUTO_LOW trong config).
export function createAutoQuality(manualCap) {
  return { qi: manualCap, manualCap, lowStreak: 0, highStreak: 0, autoReduced: false };
}
export function setManualQuality(state, qi) {
  return { qi, manualCap: qi, lowStreak: 0, highStreak: 0, autoReduced: false };
}
// Gọi mỗi ~2 giây với FPS trung bình của khoảng đó.
export function evaluateAutoQuality(state, fps) {
  const s = { ...state };
  if (!isFinite(fps) || fps <= 0) return { state: s, changed: false };
  if (fps < 24) { s.lowStreak++; s.highStreak = 0; }
  else if (fps > 50) { s.highStreak++; s.lowStreak = 0; }
  else { s.lowStreak = 0; s.highStreak = 0; }
  let changed = false;
  if (s.lowStreak >= 3 && s.qi > -1) {
    s.qi--; s.lowStreak = 0; changed = true;
  } else if (s.highStreak >= 5 && s.qi < s.manualCap) {
    s.qi++; s.highStreak = 0; changed = true;
  }
  s.autoReduced = s.qi < s.manualCap;
  return { state: s, changed };
}
export function effectiveQuality(state, qualityLevels, autoLow) {
  return state.qi < 0 ? autoLow : qualityLevels[state.qi];
}
