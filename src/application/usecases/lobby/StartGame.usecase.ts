import type { LgonId } from "types/LgonId.js";
import type { LgonUser } from "core/game/entities/LgonUser/LgonUser.js";
import type { Game } from "core/game/entities/Game/Game.js";
import { Usecase } from "application/context/modules/UsecasesRegistry.js";
import type { UserStore } from "application/context/modules/UserStore.js";
import type { Logger } from "infra/Logger.js";
import type { GameStore } from "application/context/modules/GameStore.js";
import type { FlowRunner } from "application/messaging/model/FlowRunner.js";
import type { MessagingRequest, MessagingSource } from "application/ports/MessagingDirective.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";

export class StartGameUsecase implements Usecase
{
	constructor(private readonly gameStore: GameStore,
				private readonly userStore: UserStore,
				private readonly flowRunner: FlowRunner,
				private readonly logger: Logger
	) {}

	
	async run<A extends AdapterKind>(authorId: LgonId<"user">, authorName: string, source: MessagingSource<A>): Promise<MessagingRequest<A>[]>
	{
		return ([]);
	}
}
