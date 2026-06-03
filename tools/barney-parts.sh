#!/usr/bin/env bash
# Fatia barney.jpg do BotWhatsapp nas partes do rig. Saida: assets/barney/_parts/
set -e
cd "$(dirname "$0")/.."
SRC=/root/apps/BotWhatsapp/media/dino/barney.jpg
OUT=assets/barney/_parts; mkdir -p "$OUT"; W=480; H=947
node tools/keyout.cjs "$SRC" "$OUT/barney_full.png" dark $W
CUT="$OUT/barney_full.png"
convert "$CUT" -alpha extract "$OUT/cut_a.png"
convert -size ${W}x${H} xc:black -fill white -draw "polygon 20,210 20,40 60,14 200,8 272,40 300,120 300,210" "$OUT/m_head.png"
convert -size ${W}x${H} xc:black -fill white -draw "rectangle 90,560 208,947"  "$OUT/m_legL.png"
convert -size ${W}x${H} xc:black -fill white -draw "rectangle 208,560 360,947" "$OUT/m_legR.png"
convert "$OUT/m_head.png" "$OUT/m_legL.png" -compose Lighten -composite "$OUT/t1.png"
convert "$OUT/t1.png" "$OUT/m_legR.png" -compose Lighten -composite "$OUT/m_notbody.png"
convert "$OUT/m_notbody.png" -negate "$OUT/m_torso.png"
for p in head legL legR torso; do
  convert "$OUT/cut_a.png" "$OUT/m_$p.png" -compose Multiply -composite "$OUT/a_$p.png"
  convert "$CUT" "$OUT/a_$p.png" -compose CopyOpacity -composite "$OUT/part_$p.png"
done
rm -f "$OUT"/cut_a.png "$OUT"/m_*.png "$OUT"/a_*.png "$OUT"/t1.png
echo "partes em $OUT"
