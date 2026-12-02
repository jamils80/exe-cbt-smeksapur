import io
import requests
from PIL import Image, ImageDraw

# 1. Buat kanvas 256x256 latar biru Exam Online (#1E3A8A)
size = 256
img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Kotak dasar membulat biru tua
draw.rounded_rectangle([12, 12, 244, 244], radius=44, fill="#1E3A8A")

# Bingkai luar monitor putih
draw.rounded_rectangle([42, 52, 214, 174], radius=14, fill="#FFFFFF")

# Layar dalam monitor biru muda (#EFF6FF)
draw.rounded_rectangle([54, 64, 202, 160], radius=6, fill="#EFF6FF")

# Leher penyangga & kaki dudukan monitor
draw.rectangle([112, 174, 144, 196], fill="#CBD5E1")
draw.rounded_rectangle([84, 196, 172, 208], radius=4, fill="#FFFFFF")

# 2. Unduh Logo SMKN 1 Purwoasri dari Google Drive & tempel di tengah layar
url = "https://drive.google.com/uc?export=download&id=1KZZymSyz_c9hLLoV2Rcx5_VrabMre6Db"
resp = requests.get(url, timeout=30)
logo = Image.open(io.BytesIO(resp.content)).convert("RGBA")
logo = logo.resize((72, 72), Image.Resampling.LANCZOS)
img.paste(logo, (92, 76), logo)

# 3. Simpan sebagai file ikon Windows (.ico) multi-ukuran
img.save("icon.ico", format="ICO", sizes=[(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)])
print("icon.ico berhasil dibuat!")
