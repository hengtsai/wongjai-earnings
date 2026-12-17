#!/usr/bin/env python3
"""建置後檢查：列出 HTML 正文裡殘留的 Markdown 粗體記號 `**`（2026-12-17，Challenger C1／Munger 規則）。
用法：hugo --gc --minify -d /tmp/new-public && python3 -I tools/check_bold.py /tmp/new-public
只檢查、不改檔；有殘留時結束碼 1（部署前要清掉，文章歸 Munger 修）。<script>、<style>、<code>、<pre> 裡的不算。"""
import os, re, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'public'
skip = re.compile(r'<(script|style|code|pre)\b[^>]*>.*?</\1>', re.S | re.I)
hits = []
for d, _, files in os.walk(root):
    for f in files:
        if not f.endswith('.html'):
            continue
        p = os.path.join(d, f)
        text = skip.sub(' ', open(p, encoding='utf-8', errors='replace').read())
        text = re.sub(r'<[^>]+>', ' ', text)
        n = text.count('**')
        if n:
            i = text.find('**')
            hits.append((os.path.relpath(p, root), n, re.sub(r'\s+', ' ', text[max(0, i - 30):i + 40]).strip()))
for rel, n, ctx in sorted(hits):
    print(f'{rel}\t{n} 處\t…{ctx}…')
print(f'共 {len(hits)} 頁殘留 **' if hits else '沒有殘留 **')
sys.exit(1 if hits else 0)
