// Lõi chỉ đường dùng chung cho tuyến đơn + nhiều điểm dừng — hàm thuần.
// OSRM chỉ lấy hình học/khoảng cách; thời gian tự ước tính theo tốc độ
// dưới đây và giao diện ghi rõ "ước tính". Xe máy/ô tô cùng profile
// driving của OSRM công khai (không phải dữ liệu chuyên biệt xe máy).
export const TRANSPORT = {
  walk: { osrmProfile: 'foot', gmapsMode: 'walking', speedKmh: 5 },
  motorbike: { osrmProfile: 'driving', gmapsMode: 'driving', speedKmh: 25 },
  car: { osrmProfile: 'driving', gmapsMode: 'driving', speedKmh: 38 },
};
export function transportOf(mode) {
  return TRANSPORT[mode] || TRANSPORT.walk;
}
export function estimateMinutes(distanceM, mode) {
  return distanceM / 1000 / transportOf(mode).speedKmh * 60;
}
// points: [{lat, lon}, ...] theo thứ tự đi qua.
export function osrmUrl(points, mode) {
  const coords = points.map(p => p.lon + ',' + p.lat).join(';');
  return 'https://router.project-osrm.org/route/v1/' +
    transportOf(mode).osrmProfile + '/' + coords +
    '?overview=full&geometries=geojson';
}
export function gmapsUrl(points, mode) {
  if (!points || points.length < 2) return 'https://www.google.com/maps';
  const fmt = p => p.lat + ',' + p.lon;
  const q = new URLSearchParams({
    api: '1',
    origin: fmt(points[0]),
    destination: fmt(points[points.length - 1]),
    travelmode: transportOf(mode).gmapsMode,
  });
  if (points.length > 2)
    q.set('waypoints', points.slice(1, -1).map(fmt).join('|'));
  return 'https://www.google.com/maps/dir/?' + q.toString();
}
