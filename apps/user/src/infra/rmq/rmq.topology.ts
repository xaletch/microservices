import amqp from "amqplib";

export async function setupRetryQueues(url: string, queue: string) {
	const conn = await amqp.connect(url);
	const ch = await conn.createChannel();

	try {
		await ch.assertExchange(`${queue}.dlx`, "direct", {
			durable: true
		});

		await ch.assertQueue(`${queue}.retry`, {
			durable: true,
			arguments: {
				"x-message-ttl": 10_000,
				"x-dead-letter-exchange": "",
				"x-dead-letter-routing-key": queue
			}
		});

		await ch.bindQueue(`${queue}.retry`, `${queue}.dlx`, "retry");

		await ch.assertQueue(`${queue}.dlq`, {
			durable: true
		});
	} finally {
		await ch.close();
		await conn.close();
	}
}
