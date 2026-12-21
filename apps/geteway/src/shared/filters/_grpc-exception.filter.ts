import {
	ArgumentsHost,
	Catch,
	Logger,
	type ExceptionFilter
} from "@nestjs/common";
import { Response } from "express";
import { toErrorResponse } from "../utils";

@Catch()
export class GrpcExceptionFilter implements ExceptionFilter {
	private readonly logger = new Logger(GrpcExceptionFilter.name);

	catch(except: unknown, host: ArgumentsHost) {
    const res = toErrorResponse(except);

    if (res.status >= 500) {
      this.logger.error("err", except instanceof Error ? except.stack : except);
    }

    host.switchToHttp().getResponse<Response>().status(res.status).json(res);
	}
}
