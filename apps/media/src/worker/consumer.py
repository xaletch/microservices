import asyncio
import json
import logging

from aio_pika.abc import AbstractChannel, AbstractIncomingMessage

from config import settings
from infra.rabbit import publish
from schemas import MediaUploaded
from services.image_service import AVATARS_BUCKET, process_image

log = logging.getLogger(__name__)

async def handle(message: AbstractIncomingMessage, channel: AbstractChannel) -> None:
  log.info(
    "Received message from queue. Routing key: %s, body: %s",
    message.routing_key,
    message.body.decode("utf-8")
  )

  try:
    body = json.loads(message.body)
    event = MediaUploaded.model_validate(body.get("data", body))
    keys = await asyncio.to_thread(process_image, event.bucket, event.key)
    result = {"userId": event.user_id, "bucket": AVATARS_BUCKET, "keys": keys}
    await publish(channel, settings.rmq_result_queue, result)
    await message.ack()
  except Exception:
    log.exception("Failed to process RabbitMQ message")
    await message.reject(requeue=False)
