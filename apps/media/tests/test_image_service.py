from infra import minio
from services.image_service import process_image

def test_uploads_all_variants(monkeypatch, jpeg):
  uploaded = []
  monkeypatch.setattr(minio, "download", lambda bucket, key: jpeg)
  monkeypatch.setattr(minio, "upload", lambda bucket, key, *_: uploaded.append((bucket, key)))

  keys = process_image("uploads", "abc.png")

  assert keys == {v: f"abc/{v}.webp" for v in ("thumb", "sm", "md", "lg")}
  assert uploaded == [("user-avatars", key) for key in keys.values()]