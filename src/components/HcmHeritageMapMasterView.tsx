import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Calendar, ChevronLeft, ChevronRight, Compass, Flag, Globe2, Landmark, MapPin, Pause, Play, Search, Volume2, VolumeX, X } from 'lucide-react';
import { JOURNEY_10_STAGES, HERITAGE_STOP_POINTS, USSH_61_GPS_POINTS, HCM_REGIONAL_HERITAGE_SITES, CLASSIC_REVOLUTIONARY_WORKS, type ClassicRevolutionaryWork } from '../data/hcmHeritageMapData';
import { HcmJourneyInteractiveTimeline } from './HcmJourneyInteractiveTimeline';
import { HcmWorldLeafletMap } from './HcmWorldJourneyMap';
import './HcmFootprints.css';

const normalise = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
export const HcmHeritageMapMasterView: React.FC<{ onOpenVietnamModal?: () => void }> = ({ onOpenVietnamModal }) => {
  const [mode, setMode] = useState<'WORLD' | 'TIMELINE' | 'REGIONAL'>('WORLD');
  const [dataset, setDataset] = useState<'CORE_15' | 'USSH_61'>('CORE_15');
  const [stage, setStage] = useState(0);
  const [selected, setSelected] = useState(HERITAGE_STOP_POINTS[0].id);
  const [query, setQuery] = useState('');
  const [tour, setTour] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [regionalId, setRegionalId] = useState(HCM_REGIONAL_HERITAGE_SITES[0].id);
  const [regionalCategory, setRegionalCategory] = useState('ALL');
  const [work, setWork] = useState<ClassicRevolutionaryWork | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const points = useMemo(() => dataset === 'CORE_15' ? HERITAGE_STOP_POINTS.map(p => ({
    id: p.id, title: p.name, subtitle: p.country, year: p.year, location: p.location, stage: p.stageNumber, events: p.events, alias: p.alias, meaning: p.historicalSignificance, memorial: p.memorialSite, quote: p.quote, workId: p.classicWorkId, extra: [] as { stage: string; place: string; content: string }[],
  })) : USSH_61_GPS_POINTS.map(p => ({
    id: `ussh-${p.id}`, title: p.place, subtitle: p.stage, year: p.stage, location: `${p.coords.lat.toFixed(4)}°, ${p.coords.lng.toFixed(4)}°`, stage: p.stageNumber, events: p.content, alias: '', meaning: '', memorial: '', quote: '', workId: undefined as string | undefined, extra: p.extraVisits || [],
  })), [dataset]);
  const filtered = useMemo(() => {
    const terms = normalise(query).trim().split(/\s+/).filter(Boolean);
    return points.filter(p => (!stage || p.stage === stage) && terms.every(term => normalise(`${p.title} ${p.location} ${p.events} ${p.alias} ${p.subtitle}`).includes(term)));
  }, [points, stage, query]);
  const active = filtered.find(p => p.id === selected) || filtered[0];
  const index = active ? filtered.findIndex(p => p.id === active.id) : -1;
  const currentStage = JOURNEY_10_STAGES.find(s => s.stageNumber === active?.stage);
  const activeWork = active && (CLASSIC_REVOLUTIONARY_WORKS.find(w => w.id === active.workId) || CLASSIC_REVOLUTIONARY_WORKS.find(w => w.stageNumber === active.stage));
  const sites = HCM_REGIONAL_HERITAGE_SITES.filter(site => regionalCategory === 'ALL' || site.category === regionalCategory);
  const regional = sites.find(site => site.id === regionalId) || sites[0];
  const stopVoice = () => { if (voice.current) { voice.current.onend = null; voice.current.onerror = null; window.speechSynthesis?.cancel(); voice.current = null; } setSpeaking(false); };
  useEffect(() => { stopVoice(); }, [active?.id, regional?.id, mode]);
  useEffect(() => () => { if (voice.current) { voice.current.onend = null; voice.current.onerror = null; window.speechSynthesis?.cancel(); } }, []);
  useEffect(() => {
    if (!tour || mode !== 'WORLD' || filtered.length < 2) return;
    const timer = setInterval(() => { if (!document.hidden) setSelected(filtered[(index + 1) % filtered.length].id); }, 6000);
    return () => clearInterval(timer);
  }, [tour, mode, filtered, index]);
  useEffect(() => {
    if (work) { opener.current = document.activeElement as HTMLElement; dialog.current?.showModal(); }
    else if (dialog.current?.open) dialog.current.close();
  }, [work]);
  const narrate = () => {
    if (speaking) { stopVoice(); return; }
    if (!('speechSynthesis' in window)) return;
    const text = mode === 'REGIONAL' && regional ? `${regional.name}. ${regional.summary}. ${regional.historicalEvent}` : active ? `${active.title}. ${active.year}. ${active.events}. ${active.meaning}` : '';
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text); utterance.lang = 'vi-VN'; utterance.rate = .96;
    utterance.onend = utterance.onerror = () => { voice.current = null; setSpeaking(false); };
    voice.current = utterance; setSpeaking(true); window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
  };
  const chooseStage = (value: number) => { stopVoice(); setStage(value); setQuery(''); setTour(false); const first = points.find(p => !value || p.stage === value); if (first) setSelected(first.id); };
  const choosePoint = (id: string) => { setSelected(id); setTour(false); };
  const move = (direction: number) => { if (filtered.length) { setSelected(filtered[(index + direction + filtered.length) % filtered.length].id); setTour(false); } };
  const changeMode = (value: typeof mode) => { stopVoice(); setMode(value); setTour(false); };

  return <div className="hcm-footprints">
    <div className="fp-mode-bar"><nav aria-label="Cách khám phá hành trình">{[
      { id: 'WORLD' as const, label: 'Bản đồ hành trình', icon: Globe2 }, { id: 'TIMELINE' as const, label: 'Dòng thời gian', icon: Calendar }, { id: 'REGIONAL' as const, label: 'Di tích TP.HCM', icon: Landmark },
    ].map(item => <button key={item.id} aria-pressed={mode === item.id} onClick={() => changeMode(item.id)}><item.icon size={17} />{item.label}</button>)}</nav>{onOpenVietnamModal && <button className="fp-islands" onClick={onOpenVietnamModal}><Flag size={16} />Việt Nam & biển đảo</button>}</div>

    {mode === 'WORLD' && <>
      <section className="fp-filters" aria-label="Bộ lọc hành trình">
        <div className="fp-filter-top"><div><h2>Hành trình qua những địa danh</h2><p>Chọn một điểm trên bản đồ hoặc trong danh sách để đọc tư liệu.</p></div><div className="fp-datasets" aria-label="Bộ tư liệu"><button aria-pressed={dataset === 'CORE_15'} onClick={() => { setDataset('CORE_15'); setStage(0); setQuery(''); setTour(false); }}>{HERITAGE_STOP_POINTS.length} mốc tiêu biểu</button><button aria-pressed={dataset === 'USSH_61'} onClick={() => { setDataset('USSH_61'); setStage(0); setQuery(''); setTour(false); }}>{USSH_61_GPS_POINTS.length} tọa độ USSH</button></div></div>
        <div className="fp-filter-fields"><label>Chặng lịch sử<select value={stage} onChange={e => chooseStage(Number(e.target.value))}><option value={0}>Toàn bộ {JOURNEY_10_STAGES.length} chặng</option>{JOURNEY_10_STAGES.map(s => <option key={s.stageNumber} value={s.stageNumber}>Chặng {s.stageNumber} · {s.period}</option>)}</select></label><label className="fp-search">Tìm trong danh sách<div><Search size={17} /><input type="search" value={query} onChange={e => { setQuery(e.target.value); setTour(false); }} placeholder="Địa danh, sự kiện, bí danh…" /></div></label><div className="fp-result-count" role="status">{filtered.length} địa danh</div></div>
      </section>
      <div className="fp-explorer-grid">
        <section className="fp-map-card" aria-label="Bản đồ hành trình của Bác">
          <div className="fp-card-top"><div><Compass size={18} /><h2>Bản đồ hành trình</h2></div><button aria-pressed={tour} disabled={filtered.length < 2} onClick={() => setTour(!tour)}>{tour ? <Pause size={16} /> : <Play size={16} />}{tour ? 'Dừng hành trình' : 'Tự động khám phá'}</button></div>
          <div className="fp-map-canvas"><HcmWorldLeafletMap compactControls activePointId={dataset === 'CORE_15' ? active?.id || HERITAGE_STOP_POINTS[0].id : HERITAGE_STOP_POINTS[0].id} onSelectPoint={id => { setQuery(''); choosePoint(id); }} selectedStageNumber={stage} pointDataset={dataset} activeUsshPointId={Number(active?.id.replace('ussh-', '')) || 1} onSelectUsshPoint={id => { setQuery(''); choosePoint(`ussh-${id}`); }} /></div>
          <div className="fp-map-caption"><span><i />Địa danh trong hành trình</span><span>Chạm ghim để xem thông tin · Cuộn để phóng to</span></div>
          {currentStage && <details className="fp-context"><summary>Bối cảnh chặng {currentStage.stageNumber} · {currentStage.period}</summary><h3>{currentStage.title}</h3><p>{currentStage.description}</p></details>}
        </section>
        <section className="fp-detail-card" aria-labelledby="fp-point-title">
          {active ? <><div className="fp-point-meta"><span>Chặng {active.stage}/{JOURNEY_10_STAGES.length}</span><span>{active.year}</span></div><h2 id="fp-point-title">{active.title}</h2><p className="fp-point-location"><MapPin size={16} />{active.location}</p>
            <div className="fp-detail-scroll" key={active.id}>
              {active.alias && <div className="fp-alias"><small>Bí danh trong giai đoạn</small><strong>{active.alias}</strong></div>}
              <section><h3>{dataset === 'USSH_61' ? 'Nhật ký hành trình' : 'Câu chuyện tại địa danh'}</h3><p>{active.events}</p></section>
              {active.meaning && <section><h3>Ý nghĩa lịch sử</h3><p>{active.meaning}</p></section>}
              {active.memorial && <section className="fp-memorial"><h3><Landmark size={16} />Địa điểm lưu niệm</h3><p>{active.memorial}</p></section>}
              {active.quote && <blockquote>“{active.quote}”</blockquote>}
              {active.extra.map((visit, i) => <section key={i}><h3>{visit.stage} · {visit.place}</h3><p>{visit.content}</p></section>)}
              {activeWork && <button className="fp-related-work" onClick={() => setWork(activeWork)}><BookOpen size={21} /><span><small>Tác phẩm liên quan</small><strong>{activeWork.title}</strong><em>Xem nội dung giới thiệu</em></span></button>}
            </div>
            <div className="fp-detail-bottom"><button className="fp-narrate" aria-pressed={speaking} disabled={!('speechSynthesis' in window)} onClick={narrate}>{speaking ? <VolumeX size={17} /> : <Volume2 size={17} />}{speaking ? 'Dừng nghe' : 'Nghe thuyết minh'}</button><div className="fp-point-pager"><button aria-label="Địa danh trước" onClick={() => move(-1)} disabled={filtered.length < 2}><ChevronLeft size={18} /></button><span>{index + 1}/{filtered.length}</span><button aria-label="Địa danh tiếp theo" onClick={() => move(1)} disabled={filtered.length < 2}><ChevronRight size={18} /></button></div></div>
          </> : <div className="fp-no-results"><Search size={28} /><h2 id="fp-point-title">Không tìm thấy địa danh</h2><p>Thử từ khóa khác hoặc bỏ bộ lọc để xem toàn bộ hành trình.</p><button onClick={() => chooseStage(0)}>Xóa bộ lọc</button></div>}
        </section>
      </div>
      <section className="fp-index" aria-labelledby="fp-index-title"><div className="fp-index-heading"><div><h2 id="fp-index-title">Danh sách địa danh</h2><p>Đọc theo từng chặng hoặc chọn một nơi bạn muốn tìm hiểu.</p></div><span>{filtered.length} kết quả</span></div><div className="fp-index-list">{filtered.map((p, i) => <button key={p.id} aria-pressed={active?.id === p.id} onClick={() => choosePoint(p.id)}><span className="fp-index-number">{String(i + 1).padStart(2, '0')}</span><span><strong>{p.title}</strong><small>{p.subtitle} · Chặng {p.stage}</small></span></button>)}{filtered.length === 0 && <p role="status">Không có kết quả với bộ lọc hiện tại.</p>}</div></section>
    </>}

    {mode === 'TIMELINE' && <section className="fp-timeline"><HcmJourneyInteractiveTimeline onSelectMilestone={milestone => { chooseStage(milestone.stageNumber); setMode('WORLD'); }} /></section>}

    {mode === 'REGIONAL' && <section className="fp-regional"><div className="fp-regional-top"><div><h2>Di tích & địa chỉ đỏ tại TP.HCM</h2><p>Chọn một địa điểm để xem câu chuyện và thông tin tham quan trong kho tư liệu.</p></div><label>Loại địa điểm<select value={regionalCategory} onChange={e => { setRegionalCategory(e.target.value); stopVoice(); }}><option value="ALL">Tất cả địa điểm</option>{Array.from(new Map(HCM_REGIONAL_HERITAGE_SITES.map(site => [site.category, site.categoryLabel]))).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label></div><div className="fp-regional-grid"><div className="fp-site-list">{sites.map(site => <button key={site.id} aria-pressed={regional?.id === site.id} onClick={() => { setRegionalId(site.id); stopVoice(); }}><img src={site.imageUrl} alt="" loading="lazy" /><span><small>{site.categoryLabel}</small><strong>{site.name}</strong><em>{site.district}</em></span></button>)}</div>{regional && <article className="fp-site-detail"><img src={regional.imageUrl} alt={regional.name} /><div><span className="fp-section-label">{regional.categoryLabel}</span><h2>{regional.name}</h2><p className="fp-point-location"><MapPin size={16} />{regional.address}</p><p>{regional.summary}</p><h3>Câu chuyện lịch sử</h3><p>{regional.historicalEvent}</p><details><summary>Thông tin tham quan trong tư liệu</summary><p>Giờ tham quan: {regional.visitingInfo.hours}</p><p>Vé: {regional.visitingInfo.ticket}</p><p>{regional.visitingInfo.highlights.join(' · ')}</p><small>Hãy kiểm tra lại với địa điểm trước khi đến.</small></details><div className="fp-site-actions"><button onClick={narrate}>{speaking ? <VolumeX size={17} /> : <Volume2 size={17} />}{speaking ? 'Dừng nghe' : 'Nghe giới thiệu'}</button><a target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${regional.gps.lat},${regional.gps.lng}`}>Xem vị trí Google Maps</a></div></div></article>}</div></section>}

    <p className="fp-source-note"><BookOpen size={16} />Tư liệu từ kho hành trình của website{dataset === 'USSH_61' && mode === 'WORLD' ? ' · Bộ tọa độ USSH' : ''}. Nền bản đồ Natural Earth; nhãn địa danh được quản lý riêng.</p>
    <dialog ref={dialog} className="fp-work-dialog" aria-labelledby="fp-work-title" onCancel={() => setWork(null)} onClose={() => { setWork(null); opener.current?.focus(); }} onClick={e => { if (e.target === e.currentTarget) setWork(null); }}><div className="fp-work-top"><span><BookOpen size={18} />TƯ LIỆU LIÊN QUAN</span><button onClick={() => setWork(null)} aria-label="Đóng tư liệu"><X size={21} /></button></div>{work && <div className="fp-work-body"><p className="fp-section-label">{work.year} · {work.location}</p><h2 id="fp-work-title">{work.title}</h2>{work.originalTitle && <p>{work.originalTitle}</p>}<blockquote>“{work.quoteKey}”</blockquote><h3>Nội dung khái quát</h3><p>{work.summary}</p><h3>Giá trị lịch sử</h3><p>{work.significance}</p><h3>Trích lục trong kho tư liệu</h3><p>{work.readMoreSnippet}</p></div>}</dialog>
  </div>;
};
