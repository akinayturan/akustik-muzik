# Akustik Müzik

Türkçe, mobil uyumlu Next.js App Router ve TypeScript ön yüzü. Piyano, gitar ve keman eğitimleri, okul tanıtımı, fotoğraf galerisi, sık sorulan sorular ve tanışma formu içerir.

## Çalıştırma

Node.js 20.9 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Ön izleme: http://127.0.0.1:3020

```bash
npm run typecheck
npm run build
npm start
```

## İçerik ve görseller

- `src/lib/content.ts`: eğitimler, galeri ve sık sorulan sorular.
- `src/app/page.tsx`: sayfa bölümleri ve ön yüz etkileşimleri.
- `src/app/globals.css`: renkler, tipografi ve duyarlı düzen.
- `public/images/IMG_3742.jpg` – `IMG_3745.jpg`: sağlanan HEIC fotoğrafların web kopyaları. Orijinaller proje kökünde korunur ve Git tarafından yok sayılır.
- Enstrüman çizimleri `src/components/instrument.tsx` içinde SVG olarak bulunur.

DM Sans Google Fonts üzerinden yüklenir; bağlantı olmadığında Arial kullanılır. Başlıklarda sistem serif yazı tipi kullanılır.

## Bu aşamanın sınırları

Form yalnızca tarayıcıdaki bir ön izleme mesajı gösterir. Veri göndermez, saklamaz, başvuru veya rezervasyon oluşturmaz. Telefon, adres, öğretmen profili, ücret, öğrenci sayısı veya müşteri yorumu uydurulmamıştır. Eğitim metinleri okul tarafından onaylanabilecek taslak içeriktir.

Sonraki aşamada iletişim bilgileri, form API’si ve izin metinleri; ardından eğitmen uygunluğu, ders takvimi, saat rezervasyonu ve yönetim paneli eklenebilir. Gerçek rezervasyon için sunucu tarafında müsaitlik ve çakışma kontrolü gerekir. Ön izleme sürümünde arama motoru indeksleme kapalıdır (`src/app/layout.tsx`). Canlıya geçerken gerçek alan adı, iletişim bilgileri ve indeksleme ayarları tamamlanmalıdır.
