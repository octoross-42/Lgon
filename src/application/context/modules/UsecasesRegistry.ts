import type { MessagingRequest, MessagingSource } from "application/ports/MessagingDirective.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";
import type { Logger } from "infra/Logger.js";
import type { LgonId } from "types/LgonId.js";

export interface Usecase
{
	run<A extends AdapterKind>(authorId: LgonId<"user">, authorName: string, source: MessagingSource<A>, ...args: any): Promise<MessagingRequest<A>[]> | MessagingRequest<A>[];
}

export class UsecasesRegistry
{
	constructor(private readonly usecases: Record<string, Usecase>,
				private readonly logger: Logger){}

	run<A extends AdapterKind>(usecaseName: string, authorId: LgonId<"user">, authorName: string, source: MessagingSource<A>, ...args: any): Promise<MessagingRequest<A>[]> | MessagingRequest<A>[]
	{
		this.logger.event( { code: "USECASE", data: { userId: authorId ,command: usecaseName } } );
		return (this.usecases[usecaseName].run(authorId, authorName, source, ...args));
	}
}
