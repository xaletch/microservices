import { OnModuleInit } from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import { lastValueFrom, type Observable } from "rxjs";

type GrpcMethod = (req: never) => Observable<unknown>;
type Req<F> = F extends (req: infer P, ...rest: never[]) => unknown ? P : never;
type Res<F> = F extends (...args: never[]) => Observable<infer R> ? R : never;

export abstract class AbstractGrpcClient<T extends { [K in keyof T]: GrpcMethod }> implements OnModuleInit {
  protected constructor(
    private readonly client: ClientGrpc,
    private readonly serviceName: string,
  ) {}
  
  protected service!: T;

  onModuleInit() {
    this.service = this.client.getService<T>(this.serviceName);
  }

	call<K extends keyof T>(method: K, payload: Req<T[K]>): Promise<Res<T[K]>> {
    const fn = this.service[method] as unknown as (req: Req<T[K]>) => Observable<Res<T[K]>>;
    return lastValueFrom(fn(payload));
  }
}
