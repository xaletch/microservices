import amqp from "amqplib";
import { RETRY_DELAY_MS } from "./constants";

export async function setupRetryQueues(url: string, queue: string) {
	const conn = await amqp.connect(url);

	try {
		const ch = await conn.createChannel();

		await ch.assertQueue(`${queue}.retry`, {
			durable: true,
			arguments: {
				"x-message-ttl": RETRY_DELAY_MS,
				"x-dead-letter-exchange": "",
				"x-dead-letter-routing-key": queue
			}
		});
		await ch.assertQueue(`${queue}.dlq`, { durable: true });
	} finally {
		await conn.close();
	}
}
