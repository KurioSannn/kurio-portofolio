# Adaptasi komponen lokal

Sistem visual Kurio memakai adaptasi dari sumber MIT berikut. Kode disesuaikan
untuk React 19, TypeScript strict, dan motion/react tanpa impor dari luar repo.

- rdev/liquid-glass-react: komposisi feDisplacementMap, pemisahan kanal warna,
  dan pelapisan refraksi pada tepi. Dipakai di GlassOptics.tsx.
- ibelick/motion-primitives: delapan lapisan mask gradien progressive-blur.
  Dipakai di ProgressiveBlur.tsx.
- educlopez/smoothui: kalkulasi offset, kedalaman, perspektif, swipe, serta
  reduced motion coverflow-carousel. Dipakai di SquircleCarousel.tsx.
- ui-layouts/uilayouts dan kokonut-labs/kokonutui: pola highlight inset dan
  bayangan bertingkat kaca terang. Diadaptasi di liquid-studio.css.

Copyright (c) pemilik masing-masing proyek di atas.
Sumber lokal: s21dev_vault/oss_source, dikumpulkan 2 Desember 2026.
Ikon merek di public/images/tech berasal dari svgl.app melalui vault lokal;
hak merek tetap dimiliki pemilik masing-masing.

## MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
