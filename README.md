# Bali Driver Muslim — Private Tour Bali Landing Page

Website statis satu halaman untuk memperkenalkan private tour Bali bersama supir Muslim profesional.

## Struktur saat ini
- `index.html`: struktur semantik dan konten satu halaman.
- `assets/css/site.css`: styling global dan layout halaman.
- `assets/css/components/customer-service.css`: satu-satunya tempat styling baris sosial media, tombol Customer Service, dan panel footer; layout footer umum tetap di stylesheet utama.
- `src/site.ts`: interaksi navigasi dan carousel armada.
- `src/customer-service.ts`: satu sumber interaksi TypeScript untuk membuka/menutup panel Customer Service.
- `assets/js/site.js` dan `assets/js/customer-service.js`: JavaScript hasil kompilasi TypeScript untuk GitHub Pages.
- `package.json` dan `tsconfig.json`: toolchain dan aturan kompilasi ketat.
- `README.md` dan `CHECKLIST.md`: dokumentasi dan status pekerjaan.

Halaman tetap satu halaman. Tidak ada framework UI besar, katalog tambahan, atau backend di tahap ini.

## Keputusan teknologi
- **Frontend: TypeScript strict + HTML semantik + CSS modern.** TypeScript memberi pemeriksaan tipe saat development; browser tetap menjalankan JavaScript hasil kompilasi.
- **Build: TypeScript compiler (tsc).** Toolchain kecil dan langsung, tanpa bundler tambahan karena halaman ini belum membutuhkan bundling atau code splitting.
- **Backend mendatang: Go (Golang)** untuk API dan layanan server. Frontend akan berkomunikasi melalui HTTPS/JSON.
- **Kontrak API:** gunakan OpenAPI sebagai kontrak bersama; tipe TypeScript client nantinya dihasilkan dari spesifikasi API, bukan ditulis ulang manual.
- **Data:** database dipilih saat kebutuhan backend ditetapkan; PostgreSQL merupakan kandidat kuat untuk transaksi dan relasi, bukan bagian dari website statis ini.

## Perintah pengembangan
- `npm install`
- `npm run typecheck` — pemeriksaan tipe tanpa mengubah output.
- `npm run build` — kompilasi `src/site.ts` ke `assets/js/site.js`.
- GitHub Actions workflow `.github/workflows/quality.yml` menjalankan audit dependency, type-check, build, dan pemeriksaan agar output hasil kompilasi selalu sinkron.

File JavaScript hasil kompilasi tetap disimpan di repository agar deployment GitHub Pages berbasis file statis tetap kompatibel. Build harus dijalankan setelah perubahan TypeScript.

## Keamanan
Tidak ada bahasa yang membuat aplikasi otomatis kebal bug atau peretasan. Fondasi yang diterapkan/direncanakan:
- TypeScript strict untuk mengurangi kesalahan tipe pada kode frontend.
- Tidak menggunakan `eval`, injeksi HTML dinamis, atau dependensi runtime untuk interaksi saat ini.
- Modul JavaScript dijalankan dengan scope module.
- Referrer policy `strict-origin-when-cross-origin`.
- Saat API Go hadir: validasi input server-side, autentikasi dan otorisasi per endpoint, rate limiting, proteksi CSRF sesuai model autentikasi, query parameterized, secret di environment server, TLS, audit log, dan security headers di hosting.
- Tambahkan linting, unit test, browser test, dependency scanning, dan pemeriksaan deployment sebelum fitur transaksi/login diluncurkan.

## Batasan deployment
GitHub Pages hanya menyajikan aset statis. Ia tidak menjalankan Go server, menyimpan rahasia server, atau menyediakan database. Backend Go kelak harus di-host sebagai layanan terpisah dan dihubungkan melalui API.

## Kontak
Email: bdmtransindonesia@gmail.com

## Catatan penyempurnaan tampilan
- 29 Desember 2026: jarak dan susunan responsif section Tentang Kami serta Keunggulan Layanan diperbaiki. Pada tablet/mobile, Tentang Kami disusun vertikal dengan jarak konten-foto yang lebih lega; empat keunggulan ditata menjadi grid dua kolom dengan padding dan tinggi kartu yang konsisten. Pada desktop, padding dan jarak grid dibuat fluid. Verifikasi visual hasil GitHub Pages masih perlu dilakukan setelah deployment.


## Footer cleanup — 29 December 2026
- Styling sosial media dan Customer Service dipusatkan di `assets/css/components/customer-service.css`; aturan sosial yang sebelumnya tersebar di stylesheet utama dihapus.
- Layout sosial dan tombol Customer Service menggunakan satu baris flex yang konsisten, termasuk breakpoint mobile kecil.
- Interaksi Customer Service tetap satu modul TypeScript dan satu output JavaScript terkompilasi; tidak ada handler duplikat.


## Desktop hero spacing refinement — 29 December 2026
- Hero height increased to create a dedicated vertical zone for the hero copy and CTA above the four-item benefit strip; the copy's vertical offset was reduced so the CTA no longer crowds the strip.
- Increased the benefit strip height and top spacing of the About section so the hero/About boundary has clearer separation.
- Mobile hero sizing and mobile-specific spacing remain controlled by the existing 680px and 370px breakpoints.
- Browser-based visual verification at desktop widths and GitHub Pages deployment verification are still pending.


## Fleet carousel refinement — 29 December 2026
- Reused the same Bali Trans catalogue illustration image sources for Toyota Rush and Mitsubishi Xpander; BDM now displays five vehicle cards without inventing additional models.
- Desktop: four cards at laptop widths, five cards from 1440px upward; tablet uses three columns.
- Mobile: horizontal snap carousel with one approximately 88–90% width card and a visible preview of the next card; no arrow controls.
- Mobile carousel advances one vehicle every three seconds, pauses while the tab is hidden, and respects reduced-motion preferences.
- Fleet data remains informational; availability and actual unit imagery must be confirmed separately.


## Fleet carousel and mobile typography correction — 29 December 2026
- Fleet cards now use a horizontal overflow carousel at every viewport, including desktop; the desktop layout is no longer a static multi-column grid.
- Laptop widths show four cards, wide desktop (1440px+) shows five cards, tablet shows a partial multi-card track, and mobile shows one approximately 88% card plus the next-card preview.
- The carousel advances one card every three seconds on desktop, tablet, and mobile, wraps to the beginning, and supports pointer/touch scrolling.
- Restored readable mobile type hierarchy: fleet title 16px, fleet supporting text 13px, body copy generally 13–15px, and navigation/footer labels generally 11–14px.
- Reduced-motion preference changes the carousel movement to non-animated scrolling.


## Benefits section placement — 29 December 2026
- Moved the four service advantages out of the hero into a dedicated section immediately after the hero and before About.
- The benefits section and each of its four cards use transparent backgrounds; each card has its own subtle border and rounded corners.
- Desktop uses a four-card row; tablet and mobile use a balanced two-column layout with compact-screen spacing.
- The hero now contains only the destination-led message and primary contact action.


## Layout cleanup and script accessibility — 29 December 2026
- Removed the later dark "why" band because it repeated the same four benefits already presented in the dedicated section directly below the hero.
- Updated the About CTA to point to the fleet section rather than the removed duplicate section.
- Removed the unused duplicate-band CSS rules from the main stylesheet.
- Fleet carousel autoplay now stays off when the visitor has enabled reduced motion; TypeScript source and compiled JavaScript are kept in sync.

- Verification follow-up: the cleanup commit passed dependency audit, TypeScript type-check, TypeScript build, and compiled-output parity. GitHub Pages build and deploy jobs also completed successfully. Live responsive visual inspection remains pending because the published URL could not be opened by the available browser/network inspection path.


## Benefits and About section spacing correction — 29 December 2026
- Benefits section remains transparent; each of the four individual benefit cards also has a transparent fill and its own subtle border.
- The About section now uses a solid white background, with its previous curved pseudo-element removed to avoid a layered/overlapping transition.
- Added deliberate vertical breathing room between hero, benefits cards, and About copy; responsive spacing is tuned separately for desktop, tablet, and mobile.
- Bumped the stylesheet cache version so published browsers request the corrected CSS instead of retaining a cached stylesheet.
- CSS/HTML source and compiled JavaScript were reviewed; JavaScript behavior was not changed.
