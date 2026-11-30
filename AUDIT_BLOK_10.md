# Audit Blok 10 — Dunia Kurio

Tanggal audit: 8 Oktober 2026. Status: **belum siap dinyatakan terverifikasi untuk publikasi**. Audit ini memisahkan hal yang diuji dari hal yang masih membutuhkan bukti pemilik.

## Yang telah diperiksa

- TypeScript strict: `npx tsc --noEmit` lulus.
- ESLint: `npm run lint` lulus.
- Semua 19 titik interaksi di Padang Awal, Lembah Karya, Taman Galeri, dan Bukit Pesan valid serta dapat dicapai dari posisi awal peta pada simulasi grid tabrakan 30 px.
- Simulasi gerak lurus klik-jalan dengan langkah 12 px juga berhasil mendekati seluruh 19 titik interaksi tanpa terhalang collider.
- 42 referensi aset `/world`, `/ui`, dan `/images` di kode mengarah ke berkas yang ada.
- Homepage, scene query `?scene=profile`/`?scene=contact`, tujuh URL `/works/[slug]`, dan sprite `/world/kurio-walk.png` merespons HTTP 200 di server lokal.
- Slug proyek yang tidak ada merespons HTTP 404.
- Rute dan state browser Back/Forward ditinjau di `SceneHost.tsx`. Perpindahan Back saat animasi berlangsung kini diantrekan agar URL dan scene kembali sinkron. Panel dunia Works/Gallery/Contact kini mengikuti status header yang benar.
- Dialog dan jurnal memiliki navigasi keyboard, penguncian fokus Tab, serta tombol Escape untuk menutup. Jurnal menyediakan jalur cepat ke konten.
- Audio Web Audio hanya dimulai setelah tombol suara ditekan. Pengaturan gerak lembut mengurangi animasi dunia dan transisi scene; preferensi OS tetap dihormati.

## Klaim konten yang perlu bukti pemilik

| Lokasi | Klaim yang perlu dibuktikan | Bukti yang dibutuhkan |
| --- | --- | --- |
| `src/scenes/JourneyScene/JourneyScene.tsx` | “50+ karya”, klien internasional, riwayat pendidikan/tahun, status finalist, workshop, peran lead | Daftar karya/komisi, profil klien, riwayat pendidikan, sertifikat atau dokumentasi kegiatan |
| `src/scenes/ProfileScene/ProfileScene.tsx` | Tingkat “Mastery” pada Ibis Paint X dan identitas/afiliasi profesional | Konfirmasi pemilik dan portofolio kerja yang relevan |
| `src/data/projects.ts` — Takashi | “Ratusan apresiasi” dan hasil komisi | Statistik unggahan atau riwayat komisi |
| `src/data/projects.ts` — Unmei | Kenaikan minat klien internasional | Catatan inquiry/komisi atau revisi kalimat menjadi deskripsi karya |
| `src/data/projects.ts` — Nusatales | Nama kolektif, pameran/apresiasi akademik, proses dan keluaran terinci | Brief, dokumentasi proyek, sumber karya |
| `src/data/projects.ts` — Grinbuds, Donyard, Commercial Design | Produksi merchandise, kenaikan penjualan/engagement, nama klien, file produksi yang disebut sebagai deliverable | Foto produk, angka atau laporan, file sumber, izin penyebutan klien |

Keberadaan gambar portofolio membuktikan berkas visualnya ada, tetapi tidak membuktikan tahun, jabatan, klien, proses, angka dampak, atau berkas sumber yang diklaim. Data itu tidak diubah otomatis agar karya asli dan riwayat pemilik tidak ditulis ulang berdasarkan dugaan.

**Destiny Realms:** folder game milik pemilik berisi `project.godot`, scene prolog, Werdonia, dan battle. Ini mendukung klaim bahwa proyek Godot dan scene tersebut ada. Status “playable”, kualitas alur, dan hasil pengujian game belum diuji dengan menjalankan game.

## Pemeriksaan yang masih terbuka

- Uji visual/interaksi langsung pada desktop, tablet, ponsel portrait/landscape, dan browser Back/Forward belum dapat dijalankan: koneksi browser dalam aplikasi gagal. Pemeriksaan CSS, rute, dan simulasi tabrakan di atas tidak menggantikan uji layar nyata.
- Instagram dan WhatsApp tidak dapat diakses oleh alat inspeksi, jadi keberadaan akun serta nomor aktif perlu dicek pemilik. Alamat email juga perlu dikonfirmasi.
- Peta PNG sumber berukuran sekitar 3.4–3.8 MB per area. Pemuatan kini dilakukan per area dan gambar peta dioptimalkan oleh Next Image saat ditampilkan, tetapi audit jaringan/perangkat nyata masih diperlukan sebelum publikasi.
- `npm run build` tidak dijalankan sesuai aturan repo. Deployment dan browser lintas perangkat juga tidak dilakukan.
