// Quản lý panel dùng chung: đăng ký panel theo id, mở panel chính này
// tự đóng panel chính khác (tránh chồng panel). Thêm panel mới chỉ cần
// registerPanel(id, element) + openPanel(id), không sửa panel khác.
// Panel chi tiết (thẻ địa danh/dịch vụ) đăng ký với main:false để được
// phép mở kèm panel chính khi có chủ đích.
export function createPanelManager() {
  const panels = new Map();
  return {
    register(id, element, { main = true } = {}) {
      panels.set(id, { element, main });
    },
    open(id) {
      const target = panels.get(id);
      if (!target) return false;
      if (target.main)
        for (const [otherId, p] of panels)
          if (otherId !== id && p.main && p.element)
            p.element.style.display = 'none';
      if (target.element) target.element.style.display = 'block';
      return true;
    },
    close(id) {
      const p = panels.get(id);
      if (p && p.element) p.element.style.display = 'none';
    },
    isOpen(id) {
      const p = panels.get(id);
      return !!(p && p.element && p.element.style.display === 'block');
    },
    ids() { return [...panels.keys()]; },
  };
}
