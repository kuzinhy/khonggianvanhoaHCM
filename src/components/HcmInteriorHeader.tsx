import React, { useState } from 'react';
import { ChevronDown, Share2, Type, Grid2X2 } from 'lucide-react';
import { HCM_MENU_GROUPS } from './HcmSiteHeader';
import type { SpaceTab } from './ProfessionalNavbar';
import { HCM_DOMAINS } from '../utils/hcmNavigation';

const descriptions: Partial<Record<SpaceTab, string>> = {
  BIO: 'Tìm hiểu cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh qua từng chương tư liệu.',
  TIMELINE: 'Theo dõi những mốc lịch sử và kết nối các sự kiện theo thời gian.',
  BOOKS: 'Tìm đọc tác phẩm, bản thảo và tài liệu học tập theo chủ đề.',
  QUOTES: 'Đọc, suy ngẫm và vận dụng những lời dạy của Bác vào cuộc sống.',
  FOOTPRINTS: 'Khám phá các địa danh gắn với hành trình hoạt động của Chủ tịch Hồ Chí Minh.',
  PHOTO_ARCHIVE: 'Chiêm ngưỡng các hình ảnh tư liệu chân thực về Chủ tịch Hồ Chí Minh qua các thời kỳ lịch sử, kèm ghi chú và nguồn trích dẫn.',
  MEDIA: 'Khám phá kho ảnh, âm thanh và phim tư liệu. Chọn nội dung để bắt đầu xem hoặc nghe.',
  NEWS: 'Theo dõi tin tức, hoạt động học tập và những câu chuyện tại địa phương.',
  MODELS: 'Tham khảo những cách làm và mô hình học tập, thực hành theo Bác tại cơ sở.',
  EVALUATION: 'Đối chiếu tiêu chí và ghi nhận kết quả thực hiện tại đơn vị.',
  AI_STUDIO: 'Soạn bản nháp tham khảo theo mẫu. Nội dung cần được kiểm tra trước khi sử dụng.',
  EXPLORER: 'Tìm hồ sơ tư liệu theo chủ đề, loại hình và đối tượng học tập.',
  OFFICIAL_PORTALS: 'Truy cập các cơ quan, bảo tàng và chuyên trang để đọc và đối chiếu nguồn tư liệu.',
  TDM_HOUSE: 'Tìm hiểu địa điểm, câu chuyện và các không gian di sản của vùng đất Thủ Dầu Một.',
  TDM_CHRONOLOGY: 'Theo dõi những dấu mốc hình thành và hoạt động của phường.',
  EXEMPLARY_PEOPLE: 'Gặp gỡ những tấm gương và việc làm đẹp được giới thiệu tại địa phương.',
  KIDS: 'Học về Bác qua câu chuyện, hình ảnh và hoạt động dành cho thiếu nhi.',
  STORIES_LEARNING: 'Mỗi câu chuyện là một gợi mở để suy ngẫm và thực hành điều tốt mỗi ngày.',
  PARTY_HISTORY: 'Tìm đọc tư liệu lịch sử Đảng bộ theo giai đoạn và chuyên đề.',
  EXHIBIT: 'Chọn không gian trưng bày để khám phá hình ảnh, hiện vật và trải nghiệm 3D.',
  DISCOVERY: 'Khám phá theo chuyên đề, thử thách kiến thức và ghi lại những việc làm tốt mỗi ngày.',
  AVATAR_STUDIO: 'Tạo ảnh đại diện hưởng ứng kỷ niệm 19/5, 05/6, 02/9 và tải bộ Infographic chuẩn dọc.',
  PROFESSION_HANDBOOK: 'Tra cứu lời Bác dạy theo 08 nhóm ngành nghề và lập Phiếu Cam kết tu dưỡng QĐ 144-QĐ/TW.',
  LOCAL_SPACES_MAP: 'Định vị 10 điểm Không gian Văn hóa Hồ Chí Minh vật thể tại Phường Thủ Dầu Một.',
  DAILY_TEACHING_PODCAST: 'Tra cứu lời Bác dạy ngày này năm xưa theo lịch 12 tháng và nghe Đài Podcast hằng ngày.',
  FLIPBOOK_READER: 'Trải nghiệm lật từng trang 05 Bảo vật Quốc gia và Chuyên tập Di sản Thủ Dầu Một.',
  MULTILINGUAL_UNITY: 'Triển lãm 3 ngôn ngữ (Việt – Anh – Hoa) và Không gian Đại đoàn kết Tôn giáo – Dân tộc.',
  CMS: 'Quản lý nội dung và theo dõi quy trình biên tập theo quyền truy cập của bạn.',
};

export interface InteriorTool {
  title: string;
  action: () => void;
}

export const HcmInteriorHeader: React.FC<{
  activeTab: SpaceTab;
  onSelectTab: (tab: SpaceTab) => void;
  onOpenSearch: () => void;
  onOpenShare: () => void;
  onCycleFontSize: () => void;
  fontSizeLevel: number;
  tools: InteriorTool[];
}> = ({ activeTab, onSelectTab, onOpenShare, onCycleFontSize, tools }) => {
  const [query, setQuery] = useState('');
  const [toolsOpen, setToolsOpen] = useState(false);

  const group = HCM_MENU_GROUPS.find((g) => g.items.some((item) => item.tab === activeTab));
  const title = activeTab === 'AI_STUDIO' ? 'Trợ lý soạn thảo' : HCM_DOMAINS[activeTab].label;
  const normalise = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .toLowerCase();
  const filtered = tools.filter((tool) => normalise(tool.title).includes(normalise(query)));

  return (
    <section className="hcm-interior-heading" aria-labelledby="interior-title">
      <div className="hcm-interior-title-row">
        <div className="hcm-interior-title-main">
          <div className="hcm-interior-title-inline">
            <h1 id="interior-title" tabIndex={-1}>
              {title}
            </h1>
            <nav aria-label="Đường dẫn trang" className="hcm-interior-breadcrumb">
              <a
                href="/gioi-thieu"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTab('FOYER');
                }}
              >
                Trang chủ
              </a>
              <span aria-hidden="true">/</span>
              <span>{group?.label || 'Quản trị'}</span>
            </nav>
          </div>
          {descriptions[activeTab] && (
            <p className="hcm-interior-description">{descriptions[activeTab]}</p>
          )}
        </div>

        <div className="hcm-interior-actions">
          {group && group.items.length > 4 && (
            <select
              aria-label={`Chuyển nhanh mục trong ${group.label}`}
              value={activeTab}
              onChange={(e) => onSelectTab(e.target.value as SpaceTab)}
              className="hcm-interior-quick-select"
            >
              {group.items.map((item, idx) => (
                <option key={`${item.tab}-${idx}`} value={item.tab}>
                  {item.label}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            aria-expanded={toolsOpen}
            onClick={() => setToolsOpen((v) => !v)}
            className={toolsOpen ? 'is-active' : ''}
            title="Mở nhanh các tiện ích học tập và công cụ"
          >
            <Grid2X2 size={15} />
            <span>Tiện ích</span>
            <ChevronDown size={14} className={toolsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>
          <button type="button" onClick={onOpenShare} aria-label="Chia sẻ trang hiện tại" title="Chia sẻ trang hiện tại">
            <Share2 size={15} />
          </button>
          <button type="button" onClick={onCycleFontSize} aria-label="Cài đặt đọc" title="Cài đặt cỡ chữ & đọc">
            <Type size={15} />
          </button>
        </div>
      </div>

      {group && group.items.length > 1 && group.items.length <= 4 && (
        <nav className="hcm-interior-related" aria-label={`Các mục trong ${group.label}`}>
          {group.items.map((item, index) => (
            <a
              href={HCM_DOMAINS[item.tab].path}
              key={`${item.tab}-${index}`}
              aria-current={activeTab === item.tab ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelectTab(item.tab);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {toolsOpen && (
        <div className="hcm-interior-tools-panel">
          <div className="hcm-interior-tools-body">
            <input
              id="interior-tools-search"
              type="search"
              placeholder="Tìm tiện ích nhanh (VD: bản đồ, sổ tay, giọng đọc…)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="hcm-interior-tools-grid">
              {filtered.map((tool) => (
                <button
                  key={tool.title}
                  type="button"
                  onClick={() => {
                    setToolsOpen(false);
                    tool.action();
                  }}
                >
                  {tool.title}
                </button>
              ))}
            </div>
            {filtered.length === 0 && (
              <p role="status" className="text-xs text-slate-500 mt-2">
                Không tìm thấy tiện ích phù hợp.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
