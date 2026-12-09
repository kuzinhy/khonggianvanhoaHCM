import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Bookmark, Box, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Compass, FileText, Headphones, Heart, Landmark, MapPin, Menu, Search, Share2, ShieldCheck, Sparkles, Trophy, Users, Volume2, X } from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';
import { useApp } from '../AppContext';
import type { GeneralStoryItem } from '../data/hcmGeneralStoriesData';
import { HCM_DOMAINS } from '../utils/hcmNavigation';
import { HCM_NEWS_ARTICLES_6, BIO_CHAPTERS, HISTORICAL_EVENTS_30, CLASSIC_WORKS_15, VERIFIED_QUOTES_12 } from '../hcmCoreDataset';
import { fetchFanpageArticles } from '../hcmSpaceClient';
import { hcmVoiceService } from '../services/hcmVoiceService';
import { HcmCitizenResumeBanner } from './HcmCitizenResumeBanner';
import { LucianCountUp } from './LucianToastAndProgress';
const HcmCitizenNominationModal = React.lazy(() => import('./HcmCitizenNominationModal').then((m) => ({ default: m.HcmCitizenNominationModal })));
const HcmDatThuMiniQuizModal = React.lazy(() => import('./HcmDatThuMiniQuizModal').then((m) => ({ default: m.HcmDatThuMiniQuizModal })));
const HcmFlowerTributeModal = React.lazy(() => import('./HcmFlowerTributeModal').then((m) => ({ default: m.HcmFlowerTributeModal })));
import { HcmNationalTreasuresShowcase } from './HcmNationalTreasuresShowcase';
import { HcmDemographicsWisdomCompass } from './HcmDemographicsWisdomCompass';
const HcmVirtualRealityModal = React.lazy(() => import('./HcmVirtualRealityModal').then((m) => ({ default: m.HcmVirtualRealityModal })));
import './HcmHomeExhibitionView.css';
import './HcmHomeRefinement.css';
import { HcmHomeHeritagePreview } from './HcmHomeHeritagePreview';
import { HcmSiteHeader } from './HcmSiteHeader';
import { HcmDailyFlashcardWidget } from './HcmDailyFlashcardWidget';
import { HcmGioiThieuFullShowcase } from './HcmGioiThieuFullShowcase';

interface HcmHomeExhibitionViewProps {
  activeTab?: SpaceTab;
  onSelectTab: (tab: SpaceTab) => void;
  onOpenSearch: () => void;
  onOpenShare?: () => void;
  onOpenToanTap?: () => void;
  onOpenQuoteCard?: (text?: string, source?: string) => void;
  onOpenChiBoWorkspace?: () => void;
  onOpenChiBoBulletin?: () => void;
  onOpenVoiceStudio?: () => void;
  onOpenAdminLogin?: () => void;
  onOpenArticleManager?: () => void;
  onOpenGoldenBook?: () => void;
  onOpenRedMap?: () => void;
  onOpenTwentyOneDayChallenge?: () => void;
  onOpenChiBoPocket?: () => void;
  onOpenHandwritingZoom?: () => void;
  onOpenRedTour?: () => void;
  onOpenHeritageAnalytics?: () => void;
  onOpenCitizenAuth?: (mode: 'login' | 'register') => void;
  onOpenFlowerTribute?: () => void;
  onOpenGuidedJourney?: () => void;
  onOpenHeritage3D?: () => void;
  onOpenAdminCms?: () => void;
  onOpenFanpageConfig?: () => void;
  onOpenAiTourArchitect?: () => void;
  onOpenAiModelAdvisor?: () => void;
  onOpenWardHub?: (tab: 'WARD_SPACES' | 'CHIBO_LIBRARY' | 'THEN_AND_NOW' | 'MUSIC_POETRY' | 'FIELD_QR_POSTER') => void;
  onOpenOverview?: () => void;
  overviewOpen?: boolean;
}

const ASSETS = '/assets/hcm-space/';
const SAVED_KEY = 'hcm.home.reading-list.v1';
const destinations: { id: SpaceTab; title: string; description: string; image: string; icon: React.ElementType }[] = [
  { id: 'BIO', title: 'Cuộc đời & sự nghiệp', description: 'Theo những dấu mốc trên hành trình cuộc đời của Bác.', image: 'card-cuoc-doi.jpg', icon: Users },
  { id: 'BOOKS', title: 'Tác phẩm & tư liệu', description: 'Tìm đọc tác phẩm, bản thảo và những trang tư liệu.', image: 'card-tac-pham.jpg', icon: BookOpen },
  { id: 'FOOTPRINTS', title: 'Hành trình & dấu chân', description: 'Khám phá các địa danh qua bản đồ và dòng thời gian.', image: 'card-dong-thoi-gian.jpg', icon: Compass },
  { id: 'TDM_HOUSE', title: 'Di sản Đất Thủ', description: 'Kết nối lịch sử, di tích và những câu chuyện địa phương.', image: 'nha-viec-phu-cuong-chinh-dien.jpg', icon: Landmark },
];

function loadSaved(): SpaceTab[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter((key): key is SpaceTab => typeof key === 'string' && key in HCM_DOMAINS && !['CMS', 'GOLDEN_BOOK', 'RED_MAP'].includes(key)))] : [];
  } catch { return []; }
}

export const HcmHomeExhibitionView: React.FC<HcmHomeExhibitionViewProps> = (props) => {
  const { currentUser } = useApp();
  const canEdit = currentUser.role === 'ADMIN' || currentUser.role === 'EDITOR';
  const [saved, setSaved] = useState<SpaceTab[]>(loadSaved);
  // Câu chuyện gợi ý: tải dữ liệu truyện (kho ~400 KB) sau khi trang đã vẽ xong
  const [featuredStory, setFeaturedStory] = useState<GeneralStoryItem | null>(null);
  useEffect(() => {
    let mounted = true;
    import('../data/hcmGeneralStoriesData')
      .then((m) => {
        if (mounted) setFeaturedStory(m.GENERAL_STORIES[0] || null);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('');
  const [audience, setAudience] = useState<'CITIZEN' | 'YOUTH' | 'CADRE' | 'VISITOR'>('CITIZEN');
  const [nominationOpen, setNominationOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [flowerTributeOpen, setFlowerTributeOpen] = useState(false);
  const [vrModalOpen, setVrModalOpen] = useState(false);
  const [vrInitialMode, setVrInitialMode] = useState<'HCM_VR' | 'HOUSE_3D' | 'MINIMAP_3D'>('HOUSE_3D');
  const [quickStartOpen, setQuickStartOpen] = useState(false);
  const [quickStep, setQuickStep] = useState(0);
  const [quickAnswer, setQuickAnswer] = useState<boolean | null>(null);
  const [fanpageArticles, setFanpageArticles] = useState<any[]>([]);

  useEffect(() => {
    let active = true;
    fetchFanpageArticles()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setFanpageArticles(data.slice(0, 3));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const homeNews = useMemo(() => {
    if (fanpageArticles.length > 0) {
      return fanpageArticles.map((fa, i) => ({
        id: fa.id || `fp-${i}`,
        title: fa.title,
        category: fa.themeLabel || fa.categoryLabel || 'Fanpage Đất Thủ',
        date: fa.postDate || 'Mới cập nhật',
        snippet: fa.goodDeedSummary || (fa.storyContent ? fa.storyContent.slice(0, 160) + '…' : 'Bản tin từ Fanpage Đất Thủ Quê Hương Tôi.'),
        imageUrl: fa.avatarUrl && fa.avatarUrl !== '/assets/hcm-space/khu-pho.jpg' ? fa.avatarUrl : (['/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg', '/assets/hcm-space/duong-sach.jpg', '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg'][i % 3]),
        url: fa.sourceUrl,
      }));
    }
    return HCM_NEWS_ARTICLES_6.slice(0, 3);
  }, [fanpageArticles]);

  const quickRef = useRef<HTMLDialogElement>(null);
  const quickOpener = useRef<HTMLElement | null>(null);
  const voiceOwner = useRef(false);
  const story = featuredStory;
  const ICONIC_QUOTES = [
    {
      id: 'q10',
      year: '1966',
      label: 'Độc lập tự do',
      quote: 'Không có gì quý hơn độc lập, tự do.',
      cite: 'Lời kêu gọi toàn quốc · 17/7/1966',
      sourceUrl: 'https://hochiminh.vn',
    },
    {
      id: 'q12',
      year: '1958',
      label: 'Trồng người',
      quote: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.',
      cite: 'Bài nói chuyện với ngành giáo dục · 13/9/1958',
      sourceUrl: 'https://baotanghochiminh.vn/bien-nien-tieu-su/p-478.htm',
    },
    {
      id: 'q01',
      year: '1963',
      label: 'Đại đoàn kết',
      quote: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.',
      cite: 'Diễn văn bế mạc Đại hội toàn quốc MTTQ Việt Nam',
      sourceUrl: 'https://hochiminh.vn',
    },
    {
      id: 'q17',
      year: '1945',
      label: 'Non sông tươi đẹp',
      quote: 'Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.',
      cite: 'Thư gửi học sinh nhân ngày khai trường đầu tiên · 9/1945',
      sourceUrl: 'https://hochiminh.vn',
    },
  ];

  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const curQuote = ICONIC_QUOTES[activeQuoteIdx];
  const featuredQuote = curQuote.quote;
  const quoteSource = `${curQuote.cite} (${curQuote.year})`;

  const navigate = (tab: SpaceTab) => { if (voiceOwner.current) { hcmVoiceService.stop(); voiceOwner.current = false; setPlaying(false); } props.onSelectTab(tab); };
  useEffect(() => () => { if (voiceOwner.current) hcmVoiceService.stop(); }, []);
  useEffect(() => { if (!status) return; const timer = window.setTimeout(() => setStatus(''), 4500); return () => clearTimeout(timer); }, [status]);
  useEffect(() => {
    const dialog = quickRef.current;
    if (!dialog) return;
    if (quickStartOpen) { quickOpener.current = document.activeElement as HTMLElement; dialog.showModal(); }
    else if (dialog.open) dialog.close();
  }, [quickStartOpen]);

  useEffect(() => {
    if (quickStartOpen) quickRef.current?.querySelector<HTMLElement>('#home-quick-title')?.focus();
  }, [quickStep, quickStartOpen]);

  const toggleSaved = (id: SpaceTab) => {
    const next = saved.includes(id) ? saved.filter(key => key !== id) : [...saved, id];
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next)); setSaved(next);
      setStatus(next.includes(id) ? 'Đã lưu trên thiết bị này. Xem lại trong mục Đọc sau.' : 'Đã bỏ khỏi danh sách đọc sau.');
    } catch { setStatus('Trình duyệt chưa cho phép lưu. Bạn vẫn có thể mở nội dung để đọc.'); }
  };
  const toggleQuote = () => {
    if (playing) { hcmVoiceService.stop(); voiceOwner.current = false; setPlaying(false); return; }
    setPlaying(true); voiceOwner.current = true;
    const finish = () => { setPlaying(false); voiceOwner.current = false; };
    hcmVoiceService.speak(curQuote.quote + '. ' + curQuote.cite, finish, finish);
  };
  const openQuickStart = () => { setQuickStep(0); setQuickAnswer(null); setQuickStartOpen(true); };
  const recommendations: Record<typeof audience, { title: string; description: string; tab: SpaceTab }[]> = {
    CITIZEN: [{ title: 'Một câu chuyện, một bài học', description: 'Đọc và suy ngẫm từ những điều gần gũi.', tab: 'STORIES_LEARNING' }, { title: 'Về với di sản Đất Thủ', description: 'Khám phá tư liệu và các địa điểm địa phương.', tab: 'TDM_HOUSE' }, { title: 'Những việc làm đẹp', description: 'Tìm hiểu các mô hình và câu chuyện tại cơ sở.', tab: 'MODELS' }],
    YOUTH: [{ title: 'Khám phá cuộc đời của Bác', description: 'Bắt đầu bằng những dấu mốc dễ theo dõi.', tab: 'BIO' }, { title: 'Không gian dành cho thiếu nhi', description: 'Câu chuyện và hoạt động học tập tương tác.', tab: 'KIDS' }, { title: 'Theo dấu một hành trình', description: 'Kết nối bản đồ với các mốc thời gian.', tab: 'FOOTPRINTS' }],
    CADRE: [{ title: 'Tư tưởng & lời dạy', description: 'Tìm đọc và đối chiếu các nguồn tư liệu.', tab: 'QUOTES' }, { title: 'Tủ sách học tập', description: 'Tra cứu tác phẩm và nội dung chuyên đề.', tab: 'BOOKS' }, { title: 'Thực hành tại cơ sở', description: 'Tham khảo mô hình và tự đánh giá.', tab: 'EVALUATION' }],
    VISITOR: [{ title: 'Bản đồ 17 di tích Đất Thủ', description: 'Khám phá các di tích lịch sử và văn hóa tâm linh.', tab: 'TDM_HOUSE' }, { title: '06 Tuyến tour du khảo gợi ý', description: 'Lộ trình tham quan ven sông Sài Gòn và di tích trăm năm.', tab: 'TDM_HOUSE' }, { title: 'Nhà truyền thống 3D VR', description: 'Trải nghiệm không gian thực tế ảo di tích Nhà việc Phú Cường.', tab: 'TDM_HOUSE' }],
  };
  const tools = [
    { title: 'Hội thi trực tuyến lời Bác', icon: Trophy, action: () => props.onSelectTab('CONTEST') },
    { title: 'Không gian thực tế ảo 3D VR', icon: Box, action: () => { setVrInitialMode('HCM_VR'); setVrModalOpen(true); } },
    { title: 'Dâng hương tưởng nhớ Bác', icon: Heart, action: () => (props.onOpenFlowerTribute ? props.onOpenFlowerTribute() : setFlowerTributeOpen(true)) },
    { title: 'Hành trình học tập', icon: Compass, action: props.onOpenGuidedJourney },
    { title: 'Hồ Chí Minh Toàn tập', icon: BookOpen, action: props.onOpenToanTap },
    { title: 'Tạo thiệp lời Bác dạy', icon: Share2, action: () => props.onOpenQuoteCard?.(featuredQuote, quoteSource) },
    { title: 'Rèn luyện 21 ngày', icon: Check, action: props.onOpenTwentyOneDayChallenge },
    { title: 'Sổ tay chi bộ', icon: FileText, action: props.onOpenChiBoPocket },
    { title: 'Soi bản thảo', icon: Search, action: props.onOpenHandwritingZoom },
    { title: 'Tuyến tham quan về nguồn', icon: MapPin, action: props.onOpenRedTour },
    { title: 'Sổ vàng truyền thống', icon: Bookmark, action: props.onOpenGoldenBook },
    { title: 'Bản đồ địa chỉ đỏ', icon: Compass, action: props.onOpenRedMap },
    { title: 'Giọng đọc thuyết minh', icon: Headphones, action: props.onOpenVoiceStudio },
    { title: 'Không gian sinh hoạt chi bộ', icon: Users, action: props.onOpenChiBoWorkspace },
    { title: 'Bản tin sinh hoạt chi bộ', icon: FileText, action: props.onOpenChiBoBulletin },
    { title: 'Đề cử việc tốt', icon: Heart, action: () => setNominationOpen(true) },
    { title: 'Đố vui Đất Thủ', icon: Sparkles, action: () => setQuizOpen(true) },
    ...(canEdit ? [{ title: 'Quản lý bài viết', icon: ShieldCheck, action: props.onOpenArticleManager }, { title: 'Thống kê học tập', icon: FileText, action: props.onOpenHeritageAnalytics }] : []),
  ].filter(tool => !!tool.action);

  return <main className="hcm-home" id="main-content">
    <HcmSiteHeader
      activeTab="FOYER"
      onSelectTab={navigate}
      onOpenSearch={props.onOpenSearch}
      onOpenCitizenAuth={props.onOpenCitizenAuth}
      onOpenAdminLogin={props.onOpenAdminLogin}
      onOpenFlowerTribute={props.onOpenFlowerTribute || (() => setFlowerTributeOpen(true))}
      onOpenToanTap={props.onOpenToanTap}
      onOpenAdminCms={props.onOpenAdminCms}
      onOpenFanpageConfig={props.onOpenFanpageConfig}
      onOpenArticleManager={props.onOpenArticleManager}
      onOpenAiTourArchitect={props.onOpenAiTourArchitect}
      onOpenAiModelAdvisor={props.onOpenAiModelAdvisor}
    onOpenWardHub={props.onOpenWardHub}
    />

    <section className="hcm-home-hero hcm-home-hero-refined" aria-labelledby="home-title">
      <div className="hcm-home-shell hcm-home-hero-grid">
        <div className="hcm-home-hero-copy">
          <p className="hcm-home-eyebrow"><span />DI SẢN HỒ CHÍ MINH · KẾT NỐI GIÁ TRỊ VIỆT</p>
          <h1 id="home-title" tabIndex={-1}><span>Không gian văn hóa</span><strong>Hồ Chí Minh</strong></h1>
          <p className="hcm-home-tagline">Di sản sống trong từng điều tốt đẹp.</p>
          <p className="hcm-home-description">Một hành trình tìm hiểu cuộc đời, tư tưởng và những giá trị di sản của Bác. Từ trang tư liệu đến trải nghiệm số, từ câu chuyện hôm qua đến việc làm đẹp hôm nay.</p>
          <div className="hcm-home-actions">
            <a className="hcm-home-button primary hcm-btn-sheen" href="#home-explore"><Compass size={18} />Bắt đầu khám phá</a>
            <button
              className="hcm-home-button"
              onClick={() => props.onSelectTab('CONTEST')}
              title="Hội thi trực tuyến: Hồ Chí Minh - Sáng Mãi Tên Người"
              style={{
                borderColor: '#c4a06b',
                background: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
                color: '#751d2c',
                fontWeight: 700,
              }}
            >
              <Trophy size={18} className="text-amber-600" />
              <span>Hội thi trực tuyến</span>
            </button>
            <button className="hcm-home-button" onClick={() => { setVrInitialMode('HCM_VR'); setVrModalOpen(true); }}><Box size={18} />Trải nghiệm 3D VR</button>
            <button className="hcm-home-button quiet" onClick={props.onOpenSearch} title="Tìm nhanh tư liệu (Ctrl+K)"><Search size={16} />Tìm kiếm tư liệu</button>
          </div>
          <button className="hcm-home-text-link" onClick={openQuickStart}><Clock size={16} />Dành 5 phút để bắt đầu</button>
          <div className="hcm-hero-values"><span><BookOpen size={14} />Tư liệu &amp; câu chuyện</span><span><Box size={14} />Trải nghiệm tương tác 3D</span><span><Heart size={14} />Học tập &amp; thực hành</span></div>
        </div>
        <figure className="hcm-home-portrait">
          <div className="hcm-hero-aura" aria-hidden="true">
            <span className="hcm-aura-glow" />
            <span className="hcm-aura-ring hcm-aura-ring-1" />
            <span className="hcm-aura-ring hcm-aura-ring-2" />
            <span className="hcm-aura-ring hcm-aura-ring-3" />
            <span className="hcm-aura-ring hcm-aura-ring-4" />
          </div>
          <span className="hcm-portrait-orbit" aria-hidden="true" />
          <div className="hcm-home-portrait-frame"><img src={`${ASSETS}bac-ho-arch-portal-2x.png`} alt="Chân dung Chủ tịch Hồ Chí Minh" width="1178" height="530" loading="eager" /></div><figcaption><span><small>CHỦ TỊCH</small><strong>Hồ Chí Minh</strong></span><span>1890 <i /> 1969</span></figcaption><div className="hcm-portrait-seal" aria-hidden="true"><img src={`${ASSETS}logo-sen-gold-transparent.png`} alt="" /><span>DI SẢN<br />CÒN MÃI</span></div></figure>
      </div>
    </section>
    <nav className="hcm-home-collection-strip" aria-label="Khám phá nhanh kho tư liệu"><div className="hcm-home-shell">{[
      { count: BIO_CHAPTERS.length, name: 'Chương cuộc đời', note: 'Theo dấu một hành trình', tab: 'BIO' as SpaceTab },
      { count: HISTORICAL_EVENTS_30.length, name: 'Dấu mốc lịch sử', note: 'Kết nối các thời kỳ', tab: 'TIMELINE' as SpaceTab },
      { count: CLASSIC_WORKS_15.length, name: 'Tác phẩm kinh điển', note: 'Đọc để hiểu sâu hơn', tab: 'BOOKS' as SpaceTab },
      { count: VERIFIED_QUOTES_12.length, name: 'Lời dạy cốt lõi', note: 'Suy ngẫm & thực hành', tab: 'QUOTES' as SpaceTab },
    ].map(item => <a key={item.tab} href={HCM_DOMAINS[item.tab].path} onClick={e => { e.preventDefault(); navigate(item.tab); }}><strong><LucianCountUp value={item.count} /></strong><span><b>{item.name}</b><small>{item.note}</small></span></a>)}</div></nav>

    {props.onOpenGuidedJourney && <div className="hcm-home-shell hcm-home-resume"><HcmCitizenResumeBanner onOpenGuidedJourney={props.onOpenGuidedJourney} onNavigateToSection={navigate} /></div>}

    <section className="hcm-home-section hcm-home-shell" id="home-explore" aria-labelledby="home-explore-title">
      <div className="hcm-home-section-heading"><div><p className="hcm-home-eyebrow">BẮT ĐẦU HÀNH TRÌNH</p><h2 id="home-explore-title">Một di sản, nhiều cách khám phá.</h2></div><button className="hcm-home-text-link" onClick={props.onOpenSearch}><Search size={16} />Tìm tư liệu bạn cần (Ctrl+K)</button></div>
      <div className="hcm-home-destinations">
        {destinations.map(item => (
          <article className="hcm-home-destination" key={item.id}>
            <a href={HCM_DOMAINS[item.id].path} onClick={event => { event.preventDefault(); navigate(item.id); }}>
              <div className="hcm-home-destination-image">
                <img src={`${ASSETS}${item.image}`} alt={item.title} loading="lazy" width="500" height="300" />
              </div>
              <div className="hcm-home-destination-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="hcm-home-card-action">Khám phá chuyên mục →</span>
              </div>
            </a>
          </article>
        ))}
      </div>

      {/* Điểm nhấn Hệ sinh thái Số 2026 — Truy cập 1 chạm tới các phân hệ trọng tâm */}
      <div className="mt-10 rounded-3xl border border-amber-300/80 bg-gradient-to-br from-[#FFFDF7] via-amber-50/40 to-rose-50/40 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-rose-900">
              HỆ SINH THÁI SỐ MỚI 2026 · PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-black text-rose-950 mt-0.5">
              6 Điểm Nhấn Chuyên Sâu &amp; Sáng Tạo
            </h3>
          </div>
          {props.onOpenAiModelAdvisor && (
            <button
              type="button"
              onClick={props.onOpenAiModelAdvisor}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-900 hover:bg-rose-800 text-amber-200 font-bold text-xs cursor-pointer shadow-xs transition"
            >
              <Sparkles size={14} />
              <span>AI Gợi ý Mô hình học theo Bác</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            {
              tab: 'MASTER_COMPENDIUM' as SpaceTab,
              badge: '06 Đại chuyên đề A–Z',
              title: 'Bách Khoa Chuyên Đề Toàn Khóa',
              desc: 'Trọn bộ 5 Bảo vật Quốc gia, Bác với Miền Nam, Sắc lệnh 1945 & Nghị quyết UNESCO 1987.',
            },
            {
              tab: 'PRACTICE_07' as SpaceTab,
              badge: 'Chỉ thị 07 · 6 Rõ',
              title: 'Thực Hành Theo Bác & Kỷ Yếu 12/2026',
              desc: 'Phiếu 6 Rõ, 4 Xin–4 Luôn, Kỷ yếu Thành ủy TP.HCM, 6 Tiêu chuẩn CT21 & Thước đo hài lòng.',
            },
            {
              tab: 'CREATIVE_HUB' as SpaceTab,
              badge: 'Podcast · Bản đồ · Check-in',
              title: 'Không Gian Trải Nghiệm Số Sáng Tạo',
              desc: '12 số Radio Podcast nghe liên tục, Bản đồ thực tế 18 Tượng đài Quốc tế & Trạm Check-in PNG.',
            },
            {
              tab: 'LOCAL_REPORTS' as SpaceTab,
              badge: 'Hoạt động địa phương',
              title: 'Bài Viết, Tham Luận & Báo Cáo Phường',
              desc: 'Kho báo cáo sơ kết, kế hoạch, tham luận và tài liệu sinh hoạt Chi bộ Phường Thủ Dầu Một.',
            },
            {
              tab: 'CONTEST' as SpaceTab,
              badge: '50 câu hỏi chính thống',
              title: 'Hội Thi Trực Tuyến Lời Bác Dạy',
              desc: 'Thi trắc nghiệm nhận chứng nhận số, bảng xếp hạng Chi bộ & ngân hàng câu hỏi Chỉ thị 07–21.',
            },
            {
              tab: 'OFFICIAL_PORTALS' as SpaceTab,
              badge: '25 Cổng Quốc gia & TP.HCM',
              title: 'Hệ Thống Nguồn Tư Liệu Chính Thống',
              desc: 'Kết nối Lưu trữ QG, Bảo tàng 360°, Kế hoạch 157/KH-UBND 2026, Bộ tiêu chí TP.HCM & các cổng số.',
            },
          ].map((card) => (
            <a
              key={card.tab}
              href={HCM_DOMAINS[card.tab].path}
              onClick={(e) => {
                e.preventDefault();
                navigate(card.tab);
              }}
              className="group rounded-2xl bg-white border border-rose-200/80 hover:border-amber-400 hover:shadow-md p-4 transition-all flex flex-col justify-between gap-2"
            >
              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10.5px] font-black">
                  {card.badge}
                </span>
                <h4 className="font-serif font-bold text-base text-rose-950 group-hover:text-rose-800 leading-snug">
                  {card.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
              <span className="text-[11px] font-bold text-rose-800 group-hover:translate-x-1 transition-transform inline-block">
                Mở chuyên mục →
              </span>
            </a>
          ))}
        </div>

        {/* Khối nổi bật Chuyên mục Tư liệu Hình ảnh Bác Hồ */}
        <div className="mt-4 rounded-2xl border-2 border-[#E5D3B2] bg-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#751D2C] px-2.5 py-0.5 text-[10.5px] font-black text-amber-200">
              CHUYÊN MỤC MỚI · 145 TƯ LIỆU ẢNH KÈM GHI CHÚ
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-black text-rose-950">
              Tư Liệu Hình Ảnh Chủ Tịch Hồ Chí Minh Qua Các Thời Kỳ
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tuyển tập ảnh lịch sử về Bác tại Chiến khu Việt Bắc, Nhà sàn Phủ Chủ tịch, cùng đồng bào – thiếu nhi và trọn bộ triển lãm 117 ảnh lịch sử kèm ghi chú chi tiết, nguồn gốc chuẩn và đọc thuyết minh.
            </p>
            <button
              type="button"
              onClick={() => navigate('PHOTO_ARCHIVE')}
              className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-4 py-2 text-xs font-bold text-amber-200 shadow-xs transition cursor-pointer"
            >
              <span>Mở chuyên mục Tư liệu hình ảnh</span>
              <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5 shrink-0 lg:w-[420px]">
            {[
              { src: `${ASSETS}bac-ho-chien-khu-viet-bac.jpg`, label: 'Chiến khu Việt Bắc' },
              { src: `${ASSETS}bac-ho-thieu-nhi-khan-quang.jpg`, label: 'Bác với Thiếu nhi' },
              { src: `${ASSETS}bac-ho-nha-san-giandi.jpg`, label: 'Nhà sàn Phủ Chủ tịch' },
            ].map((thumb) => (
              <button
                key={thumb.label}
                type="button"
                onClick={() => navigate('PHOTO_ARCHIVE')}
                className="group relative rounded-xl overflow-hidden border border-[#E5D3B2] h-24 sm:h-28 text-left cursor-pointer"
              >
                <img
                  src={thumb.src}
                  alt={thumb.label}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1 text-[10px] font-bold text-white truncate">
                  {thumb.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>

    <HcmGioiThieuFullShowcase onNavigate={navigate} onOpenAiModelAdvisor={props.onOpenAiModelAdvisor} />
    <section className="hcm-home-story-wrap" aria-labelledby="home-story-title"><div className="hcm-home-shell hcm-home-story-grid">
      {story ? (<>
      <div className="hcm-home-story-image"><img src={story.imageUrl || `${ASSETS}bac-doc-sach-card.jpg`} alt={`Hình ảnh minh họa câu chuyện: ${story.title}`} loading="lazy" width="650" height="450" className="object-cover w-full h-full" /><span><BookOpen size={17} />MỖI LẦN ĐỌC, MỘT ĐIỀU SUY NGẪM</span></div>
      <div className="hcm-home-story-copy"><p className="hcm-home-eyebrow">CÂU CHUYỆN GỢI Ý</p><h2 id="home-story-title">{story.title}</h2><p>{story.subtitle}</p><div className="hcm-home-story-meta"><Clock size={15} /><span>{story.readingTime}</span><span>·</span><span>{story.pillarTitle.split('&')[0].trim()}</span></div><p className="hcm-home-story-source">Nguồn ghi trong kho: {story.witnessOrSource}</p><div className="hcm-home-actions"><button className="hcm-home-button primary" onClick={() => navigate('STORIES_LEARNING')}>Đọc câu chuyện</button><button className="hcm-home-button quiet" aria-pressed={saved.includes('STORIES_LEARNING')} onClick={() => toggleSaved('STORIES_LEARNING')}><Bookmark size={17} />{saved.includes('STORIES_LEARNING') ? 'Đã lưu' : 'Đọc sau'}</button></div></div>
      </>) : (
        <div className="hcm-home-story-copy"><p className="hcm-home-eyebrow">CÂU CHUYỆN GỢI Ý</p><h2 id="home-story-title">Đang mở kho câu chuyện…</h2></div>
      )}
    </div></section>

    <section className="hcm-home-section hcm-home-shell" aria-labelledby="home-experience-title"><div className="hcm-home-section-heading"><div><p className="hcm-home-eyebrow">TRẢI NGHIỆM NỔI BẬT</p><h2 id="home-experience-title">Đến gần hơn với không gian di sản.</h2></div></div>
      <div className="hcm-home-experience"><div><span className="hcm-home-light-label"><Box size={16} />TRƯNG BÀY SỐ</span><h3>Nhà truyền thống<br />qua một góc nhìn mới.</h3><p>Khám phá mô hình, thay đổi góc nhìn và chọn các điểm tương tác để tìm hiểu nội dung trưng bày.</p><button className="hcm-home-button light" onClick={() => setVrModalOpen(true)}><Box size={18} />Mở trải nghiệm 3D</button><small>Mô hình phục vụ trải nghiệm và tìm hiểu.</small></div><HcmHomeHeritagePreview onOpen={() => setVrModalOpen(true)} /></div>
    </section>

    <div className="hcm-home-shell my-8">
      <HcmNationalTreasuresShowcase onOpenToanTap={props.onOpenToanTap} />
    </div>

    <HcmDailyFlashcardWidget
      onOpenPhotoArchive={() => navigate('PHOTO_ARCHIVE')}
      onOpenContest={() => navigate('CONTEST')}
    />

    <section className="hcm-home-local-wrap" aria-labelledby="home-local-title"><div className="hcm-home-shell hcm-home-local-grid"><div><p className="hcm-home-eyebrow">DI SẢN ĐẤT THỦ · PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH</p><h2 id="home-local-title">Câu chuyện bắt đầu<br />từ nơi ta sống.</h2><p>Tìm hiểu lịch sử địa phương, những địa chỉ di sản, mạng lưới KGVH tại khu phố và các hành trình về nguồn qua kho tư liệu của website.</p><div className="flex flex-wrap items-center gap-2 mt-2"><button className="hcm-home-text-link" onClick={() => navigate('TDM_HOUSE')}><MapPin size={17} />Khám phá di tích Đất Thủ</button>{props.onOpenAiTourArchitect && <button type="button" onClick={props.onOpenAiTourArchitect} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-amber-100/80 hover:from-amber-100 hover:to-amber-200 text-amber-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"><Sparkles size={14} className="text-amber-700 animate-pulse" /><span>✨ AI Lập Tour Tham Quan</span></button>}</div>
      {props.onOpenWardHub && (
        <div className="mt-4 pt-3 border-t border-amber-200/70 flex flex-wrap gap-1.5">
          {[
            { tab: 'WARD_SPACES' as const, label: '🏛️ KGVH Khu phố' },
            { tab: 'CHIBO_LIBRARY' as const, label: '📋 Sinh hoạt Chi bộ' },
            { tab: 'THEN_AND_NOW' as const, label: '🎞️ Xưa & Nay' },
            { tab: 'MUSIC_POETRY' as const, label: '🎵 Nhạc & Thơ' },
            { tab: 'FIELD_QR_POSTER' as const, label: '📱 In Poster QR' },
          ].map((btn) => (
            <button
              key={btn.tab}
              type="button"
              onClick={() => props.onOpenWardHub?.(btn.tab)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 border border-rose-200 text-rose-950 text-[11px] font-bold shadow-2xs transition cursor-pointer"
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}
    </div><div className="hcm-home-local-links">{[{ icon: Landmark, title: 'Di tích & nhà truyền thống', description: 'Hình ảnh, tư liệu và không gian trưng bày.', action: () => navigate('TDM_HOUSE') }, { icon: Sparkles, title: '✨ AI Lập Tour Di Sản', description: 'May đo lộ trình tham quan & ẩm thực theo nhu cầu cá nhân.', action: props.onOpenAiTourArchitect }, { icon: Compass, title: 'Hành trình về nguồn', description: 'Các điểm dừng trong tuyến tham quan địa phương.', action: props.onOpenRedTour || (() => navigate('FOOTPRINTS')) }, { icon: FileText, title: 'Lịch sử & ký ức Đất Thủ', description: 'Mở kho lịch sử và biên niên địa phương.', action: () => navigate('PARTY_HISTORY') }].filter(item => !!item.action).map(item => <button key={item.title} onClick={item.action}><item.icon size={23} /><span><strong>{item.title}</strong><small>{item.description}</small></span><ChevronRight size={17} className="text-rose-800" /></button>)}</div></div></section>

    <section className="hcm-home-section hcm-home-shell" aria-labelledby="home-learning-title"><div className="hcm-home-section-heading"><div><p className="hcm-home-eyebrow">HỌC TẬP &amp; THỰC HÀNH THEO BÁC · CHỈ THỊ 07-CT/TW</p><h2 id="home-learning-title">Học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh.</h2></div><div className="flex flex-wrap items-center gap-2 shrink-0">{props.onOpenAiModelAdvisor && (<button type="button" onClick={props.onOpenAiModelAdvisor} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-400 text-rose-950 font-bold text-xs shadow-sm transition cursor-pointer"><span>✨ AI Gợi ý Mô hình theo Bác</span></button>)}<button type="button" onClick={() => navigate('PRACTICE_07')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs shadow-sm hover:brightness-110 transition cursor-pointer"><span>Thực hành Chỉ thị 07 (6 Rõ) →</span></button></div></div><div className="hcm-home-audiences" role="group" aria-label="Chọn đối tượng học tập">{[{ id: 'CITIZEN' as const, label: 'Người dân' }, { id: 'YOUTH' as const, label: 'Học sinh & thanh niên' }, { id: 'CADRE' as const, label: 'Cán bộ & đảng viên' }, { id: 'VISITOR' as const, label: 'Du khách & người yêu lịch sử' }].map(item => <button key={item.id} aria-pressed={audience === item.id} onClick={() => setAudience(item.id)}>{item.label}</button>)}</div><div className="hcm-home-recommendations">{recommendations[audience].map(item => <a key={item.tab} href={HCM_DOMAINS[item.tab].path} onClick={event => { event.preventDefault(); navigate(item.tab); }}><BookOpen size={23} /><h3>{item.title}</h3><p>{item.description}</p><span>Tìm hiểu nội dung →</span></a>)}</div>
      <div className="my-8">
        <HcmDemographicsWisdomCompass onOpenQuoteCard={props.onOpenQuoteCard} />
      </div>
      <div
        className="hcm-home-quote"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#FAF5EA',
          backgroundImage: `radial-gradient(circle at 92% 12%, rgba(217, 191, 151, 0.3) 0%, transparent 60%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath fill='%238b7355' fill-opacity='0.05' d='M40 0L48 12h16L52 20l8 12-20-8-20 8 8-12-12-8h16z'/%3E%3C/svg%3E")`,
        }}
      >
        <img src={`${ASSETS}lotus-quote-transparent.png`} alt="" aria-hidden="true" loading="lazy" />
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="hcm-home-eyebrow mb-0!">NHỮNG LỜI DẠY CỦA BÁC · SUY NGẪM &amp; HỌC TẬP</p>
            <div className="flex items-center gap-1">
              {ICONIC_QUOTES.map((qItem, idx) => (
                <button
                  key={qItem.id}
                  type="button"
                  onClick={() => {
                    if (voiceOwner.current) { hcmVoiceService.stop(); voiceOwner.current = false; setPlaying(false); }
                    setActiveQuoteIdx(idx);
                  }}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer transition-all ${
                    activeQuoteIdx === idx
                      ? 'bg-amber-700 text-white shadow-2xs'
                      : 'bg-amber-100/70 text-amber-900 hover:bg-amber-200/70'
                  }`}
                  title={`${qItem.year} - ${qItem.label}`}
                >
                  {qItem.year}
                </button>
              ))}
            </div>
          </div>

          <blockquote
            style={{
              fontFamily: '"Lora", Georgia, serif',
              fontSize: 'clamp(18px, 2.3vw, 23px)',
              fontStyle: 'italic',
              fontWeight: 500,
              lineHeight: 1.6,
              color: '#1a1a1a',
              margin: '6px 0 10px',
            }}
          >
            “{curQuote.quote}”
          </blockquote>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#B8860B',
              }}
            >
              {curQuote.year}
            </span>
            <span className="text-slate-400">·</span>
            <cite style={{ fontStyle: 'normal', color: '#555', fontWeight: 500 }}>
              {curQuote.cite}
            </cite>
            <span className="text-slate-400">·</span>
            <a
              href={curQuote.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-800 font-semibold hover:underline"
            >
              Xem nguồn chính thống ↗
            </a>
          </div>
        </div>

        <div className="hcm-home-quote-actions">
          <button className="hcm-home-button quiet" onClick={toggleQuote} aria-pressed={playing}>
            {playing ? <X size={16} /> : <Volume2 size={16} />}
            {playing ? 'Dừng đọc' : 'Nghe lời dạy'}
          </button>
          <button
            className="hcm-home-button light"
            onClick={() => props.onOpenQuoteCard?.(curQuote.quote, curQuote.cite)}
            title="Tạo thiệp lời dạy của Bác để chia sẻ"
          >
            <Share2 size={15} />
            <span>Tạo thiệp</span>
          </button>
          <div className="flex items-center gap-1 mt-1">
            <button
              type="button"
              onClick={() => {
                if (voiceOwner.current) { hcmVoiceService.stop(); voiceOwner.current = false; setPlaying(false); }
                setActiveQuoteIdx((activeQuoteIdx - 1 + ICONIC_QUOTES.length) % ICONIC_QUOTES.length);
              }}
              className="p-1 rounded-lg border border-amber-300 hover:bg-amber-100 text-amber-900 cursor-pointer"
              title="Lời dạy trước"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-[10px] font-bold text-amber-800 px-1">
              {activeQuoteIdx + 1}/{ICONIC_QUOTES.length}
            </span>
            <button
              type="button"
              onClick={() => {
                if (voiceOwner.current) { hcmVoiceService.stop(); voiceOwner.current = false; setPlaying(false); }
                setActiveQuoteIdx((activeQuoteIdx + 1) % ICONIC_QUOTES.length);
              }}
              className="p-1 rounded-lg border border-amber-300 hover:bg-amber-100 text-amber-900 cursor-pointer"
              title="Lời dạy kế tiếp"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>

    <section className="hcm-home-shell hcm-discovery-teaser" aria-labelledby="discovery-teaser-title">
      <div className="hcm-discovery-teaser-left">
        <p className="hcm-home-eyebrow"><Sparkles size={14} /> KHÔNG GIAN HỌC TẬP TƯƠNG TÁC SỐ</p>
        <h2 id="discovery-teaser-title">Một điều hiểu thêm · Một việc tốt hôm nay</h2>
        <p>Hệ thống tự học, trắc nghiệm di sản, kết nối 30 mốc son lịch sử và sổ tay rèn luyện mỗi ngày theo tư tưởng, đạo đức của Bác.</p>
        <div className="hcm-home-actions">
          <button className="hcm-home-button primary" onClick={() => navigate('DISCOVERY')}>
            <Sparkles size={17} /> Vào Góc khám phá
          </button>
        </div>
      </div>
      <div className="hcm-discovery-teaser-cards">
        <button className="hcm-discovery-mini-card" onClick={() => navigate('STORIES_LEARNING')}>
          <div className="hcm-mini-card-icon"><BookOpen size={20} /></div>
          <div>
            <strong>01 · Chuyện kể học Bác</strong>
            <span>Đọc và suy ngẫm từ những mẫu chuyện đời thường dung dị</span>
          </div>
          <ChevronRight size={16} className="text-rose-800" />
        </button>
        <button className="hcm-discovery-mini-card" onClick={() => setQuizOpen(true)}>
          <div className="hcm-mini-card-icon"><Sparkles size={20} /></div>
          <div>
            <strong>02 · Đố vui Di sản Đất Thủ</strong>
            <span>Thử thách kiến thức về các địa chỉ đỏ &amp; di tích lịch sử</span>
          </div>
          <ChevronRight size={16} className="text-rose-800" />
        </button>
        <button className="hcm-discovery-mini-card" onClick={() => navigate('DISCOVERY')}>
          <div className="hcm-mini-card-icon"><Check size={20} /></div>
          <div>
            <strong>03 · Sổ tay việc tốt</strong>
            <span>Ghi nhận rèn luyện và đề cử những tấm gương đẹp tại cơ sở</span>
          </div>
          <ChevronRight size={16} className="text-rose-800" />
        </button>
      </div>
    </section>

    <section className="hcm-home-section hcm-home-shell hcm-home-news" aria-labelledby="home-news-title">
      <div className="hcm-home-section-heading">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="hcm-home-eyebrow mb-0!">TIẾP NỐI NHỮNG GIÁ TRỊ</p>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200/90 text-blue-900 text-[10.5px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              Fanpage Đất Thủ Quê Hương Tôi
            </span>
          </div>
          <h2 id="home-news-title">Tin tức &amp; hoạt động</h2>
          <p>Tin tức, câu chuyện và hoạt động học tập Bác cập nhật tự động từ Fanpage.</p>
        </div>
        <button className="hcm-home-text-link" onClick={() => navigate('NEWS')}>
          Xem tất cả tin tức →
        </button>
      </div>
      <div className="hcm-home-news-grid">
        {homeNews.map((item) => (
          <article key={item.id} className="hcm-home-news-card">
            <button onClick={() => navigate('NEWS')} aria-label={`Xem bài viết: ${item.title}`}>
              <div className="hcm-news-img-box">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  width="500"
                  height="300"
                  loading="lazy"
                  onError={(e) => {
                    const imgEl = e.currentTarget as HTMLImageElement; const pool = ['/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg', '/assets/hcm-space/duong-sach.jpg', '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg']; const idx = Math.abs(String(item.id || item.title).split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % pool.length; if (!imgEl.src.endsWith(pool[idx])) imgEl.src = pool[idx];
                  }}
                />
                <span className="hcm-home-news-category">{item.category}</span>
              </div>
              <div className="hcm-news-card-body">
                <div className="hcm-news-meta">
                  <Calendar size={13} />
                  <span>{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.snippet}</p>
                <span className="hcm-news-more">Đọc bài viết trên Fanpage →</span>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>

    <section className="hcm-home-shell hcm-home-bottom" aria-label="Tiện ích và cài đặt đọc">
      <details className="hcm-home-toolbox">
        <summary>
          <Sparkles size={18} />
          <span>Tiện ích &amp; trải nghiệm</span>
          <small>Mở các công cụ học tập tương tác</small>
          <ChevronDown size={17} />
        </summary>
        <div>
          {tools.map(tool => (
            <button key={tool.title} onClick={tool.action}>
              <tool.icon size={18} />
              <span>{tool.title}</span>
            </button>
          ))}
        </div>
      </details>
      <div className="hcm-home-bottom-links">
        <button onClick={() => window.dispatchEvent(new Event('hcm:open-reading-tools'))}>Aa · Cài đặt đọc</button>
        <button onClick={props.onOpenShare}><Share2 size={15} />Chia sẻ website</button>
        <button onClick={() => navigate('OFFICIAL_PORTALS')}>Nguồn tư liệu</button>
        {props.onOpenOverview && <button onClick={props.onOpenOverview}>{props.overviewOpen ? 'Thu gọn tổng quan' : 'Tổng quan kho tư liệu'}</button>}
        {!canEdit && <button onClick={props.onOpenAdminLogin}><ShieldCheck size={14} />Cổng nội bộ</button>}
      </div>
    </section>

    <dialog ref={quickRef} className="hcm-home-quick-dialog" aria-labelledby="home-quick-title" onCancel={() => setQuickStartOpen(false)} onClose={() => { setQuickStartOpen(false); quickOpener.current?.focus(); }}><div className="hcm-home-quick-top"><span><Clock size={16} />BẮT ĐẦU TRONG 5 PHÚT</span><button className="hcm-home-icon" aria-label="Đóng hướng dẫn" onClick={() => setQuickStartOpen(false)}><X size={22} /></button></div><div className="hcm-home-quick-body"><p className="hcm-home-eyebrow">BƯỚC {quickStep + 1} / 3</p><h2 id="home-quick-title" tabIndex={-1}>{['Đọc một lời dạy', 'Kết nối với cuộc sống', 'Chọn hành trình tiếp theo'][quickStep]}</h2>{quickStep === 0 && <><blockquote>“{featuredQuote}”</blockquote><p>{quoteSource}</p><p>Hãy dành một phút suy ngẫm: việc học tập hôm nay giúp ích gì cho bản thân và cộng đồng?</p></>}{quickStep === 1 && <><p>Hành động nào gần với tinh thần học tập lâu dài?</p><div className="hcm-home-quick-options"><button aria-pressed={quickAnswer === true} onClick={() => setQuickAnswer(true)}>Duy trì việc đọc và chia sẻ điều hữu ích mỗi ngày.</button><button aria-pressed={quickAnswer === false} onClick={() => setQuickAnswer(false)}>Chỉ học khi cần hoàn thành một bài kiểm tra.</button></div>{quickAnswer !== null && <p role="status">{quickAnswer ? 'Một gợi ý phù hợp. Bạn có thể bắt đầu từ một việc nhỏ, đều đặn mỗi ngày.' : 'Hãy thử nghĩ đến một thói quen có thể duy trì lâu dài và mang lại ích lợi.'}</p>}</>}{quickStep === 2 && <><p>Tiếp tục với một câu chuyện, tìm hiểu tiểu sử hoặc khám phá thư viện theo nhịp của bạn.</p><div className="hcm-home-quick-options">{[{ title: 'Đọc chuyện kể học Bác', tab: 'STORIES_LEARNING' as SpaceTab }, { title: 'Tìm hiểu cuộc đời của Bác', tab: 'BIO' as SpaceTab }, { title: 'Mở thư viện số', tab: 'BOOKS' as SpaceTab }].map(item => <button key={item.tab} onClick={() => { quickRef.current?.close(); setQuickStartOpen(false); navigate(item.tab); }}>{item.title}</button>)}</div></>}<div className="hcm-home-actions">{quickStep > 0 && <button className="hcm-home-button" onClick={() => setQuickStep(quickStep - 1)}>Quay lại</button>}{quickStep < 2 && <button className="hcm-home-button primary" onClick={() => setQuickStep(quickStep + 1)}>Tiếp tục</button>}</div></div></dialog>
    <React.Suspense fallback={null}>
      {nominationOpen && <HcmCitizenNominationModal isOpen={nominationOpen} onClose={() => setNominationOpen(false)} />}
      {quizOpen && <HcmDatThuMiniQuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />}
      {flowerTributeOpen && <HcmFlowerTributeModal isOpen={flowerTributeOpen} onClose={() => setFlowerTributeOpen(false)} onOpenGoldenBook={props.onOpenGoldenBook} />}
      {vrModalOpen && (
        <HcmVirtualRealityModal
          isOpen={vrModalOpen}
          onClose={() => setVrModalOpen(false)}
          initialMode={vrInitialMode}
          onNavigateToTab={(tabKey) => {
            setVrModalOpen(false);
            navigate(tabKey as SpaceTab);
          }}
        />
      )}
    </React.Suspense>
    <div className={`hcm-home-status ${status ? 'visible' : ''}`} role="status" aria-live="polite">{status}</div>
  </main>;
};
