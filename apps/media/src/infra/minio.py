from io import BytesIO

from minio import Minio

from config import settings

client = Minio(
  endpoint=f"{settings.minio_endpoint}:{settings.minio_port}",
  access_key=settings.minio_user,
  secret_key=settings.minio_password,
  secure=settings.minio_use_ssl,
)


def download(bucket: str, key: str) -> bytes:
  response = client.get_object(bucket_name=bucket, object_name=key)
  try:
    return response.read()
  finally:
    response.close()
    response.release_conn()


def upload(bucket: str, key: str, data: bytes, content_type: str) -> None:
  client.put_object(
    bucket_name=bucket,
    object_name=key,
    data=BytesIO(data),
    length=len(data),
    content_type=content_type,
  )