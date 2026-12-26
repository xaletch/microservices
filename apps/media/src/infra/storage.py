import boto3
from botocore.config import Config

from config import settings

client = boto3.client(
  "s3",
  endpoint_url=settings.s3_endpoint,
  region_name=settings.s3_region,
  aws_access_key_id=settings.s3_access_key,
  aws_secret_access_key=settings.s3_secret_key,
  config=Config(
    s3={"addressing_style": "path" if settings.s3_force_path_style else "virtual"},
    request_checksum_calculation="when_required",
    response_checksum_validation="when_required",
  ),
)


def download(bucket: str, key: str) -> bytes:
  return client.get_object(Bucket=bucket, Key=key)["Body"].read()


def upload(bucket: str, key: str, data: bytes, content_type: str) -> None:
  client.put_object(Bucket=bucket, Key=key, Body=data, ContentType=content_type)
