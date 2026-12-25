import { RmqConsumer } from "@lidproject/common"

export const AUTH_CONSUMER: RmqConsumer = {
  exchange: "auth.events",
  queue: "user-service.account-created",
  prefetchCount: 5,
  retryDelayMs: 30_000
}

export const MEDIA_CONSUMER: RmqConsumer = {
  exchange: "media.events",
  queue: "user-service.media",
  prefetchCount: 2,
  retryDelayMs: 30_000
}
