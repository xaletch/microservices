import { Prisma } from "@/infra/prisma/generated/client";
import { Events } from "../events";

export const emitEvent = <T extends keyof Events>(
	t: Prisma.TransactionClient,
	type: T,
	payload: Events[T]
) => t.outbox.create({ data: { type, payload } });
