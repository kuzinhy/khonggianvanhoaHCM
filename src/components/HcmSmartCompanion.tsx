import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Accessibility, Bookmark, BookOpen, Check, Clock, Compass, LayoutGrid, Pause, Play, RotateCcw, Search, Settings2, Sparkles, X } from 'lucide-react';
import { HcmAccessibilityPanel } from './HcmAccessibilityToolbar';
import type { SpaceTab } from './ProfessionalNavbar';
import { HCM_MENU_GROUPS } from './HcmSiteHeader';
import { HCM_DOMAINS } from '../utils/hcmNavigation';
import { SMART_DOCUMENTS, searchHeritage, type SmartDocument, type SmartKind } from '../utils/hcmSmartSearch';
import './HcmSmartCompanion.css';

type ReadingRecord = { tab: SpaceTab; y: number; progress: number; visited: number; completed?: boolean };
type ReadingPreferences = { focus: boolean; size: 'normal' | 'large' | 'larger' };
const KEYS = { saved: 'hcm.smart.saved.v1', history: 'hcm.smart.history.v1', prefs: 'hcm.smart.prefs.v1' };
function load<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } }
function loadHistory(): ReadingRecord[] { const value = load<unknown>(KEYS.history, []); return Array.isArray(value) ? value.filter(r => r && typeof r.tab === 'string' && r.tab in HCM_DOMAINS && r.tab !== 'CMS' && Number.isFinite(r.y) && Number.isFinite(r.progress) && Number.isFinite(r.visited)).slice(0, 25) : []; }
function loadSaved(): string[] { const value = load<unknown>(KEYS.saved, []); return Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string' && SMART_DOCUMENTS.some(doc => doc.id === id)))] : []; }
function loadPrefs(): ReadingPreferences { const value = load<Partial<ReadingPreferences>>(KEYS.prefs, {}); return { focus: value?.focus === true, size: value?.size === 'large' || value?.size === 'larger' ? value.size : value?.size === 'normal' ? 'normal' : load<boolean>('hcm.home.large-text.v1', false) ? 'large' : 'normal' }; }
export const HcmSmartCompanion: React.FC<{ activeTab: SpaceTab; isOpen: boolean; onOpen: () => void; onClose: () => void; onNavigate: (tab: SpaceTab) => void }> = ({ activeTab, isOpen, onOpen, onClose, onNavigate }) => {
  const [panel, setPanel] = useState<'SEARCH' | 'PERSONAL' | 'SAVED' | 'A11Y'>('SEARCH');
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<SmartKind | 'ALL'>('ALL');
  const [saved, setSaved] = useState(loadSaved);
  const [history, setHistory] = useState(loadHistory);
  const [prefs, setPrefs] = useState(loadPrefs);
  const [preview, setPreview] = useState<SmartDocument | null>(null);
  const [notice, setNotice] = useState('');
  const [duration, setDuration] = useState(5);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(300);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const requestedPanel = useRef<typeof panel | null>(null);
  const navigating = useRef(false);
  const pendingResume = useRef<ReadingRecord | null>(null);
  const recordingPaused = useRef(false);
  const results = useMemo(() => searchHeritage(query, kind), [query, kind]);
  const recent = history.filter(item => item.tab !== 'FOYER' && item.tab !== activeTab);
  const group = HCM_MENU_GROUPS.find(group => group.items.some(item => item.tab === activeTab));
  const recommendations = (group?.items || HCM_MENU_GROUPS[0].items).filter(item => item.tab !== activeTab).slice(0, 3);
  const store = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { setNotice('Trình duyệt chưa cho phép lưu trên thiết bị này.'); return false; } };

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hcm-app');
    if (!root) return;
    root.dataset.focusReading = String(prefs.focus); root.dataset.readSize = prefs.size;
    return () => { delete root.dataset.focusReading; delete root.dataset.readSize; };
  }, [prefs]);
  useEffect(() => {
    if (!dialog.current) return;
    if (isOpen) {
      opener.current = document.activeElement as HTMLElement; navigating.current = false;
      const next = requestedPanel.current || 'SEARCH'; requestedPanel.current = null;
      setPanel(next); setHistory(loadHistory()); setSaved(loadSaved()); setPreview(null); setNotice('');
      dialog.current.showModal();
      requestAnimationFrame(() => next === 'SEARCH' ? input.current?.focus() : document.getElementById('smart-panel-title')?.focus());
    } else if (dialog.current.open) dialog.current.close();
  }, [isOpen]);
  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (isOpen) onClose(); else { requestedPanel.current = 'SEARCH'; onOpen(); } }
    };
    const openReading = () => { if (isOpen) { setPanel('PERSONAL'); setPreview(null); } else { requestedPanel.current = 'PERSONAL'; onOpen(); } };
    const openA11y = () => { if (isOpen) { setPanel('A11Y'); setPreview(null); } else { requestedPanel.current = 'A11Y'; onOpen(); } };
    window.addEventListener('keydown', keyboard); window.addEventListener('hcm:open-reading-tools', openReading); window.addEventListener('hcm:open-accessibility', openA11y);
    return () => { window.removeEventListener('keydown', keyboard); window.removeEventListener('hcm:open-reading-tools', openReading); window.removeEventListener('hcm:open-accessibility', openA11y); };
  }, [isOpen, onOpen, onClose]);
  useEffect(() => {
    if (activeTab === 'CMS') return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const persist = () => {
      if (recordingPaused.current || dialog.current?.open) return;
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const previous = loadHistory(); const existing = previous.find(r => r.tab === activeTab);
      const record: ReadingRecord = { tab: activeTab, y: Math.max(0, scrollY), progress: max ? Math.min(100, Math.round(scrollY / max * 100)) : 0, visited: existing?.visited || Date.now(), completed: existing?.completed };
      try { localStorage.setItem(KEYS.history, JSON.stringify([record, ...previous.filter(r => r.tab !== activeTab)].slice(0, 25))); } catch {}
    };
    const previous = loadHistory(); const existing = previous.find(r => r.tab === activeTab);
    try { localStorage.setItem(KEYS.history, JSON.stringify([{ tab: activeTab, y: existing?.y || 0, progress: existing?.progress || 0, completed: existing?.completed, visited: Date.now() }, ...previous.filter(r => r.tab !== activeTab)].slice(0, 25))); } catch {}
    const scroll = () => { clearTimeout(timer); timer = setTimeout(persist, 600); };
    const visibility = () => { if (document.hidden) persist(); };
    window.addEventListener('scroll', scroll, { passive: true }); document.addEventListener('visibilitychange', visibility);
    return () => { clearTimeout(timer); window.removeEventListener('scroll', scroll); document.removeEventListener('visibilitychange', visibility); };
  }, [activeTab]);
  useEffect(() => {
    const resume = pendingResume.current;
    if (!resume || resume.tab !== activeTab) return;
    recordingPaused.current = true;
    let attempts = 0; let timeout: ReturnType<typeof setTimeout>;
    const restore = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max < resume.y && attempts++ < 8) { timeout = setTimeout(restore, 150); return; }
      window.scrollTo({ top: Math.min(resume.y, Math.max(0, max)), behavior: 'instant' });
      recordingPaused.current = false; pendingResume.current = null;
    };
    timeout = setTimeout(restore, 200);
    return () => { clearTimeout(timeout); recordingPaused.current = false; };
  }, [activeTab]);
  useEffect(() => {
    if (deadline === null) return;
    const tick = () => { const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); setRemaining(seconds); if (!seconds) { setDeadline(null); setNotice('Đã hoàn thành thời gian tập trung. Hãy ghi lại một điều bạn vừa học.'); } };
    tick(); const interval = setInterval(tick, 1000); return () => clearInterval(interval);
  }, [deadline]);
  const navigate = (tab: SpaceTab) => { navigating.current = true; onClose(); onNavigate(tab); };
  const resume = (record: ReadingRecord) => { pendingResume.current = record; navigate(record.tab); };
  const toggleSaved = (id: string) => { const next = saved.includes(id) ? saved.filter(key => key !== id) : [...saved, id]; if (store(KEYS.saved, next)) { setSaved(next); setNotice(next.includes(id) ? 'Đã lưu vào bộ sưu tập của bạn.' : 'Đã bỏ lưu tư liệu.'); } };
  const updatePrefs = (next: ReadingPreferences) => { setPrefs(next); store(KEYS.prefs, next); };
  const markComplete = () => { const previous = loadHistory(); const next = previous.map(r => r.tab === activeTab ? { ...r, completed: !r.completed } : r); if (store(KEYS.history, next)) { setHistory(next); setNotice('Đã cập nhật trạng thái đọc trang hiện tại.'); } };
  const renderDocument = (document: SmartDocument) => <article className="smart-result" key={document.id}><button className="smart-result-main" onClick={() => setPreview(document)}><span className="smart-kind">{document.kind}</span><strong>{document.title}</strong><p>{document.summary}</p><small>{document.source}</small></button><button className="smart-bookmark" aria-label={`${saved.includes(document.id) ? 'Bỏ lưu' : 'Lưu'}: ${document.title}`} aria-pressed={saved.includes(document.id)} onClick={() => toggleSaved(document.id)}><Bookmark size={18} fill={saved.includes(document.id) ? 'currentColor' : 'none'} /></button></article>;
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 7000); return () => clearTimeout(timer); }, [notice]);
  const completed = history.filter(record => record.completed).length;
  return <>
    <button className="hcm-smart-launcher" onClick={() => { requestedPanel.current = 'PERSONAL'; onOpen(); }} aria-label="Mở bảng tiện ích thông minh"><Sparkles size={19} /><span>{deadline ? `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}` : 'Tiện ích thông minh'}</span></button>
    {notice && !isOpen && <div className="hcm-smart-toast" role="status">{notice}</div>}
    {prefs.focus && <button className="hcm-smart-exit-focus" onClick={() => updatePrefs({ ...prefs, focus: false })}>Thoát tập trung</button>}
    <dialog className="hcm-smart-dialog" ref={dialog} aria-labelledby="smart-panel-title" onCancel={onClose} onClose={() => { onClose(); if (!navigating.current && opener.current?.isConnected) opener.current.focus(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <header className="smart-top"><div><span><Sparkles size={15} />TRỢ GIÚP KHÁM PHÁ</span><h2 id="smart-panel-title" tabIndex={-1}>Tìm điều bạn cần. Tiếp nối hành trình.</h2></div><button onClick={onClose} aria-label="Đóng tiện ích thông minh"><X size={22} /></button></header>
      <nav className="smart-tabs" aria-label="Các tiện ích"><button aria-pressed={panel === 'SEARCH'} onClick={() => { setPanel('SEARCH'); setPreview(null); requestAnimationFrame(() => input.current?.focus()); }}><Search size={16} />Tìm tư liệu</button><button aria-pressed={panel === 'PERSONAL'} onClick={() => { setPanel('PERSONAL'); setPreview(null); }}><LayoutGrid size={16} />Của tôi</button><button aria-pressed={panel === 'SAVED'} onClick={() => { setPanel('SAVED'); setPreview(null); }}><Bookmark size={16} />Đã lưu ({saved.length})</button><button aria-pressed={panel === 'A11Y'} onClick={() => { setPanel('A11Y'); setPreview(null); }}><Accessibility size={16} />Trợ năng</button></nav>
      <div className={`smart-scroll ${preview ? 'has-preview' : ''}`}>
        {panel === 'SEARCH' && <><div className="smart-search-fields"><label className="smart-search-input"><Search size={20} /><input ref={input} value={query} onChange={e => { setQuery(e.target.value); setPreview(null); }} type="search" placeholder="Tác phẩm, sự kiện, câu chuyện, lời dạy…" aria-label="Tìm trong kho tư liệu" /></label><label className="smart-kind-filter"><span>Loại tư liệu</span><select value={kind} onChange={e => { setKind(e.target.value as SmartKind | 'ALL'); setPreview(null); }}><option value="ALL">Mọi loại tư liệu</option>{(['Chuyên mục','Chuyện kể','Tác phẩm','Dấu mốc','Lời dạy','Nguồn mở'] as SmartKind[]).map(value => <option key={value}>{value}</option>)}</select></label></div><p className="smart-result-count" role="status">{query.trim() ? `${results.length} kết quả phù hợp` : `${SMART_DOCUMENTS.length} mục trong kho · Gõ có dấu hoặc không dấu để tìm`}</p>{results.length ? <div className="smart-results">{results.slice(0, query.trim() ? 40 : 8).map(renderDocument)}</div> : <div className="smart-empty"><Search size={30} /><h3>Chưa tìm thấy tư liệu phù hợp</h3><p>Thử tên địa danh, năm hoặc vài từ khóa ngắn hơn.</p><button onClick={() => { setQuery(''); setKind('ALL'); }}>Xóa bộ lọc</button></div>}{results.length > 40 && query.trim() && <p className="smart-result-count">Đang hiển thị 40 kết quả đầu. Thêm từ khóa hoặc chọn loại tư liệu để thu hẹp.</p>}</>}
        {panel === 'A11Y' && <section className="smart-section"><div className="smart-section-heading"><h3><Accessibility size={18} />Trợ năng đọc dễ (WCAG)</h3></div><HcmAccessibilityPanel /></section>}
        {panel === 'SAVED' && <><div className="smart-section-heading"><h3>Bộ sưu tập của bạn</h3><p>Lưu tư liệu từ kết quả tìm kiếm để dễ đọc lại trên thiết bị này.</p></div>{saved.length ? <div className="smart-results">{saved.map(id => SMART_DOCUMENTS.find(doc => doc.id === id)).filter((doc): doc is SmartDocument => !!doc).map(renderDocument)}</div> : <div className="smart-empty"><Bookmark size={30} /><h3>Chưa có tư liệu đã lưu</h3><p>Nhấn biểu tượng dấu trang bên cạnh tư liệu bạn quan tâm.</p><button onClick={() => setPanel('SEARCH')}>Tìm tư liệu để lưu</button></div>}</>}
        {panel === 'PERSONAL' && <><div className="smart-summary"><span><BookOpen size={20} /><strong>{history.filter(record => record.tab !== 'FOYER').length}</strong>chuyên mục đã ghé</span><span><Check size={20} /><strong>{completed}</strong>trang đánh dấu đã đọc</span><span><Bookmark size={20} /><strong>{saved.length}</strong>tư liệu đã lưu</span></div><section className="smart-section"><div className="smart-section-heading"><h3>Tiếp tục từ nơi bạn dừng</h3><p>Vị trí cuộn được ghi nhớ trên thiết bị, không tự đánh giá kết quả học tập.</p></div>{recent.length ? <div className="smart-recent">{recent.slice(0, 4).map(record => <button key={record.tab} onClick={() => resume(record)}><span><strong>{HCM_DOMAINS[record.tab].label}</strong><small>{record.completed ? 'Đã đánh dấu đọc xong' : `Vị trí trang ${record.progress}%`}</small></span><span className="smart-progress-track"><i style={{ width: `${record.progress}%` }} /></span><BookOpen size={17} /></button>)}</div> : <p className="smart-subtle">Các chuyên mục bạn mở sẽ xuất hiện tại đây.</p>}<button className="smart-inline-action" onClick={markComplete}>{history.find(r => r.tab === activeTab)?.completed ? 'Bỏ đánh dấu đã đọc trang này' : 'Đánh dấu đã đọc trang này'}</button></section><section className="smart-section"><div className="smart-section-heading"><h3>Bạn có thể khám phá tiếp</h3><p>{group ? `Các mục khác trong ${group.label}.` : 'Bắt đầu từ những nội dung nền tảng.'}</p></div><div className="smart-recommendations">{recommendations.map(item => <button key={item.tab} onClick={() => navigate(item.tab)}><Compass size={19} /><span>{item.label}</span></button>)}</div></section><section className="smart-section smart-reading"><div className="smart-section-heading"><h3><Settings2 size={18} />Không gian đọc của bạn</h3></div><div className="smart-reading-options"><label>Cỡ chữ<select value={prefs.size} onChange={e => updatePrefs({ ...prefs, size: e.target.value as ReadingPreferences['size'] })}><option value="normal">Tiêu chuẩn</option><option value="large">Lớn</option><option value="larger">Rất lớn</option></select></label><button aria-pressed={prefs.focus} onClick={() => updatePrefs({ ...prefs, focus: !prefs.focus })}><BookOpen size={17} />{prefs.focus ? 'Tắt chế độ tập trung' : 'Bật chế độ tập trung'}</button></div></section><section className="smart-section smart-timer"><div className="smart-section-heading"><h3><Clock size={18} />Một khoảng thời gian để học</h3><p>Đồng hồ nhắc ngay trên website khi phiên kết thúc.</p></div><div className="smart-timer-controls"><label>Thời lượng<select value={duration} disabled={deadline !== null} onChange={e => { setDuration(Number(e.target.value)); setRemaining(Number(e.target.value) * 60); }}><option value={5}>5 phút</option><option value={10}>10 phút</option><option value={15}>15 phút</option></select></label><output aria-label="Thời gian còn lại">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</output><button onClick={() => deadline ? setDeadline(null) : setDeadline(Date.now() + (remaining || duration * 60) * 1000)}>{deadline ? <Pause size={17} /> : <Play size={17} />}{deadline ? 'Tạm dừng' : remaining < duration * 60 && remaining > 0 ? 'Tiếp tục' : 'Bắt đầu'}</button><button aria-label="Đặt lại đồng hồ" onClick={() => { setDeadline(null); setRemaining(duration * 60); }}><RotateCcw size={17} /></button></div></section></>}
        {preview && <section className="smart-preview" aria-labelledby="smart-preview-title"><div><span className="smart-kind">{preview.kind}</span><button onClick={() => setPreview(null)} aria-label="Đóng bản xem trước"><X size={19} /></button></div><h3 id="smart-preview-title">{preview.title}</h3><p>{preview.summary}</p><small>Nguồn trong kho: {preview.source}</small><div className="smart-preview-actions">{preview.url ? <a href={preview.url} target="_blank" rel="noopener noreferrer">Đọc tại nguồn</a> : <button onClick={() => navigate(preview.tab)}>Mở chuyên mục {HCM_DOMAINS[preview.tab].label}</button>}<button onClick={() => toggleSaved(preview.id)}><Bookmark size={17} />{saved.includes(preview.id) ? 'Bỏ lưu tư liệu' : 'Lưu tư liệu'}</button></div></section>}
      </div><footer className="smart-bottom"><p role="status">{notice || 'Tìm từ kho có sẵn · Dữ liệu cá nhân lưu trên thiết bị'}</p><kbd>Ctrl / ⌘ K</kbd></footer>
    </dialog>
  </>;
};
