# DEVELOPMENT ROADMAP — LỘ TRÌNH CÔNG NGHỆ & KIẾN TRÚC HỆ THỐNG
## Đánh giá Khách quan, Thực tế & Phân kỳ Triển khai (2026–2027)

---

## 1. Bảng Đánh giá 14 Công nghệ Mới (Giá trị · Chi phí · Rủi ro · Trạng thái)

| Công nghệ | Mục đích & Giá trị thực tế | Tương thích hiện tại | Chi phí vận hành | Rủi ro & Kiểm soát | Trạng thái & Phương án |
|---|---|---|---|---|---|
| **PWA & Web App Manifest** | Cài như App điện thoại, đọc ngoại tuyến Bách khoa & Sổ tay Chi bộ | 100% (Vite + Static) | **0 đ** | Cache cũ → Dùng Network-First cho HTML/API | **ĐÃ TRIỂN KHAI** (`manifest.webmanifest`, `sw.js`) |
| **Knowledge Graph (Đồ thị Tri thức)** | Kết nối trực quan Năm ↔ Địa danh ↔ Bút danh ↔ Tác phẩm ↔ Tư tưởng | 100% (SVG tương tác nhẹ) | **0 đ** | Rối trên mobile → Giới hạn cụm nút rõ ràng | **ĐÃ TRIỂN KHAI v1** (`HcmEncyclopediaKnowledgeGraph.tsx`) |
| **Grounded RAG + Voice Q&A** | Hỏi-đáp tiếng Việt trích dẫn đúng Tập – Trang, hỗ trợ giọng nói cho người cao tuổi | 100% (Client TF-IDF + Web Speech) | **0 đ** | Trả lời ngoài kho → Khóa 100% trên dữ liệu xác thực | **ĐÃ TRIỂN KHAI v1** (Sẽ nâng cấp Hybrid Semantic Search ở Phase 2) |
| **AI Knowledge Gap Detection** | Tự động quét kho tri thức, chấm điểm hoàn thiện, phát hiện mục thiếu nguồn/mỏng nội dung | 100% (Express + SQLite) | **0 đ** | Đề xuất tự xuất bản → Chỉ tạo gợi ý chờ Admin duyệt | **ĐANG TRIỂN KHAI (Đợt này)** (`knowledgeAuditEngine.ts`) |
| **Kiosk Mode & Mobile 3D QR** | Trình chiếu màn hình cảm ứng tại Bộ phận Một cửa, Nhà Truyền thống & quét QR mở 3D | 100% (`?kiosk=1`, Fullscreen API) | **0 đ** | Màn hình tỷ lệ khác nhau → Responsive Grid | **ĐÃ TRIỂN KHAI** (`HcmKioskAndArOverlay.tsx`) |
| **IIIF / Chuẩn Thư viện số & Trích dẫn học thuật** | Zoom sâu bản thảo bút tích, xuất trích dẫn chuẩn Việt Nam / BibTeX / APA | Cao (OpenSeadragon hoặc CSS/Canvas Zoom) | **0 đ** | Ảnh dung lượng lớn → Tối ưu WebP + Lazy load | **ĐANG TRIỂN KHAI v1** (Trích dẫn học thuật + nhãn xác thực) |
| **Hybrid Search (BM25 + Semantic Embedding)** | Tìm theo ngữ nghĩa (hỏi "tinh thần tiết kiệm" vẫn ra bài "chống lãng phí") | Cao (Embeddings + Vector nhẹ / `sqlite-vec` hoặc Transformers.js) | Thấp / 0 đ (Local ONNX) | Tăng dung lượng tải → Chạy server-side hoặc index gọn | **PHASE 2** (Kế hoạch tiếp theo) |
| **GIS Story Maps (Bản đồ kể chuyện lịch sử)** | Kể chuyện hành trình 30 năm cứu nước & 15 điểm Thủ Dầu Một đồng bộ cuộn văn bản + bản đồ Leaflet | 100% (Đã có `leaflet` cài sẵn) | **0 đ** | Tài nguyên bản đồ nền → Dùng OpenStreetMap/ArcGIS cache | **PHASE 2** (Nâng cấp `HcmWorldJourneyMap` & `HcmLocalSpacesMapView`) |
| **Agentic AI / Research Agent (Định kỳ)** | Tự động quét RSS/cổng `.gov.vn`, tóm tắt đối chiếu và đẩy vào hàng đợi `AI_QUEUE` | Cao (Đã có `hcmDossierRepository` + Vercel Cron) | Thấp (Giới hạn 1 lần/tuần) | Tin chưa kiểm chứng → **Bắt buộc Admin duyệt mới xuất bản** | **PHASE 2** (Mở rộng `startHcmSourceScheduler`) |
| **OCR & Document Intelligence** | Số hóa văn bản PDF/ảnh scan tài liệu địa phương Phường Thủ Dầu Một thành text tra cứu được | Trung bình (Tesseract.js / Gemini Vision API) | Theo lượt upload của Admin | Lỗi nhận dạng chữ cũ → Bắt buộc biên tập viên hiệu đính | **PHASE 3** (Tích hợp vào CMS Upload khi Admin cần) |
| **Model Context Protocol (MCP)** | Cho phép các trợ lý AI bên ngoài truy vấn kho Bách khoa Hồ Chí Minh chuẩn hóa qua endpoint MCP | Cao (Express HTTP/SSE MCP Server) | **0 đ** | Lộ quyền ghi → Chỉ mở Read-Only cho dữ liệu đã `PUBLISHED` | **PHASE 3** (Khi mở API chia sẻ cho trường học/đơn vị) |
| **Neural TTS / Digital Human (Thuyết minh số)** | Giọng đọc AI Bắc/Nam truyền cảm hoặc nhân vật thuyết minh 2D/3D tương tác | Trung bình | **Có phát sinh phí API** (nếu dùng Cloud TTS/Avatar) | Chi phí tăng theo lượt xem → Phải cache file MP3 lên Vercel Blob | **PHASE 3** *(Xin xác nhận ngân sách trước khi bật Cloud API)* |
| **GraphRAG (LLM + Đồ thị Tri thức)** | Tổng hợp câu trả lời liên chương phức tạp bằng LLM bám đồ thị tri thức | Cao (Cần `GEMINI_API_KEY`) | Có phí token thấp (nhưng cần rate-limit) | Ảo giác LLM → Bắt buộc trích dẫn ID nút & nguồn gốc | **PHASE 3** *(Bật khi quản trị cấu hình `GEMINI_API_KEY`)* |
| **Digital Museum / WebXR AR** | Đặt mô hình 3D hiện vật vào không gian thực qua camera điện thoại (`<model-viewer>`) | Cao (Cần file `.glb` tối ưu <5MB) | **0 đ** | Thiết bị cũ không hỗ trợ AR → Tự động fallback về 3D xoay chạm | **PHASE 2–3** |

---

## 2. Lộ trình Triển khai Phân kỳ
- **Phase 1 (Hoàn tất 08/12/2026):** Bách khoa 12 Chuyên đề, PWA Offline, Đồ thị Tri thức v1, Hỏi–Đáp RAG + Giọng nói, Kiosk Cảm ứng, Lưu ảnh Fanpage Blob, **Engine Phát hiện Khoảng trống Tri thức & Trung tâm Quản trị Phát triển Tri thức**, Chuẩn trích dẫn học thuật & nhãn phân biệt Tư liệu gốc / Biên soạn.
- **Phase 2 (Tiếp theo — 0 đ chi phí):** Từ điển 25+ Nhân vật lịch sử, Bảng tra cứu 50+ Bút danh, GIS Story Map Hành trình 30 năm & Đất Thủ, Hybrid Search thông minh, Nâng cấp `AI_QUEUE` tự động gom bản nháp từ cổng `.gov.vn` hằng tuần.
- **Phase 3 (Mở rộng chuyên sâu — có chọn lọc):** OCR số hóa tài liệu PDF địa phương, MCP Read-Only Server cho kho Bách khoa, Neural TTS cache trên Vercel Blob (khi có ngân sách/API key).
