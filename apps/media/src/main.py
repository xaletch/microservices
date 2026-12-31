import asyncio
import logging
from functools import partial

import aio_pika

from config import settings
from worker.consumer import handle
from infra.rabbit import declare_retry_queues
from prometheus_client import start_http_server

async def main() -> None:
  logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
  )
  start_http_server(9100)
  connection = await aio_pika.connect_robust(settings.rmq_url)
  async with connection:
    channel = await connection.channel(on_return_raises=True)
    await channel.set_qos(prefetch_count=2)
    exchange = await channel.declare_exchange("media.process", aio_pika.ExchangeType.TOPIC, durable=True)
    queue = await channel.declare_queue(settings.rmq_queue, durable=True)
    await queue.bind(exchange, routing_key="media.uploaded")
    # await channel.declare_queue(settings.rmq_result_queue, durable=True)
    await declare_retry_queues(channel)
    await queue.consume(partial(handle, channel=channel))
    logging.info("Successfully connected to RMQ broker")
    logging.info("Consuming messages from queue: %s", settings.rmq_queue)

    await asyncio.Future()

if __name__ == "__main__":
  try:
    asyncio.run(main())
  except KeyboardInterrupt:
    logging.info("SERVER STOPPED")
