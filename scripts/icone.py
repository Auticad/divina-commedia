"""Disegna le icone dell'app: la Terra in sezione, l'imbuto dell'Inferno e il monte agli antipodi."""
import math, struct
from pathlib import Path
import cairocffi as cairo

QUI = Path(__file__).resolve().parent
def disegna(n):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, n, n); c = cairo.Context(s); c.scale(n / 100, n / 100)
    rgb = lambda h: c.set_source_rgb(*(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    rgb('#e2d3ab'); c.paint()
    for r in (43, 38.5): c.arc(50, 48, r, 0, 2 * math.pi); rgb('#8d774f'); c.set_line_width(.8); c.stroke()
    c.arc(50, 48, 28, 0, 2 * math.pi); rgb('#b99a63'); c.fill_preserve(); rgb('#2c2117'); c.set_line_width(2); c.stroke()
    rgb('#8e2527'); w, y = 21, 27.5; c.move_to(50 - w, y)
    p = []
    for i in range(6): p += [(w - i * 3.6, y + i * 3.9), (w - i * 3.6, y + (i + 1) * 3.9)]
    for x, h in p: c.line_to(50 - x, h)
    for x, h in reversed(p): c.line_to(50 + x, h)
    c.close_path(); c.fill_preserve(); rgb('#2c2117'); c.set_line_width(1.2); c.stroke()
    rgb('#3d6b4c'); c.move_to(39, 76)
    for x, h in ((42, 80), (43.5, 80), (45.5, 84), (47, 84), (48.5, 88), (51.5, 88), (53, 84), (54.5, 84), (56.5, 80), (58, 80), (61, 76)): c.line_to(x, h)
    c.close_path(); c.fill_preserve(); rgb('#2c2117'); c.set_line_width(1.2); c.stroke()
    return s
if __name__ == '__main__':
    pub = QUI.parent / 'frontend/public'
    for n in (180, 192, 512): disegna(n).write_to_png(str(pub / f'icona-{n}.png'))
    d = disegna(256).write_to_png()
    (QUI / 'divina-commedia.ico').write_bytes(struct.pack('<HHH', 0, 1, 1) + struct.pack('<BBBBHHII', 0, 0, 0, 0, 1, 32, len(d), 22) + d)
