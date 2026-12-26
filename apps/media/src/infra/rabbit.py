import json

import aio_pika
from aio_pika.abc import AbstractChannel, AbstractIncomingMessage

from config import settings

RETRY_QUEUE = f"{settings.rmq_queue}.retry"
DEAD_QUEUE = f"{settings.rmq_queue}.dlq"
RETRY_DELAY_MS = 30_000

async def declare_retry_queues(channel: AbstractChannel) -> None:
  await channel.declare_queue(
    RETRY_QUEUE,
    durable=True,
    arguments={
      "x-message-ttl": RETRY_DELAY_MS,
      "x-dead-letter-exchange": "",
      "x-dead-letter-routing-key": settings.rmq_queue,
    },
  )
  await channel.declare_queue(DEAD_QUEUE, durable=True)

async def forward(
  channel: AbstractChannel, message: AbstractIncomingMessage, queue: str, retries: int
) -> None:
  copy = aio_pika.Message(
    message.body,
    headers={"x-retries": retries},
    delivery_mode=aio_pika.DeliveryMode.PERSISTENT,
  )
  await channel.default_exchange.publish(copy, routing_key=queue)

async def publish(channel: AbstractChannel, event: str, data: dict) -> None:
  exchange = await channel.declare_exchange(
    "media.events", aio_pika.ExchangeType.TOPIC, durable=True
  )
  body = json.dumps({"pattern": event, "data": data}).encode()
  message = aio_pika.Message(body, delivery_mode=aio_pika.DeliveryMode.PERSISTENT)
  await exchange.publish(message, routing_key=event)
