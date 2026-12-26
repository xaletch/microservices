from io import BytesIO

import pytest
from PIL import Image, UnidentifiedImageError

from processors.image_processor import to_webp

def test_resizes_to_webp(jpeg):
  result = Image.open(BytesIO(to_webp(jpeg, 640)))
  assert result.format == "WEBP"
  assert result.size == (640, 320)

def test_rejects_not_image():
  with pytest.raises(UnidentifiedImageError):
    to_webp(b"not an image", 640)
