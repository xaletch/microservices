import asyncio
import json
import logging

from aio_pika.abc import AbstractChannel, AbstractIncomingMessage
from PIL import UnidentifiedImageError

from config import settings
from infra.rabbit import DEAD_QUEUE, RETRY_QUEUE, forward, publish
from schemas import MediaUploaded
from services.image_service import process_image
log = logging.getLogger(__name__)

MAX_RETRIES = 5

async def handle(message: AbstractIncomingMessage, channel: AbstractChannel) -> None:
  log.info(
    "Received message from queue. Routing key: %s, body: %s",
    message.routing_key,
    message.body.decode()
  )
  retries = int(message.headers.get("x-retries", 0))

  try:
    body = json.loads(message.body)
    event = MediaUploaded.model_validate(body.get("data", body))

    await asyncio.to_thread(process_image, event.bucket, event.key, event.avatar_id)

    result = {
      "user_id": event.user_id,
      "avatar_id": event.avatar_id,
      "original_key": event.key,
    }

    await publish(channel, settings.rmq_result_queue, result)
  except (ValueError, UnidentifiedImageError):
    log.exception("Bad message, sending to DLQ")
    await forward(channel, message, DEAD_QUEUE, retries)
  except Exception:
    if retries < MAX_RETRIES:
      log.exception("Failed, retry %d of %d", retries + 1, MAX_RETRIES)
      await forward(channel, message, RETRY_QUEUE, retries + 1)
    else:
      log.exception("Retries exhausted, sending to DLQ")
      await forward(channel, message, DEAD_QUEUE, retries)

  await message.ack()
