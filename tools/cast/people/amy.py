"""Amy of Amy's Willy Chilli: long pink hair and a fringe under a pale band, cream tee, red chilli apron, jeans, brown boots."""
from clothes import *
from hair import *
def chilli(n=256):
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.ellipse((14, 14, n - 14, n - 14), fill='#f6efe0'); d.ellipse((24, 24, n - 24, n - 24), outline='#7a0a10', width=5)
    P = curve([(176, 84, 0), (178, 128, 0), (146, 172, 0), (92, 190, 0), (62, 182, 0)], 40); R = np.interp(np.linspace(0, 1, 40), [0, .25, .7, 1], [21, 24, 14, 1.5])
    for q, r in zip(P, R): d.ellipse((q[0] - r, q[1] - r, q[0] + r, q[1] + r), fill='#d81420')
    for q, r in zip(P[4:26], R[4:26]): d.ellipse((q[0] - r * .55, q[1] - r * .6, q[0] - r * .1, q[1] - r * .1), fill='#ff7a6a')
    d.line([(176, 78), (170, 52), (150, 44)], fill='#2f7a2a', width=13); d.ellipse((156, 66, 198, 90), fill='#2f7a2a'); return im
def make():
    h = Human('amy', fem=1, skin='#f2c4a6', hs=1.7); h.face(eye=(.100, .285, .072), op=(30, 24), lash=.75, iris='#3a7a5a', lips=(1.15, 1.2), lipc='#c4303a', nose=(.85, .80, .5), nosew=.78, jaw=.86, chin=.85, w=.98, smile=.9); h.brows('#a8386a', w=.62, arch=.9, ang=-.5, y=.012)
    p = long_hair(h, '#f0609a', L=.50, part_x=0., locks=12); fringe(h, p, '#f0609a', n=7, a=50, low=.43); top(h, '#efe6d2', sleeve=.36); h.arms(frm=.34); h.hands(nails='#c4121c'); trousers(h, '#3a5a8c'); apron(h, '#c4121c', logo=chilli()); shoes(h, '#5a3420', '#2a1a12', 'boot', lace='#d8c8a0'); return h
