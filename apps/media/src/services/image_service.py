from infra import storage
from pathlib import PurePosixPath
from processors.image_processor import to_webp
from config import settings

SIZES = {"thumb": 160, "sm": 320, "md": 640, "lg": 1280}

def process_image(bucket: str, key: str, avatar_id: str) -> None:
  original = storage.download(bucket, key)

  for variant, size in SIZES.items():
    storage.upload(
      settings.avatars_bucket,
      f"{avatar_id}/{variant}.webp",
      to_webp(original, size),
      "image/webp",
    )
