import os
from io import BytesIO

import pytest
from PIL import Image

os.environ.update(
  RMQ_URL="amqp://test",
  MINIO_ENDPOINT="localhost",
  MINIO_USER="test",
  MINIO_PASSWORD="test-password",
)

@pytest.fixture
def jpeg() -> bytes:
  buffer = BytesIO()
  Image.new("RGB", (2000, 1000), "red").save(buffer, "JPEG")
  return buffer.getvalue()
