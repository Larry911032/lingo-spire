import base64, os, re, json
import sys; B = (sys.argv[1] if len(sys.argv) > 1 else '.').rstrip('/') + '/'
h = open(B + 'index.html', encoding='utf8').read()
imgs = {}
for f in sorted(os.listdir(B + 'img')):
    ext = f.rsplit('.', 1)[1]
    mime = {'jpg': 'image/jpeg', 'webp': 'image/webp', 'png': 'image/png'}[ext]
    imgs['img/' + f] = 'data:%s;base64,%s' % (mime, base64.b64encode(open(B + 'img/' + f, 'rb').read()).decode())
# CSS url() references
h = h.replace('url(img/title-clocktower.jpg)', 'url(%s)' % imgs['img/title-clocktower.jpg'])
# drop manifest / icon links (they need a web address)
h = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n?', '', h)
fix = '''<script>window.__IMG=%s;new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const L=n.tagName==="IMG"?[n]:n.querySelectorAll("img");for(const i of L){const s=i.getAttribute("src");if(s&&window.__IMG[s])i.src=window.__IMG[s];}}}).observe(document.documentElement,{childList:true,subtree:true});</script>''' % json.dumps(imgs)
h = h.replace('<script src="data.js"></script>', fix + '\n<script src="data.js"></script>', 1)
for f in ['data.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'scenes.js', 'art.js', 'skin.js', 'game.js']:
    js = open(B + f, encoding='utf8').read().replace('</script', '<\\/script')
    tag = '<script src="%s"></script>' % f
    assert tag in h, f
    h = h.replace(tag, lambda m, js=js: '<script>' + js + '</script>', 1) if False else h.replace(tag, '<script>' + js + '</script>', 1)
h = h.replace('<title>語擊高塔</title>', '<title>語擊高塔（離線版）</title>', 1)
out = B + '語擊高塔-離線版.html'
open(out, 'w', encoding='utf8').write(h)
print(out, round(os.path.getsize(out) / 1e6, 2), 'MB')
