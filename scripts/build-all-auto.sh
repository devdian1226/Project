#!/bin/bash
# Build OTOMATIS semua sub-folder tool untuk Cloudflare Pages.
# Pakai di Cloudflare: Build command = bash scripts/build-all.sh
# Cara pakai: ganti isi scripts/build-all.sh dengan file ini, lalu git push.
# Setiap folder baru yang berisi package.json + next.config.* akan otomatis ter-build.
set -e

echo "=== Build project utama ==="
npm run build

echo "=== Cari semua sub-folder tool ==="
for dir in */; do
  dir="${dir%/}"

  # Lewati folder yang bukan tool (tidak punya package.json)
  if [ ! -f "$dir/package.json" ]; then
    continue
  fi

  # Lewati folder bawaan project utama
  case "$dir" in
    node_modules|.next|out|scripts|app|lib|public)
      continue
      ;;
  esac

  echo "=== Build $dir ==="

  # Cek config Next.js ada
  if [ ! -f "$dir/next.config.ts" ] && [ ! -f "$dir/next.config.mjs" ] && [ ! -f "$dir/next.config.js" ]; then
    echo "WARNING: $dir tidak punya next.config.*, dilewati."
    continue
  fi

  # Cek output export
  if ! grep -q 'output.*export' "$dir"/next.config.*; then
    echo "WARNING: $dir belum punya output: \"export\" di next.config, tambahkan dulu."
  fi

  # Cek basePath
  if ! grep -q 'basePath' "$dir"/next.config.*; then
    echo "WARNING: $dir belum punya basePath, tampilannya bisa berantakan. Tambahkan: basePath: \"/$dir\""
  fi

  cd "$dir"
  npm install
  npm run build

  if [ ! -d "out" ]; then
    echo "ERROR: $dir tidak menghasilkan folder out."
    exit 1
  fi

  mkdir -p "../out/$dir"
  cp -r out/* "../out/$dir/"
  cd ..
done

echo "Selesai"
