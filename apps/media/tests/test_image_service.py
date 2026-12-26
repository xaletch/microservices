from config import settings
from infra import storage
from services.image_service import process_image

def test_uploads_all_variants(monkeypatch, jpeg):
  uploaded = []
  monkeypatch.setattr(storage, "download", lambda bucket, key: jpeg)
  monkeypatch.setattr(storage, "upload", lambda bucket, key, *_: uploaded.append((bucket, key)))

  process_image("avatar-uploads", "abc.png", "abc")

  assert uploaded == [
    (settings.avatars_bucket, f"abc/{variant}.webp")
    for variant in ("thumb", "sm", "md", "lg")
  ]
