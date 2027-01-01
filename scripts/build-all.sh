#!/bin/bash
# Build semua project sekaligus untuk Cloudflare Pages.
# Pakai di Cloudflare: Build command = bash scripts/build-all.sh
set -e

echo "=== Build project utama ==="
npm run build

echo "=== Build surat-lamaran-kerja ==="
cd surat-lamaran-kerja
npm install
npm run build
mkdir -p ../out/surat-lamaran-kerja
cp -r out/* ../out/surat-lamaran-kerja/
cd ..

# === Tambah folder baru: copy blok di bawah ini, ganti namanya ===
# echo "=== Build nama-folder-baru ==="
# cd nama-folder-baru
# npm install
# npm run build
# mkdir -p ../out/nama-folder-baru
# cp -r out/* ../out/nama-folder-baru/
# cd ..

echo "Selesai"
