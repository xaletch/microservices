import time
from contextlib import contextmanager
from prometheus_client import Counter, Histogram, start_http_server

CONSUME = Histogram(
  "rmq_consume_duration_seconds", "Consumed RMQ messages",
  ["pattern", "result"], buckets=(0.1, 0.5, 1, 2, 5, 10, 30, 60),
)
PUBLISHED = Counter("rmq_published", "Published RMQ messages", ["pattern", "result"])

@contextmanager
def track(pattern):
  start, result = time.perf_counter(), "ok"
  try:
    yield
  except Exception:
    result = "error"
    raise
  finally:
    CONSUME.labels(pattern, result).observe(time.perf_counter() - start)
