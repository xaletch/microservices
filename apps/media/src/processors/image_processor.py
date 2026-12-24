from io import BytesIO

from PIL import Image, ImageOps

def to_webp(data: bytes, size: int) -> bytes:
  with Image.open(BytesIO(data)) as source:
    image = ImageOps.exif_transpose(source)
    image.thumbnail((size, size))
    output = BytesIO()
    image.save(output, "WEBP", quality=82)
    return output.getvalue()
