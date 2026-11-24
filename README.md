# Portfolio — stefanussimandjuntak
Statis, ringan, siap deploy ke Vercel.

## Struktur
```
.
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Cara pakai (local)
```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Deploy Vercel
1. Push repo ini ke GitHub (public/private rahasia sesuai keinginan).
2. Buat project baru di Vercel, pilih repo tersebut.
3. Build & Output Settings → Framework **Other** (kosong), Output Directory `.`.
4. Tambahkan custom domain `stefanussimandjuntak.my.id`.
5. Di penyedia domain (PANDI), beri CNAME `stefanussimandjuntak.my.id → stefanussimandjuntak.vercel.app`.

## Catatan
- Tidak ada framework / build step — HTML statis murni.
