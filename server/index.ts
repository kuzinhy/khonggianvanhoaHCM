import './env.js';
import app from './app.js';

const PORT = Number(process.env.PORT || 3002);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🏛️ Không Gian Văn Hóa Hồ Chí Minh API Server đang hoạt động tại: http://localhost:${PORT}`);
  console.log(`🔗 REST API HCM: http://localhost:${PORT}/api/hcm-space`);
  console.log(`🎙️ CIT Voice Studio Proxy: http://localhost:${PORT}/api/voice-studio`);
});
