from infra import minio
from pathlib import PurePosixPath
from processors.image_processor import to_webp

AVATARS_BUCKET = "user-avatars"
SIZES = {"thumb": 160, "sm": 320, "md": 640, "lg": 1280}

def process_image(bucket: str, key: str) -> dict[str, str]:
  original = minio.download(bucket, key)
  name = PurePosixPath(key).stem
  keys = {}

  for variant, size in SIZES.items():
    new_key = f"{name}/{variant}.webp"
    minio.upload(AVATARS_BUCKET, new_key, to_webp(original, size), "image/webp")
    keys[variant] = new_key

  return keys
