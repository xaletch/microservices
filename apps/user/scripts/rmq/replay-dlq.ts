import amqp from "amqplib";

async function main() {
  const queue = "user-service.account-created";
  const conn = await amqp.connect(process.env.RABBITMQ_URL!);

	try {
		const ch = await conn.createChannel();
		let moved = 0;
		let msg;

		while ((msg = await ch.get(`${queue}.dlq`))) {
			ch.sendToQueue(queue, msg.content, { persistent: true });
			ch.ack(msg);
			moved++;
		}

		console.log(`moved ${moved} message(s)`);
	} finally {
		await conn.close();
	}
}

main();
