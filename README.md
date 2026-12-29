# Bali Driver Muslim — Landing Page

Satu halaman landing page rental mobil Bali Driver Muslim.

## Susunan yang dipertahankan
1. Hero storytelling.
2. Cerita tentang pengalaman perjalanan dan perhatian pada kebutuhan pelanggan.
3. Empat kartu nilai pelayanan.
4. Cerita menjelajahi Bali.
5. Galeri Instagram yang dirancang untuk memuat enam postingan terbaru dari akun resmi.
6. CTA penutup dan footer.

## Copywriting dan SEO
- Kata kunci utama: **rental mobil Bali dengan supir Muslim**.
- Kata kunci pendukung digunakan secara alami: sewa mobil Bali dengan supir, private car rental Bali, supir Muslim profesional Bali, dan wisata halal Bali.
- Copy publik tidak menampilkan istilah strategi seperti “apa yang Anda bayar”; manfaat disampaikan melalui cerita tentang rasa tenang, keramahan, kenyamanan, keselamatan, dan perhatian pada kebutuhan Muslim.
- Judul halaman, meta description, heading, dan isi halaman diselaraskan dengan maksud pencarian rental mobil Bali.

## Instagram — integrasi otomatis
Galeri menggunakan JSON feed Behold untuk memuat postingan akun Instagram resmi secara otomatis tanpa menaruh token Instagram di frontend. Akun harus berupa Business atau Creator dan pemilik akun perlu memberi otorisasi. Setelah feed dibuat, isi INSTAGRAM_FEED_URL dan INSTAGRAM_PROFILE_URL di assets/js/site.js. Renderer menampilkan maksimal enam postingan terbaru dan menghubungkan setiap kartu ke permalink asli.

**Belum aktif:** feed URL dan profil resmi belum dikonfigurasi karena akun Instagram resmi belum diberikan/diotorisasi. Galeri tidak menampilkan gambar Unsplash sebagai seolah-olah postingan Instagram.

## Arah desain
- Pertahankan komposisi mockup kedua, palet navy/putih, spacing lapang, dan card layout.
- Responsif mulai 320px hingga desktop lebar.
- Ikon SVG inline dan interaksi ringan.

## Data bisnis yang masih perlu dilengkapi
- Username/URL Instagram resmi dan otorisasi akun.
- Nomor WhatsApp resmi.
- Foto dokumentasi armada/layanan BDM Trans untuk mengganti foto editorial Unsplash.

Preview: https://baguskristiansianturi.github.io/bagus-dev-studio/


## Instagram gallery copy refinement
- Heading: “Momen Bersama Pengemudi Muslim Kami”.
- Supporting copy explains that customer journey moments are shared to BDM Trans Instagram only when the customer gives permission.
- Gallery remains a photo-card grid intended for real Instagram post images and original post links; no customer photo is published without consent.


## Hero simplification
- Gambar mobil kecil dekoratif di sisi hero dihapus karena tidak menambah informasi dan mengganggu komposisi.
- Area copy hero diperlebar agar headline, deskripsi, tombol, dan poin layanan menjadi fokus; foto latar utama tetap dipertahankan.


## Hero mobile refinement
- Deskripsi hero dipersingkat menjadi satu kalimat yang langsung menjelaskan manfaat layanan.
- Pada layar mobile, tinggi hero mengikuti isi (bukan tinggi tetap), jarak atas dan ukuran heading dirapikan, tombol dibuat lebih ringkas, dan poin keunggulan diletakkan dalam alur konten agar tidak terpisah jauh di bawah.


## Hero service labels
- Tiga label ringkas di bawah tombol: Private Trip, Muslim Friendly, dan Family Friendly.
- Masing-masing memakai ikon SVG dan ditata dalam tiga kolom yang proporsional pada layar mobile.


## Hero labels mobile alignment correction
- Tiga label layanan ditampilkan mendatar dalam satu baris pada mobile: ikon berada tepat di samping teks, dengan jarak rapat dan tiga kolom seimbang.
- URL stylesheet diberi versi baru agar browser mobile mengambil CSS terbaru dan tidak memakai cache lama.


## Mobile hero spacing refinement
- Jarak headline, deskripsi, tombol, dan tiga label keunggulan diatur ulang dengan ritme vertikal yang konsisten.
- Padding bawah hero ditambah secukupnya agar komposisi tidak terasa terpotong/pendek, tanpa menyisakan ruang kosong berlebihan.
- Selector khusus hero mobile memastikan aturan final mengungguli aturan responsif lama; stylesheet diberi versi cache baru.


## Popular Bali destinations section
- The former three generic cards are replaced by eight destination cards: Kintamani, Ubud, Lovina, Bedugul, Uluwatu, Nusa Penida, Tanah Lot, and Nusa Dua.
- Desktop keeps the two-column section composition (copy left, destination cards right) and turns the cards into a horizontally scrollable carousel with previous/next controls.
- Mobile presents all eight cards in a static two-column by four-row grid; carousel controls are hidden.
- A compact “Lihat Semua Destinasi” link is shown below the cards and currently routes to the contact section until a full destination catalogue page exists.


## Popular Bali destinations — revised layout
- Destination names are place names only, without the word “Tour”: Kintamani, Ubud, Lovina, Bedugul, Uluwatu, Nusa Penida, Bali Timur, and Nusa Lembongan.
- Desktop no longer uses a carousel. The right-hand side is a four-card bento composition: one large Kintamani card and three compact cards for Ubud, Lovina, and Bedugul. The left-hand editorial copy remains in place.
- Mobile displays all eight destinations in a two-column, four-row grid.
- A small “Lihat Semua” link appears below the cards.


## Destination cards and Activities & Experiences
- Destination cards have slightly increased height on desktop and mobile for stronger image presence.
- Destination labels are white text directly over photography, without solid label backgrounds; layered text shadows maintain contrast over bright and dark imagery.
- Added a dedicated Activities & Experiences section immediately after destinations. It is a full-width horizontal carousel with four visible cards on desktop and two on mobile.
- Activity carousel advances automatically every 2.5 seconds, includes previous/next controls, pauses briefly after manual interaction and while the page is hidden.


## Structural and responsive audit — 29 December 2026
- Audited the complete page flow from sticky header through footer, including copy length, breakpoint overrides, interaction code, media loading, and contact destinations.
- Consolidated the mobile stylesheet into one canonical max-540px block and removed accumulated duplicate mobile hero and typography patches. Tablet and desktop rules remain separated by explicit breakpoints.
- Kept the lightweight custom CSS architecture. Tailwind was not added because this static page has no build pipeline; adding it would increase dependencies without improving the delivered page.
- Supporting descriptions were shortened to a maximum of 80 characters across hero, intro, value cards, destinations, activities, Instagram, closing CTA, and footer.
- Hero image is prioritized and compressed to a smaller delivery width; below-the-fold images use lazy loading and asynchronous decoding.
- Activity carousel uses one timer, pauses while off-screen, while the tab is hidden, and after user interaction; it respects reduced-motion preferences.
- Removed the unpublished WhatsApp phone placeholder and routed the closing CTA to the known business email. A real WhatsApp number is required before publishing a WhatsApp deep link.
- Instagram feed remains inactive until an authorized feed URL is supplied; the official profile link remains available.
- CHECKLIST.md did not exist in this repository at the time of audit; it is added as a separate project checklist.


## Three-step booking guide
- Added a dedicated “Liburan di Bali, Semudah 3 Langkah” section directly below the Instagram gallery and before the closing contact CTA.
- The three steps explain vehicle selection and availability, trip details confirmation, and payment upon arrival in Bali.
- Uses inline SVG icons, restrained soft-grey section background, white cards, and responsive desktop three-column / mobile stacked layout.


## Responsive cascade repair — 29 December 2026
- Reorganized the stylesheet so component base styles are declared before the responsive breakpoint rules; the previous appended destination/activity styles could override earlier mobile dimensions.
- Restored explicit destination card heights for tablet, mobile, and narrow mobile widths, and restored two-card activity sizing at mobile breakpoints.
- Corrected activity carousel arrow direction so previous points left and next points right.
- Adjusted carousel visibility initialization for browsers without IntersectionObserver and refreshed CSS/JS cache versions.
- Deployment and live-page verification are pending for this repair commit; do not mark complete until the latest Pages workflow succeeds.


## Three-step booking guide visual refinement — 29 December 2026
- Refined only the “Liburan di Bali, Semudah 3 Langkah” section: stronger editorial heading, layered soft-grey background, taller white cards, restrained navy/blue top accents, clearer step numbering, larger SVG icon treatment, and more deliberate spacing.
- Mobile cards retain a compact horizontal information hierarchy with the icon/step number aligned beside each title and description; narrow screens receive dedicated sizing.
- Existing copy, section position, and booking flow are unchanged.
- Deployment and live visual verification remain pending until the Pages workflow completes.

- Scope correction: removed duplicate late responsive rules that had unintentionally overridden the destination and activity card heights. Their original component breakpoint rules are now authoritative; no new dimensions were applied to those sections.
