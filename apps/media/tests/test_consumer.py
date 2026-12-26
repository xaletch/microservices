import asyncio
import json
from unittest.mock import AsyncMock, Mock

from worker import consumer

BODY = {"pattern": "media.uploaded", "data": {"userId": "1", "bucket": "uploads", "key": "abc.png"}}

def make_message(body: dict) -> AsyncMock:
  return AsyncMock(body=json.dumps(body).encode(), routing_key="media.uploaded", headers={})

def test_publishes_result_and_acks(monkeypatch):
  publish = AsyncMock()
  monkeypatch.setattr(consumer, "publish", publish)
  monkeypatch.setattr(consumer, "process_image", Mock(return_value={"lg": "abc/lg.webp"}))
  message = make_message(BODY)

  asyncio.run(consumer.handle(message, Mock()))

  result = publish.await_args.args[2]
  assert result == {"userId": "1", "bucket": "user-avatars", "keys": {"lg": "abc/lg.webp"}}
  message.ack.assert_awaited_once()

def test_invalid_message_goes_to_dlq(monkeypatch):
  forward = AsyncMock()
  monkeypatch.setattr(consumer, "forward", forward)
  message = make_message({"data": {"userId": "1"}})

  asyncio.run(consumer.handle(message, Mock()))

  assert forward.await_args.args[2:] == ("media.process.dlq", 0)
  message.ack.assert_awaited_once()
