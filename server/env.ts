// Nạp biến môi trường từ file .env (Node >= 20.12); bỏ qua nếu không có file.
// File này PHẢI được import đầu tiên trong entry point để env sẵn sàng trước các module khác.
try {
  process.loadEnvFile?.();
} catch {}
