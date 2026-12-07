# Bé Tí Tẹo — Ứng dụng Chăm sóc Sức khỏe Mẹ bầu & Theo dõi Thai kỳ

Ứng dụng chăm sóc sức khỏe mẹ bầu và theo dõi thai kỳ theo chuẩn **WHO** & **Bộ Y tế Việt Nam**: theo dõi tuần thai & lịch ngày tháng năm, lưu ảnh siêu âm theo tuần, nhật ký chỉ số & biểu đồ cân nặng, đếm bé đạp, đếm cơn gò (5-1-1), bài tập thể dục có hướng dẫn từng bước, đo tăng trưởng bụng bầu, lịch khám trước/trong/sau sinh, thư viện thực phẩm và chia sẻ gia đình.

---

## Cách cài đặt lên điện thoại (Android APK & iOS)

### 1. Xuất tự động file `.apk` (Android) và `.ipa` (iOS) qua GitHub Actions (Khuyên dùng khi dùng máy Windows)
Dự án đã đóng gói sẵn cả 2 nền tảng **Capacitor Android (`android/`)** và **Capacitor iOS (`ios/`)** kèm workflow `.github/workflows/build-mobile.yml`:
1. Tạo repository mới trên GitHub và đẩy toàn bộ thư mục `mombaby-app` lên nhánh `main`:
   ```bash
   git remote add origin <URL-repo-GitHub-của-bạn>
   git push -u origin main
   ```
2. Vào tab **Actions → Build Android APK & iOS IPA** trên GitHub (tự chạy khi push, hoặc bấm **Run workflow**).
3. Tải về 2 gói cài đặt sau khi build xong (~3–4 phút):
   - **`BeTiTeo-Android-debug-apk`** (`app-debug.apk`): Chép sang điện thoại Android và mở để cài đặt trực tiếp.
   - **`BeTiTeo-iOS-unsigned-ipa`** (`BeTiTeo-iOS-unsigned.ipa`): Cài lên iPhone qua **Sideloadly / AltStore**, hoặc ký bằng Apple Developer để phát hành TestFlight / App Store.

### 2. Cài đặt ngay lên iPhone & Android dạng PWA (Không cần dây cáp hay file cài đặt)
1. Deploy thư mục `mombaby-app` lên Vercel / Netlify / Cloudflare Pages (hoặc chạy nội bộ `npm run start:phone` qua HTTPS).
2. Mở bằng **Safari (iPhone)** → bấm **Chia sẻ** → **Thêm vào Màn hình chính** *(hoặc **Chrome (Android)** → **Cài đặt ứng dụng**)*.
3. Ứng dụng chạy toàn màn hình, có icon **Bé Tí Tẹo** (bàn tay mèo & dấu chân bé) và hoạt động offline nhờ Service Worker (`public/sw.js`).

### 3. Build trực tiếp trên máy có Android Studio / Xcode (Mac)
```bash
npm install
npm run cap:sync
npx cap open android   # Mở Android Studio để Build APK / AAB
npx cap open ios       # Mở Xcode trên macOS để Run / Archive IPA
```
