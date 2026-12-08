import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Heart, Lightbulb, NotebookPen, Shuffle, Sparkles } from 'lucide-react';
import { HISTORICAL_EVENTS_30, VERIFIED_QUOTES_12 } from '../hcmCoreDataset';
import type { SpaceTab } from './ProfessionalNavbar';
import './HcmDiscovery.css';
import { HcmLearningPaths } from './HcmLearningPaths';
import { HcmChiBoStudyKitSection } from './HcmChiBoStudyKitSection';
import { HCM_DISCOVERY_SOURCES } from '../data/hcmDiscoverySources';

const STORAGE = 'hcm.discovery.notebook.v1';
type NotebookEntry = { id: string; date: string; text: string; action: string };
const topics: { title: string; description: string; activity: string; tab: SpaceTab; tag: string }[] = [
  { title: 'Lắng nghe để thấu hiểu', description: 'Tìm hiểu tư tưởng dân vận và cách lắng nghe trong công việc hằng ngày.', activity: 'Dành thời gian nghe trọn một ý kiến trước khi phản hồi.', tab: 'QUOTES', tag: 'Dân vận' },
  { title: 'Đi xa để tìm đường', description: 'Kết nối các địa danh với những dấu mốc trên hành trình hoạt động của Bác.', activity: 'Chọn một địa danh và kể lại điều bạn vừa tìm hiểu bằng lời của mình.', tab: 'FOOTPRINTS', tag: 'Hành trình' },
  { title: 'Đọc một trang, nghĩ một điều', description: 'Bắt đầu từ một tác phẩm và ghi lại ý tưởng có thể vận dụng hôm nay.', activity: 'Ghi một điều bạn đồng tình và một câu hỏi muốn tìm hiểu tiếp.', tab: 'BOOKS', tag: 'Tự học' },
  { title: 'Di sản ngay quanh mình', description: 'Khám phá câu chuyện địa phương qua nhà truyền thống và các di tích.', activity: 'Giới thiệu một địa điểm văn hóa gần bạn cho người thân.', tab: 'TDM_HOUSE', tag: 'Đất Thủ' },
  { title: 'Việc nhỏ, ý nghĩa lớn', description: 'Đọc một chuyện kể để suy ngẫm về ứng xử trong gia đình và cộng đồng.', activity: 'Thực hiện một việc giúp đỡ cụ thể và ghi lại trải nghiệm.', tab: 'STORIES_LEARNING', tag: 'Thực hành' },
  { title: 'Từ câu chuyện đến hành động', description: 'Tham khảo một mô hình ở cơ sở và nghĩ cách áp dụng tại nơi mình sống.', activity: 'Viết đề xuất ngắn: vấn đề gì, ai cùng làm, bước đầu tiên là gì?', tab: 'MODELS', tag: 'Cộng đồng' },
];
const readEntries = (): NotebookEntry[] => {
  try { const value = JSON.parse(localStorage.getItem(STORAGE) || '[]'); return Array.isArray(value) ? value.filter(e => e && typeof e.id === 'string' && typeof e.date === 'string' && typeof e.text === 'string' && typeof e.action === 'string').slice(0, 100) : []; } catch { return []; }
};
export const HcmDiscoveryView: React.FC<{ onSelectTab: (tab: SpaceTab) => void }> = ({ onSelectTab }) => {
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [leftId, setLeftId] = useState(HISTORICAL_EVENTS_30[0].id);
  const [rightId, setRightId] = useState(HISTORICAL_EVENTS_30[4].id);
  const [entries, setEntries] = useState(readEntries);
  const [reflection, setReflection] = useState('');
  const [action, setAction] = useState('');
  const [message, setMessage] = useState('');
  const [removed, setRemoved] = useState<NotebookEntry | null>(null);
  const quote = VERIFIED_QUOTES_12[quizIndex % VERIFIED_QUOTES_12.length];
  const choices = useMemo(() => {
    const themes = [...new Set(VERIFIED_QUOTES_12.map(q => q.theme))].filter(theme => theme !== quote.theme);
    const result = [quote.theme, themes[quizIndex % themes.length], themes[(quizIndex + 2) % themes.length]];
    const shift = quizIndex % result.length; return [...result.slice(shift), ...result.slice(0, shift)];
  }, [quizIndex, quote]);
  const left = HISTORICAL_EVENTS_30.find(e => e.id === leftId)!;
  const right = HISTORICAL_EVENTS_30.find(e => e.id === rightId)!;
  const save = () => {
    if (!reflection.trim() || !action.trim()) { setMessage('Hãy ghi điều bạn học được và một việc muốn thực hiện.'); return; }
    const next = [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, date: new Date().toISOString(), text: reflection.trim(), action: action.trim() }, ...entries].slice(0, 100);
    try { localStorage.setItem(STORAGE, JSON.stringify(next)); setEntries(next); setReflection(''); setAction(''); setMessage('Đã lưu vào sổ tay trên thiết bị này.'); } catch { setMessage('Chưa lưu được trên thiết bị. Bạn có thể sao chép nội dung trước khi rời trang.'); }
  };
  const removeEntry = (entry: NotebookEntry) => {
    const next = entries.filter(item => item.id !== entry.id);
    try { localStorage.setItem(STORAGE, JSON.stringify(next)); setEntries(next); setRemoved(entry); setMessage('Đã xóa bản ghi. Bạn có thể hoàn tác ngay bên dưới.'); } catch { setMessage('Chưa xóa được. Hãy kiểm tra quyền lưu của trình duyệt.'); }
  };
  const undoRemove = () => {
    if (!removed) return;
    const next = [...entries, removed].sort((a,b) => b.date.localeCompare(a.date));
    try { localStorage.setItem(STORAGE, JSON.stringify(next)); setEntries(next); setRemoved(null); setMessage('Đã khôi phục bản ghi.'); } catch { setMessage('Chưa khôi phục được bản ghi.'); }
  };
  const exportNotebook = () => {
    const text = ['SỔ TAY VIỆC TỐT · KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH', ...entries.map(e => `\n${new Date(e.date).toLocaleDateString('vi-VN')}\nĐiều học được: ${e.text}\nViệc thực hiện: ${e.action}`)].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); const link = document.createElement('a'); link.href = url; link.download = 'so-tay-viec-tot.txt'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <div className="hcm-discovery">
    <nav className="dc-jump" aria-label="Hoạt động trong Góc khám phá"><a href="#dc-paths"><BookOpen size={17} />Lộ trình theo nhu cầu</a><a href="#dc-chibo-kit"><BookOpen size={17} />Tài liệu Chi bộ</a><a href="#dc-topics"><Lightbulb size={17} />Khám phá chuyên đề</a><a href="#dc-quiz"><Sparkles size={17} />Đố vui tư liệu</a><a href="#dc-compare"><BookOpen size={17} />Kết nối dấu mốc</a><a href="#dc-sources"><BookOpen size={17} />Tủ tư liệu mở</a><a href="#dc-notebook"><NotebookPen size={17} />Sổ tay việc tốt</a></nav>
    <HcmLearningPaths onSelectTab={onSelectTab} />
    <HcmChiBoStudyKitSection />
    <section id="dc-topics" className="dc-section"><div className="dc-heading"><span>KHÁM PHÁ THEO CHUYÊN ĐỀ</span><h2>Chọn một điều bạn quan tâm.</h2><p>Sáu lộ trình ngắn, mỗi lộ trình có một gợi ý thực hành do website biên soạn.</p></div><div className="dc-topics">{topics.map(topic => <article key={topic.title}><span className="dc-tag">{topic.tag}</span><h3>{topic.title}</h3><p>{topic.description}</p><div className="dc-practice"><Heart size={16} /><span>{topic.activity}</span></div><button onClick={() => onSelectTab(topic.tab)}>Mở tư liệu chủ đề</button></article>)}</div></section>
    <section id="dc-quiz" className="dc-quiz dc-section"><div className="dc-heading"><span>MỘT PHÚT SUY NGẪM</span><h2>Lời dạy này gợi mở chủ đề nào?</h2><p>Câu hỏi được tạo từ các trích dẫn trong kho của website. Nguồn sẽ hiện khi bạn chọn đáp án.</p><span className="dc-score">{score} câu đúng trong phiên học này</span></div><div className="dc-quiz-card"><blockquote>“{quote.quote}”</blockquote><div className="dc-choices">{choices.map(choice => <button key={choice} disabled={answer !== null} aria-pressed={answer === choice} className={answer !== null && choice === quote.theme ? 'correct' : answer === choice ? 'incorrect' : ''} onClick={() => { if (answer !== null) return; setAnswer(choice); if (choice === quote.theme) setScore(s => s + 1); }}>{choice}{answer !== null && choice === quote.theme && <Check size={18} />}</button>)}</div>{answer !== null && <div className="dc-answer" role="status"><strong>{answer === quote.theme ? 'Chính xác!' : `Chủ đề ghi trong kho: ${quote.theme}`}</strong><p>{quote.context}</p><small>Nguồn trong tư liệu: {quote.source}</small><div><button onClick={() => { setQuizIndex(i => i + 1); setAnswer(null); }}>Câu tiếp theo</button><button onClick={() => onSelectTab('QUOTES')}>Đọc thêm lời Bác dạy</button></div></div>}</div></section>
    <section id="dc-compare" className="dc-section"><div className="dc-heading"><span>KẾT NỐI DẤU MỐC</span><h2>Đặt hai sự kiện cạnh nhau.</h2><p>Chọn hai mốc để đọc bối cảnh và suy nghĩ về mối liên hệ giữa chúng.</p></div><div className="dc-compare">{[{ event: left, id: leftId, set: setLeftId, label: 'Dấu mốc thứ nhất' }, { event: right, id: rightId, set: setRightId, label: 'Dấu mốc thứ hai' }].map((column, i) => <article key={i}><label>{column.label}<select value={column.id} onChange={e => column.set(e.target.value)}>{HISTORICAL_EVENTS_30.map(event => <option key={event.id} value={event.id}>{event.date} · {event.title}</option>)}</select></label>{column.event.imageUrl && <img src={column.event.imageUrl} alt={column.event.title} loading="lazy" />}<span className="dc-tag">{column.event.date}</span><h3>{column.event.title}</h3><small>{column.event.location}</small><p>{column.event.summary}</p><details><summary>Đọc bối cảnh & ý nghĩa</summary><p>{column.event.context}</p><p>{column.event.significance}</p></details></article>)}</div><p className="dc-source">Nguồn nội dung: kho 30 mốc lịch sử hiện có của website. <button onClick={() => onSelectTab('TIMELINE')}>Xem dòng thời gian</button></p><div className="dc-reflect"><Lightbulb size={22} /><p>Gợi ý suy ngẫm: Điều gì đã thay đổi giữa hai thời điểm? Sự kiện trước giúp bạn hiểu thêm điều gì về sự kiện sau?</p></div></section>
    <section id="dc-sources" className="dc-section"><div className="dc-heading"><span>ĐỌC & ĐỐI CHIẾU NGUỒN</span><h2>Tủ tư liệu mở ({HCM_DISCOVERY_SOURCES.length} nguồn chính thống).</h2><p>Hệ thống liên kết đã kiểm chứng trực tiếp tới các cổng .gov.vn, bảo tàng và thư viện quốc gia. Mỗi liên kết mở trong thẻ mới.</p></div><div className="dc-source-library">{HCM_DISCOVERY_SOURCES.map(source => <article key={source.id}><span className="dc-tag">{source.type}</span><h3>{source.title}</h3><small>{source.provider}</small><p>{source.summary}</p><details><summary>Một câu hỏi để đọc sâu hơn</summary><p>{source.question}</p></details><a href={source.url} target="_blank" rel="noopener noreferrer">Đọc tại nguồn</a></article>)}</div><p className="dc-source">Liên kết kiểm tra trực tuyến đạt HTTP 200 ngày 08/12/2026. Phần giới thiệu và câu hỏi học tập do website biên soạn; nội dung đầy đủ thuộc nguồn được dẫn.</p></section>
    <section id="dc-notebook" className="dc-section dc-notebook"><div className="dc-heading"><span>TỪ HIỂU ĐẾN LÀM</span><h2>Sổ tay việc tốt của bạn.</h2><p>Ghi điều vừa học và một việc muốn làm. Sổ tay chỉ lưu trong trình duyệt này; bạn có thể tải về để giữ lại.</p></div><form onSubmit={e => { e.preventDefault(); save(); }}><label>Hôm nay tôi học được điều gì?<textarea value={reflection} maxLength={1500} onChange={e => setReflection(e.target.value)} rows={3} placeholder="Một suy nghĩ, câu chuyện hoặc lời dạy khiến bạn nhớ…" required /></label><label>Một việc cụ thể tôi muốn thực hiện<textarea value={action} maxLength={1000} onChange={e => setAction(e.target.value)} rows={3} placeholder="Ví dụ: dành 15 phút giúp người thân sử dụng dịch vụ công trực tuyến." required /></label><div><button type="submit"><NotebookPen size={17} />Lưu vào sổ tay</button><button type="button" disabled={!entries.length} onClick={exportNotebook}>Tải sổ tay ({entries.length})</button></div><p role="status">{message}</p>{removed && <button type="button" className="dc-undo" onClick={undoRemove}>Hoàn tác xóa bản ghi</button>}</form>{entries.length > 0 && <div className="dc-entries">{entries.slice(0, 6).map(entry => <article key={entry.id}><time dateTime={entry.date}>{new Date(entry.date).toLocaleDateString('vi-VN')}</time><h3>Điều tôi học được</h3><p>{entry.text}</p><h3>Việc tôi thực hiện</h3><p>{entry.action}</p><button className="dc-remove" onClick={() => removeEntry(entry)}>Xóa bản ghi</button></article>)}</div>}</section>
  </div>;
};
