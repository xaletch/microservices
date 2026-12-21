import { Metadata, ServiceError } from "@grpc/grpc-js";
import { HttpException } from "@nestjs/common";
import { GrpcHttpStatusCode } from "@lidproject/common";

type ErrorResponse = { status: number; message: string | string[]; detail?: string; meta?: unknown };
type ErrorExtra = Pick<ErrorResponse, "detail" | "meta">;

const INTERNAL: ErrorResponse = { status: 500, message: "Internal Server Error" };

const isGrpcError = (error: unknown): error is ServiceError =>
  error instanceof Error && "code" in error && "details" in error;

const parseExtra = (metadata?: Metadata): ErrorExtra => {
  const raw = metadata?.get("error-bin")[0];
  return raw ? (JSON.parse(raw.toString()) as ErrorExtra) : {};
}

const fromGrpc = ({ code, details, metadata }: ServiceError): ErrorResponse => {
  const status = GrpcHttpStatusCode[code] ?? 500;
  if (status >= 500) return { ...INTERNAL, status };

  return { ...parseExtra(metadata), status, message: details };
}

const fromHttp = (error: HttpException): ErrorResponse => {
  const status = error.getStatus();
  const body = error.getResponse();

  return typeof body === "string"
    ? { status, message: body }
    : { message: error.message, ...body, status };
}

export const toErrorResponse = (error: unknown): ErrorResponse => {
  if (error instanceof HttpException) return fromHttp(error);
  if (isGrpcError(error)) return fromGrpc(error);
  return INTERNAL;
}
