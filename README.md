# SakuToko Website (Landing & Download)

Halaman resmi pengenalan dan unduhan langsung aplikasi desktop Windows **SakuToko**.

- Website live (GitHub Pages): [https://vian-azis.github.io/sakutoko-web/](https://vian-azis.github.io/sakutoko-web/)
- Repository aplikasi utama: [https://github.com/vian-azis/SakuToko](https://github.com/vian-azis/SakuToko)

## Struktur Berkas

- `public/downloads/`: Berkas rilis Windows siap unduh (`SakuToko_Setup_x64.exe`, `SakuToko_Portable_x64.zip`, `SHA256SUMS.txt`).
- `public/screenshots/`: Tangkapan layar asli dari aplikasi SakuToko desktop dan mode Kasir HP.
- `src/`: Antarmuka React 19 + TypeScript + Tailwind CSS v4.
- `.github/workflows/deploy.yml`: Deploy otomatis ke GitHub Pages setiap push ke branch `main`.

## Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
pnpm build
```
