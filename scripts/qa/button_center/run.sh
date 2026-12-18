#!/bin/bash
# 버튼 텍스트 가운데 검사 (절대 규칙, 2026-12-18): 툴바(.Toolbar .ButtonGroup .Button) 글자 잉크의 상하 · 좌우 여백 차이(dy · dx)를 픽셀로 잰다.
# 사용: K=2 scripts/qa/button_center/run.sh <html 절대경로> 1920 "state=on"   (K=배율 1·2·3, dy · dx 절대값 0.5px 이하여야 통과)
D=$(cd "$(dirname "$0")" && pwd); W=${TMPDIR:-/tmp}/aipmo_btn; mkdir -p $W; C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
python3 -I - "$1" "$W/t.html" "$D/inject.html" <<'P'
import sys
s=open(sys.argv[1],encoding='utf-8').read();T=open(sys.argv[3],encoding='utf-8').read();i=s.rindex('</body>');open(sys.argv[2],'w',encoding='utf-8').write(s[:i]+T+s[i:])
P
R=$("$C" --headless=new --disable-gpu --user-data-dir=$W/u$RANDOM --hide-scrollbars --force-device-scale-factor=${K:-3} --window-size=$2,1080 --virtual-time-budget=8000 --dump-dom "file://$W/t.html?$3" 2>/dev/null | grep -o '<pre id="M"[^>]*>[^<]*' | sed 's/.*>//;s/&quot;/"/g')
"$C" --headless=new --disable-gpu --user-data-dir=$W/u$RANDOM --hide-scrollbars --force-device-scale-factor=${K:-3} --window-size=$2,1080 --virtual-time-budget=8000 --screenshot=$W/s.png "file://$W/t.html?$3" >/dev/null 2>&1
E=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$R")
"$C" --headless=new --disable-gpu --user-data-dir=$W/u$RANDOM --allow-file-access-from-files --virtual-time-budget=5000 --dump-dom "file://${D// /%20}/an.html?img=file://$W/s.png&k=${K:-3}&r=$E" 2>/dev/null | grep -A20 '<pre id="M">' | sed '/<\/pre>/q' | sed 's/<[^>]*>//g'
