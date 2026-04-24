# Veri Merkezi Staj Rehberi

Bu repo, `Veri Merkezi Staj Başvurusu İçin Firma Profilleri.pdf` içeriğinden üretilmiş; **İzmir–Bursa–Manisa** hattındaki veri merkezi / altyapı / bulut ekosistemi için staj rehberi sitesidir.

## Klasör yapısı

- `web/`: Vite tabanlı frontend uygulaması
- `Veri Merkezi Staj Başvurusu İçin Firma Profilleri.pdf`: Kaynak doküman

## Lokal çalıştırma

```bash
cd web
npm install
npm run dev
```

## Vercel ile yayınlama (GitHub üzerinden)

### Seçenek A (önerilen): Root Directory = `web`
Vercel’de proje import ederken:

- **Framework Preset**: Vite
- **Root Directory**: `web`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Seçenek B: Repo kökünden (bu repoda hazır)
Repo kökünde `vercel.json` mevcut. Vercel ayarlarını otomatik şu şekilde yönlendirir:

- install: `cd web && npm install`
- build: `cd web && npm run build`
- output: `web/dist`

## İçerik/veri dosyaları

- Firma verileri: `web/src/rehber/data/companies.ts`
- Takvim/hazırlık/kaynakça: `web/src/rehber/data/content.ts`

