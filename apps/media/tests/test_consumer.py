import asyncio
import json
from unittest.mock import AsyncMock, Mock

from worker import consumer

BODY = {
  "pattern": "media.uploaded",
  "data": {"userId": "1", "avatarId": "abc", "bucket": "avatar-uploads", "key": "abc.png"},
}

def make_message(body: dict) -> AsyncMock:
  return AsyncMock(body=json.dumps(body).encode(), routing_key="media.uploaded", headers={})

def test_publishes_result_and_acks(monkeypatch):
  publish = AsyncMock()
  process_image = Mock(return_value=None)
  monkeypatch.setattr(consumer, "publish", publish)
  monkeypatch.setattr(consumer, "process_image", process_image)
  message = make_message(BODY)

  asyncio.run(consumer.handle(message, Mock()))

  process_image.assert_called_once_with("avatar-uploads", "abc.png", "abc")
  assert publish.await_args.args[2] == {"user_id": "1", "avatar_id": "abc", "original_key": "abc.png"}
  message.ack.assert_awaited_once()

def test_invalid_message_goes_to_dlq(monkeypatch):
  forward = AsyncMock()
  monkeypatch.setattr(consumer, "forward", forward)
  message = make_message({"data": {"userId": "1"}})

  asyncio.run(consumer.handle(message, Mock()))

  assert forward.await_args.args[2:] == ("media.process.dlq", 0)
  message.ack.assert_awaited_once()

def test_temporary_error_goes_to_retry(monkeypatch):
  forward = AsyncMock()
  monkeypatch.setattr(consumer, "forward", forward)
  monkeypatch.setattr(consumer, "process_image", Mock(side_effect=ConnectionError))
  message = make_message(BODY)

  asyncio.run(consumer.handle(message, Mock()))

  assert forward.await_args.args[2:] == (consumer.RETRY_QUEUE, 1)
  message.ack.assert_awaited_once()
