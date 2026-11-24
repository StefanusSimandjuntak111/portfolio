# Portfolio — stefanussimandjuntak
Statis, ringan, siap deploy ke Vercel.

## Struktur
```
.
├── index.html
├── styles.css
├── app.js
├── api/
│   └── contact.js       # serverless handler untuk form contact (opsional, statis)
├── README.md
└── .git
```

## Cara pakai (local)
```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Deploy Vercel
1. Push repo ini ke GitHub (public/private sesuai keinginan).
2. Buat project baru di Vercel, pilih repo tersebut.
3. Build & Output Settings → Framework **Other** (kosong), Output Directory `.`.
4. Tambahkan custom domain `stefanussimandjuntak.my.id`.
5. Di penyedia domain (PANDI), beri CNAME `stefanussimandjuntak.my.id → stefanussimandjuntak.vercel.app`.

## Catatan form contact
- `api/contact.js` adalah serverless handler untuk endpoint `/api/contact`.
- Deploy Vercel tanpa build step tetap merender statis, tapi form POST butuh arahkan ke endpoint ini agar tidak 404.
- Delivery seam di baris `console.log` — ganti dengan service kirim email/SMS/backend sesuai kebutuhan.

## Catatan
- Tidak ada framework / build step — HTML statis murni.
