import json

import aio_pika
from aio_pika.abc import AbstractChannel


async def publish(channel: AbstractChannel, queue: str, data: dict) -> None:
  body = json.dumps({"pattern": queue, "data": data}).encode()
  message = aio_pika.Message(body, delivery_mode=aio_pika.DeliveryMode.PERSISTENT)
  await channel.default_exchange.publish(message, routing_key=queue)
