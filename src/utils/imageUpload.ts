/**
 * Compress an uploaded ultrasound image file on the client so it fits comfortably
 * inside LocalStorage while remaining crisp for viewing.
 */
export function compressImageFile(
  file: File,
  maxDimension = 960,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh đã chọn.'));
    reader.onload = () => {
      const originalDataUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => reject(new Error('Tệp không phải là hình ảnh hợp lệ.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(originalDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = originalDataUrl;
    };
    reader.readAsDataURL(file);
  });
}
