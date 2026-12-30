#!/bin/bash
# Membangun assets/peta/peta3d.js. Tidak dikirim ke Amien (yang dikirim hasil bangunnya).
cd "$(dirname "$0")"; K=${KERJA:-/tmp/peta3d-kerja}; mkdir -p "$K"; [ -d "$K/node_modules/three" ] || (cd "$K" && npm init -y >/dev/null && npm i three@0.188.0 esbuild >/dev/null)
NODE_PATH="$K/node_modules" "$K/node_modules/.bin/esbuild" peta3d.src.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=../../assets/peta/peta3d.js
