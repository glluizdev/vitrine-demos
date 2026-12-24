# Gera as imagens de compartilhamento (arte própria). Uso: python3 scripts/og.py (requer Pillow)
from PIL import Image, ImageDraw, ImageFont
for slug, nome, bg, fg in [('inicio','Vitrine de demonstrações','#222222','#ffffff'),('barbearia','Barbearia Navalha Norte','#17243a','#ffc43d'),
    ('odontologia','Clínica Sorriso Claro','#00677f','#ffffff'),('fisioterapia','Espaço Movimento','#3d5a2a','#ffffff'),('salao','Ateliê Lume','#3b1232','#ff9ec4')]:
    im = Image.new('RGB', (1200, 630), bg); d = ImageDraw.Draw(im)
    d.ellipse((900, -150, 1350, 300), outline=fg, width=30)
    d.text((80, 270), nome, fill=fg, font=ImageFont.truetype('DejaVuSans-Bold.ttf', 62))
    d.text((80, 370), 'Demonstração: negócio fictício', fill=fg, font=ImageFont.truetype('DejaVuSans.ttf', 32))
    im.save(f'public/og/{slug}.png')
