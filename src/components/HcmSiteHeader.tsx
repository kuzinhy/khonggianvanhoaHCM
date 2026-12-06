// Adapted from Lucian UX/UI Prompt #037 and #413 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#413
import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X, Flame, Award, BookOpen, LogOut, ShieldCheck, LayoutDashboard, Key, FileText, Settings, Sparkles, Compass } from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';
import { useApp } from '../AppContext';
import { isKnownAdminEmail } from '../services/adminConfig';
import { HCM_DOMAINS } from '../utils/hcmNavigation';
import { fetchSiteNavigation, type SiteMenuGroupConfig } from '../services/communitySyncService';
import './HcmHomeExhibitionView.css';
const ASSETS = '/assets/hcm-space/';
export const HCM_MENU_GROUPS: { label: string; items: { label: string; tab: SpaceTab }[] }[] = [
  { label: 'Học tập', items: [{ label: 'Chuyên đề toàn khóa A–Z (06 Đại chuyên đề)', tab: 'MASTER_COMPENDIUM' }, { label: 'Cuộc đời & sự nghiệp', tab: 'BIO' }, { label: 'Dòng thời gian', tab: 'TIMELINE' }, { label: 'Hành trình & bản đồ', tab: 'FOOTPRINTS' }, { label: 'Tư tưởng & lời dạy', tab: 'QUOTES' }] },
  { label: 'Thực hành', items: [{ label: 'Thực hành Chỉ thị 07 (6 Rõ)', tab: 'PRACTICE_07' }, { label: 'Lời Bác theo Ngành nghề & Cam kết QĐ 144', tab: 'PROFESSION_HANDBOOK' }, { label: 'Bộ 52 Tiêu chí TP.HCM · Trạm QR · QĐ 144', tab: 'EVALUATION' }, { label: 'Mô hình tiêu biểu TP.HCM & Phường', tab: 'MODELS' }, { label: 'Gương sáng tiêu biểu Đất Thủ', tab: 'EXEMPLARY_PEOPLE' }] },
  { label: 'Thư viện', items: [{ label: 'Sách Lật Trang 3D (05 Bảo vật Quốc gia)', tab: 'FLIPBOOK_READER' }, { label: 'Tư liệu hình ảnh Bác Hồ', tab: 'PHOTO_ARCHIVE' }, { label: 'Tác phẩm & tủ sách', tab: 'BOOKS' }, { label: 'Âm thanh & phim tư liệu', tab: 'MEDIA' }, { label: 'Hiện vật & lưu trữ số', tab: 'ARCHIVE' }, { label: 'Tra cứu hồ sơ', tab: 'EXPLORER' }, { label: 'Nguồn tư liệu tham khảo', tab: 'OFFICIAL_PORTALS' }] },
  { label: 'Di sản Đất Thủ', items: [{ label: 'Bản đồ Không gian Vật thể Phường', tab: 'LOCAL_SPACES_MAP' }, { label: 'Đa ngôn ngữ (Việt–Anh–Hoa) & Tôn giáo', tab: 'MULTILINGUAL_UNITY' }, { label: 'Di tích & nhà truyền thống', tab: 'TDM_HOUSE' }, { label: 'Lịch sử Đảng bộ', tab: 'PARTY_HISTORY' }, { label: 'Biên niên sử phường', tab: 'TDM_CHRONOLOGY' }] },
  { label: 'Hội thi', items: [{ label: 'Hội thi trực tuyến & BXH Chi bộ', tab: 'CONTEST' }, { label: 'Học tập suốt đời & Ôn thi', tab: 'LEARNING' }] },
  { label: 'Trải nghiệm', items: [{ label: 'Lời Bác Ngày này & Đài Podcast 12 tháng', tab: 'DAILY_TEACHING_PODCAST' }, { label: 'Studio Khung Avatar & Infographic 9:16', tab: 'AVATAR_STUDIO' }, { label: 'Radio Podcast · Thế giới · Check-in số', tab: 'CREATIVE_HUB' }, { label: 'Góc khám phá & thực hành', tab: 'DISCOVERY' }, { label: 'Bảo tàng số 3D', tab: 'EXHIBIT' }, { label: 'Chuyện kể học Bác', tab: 'STORIES_LEARNING' }, { label: 'Không gian thiếu nhi', tab: 'KIDS' }, { label: 'Trợ lý học tập', tab: 'AI_STUDIO' }] },
  { label: 'Hoạt động địa phương', items: [{ label: 'Tin tức & hoạt động', tab: 'NEWS' }, { label: 'Bài viết & Báo cáo địa phương', tab: 'LOCAL_REPORTS' }] },
];

export interface HcmSiteHeaderProps {
  activeTab?: SpaceTab;
  onSelectTab: (tab: SpaceTab) => void;
  onOpenSearch: () => void;
  onOpenCitizenAuth?: (mode: 'login' | 'register') => void;
  onOpenAdminLogin?: () => void;
  onOpenFlowerTribute?: () => void;
  onOpenToanTap?: () => void;
  onOpenAdminCms?: () => void;
  onOpenFanpageConfig?: () => void;
  onOpenArticleManager?: () => void;
  onOpenAiTourArchitect?: () => void;
  onOpenAiModelAdvisor?: () => void;
  onOpenWardHub?: (tab: 'WARD_SPACES' | 'CHIBO_LIBRARY' | 'THEN_AND_NOW' | 'MUSIC_POETRY' | 'FIELD_QR_POSTER') => void;
}
export const HcmSiteHeader: React.FC<HcmSiteHeaderProps> = (props) => {
  const { currentUser, logout } = useApp();
  const isAdmin = currentUser.role === 'ADMIN' || isKnownAdminEmail(currentUser.email);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [dynamicGroups, setDynamicGroups] = useState<SiteMenuGroupConfig[] | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    void fetchSiteNavigation().then((cfg) => {
      if (active && cfg?.menuGroups?.length) setDynamicGroups(cfg.menuGroups);
    });
    const onNavUpdate = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (detail?.menuGroups?.length) {
        setDynamicGroups(detail.menuGroups);
      } else {
        void fetchSiteNavigation().then((cfg) => {
          if (cfg?.menuGroups?.length) setDynamicGroups(cfg.menuGroups);
        });
      }
    };
    window.addEventListener('hcm-site-nav-updated', onNavUpdate);
    return () => {
      active = false;
      window.removeEventListener('hcm-site-nav-updated', onNavUpdate);
    };
  }, []);

  const effectiveMenuGroups = dynamicGroups
    ? dynamicGroups
        .filter((g) => g.visible !== false)
        .map((g) => ({
          label: g.label,
          items: g.items
            .filter((it) => it.visible !== false)
            .map((it) => ({
              label: it.label,
              tab: (it.tab as SpaceTab | undefined),
              externalUrl: it.externalUrl,
            })),
        }))
        .filter((g) => g.items.length > 0)
    : HCM_MENU_GROUPS.map((g) => ({
        label: g.label,
        items: g.items.map((it) => ({ label: it.label, tab: it.tab, externalUrl: undefined as string | undefined })),
      }));
  const userMenuRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout>>();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const userCloseTimer = useRef<ReturnType<typeof setTimeout>>();
  const clearTimers = () => { clearTimeout(openTimer.current); clearTimeout(closeTimer.current); clearTimeout(userCloseTimer.current); };
  const closeNavigation = () => { clearTimers(); setMenuOpen(false); setOpenGroup(null); setUserMenuOpen(false); };
  const navigate = (tab: SpaceTab) => { closeNavigation(); props.onSelectTab(tab); };
  const focusLink = (index: number, last = false) => {
    setOpenGroup(index);
    requestAnimationFrame(() => {
      const links = navRef.current?.querySelectorAll<HTMLAnchorElement>(`#site-group-${index} a`);
      (last ? links?.[links.length - 1] : links?.[0])?.focus();
    });
  };
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeNavigation();
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUserMenuOpen(false);
        const focused = document.activeElement?.closest('.hcm-site-nav-group');
        focused?.querySelector<HTMLButtonElement>('.hcm-site-nav-trigger')?.focus();
        if (menuOpen && openGroup === null) navRef.current?.querySelector<HTMLButtonElement>('.hcm-home-menu')?.focus();
        closeNavigation();
      }
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') { event.preventDefault(); props.onOpenAdminLogin?.(); }
    };
    document.addEventListener('pointerdown', outside); document.addEventListener('keydown', keyboard);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', keyboard); clearTimers(); };
  }, [props.onOpenAdminLogin, menuOpen, openGroup]);
  useEffect(() => { closeNavigation(); }, [props.activeTab]);
  return <div className="hcm-home hcm-site-header">
    <a className="hcm-skip" href={props.activeTab === 'FOYER' ? '#home-explore' : '#interior-main'}>Đến nội dung chính</a>
    <div className="hcm-home-motto">DI SẢN HỒ CHÍ MINH <span aria-hidden="true">·</span> KẾT NỐI GIÁ TRỊ VIỆT</div>
    <header className="hcm-home-header" ref={navRef}>
      <div className="hcm-home-shell hcm-home-header-inner">
        <a href="/gioi-thieu" className="hcm-home-brand" onClick={event => { event.preventDefault(); navigate('FOYER'); }}>
          <img src={`${ASSETS}logo-phuong-thu-dau-mot.png`} alt="Biểu trưng Phường Thủ Dầu Một" width="56" height="56" />
          <span><small>KHÔNG GIAN VĂN HÓA</small><strong>Hồ Chí Minh</strong><em>Phường Thủ Dầu Một</em></span>
        </a>
        <nav className={`hcm-home-nav ${menuOpen ? 'is-open' : ''}`} id="home-navigation" aria-label="Điều hướng chính">
          {effectiveMenuGroups.map((group, index) => <div key={`${group.label}-${index}`} className={`hcm-site-nav-group ${openGroup === index ? 'is-open' : ''}`}
            onPointerEnter={event => { if (event.pointerType !== 'mouse' || !matchMedia('(min-width:1100px) and (hover:hover)').matches) return; clearTimers(); openTimer.current = setTimeout(() => setOpenGroup(index), 120); }}
            onPointerLeave={event => { if (event.pointerType !== 'mouse' || !matchMedia('(min-width:1100px)').matches) return; clearTimers(); const element = event.currentTarget; closeTimer.current = setTimeout(() => { if (!element.contains(document.activeElement)) setOpenGroup(current => current === index ? null : current); }, 240); }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenGroup(current => current === index ? null : current); }}>
            <button className={`hcm-site-nav-trigger ${group.items.some(item => item.tab && item.tab === props.activeTab) ? 'is-current' : ''}`} aria-expanded={openGroup === index} aria-controls={`site-group-${index}`} onClick={() => { clearTimers(); setOpenGroup(openGroup === index ? null : index); }} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); focusLink(index, event.key === 'ArrowUp'); } }}>
              {group.label}<ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id={`site-group-${index}`} className="hcm-site-nav-panel" aria-hidden={openGroup !== index} onKeyDown={event => {
              if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
              event.preventDefault(); const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a')); const current = links.indexOf(document.activeElement as HTMLAnchorElement);
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links[next]?.focus();
            }}>
              <span className="hcm-site-nav-caption">{group.label}</span>
              {group.items.map((item, itemIndex) =>
                item.externalUrl ? (
                  <a
                    key={`ext-${itemIndex}`}
                    style={{ '--item-index': itemIndex } as React.CSSProperties}
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={openGroup === index ? 0 : -1}
                  >
                    <span className="hcm-site-nav-mark" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ) : item.tab && HCM_DOMAINS[item.tab] ? (
                  <a
                    key={`${item.tab}-${itemIndex}`}
                    style={{ '--item-index': itemIndex } as React.CSSProperties}
                    href={HCM_DOMAINS[item.tab].path}
                    tabIndex={openGroup === index ? 0 : -1}
                    aria-current={props.activeTab === item.tab ? 'page' : undefined}
                    onClick={event => { event.preventDefault(); if (item.tab) navigate(item.tab); }}
                  >
                    <span className="hcm-site-nav-mark" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ) : null
              )}
              {group.label === 'Thực hành' && props.onOpenAiModelAdvisor && (
                <button
                  type="button"
                  onClick={() => {
                    closeNavigation();
                    props.onOpenAiModelAdvisor?.();
                  }}
                  className="mt-2 w-full flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-50 to-rose-50 hover:from-amber-100 hover:to-rose-100 border border-amber-300/80 text-rose-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-600 animate-pulse" />
                    <span>AI Gợi ý Mô hình theo Bác</span>
                  </span>
                  <span className="text-[9.5px] px-1.5 py-0.2 rounded-full bg-rose-800 text-white font-bold">Mới</span>
                </button>
              )}
              {group.label === 'Di sản Đất Thủ' && props.onOpenAiTourArchitect && (
                <button
                  type="button"
                  onClick={() => {
                    closeNavigation();
                    props.onOpenAiTourArchitect?.();
                  }}
                  className="mt-2 w-full flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-50 to-rose-50 hover:from-amber-100 hover:to-rose-100 border border-amber-300/80 text-rose-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-600 animate-pulse" />
                    <span>AI Thiết kế Tour Du lịch</span>
                  </span>
                  <span className="text-[9.5px] px-1.5 py-0.2 rounded-full bg-rose-800 text-white font-bold">Mới</span>
                </button>
              )}
              {group.label === 'Di sản Đất Thủ' && props.onOpenWardHub && (
                <button
                  type="button"
                  onClick={() => {
                    closeNavigation();
                    props.onOpenWardHub?.('WARD_SPACES');
                  }}
                  className="mt-1.5 w-full flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-rose-50 to-amber-50 hover:from-rose-100 hover:to-amber-100 border border-rose-200 text-rose-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                >
                  <span>🏛️ Hệ sinh thái KGVH Phường (5 mục)</span>
                  <span className="text-[9.5px] px-1.5 py-0.2 rounded-full bg-amber-600 text-white font-bold">Mới</span>
                </button>
              )}
              <span className="hcm-site-nav-foot">Tư liệu · Câu chuyện · Trải nghiệm</span>
            </div>
          </div>)}

          {/* Mục Tìm kiếm gọn gàng cùng dãy menu chính */}
          <button
            type="button"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-rose-200/90 bg-rose-50/70 hover:bg-rose-100 hover:border-rose-300 text-rose-950 transition-all cursor-pointer shadow-2xs group shrink-0"
            onClick={props.onOpenSearch}
            title="Tìm kiếm tư liệu (Ctrl+K)"
          >
            <Search size={14} className="text-[#881337] group-hover:scale-110 transition-transform" />
            <span className="hidden xl:inline text-xs font-semibold">Tìm kiếm</span>
            <kbd className="hidden 2xl:inline-block text-[9.5px] bg-white border border-rose-200/90 px-1.5 py-0.2 rounded text-rose-800 font-mono">
              Ctrl K
            </kbd>
          </button>

          <div className="hcm-home-account shrink-0" ref={userMenuRef}>
            {currentUser.role === 'VIEWER' ? (
              <button
                className="px-3 py-1.5 rounded-xl border border-[#881337] text-[#881337] hover:bg-[#881337] hover:text-white text-xs font-bold transition-all cursor-pointer shadow-2xs whitespace-nowrap"
                onClick={() => { closeNavigation(); props.onOpenCitizenAuth?.('login'); }}
              >
                Đăng nhập
              </button>
            ) : (
              <div
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  clearTimeout(userCloseTimer.current);
                  setOpenGroup(null);
                  setUserMenuOpen(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  clearTimeout(userCloseTimer.current);
                  userCloseTimer.current = setTimeout(() => setUserMenuOpen(false), 220);
                }}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-gradient-to-r from-rose-50 to-amber-50/90 hover:from-rose-100 hover:to-amber-100 border border-rose-300/80 hover:border-amber-400 text-rose-950 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer group shrink-0"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  title={`${currentUser.name} · Rê chuột hoặc bấm để mở menu tài khoản`}
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#751D2C] to-[#9E2A2B] text-amber-200 flex items-center justify-center text-xs font-black shadow-2xs ring-1 ring-amber-300/70 group-hover:scale-105 transition-transform shrink-0">
                    {currentUser.name.trim().charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-bold text-rose-950 group-hover:text-rose-800 max-w-[82px] truncate">
                    {currentUser.name.trim().split(' ').slice(-2).join(' ')}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`text-rose-700 transition-transform duration-200 shrink-0 ${userMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown Menu Tài Khoản gọn gàng + hiệu ứng rê chuột mượt */}
                {userMenuOpen && (
                  <div
                    onPointerEnter={() => clearTimeout(userCloseTimer.current)}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      clearTimeout(userCloseTimer.current);
                      userCloseTimer.current = setTimeout(() => setUserMenuOpen(false), 220);
                    }}
                    className="fixed right-3 sm:right-5 top-[88px] w-64 max-w-[calc(100vw-24px)] max-h-[calc(100vh-100px)] overflow-y-auto bg-[#fffefb] rounded-2xl shadow-[0_18px_42px_-10px_rgba(50,20,10,0.32)] border border-amber-300/80 py-1.5 z-[120] animate-in fade-in slide-in-from-top-1 duration-150 divide-y divide-rose-100/70 ring-1 ring-black/5"
                    role="menu"
                  >
                    {/* Thông tin thành viên gọn */}
                    <div className="px-3 py-2 bg-gradient-to-r from-rose-50/90 to-amber-50/60 flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#751D2C] to-[#9E2A2B] text-amber-200 flex items-center justify-center font-bold text-xs shadow-2xs shrink-0">
                        {currentUser.name.trim().charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-rose-950 truncate font-serif">{currentUser.name}</p>
                        <p className="text-[10px] font-semibold text-amber-900 truncate">
                          {isAdmin ? 'Quản trị viên hệ thống' : (currentUser.affiliation || 'Công dân số Đất Thủ')}
                        </p>
                      </div>
                    </div>

                    {/* KHU VỰC QUẢN TRỊ ADMIN gọn */}
                    {isAdmin && (
                      <div className="p-1.5 bg-amber-50/50 space-y-0.5 text-xs">
                        <div className="px-2 py-0.5 text-[9.5px] font-black uppercase tracking-wider text-amber-900 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-amber-700" />
                          <span>Quản trị Admin</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            closeNavigation();
                            if (props.onOpenAdminCms) props.onOpenAdminCms();
                            else navigate('CMS');
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-rose-950 hover:bg-rose-100/90 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-bold"
                          role="menuitem"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-rose-800 shrink-0" />
                          <span className="truncate">Quản trị Website (CMS)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            closeNavigation();
                            if (props.onOpenFanpageConfig) props.onOpenFanpageConfig();
                            else navigate('NEWS');
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-blue-950 hover:bg-blue-100/80 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-semibold"
                          role="menuitem"
                        >
                          <Key className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span className="truncate">Kết nối tin tức Fanpage</span>
                        </button>
                        {props.onOpenArticleManager && (
                          <button
                            type="button"
                            onClick={() => {
                              setUserMenuOpen(false);
                              closeNavigation();
                              props.onOpenArticleManager?.();
                            }}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-amber-950 hover:bg-amber-100/80 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-semibold"
                            role="menuitem"
                          >
                            <FileText className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span className="truncate">Quản lý bài viết nhanh</span>
                          </button>
                        )}
                      </div>
                    )}

                    {/* Tiện ích nhanh + Dâng hương gọn */}
                    <div className="p-1.5 space-y-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          closeNavigation();
                          props.onOpenFlowerTribute?.();
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-50 to-rose-50 hover:from-amber-100 hover:to-rose-100 hover:translate-x-1 border border-amber-200/80 text-rose-950 font-bold transition-all duration-150 cursor-pointer text-left"
                        role="menuitem"
                      >
                        <Flame className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                        <span className="truncate">Dâng hương tưởng nhớ Bác</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate('CONTEST');
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-slate-800 hover:text-rose-950 hover:bg-rose-50 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-medium"
                        role="menuitem"
                      >
                        <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate">Hội thi trực tuyến lời Bác</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate('PRACTICE_07');
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-slate-800 hover:text-rose-950 hover:bg-rose-50 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-medium"
                        role="menuitem"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                        <span className="truncate">Thực hành Chỉ thị 07 (6 Rõ)</span>
                      </button>
                      {props.onOpenAiTourArchitect && (
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            closeNavigation();
                            props.onOpenAiTourArchitect?.();
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-slate-800 hover:text-amber-950 hover:bg-amber-50 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-medium"
                          role="menuitem"
                        >
                          <Compass className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="truncate">AI Thiết kế Tour Du lịch</span>
                        </button>
                      )}
                      {props.onOpenToanTap && (
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            props.onOpenToanTap?.();
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-slate-800 hover:text-rose-950 hover:bg-rose-50 hover:translate-x-1 transition-all duration-150 cursor-pointer text-left font-medium"
                          role="menuitem"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-red-700 shrink-0" />
                          <span className="truncate">Hồ Chí Minh Toàn tập</span>
                        </button>
                      )}
                    </div>

                    {/* Đăng xuất */}
                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          closeNavigation();
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-red-700 hover:text-red-900 hover:bg-red-50 hover:translate-x-1 font-bold text-xs transition-all duration-150 cursor-pointer text-left"
                        role="menuitem"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span>Đăng xuất tài khoản</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <div className="hcm-home-header-actions">
          <button className="sm:hidden hcm-home-icon" onClick={props.onOpenSearch} aria-label="Tìm kiếm tư liệu">
            <Search size={20} />
          </button>
          <button className="hcm-home-icon hcm-home-menu" aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={menuOpen} aria-controls="home-navigation" onClick={() => { setMenuOpen(!menuOpen); setOpenGroup(null); }}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  </div>;
};
