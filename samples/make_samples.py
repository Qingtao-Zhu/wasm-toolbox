"""生成 v1 验收样例：PNG/JPG/WebP 图片 + CSV。
图片用 Pillow 直接绘制，不依赖系统 ffmpeg。
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent

# 1) 图片样例：同一张图的三种格式，带明显色块和文字区域便于肉眼确认转换/压缩结果。
img = Image.new("RGB", (640, 360), (16, 32, 64))
d = ImageDraw.Draw(img)
for i in range(8):
    d.rectangle((20 + i * 75, 40, 80 + i * 75, 180), fill=(30 + i * 25, 200 - i * 15, 120 + i * 10))
d.ellipse((220, 200, 420, 330), outline=(255, 215, 0), width=8)
d.text((250, 250), "WASM TOOLBOX", fill=(255, 255, 255))
img.save(ROOT / "sample.png")
img.save(ROOT / "sample.jpg", quality=92)
img.save(ROOT / "sample.webp", quality=90)

# 2) CSV 样例：含引号、逗号、中文，用于 SQLite 导入验证。
csv_text = (
    "id,name,score,note\n"
    "1,Alice,95.5,\"hello, world\"\n"
    "2,Bob,82,\"中文, 测试\"\n"
    "3,Charlie,71.5,\"say \"\"hi\"\"\"\n"
)
(ROOT / "students.csv").write_text(csv_text, encoding="utf-8")

print("generated:", ", ".join(str(p.name) for p in sorted(ROOT.iterdir()) if p.is_file()))
