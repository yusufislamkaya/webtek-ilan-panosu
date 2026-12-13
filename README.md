# Staj ve İş İlanı Panosu

Sakarya Üniversitesi ISE-201 Web Teknolojileri dersi dönem ödevi kapsamında geliştirilmiş etkileşimli staj ve iş ilanı panosu uygulaması.

- **Öğrenci:** Yusuf İslam Kaya
- **Öğrenci Numarası:** B241200030
- **Tema Rengi (`--ton`):** 30
- **Canlı Site (GitHub Pages):** https://yusufislamkaya.github.io/webtek-ilan-panosu/

## Özellikler
- Anlamsal HTML5 iskeleti (`header`, `nav`, `main`, `section`, `footer`) ve yerleşik form doğrulaması
- Öğrenci numarasına özel CSS değişkenleri (`--ton: 30`) ve CSS Grid ile uyumlu (responsive) kart yerleşimi
- `fetch` ve `async/await` kullanılarak `ilanlar.json` dosyasından dinamik veri yükleme ve durum yönetimi
- Alana göre filtreleme ve pozisyon/firma adına göre anlık kelime araması
- `localStorage` desteği ile kalıcı "Başvuracaklarım" listesi ve sayaç takibi
- Veri çekme katmanının `veri.js` ES Modülü (`import` / `export`) olarak ayrıştırılması