"""Packs the materials sheet: runs sheet312.js and saves mats312.webp (needs Pillow). Only when a material changes."""
import os, subprocess, tempfile
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); t = os.path.join(tempfile.gettempdir(), 'mats312.raw')
subprocess.check_call(['node', os.path.join(H, 'sheet312.js'), t])
im = Image.frombytes('L', (3584, 1792), open(t, 'rb').read()); im.save(os.path.join(H, 'mats312.webp'), quality=82, method=6); print(os.path.getsize(os.path.join(H, 'mats312.webp')))
