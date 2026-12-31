import sys,html
R='/Volumes/SSD1/code/research/chaos/reference/captures/'
items=[l.split('|') for l in open(sys.argv[1]).read().strip().split('\n')]
h='<style>body{background:#111;color:#eee;font:22px Helvetica;margin:20px;display:grid;grid-template-columns:repeat(3,640px);gap:20px}img{width:640px;height:480px;image-rendering:pixelated;display:block}p{margin:6px 0}</style>'
for f,c in items: h+=f'<div><img src="file://{R}{f}"><p>{html.escape(c)}</p></div>'
open(sys.argv[2],'w').write(h)
