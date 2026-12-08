import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react';

interface StoryMapStop {
  id: string;
  year: string;
  title: string;
  place: string;
  lat: number;
  lng: number;
  zoom: number;
  narrative: string;
  citation: string;
}

const GIS_STORY_STOPS: StoryMapStop[] = [
  {
    id: 'st-kim-lien',
    year: '1890',
    title: 'Làng Hoàng Trù & Làng Sen (Kim Liên, Nghệ An)',
    place: 'Nam Đàn, Nghệ An',
    lat: 18.6749,
    lng: 105.5579,
    zoom: 10,
    narrative: 'Ngày 19/5/1890, Nguyễn Sinh Cung cất tiếng khóc chào đời trong gia đình nhà nho yêu nước Cụ Nguyễn Sinh Sắc và Bà Hoàng Thị Loan.',
    citation: 'Khu Di tích Quốc gia đặc biệt Kim Liên',
  },
  {
    id: 'st-ben-nha-rong',
    year: '05/6/1911',
    title: 'Bến cảng Nhà Rồng — Khởi đầu 30 năm tìm đường cứu nước',
    place: 'Sài Gòn – TP. Hồ Chí Minh',
    lat: 10.7683,
    lng: 106.7068,
    zoom: 12,
    narrative: 'Người thanh niên Nguyễn Tất Thành lấy tên Văn Ba lên tàu Đô đốc Latouche-Tréville rời Tổ quốc sang phương Tây tìm con đường giải phóng dân tộc.',
    citation: 'Bảo tàng Hồ Chí Minh – Chi nhánh TP.HCM',
  },
  {
    id: 'st-paris',
    year: '1919–1920',
    title: 'Paris — Bản Yêu sách 1919 & Đọc Luận cương của V.I. Lênin',
    place: 'Paris, Cộng hòa Pháp',
    lat: 48.8566,
    lng: 2.3522,
    zoom: 9,
    narrative: 'Dưới tên gọi Nguyễn Ái Quốc, Người gửi Bản Yêu sách của nhân dân An Nam tới Hội nghị Versailles, sáng lập báo Le Paria và tìm thấy con đường cách mạng vô sản.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 1',
  },
  {
    id: 'st-hoi-khanh',
    year: '1923–1926',
    title: 'Chùa Hội Khánh (Thủ Dầu Một) — Dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc',
    place: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9765,
    lng: 106.6552,
    zoom: 13,
    narrative: 'Thân sinh Chủ tịch Hồ Chí Minh trú ngụ tại cổ tự Chùa Hội Khánh, cùng Hòa thượng Từ Văn và Cụ Phan Đình Viện lập Hội Danh dự yêu nước, bốc thuốc, dạy học.',
    citation: 'Di tích lịch sử – văn hóa cấp Quốc gia Chùa Hội Khánh',
  },
  {
    id: 'st-quang-chau',
    year: '1925–1927',
    title: 'Quảng Châu — Xuất bản Bảo vật Quốc gia “Đường Kách mệnh”',
    place: 'Quảng Châu, Trung Quốc',
    lat: 23.1291,
    lng: 113.2644,
    zoom: 9,
    narrative: 'Lý Thụy – Nguyễn Ái Quốc sáng lập Hội Việt Nam Cách mạng Thanh niên, mở các lớp huấn luyện cán bộ và xuất bản tác phẩm Đường Kách mệnh (1927).',
    citation: 'Hồ Chí Minh Toàn tập, Tập 2',
  },
  {
    id: 'st-hong-kong',
    year: '03/02/1930',
    title: 'Cửu Long (Hồng Kông) — Hợp nhất thành lập Đảng Cộng sản Việt Nam',
    place: 'Hồng Kông',
    lat: 22.3193,
    lng: 114.1694,
    zoom: 10,
    narrative: 'Chủ trì Hội nghị hợp nhất các tổ chức cộng sản, thông qua Chánh cương vắn tắt và Sách lược vắn tắt — chấm dứt cuộc khủng hoảng đường lối cứu nước.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3',
  },
  {
    id: 'st-pac-bo',
    year: '28/01/1941',
    title: 'Pác Bó (Cao Bằng) — Trở về Tổ quốc sau 30 năm bôn ba',
    place: 'Hà Quảng, Cao Bằng',
    lat: 22.9781,
    lng: 106.0507,
    zoom: 10,
    narrative: 'Vượt cột mốc 108 về Pác Bó trực tiếp lãnh đạo cách mạng trong nước, sáng lập Mặt trận Việt Minh (19/5/1941) và sáng tác Tức cảnh Pác Bó.',
    citation: 'Khu Di tích Quốc gia đặc biệt Pác Bó',
  },
  {
    id: 'st-ba-dinh',
    year: '02/9/1945',
    title: 'Quảng trường Ba Đình — Đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam DCCH',
    place: 'Thủ đô Hà Nội',
    lat: 21.0369,
    lng: 105.8347,
    zoom: 12,
    narrative: 'Chủ tịch Hồ Chí Minh trịnh trọng tuyên bố trước quốc dân đồng bào và toàn thế giới nền độc lập, tự do của nước Việt Nam Dân chủ Cộng hòa.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4 · Cục Văn thư & Lưu trữ Nhà nước',
  },
];

export const HcmGisStoryMapPanel: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const activeStop = GIS_STORY_STOPS[activeIdx];

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const map = L.map(mapContainerRef.current, {
      center: [activeStop.lat, activeStop.lng],
      zoom: activeStop.zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const latlngs: L.LatLngExpression[] = [];
    GIS_STORY_STOPS.forEach((s, idx) => {
      latlngs.push([s.lat, s.lng]);
      const marker = L.circleMarker([s.lat, s.lng], {
        radius: 8,
        color: '#751D2C',
        weight: 2.5,
        fillColor: '#D4A634',
        fillOpacity: 0.9,
      }).addTo(map);
      marker.bindTooltip(`${s.year} · ${s.place}`, { direction: 'top' });
      marker.on('click', () => setActiveIdx(idx));
    });

    L.polyline(latlngs, { color: '#751D2C', weight: 2, dashArray: '6 5', opacity: 0.7 }).addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo([activeStop.lat, activeStop.lng], activeStop.zoom, { duration: 1.1 });
  }, [activeStop]);

  return (
    <section className="rounded-3xl border border-amber-300/90 bg-white p-4 sm:p-6 shadow-xs space-y-4 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <Compass className="h-3.5 w-3.5" /> GIS STORY MAP · BẢN ĐỒ KỂ CHUYỆN LỊCH SỬ TƯƠNG TÁC
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            Hành trình Di sản Hồ Chí Minh &amp; Dấu ấn Đất Thủ trên Bản đồ Địa lý (1890–1945)
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveIdx((i) => (i - 1 + GIS_STORY_STOPS.length) % GIS_STORY_STOPS.length)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Chặng trước
          </button>
          <span className="text-xs font-extrabold text-[#751D2C] px-2">
            {activeIdx + 1} / {GIS_STORY_STOPS.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveIdx((i) => (i + 1) % GIS_STORY_STOPS.length)}
            className="hcm-btn-sheen inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#751D2C] text-white text-xs font-bold hover:bg-[#5E1623] cursor-pointer"
          >
            Chặng tiếp <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 space-y-2 max-h-[340px] overflow-y-auto pr-1">
          {GIS_STORY_STOPS.map((stop, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left rounded-2xl border p-3 transition-all cursor-pointer ${
                  active
                    ? 'bg-rose-50 border-[#751D2C] shadow-xs'
                    : 'bg-[#FAFBFD] border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10.5px] font-black ${active ? 'text-[#751D2C]' : 'text-amber-800'}`}>
                    {stop.year}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-500">
                    <MapPin className="h-3 w-3" /> {stop.place}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">{stop.title}</p>
                {active && (
                  <div className="mt-1.5 space-y-1">
                    <p className="text-xs text-slate-700 leading-relaxed">{stop.narrative}</p>
                    <p className="text-[10.5px] font-semibold text-amber-900">Nguồn: {stop.citation}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-amber-200 min-h-[300px] lg:min-h-[340px]">
          <div ref={mapContainerRef} className="w-full h-full min-h-[300px]" />
        </div>
      </div>
    </section>
  );
};
