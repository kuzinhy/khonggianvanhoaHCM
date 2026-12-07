import React, { useState } from 'react';
import { BookOpen, Download } from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';
import { HCM_LEARNING_PATHS, LEARNING_AUDIENCES, learningStepKey, parseLearningProgress } from '../data/hcmLearningPaths';
import type { LearningAudience, LearningPath } from '../data/hcmLearningPaths';
import { HCM_DOMAINS } from '../utils/hcmNavigation';

const STORAGE = 'hcm.learning-paths.progress.v1';
export function HcmLearningPaths({ onSelectTab }: { onSelectTab: (tab: SpaceTab) => void }) {
  const [audience, setAudience] = useState<LearningAudience>('citizen');
  const [completed, setCompleted] = useState<string[]>(() => {
    try { return parseLearningProgress(localStorage.getItem(STORAGE)); } catch { return []; }
  });
  const [message, setMessage] = useState('');
  const toggleStep = (key: string) => {
    const next = completed.includes(key) ? completed.filter(item => item !== key) : [...completed, key];
    try {
      localStorage.setItem(STORAGE, JSON.stringify(next));
      setCompleted(next); setMessage('Đã lưu tiến độ trên trình duyệt này.');
    } catch { setMessage('Chưa lưu được tiến độ. Hãy tải phiếu để tự ghi lại kết quả.'); }
  };
  const download = (path: LearningPath) => {
    const content = [
      'PHIẾU HỌC TẬP VÀ SINH HOẠT · KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH', path.title,
      `Dành cho: ${LEARNING_AUDIENCES.find(item => item.id === path.audience)!.label}`,
      `Thời lượng gợi ý: ${path.steps.reduce((sum, step) => sum + step.minutes, 0)} phút`,
      `Mục tiêu: ${path.goal}`, 'Người/đơn vị thực hiện: ____________________', 'Ngày thực hiện: ____________________',
      ...path.steps.map((step, index) => `\n${index + 1}. ${step.title} (${step.minutes} phút)\n${step.instruction}\nChuyên mục: ${HCM_DOMAINS[step.tab].label}\nĐường dẫn: ${new URL(HCM_DOMAINS[step.tab].path, window.location.origin).href}\nTiến độ tự ghi nhận: ${completed.includes(learningStepKey(path, index)) ? 'Đã hoàn thành' : 'Chưa hoàn thành'}\nTên tư liệu và nguồn đã đọc: ____________________\nGhi chép: ____________________`),
      `\nCâu hỏi thảo luận: ${path.question}`, `Kết quả dự kiến: ${path.outcome}`,
      '\nViệc sẽ thực hiện: ____________________', 'Người phụ trách: ____________________', 'Thời hạn: ____________________', 'Cách xem lại kết quả: ____________________',
      '\nGợi ý học tập do website biên soạn, không phải văn bản chỉ đạo hoặc biểu mẫu đánh giá chính thức. Thời lượng có thể điều chỉnh. Kiểm tra nguồn của từng tư liệu trước khi trích dẫn.',
    ].join('\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `phieu-${path.id}.txt`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <section id="dc-paths" className="dc-section dc-paths" aria-labelledby="dc-paths-title">
    <div className="dc-heading"><span>HỌC TẬP THEO NHU CẦU</span><h2 id="dc-paths-title">Bắt đầu từ điều phù hợp với bạn.</h2><p>Chọn nhóm sử dụng để xem lộ trình ngắn và khung sinh hoạt. Đây là gợi ý do website biên soạn, kết nối với các chuyên mục hiện có.</p></div>
    <div className="dc-audiences" role="group" aria-label="Chọn nhóm sử dụng">{LEARNING_AUDIENCES.map(item => <button key={item.id} type="button" aria-pressed={audience === item.id} onClick={() => setAudience(item.id)}>{item.label}</button>)}</div>
    <p className="dc-path-note">Tiến độ do bạn tự đánh dấu, chỉ lưu trong trình duyệt này. Phiếu tải về dùng để ghi chép cá nhân hoặc chuẩn bị thảo luận.</p>
    <p role="status" className="dc-path-status">{message}</p>
    <div className="dc-path-grid">{HCM_LEARNING_PATHS.filter(path => path.audience === audience).map(path => {
      const count = path.steps.filter((_, index) => completed.includes(learningStepKey(path, index))).length;
      return <article className="dc-path-card" key={path.id}>
        <span className="dc-tag">{path.steps.reduce((sum, step) => sum + step.minutes, 0)} phút · {path.steps.length} bước</span>
        <h3>{path.title}</h3><p>{path.goal}</p>
        <label className="dc-progress">Tiến độ: {count}/{path.steps.length} bước<progress value={count} max={path.steps.length} /></label>
        {count === path.steps.length && <p className="dc-path-done">Bạn đã hoàn thành lộ trình. Hãy ghi lại một điều học được trong sổ tay bên dưới.</p>}
        <ol>{path.steps.map((step, index) => <li key={learningStepKey(path, index)}>
          <h4>{step.title} <small>· {step.minutes} phút</small></h4><p>{step.instruction}</p>
          <button type="button" className="dc-step-open" onClick={() => onSelectTab(step.tab)}><BookOpen size={16} />Mở {HCM_DOMAINS[step.tab].label}</button>
          <label className="dc-step-check"><input type="checkbox" checked={completed.includes(learningStepKey(path, index))} onChange={() => toggleStep(learningStepKey(path, index))} />Tôi đã hoàn thành bước {index + 1}</label>
        </li>)}</ol>
        <div className="dc-path-question"><strong>Cùng suy ngẫm</strong><p>{path.question}</p><strong>Kết quả cần ghi lại</strong><p>{path.outcome}</p></div>
        <div className="dc-path-actions"><button type="button" onClick={() => download(path)}><Download size={16} />Tải phiếu học tập</button><a href="#dc-notebook">Ghi vào sổ tay</a></div>
      </article>;
    })}</div>
  </section>;
}
