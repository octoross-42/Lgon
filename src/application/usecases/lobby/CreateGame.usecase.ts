import { makeLgonId, type LgonId } from "types/LgonId.js";
import { LgonUser } from "core/game/entities/LgonUser/LgonUser.js";

import { LobbyFlow } from "application/messaging/flows/Lobby/LobbyFlow.js";
import { Usecase } from "application/context/modules/UsecasesRegistry.js";

import type { Logger } from "infra/Logger.js";

import type { UserStore } from "application/context/modules/UserStore.js";
import type { GameStore } from "application/context/modules/GameStore.js";
import type { FlowRunner } from "application/messaging/model/FlowRunner.js";
import type { MessagingSource, MessagingRequest } from "application/ports/MessagingDirective.js";
import { SwitchGameFlow } from "application/messaging/flows/Lobby/SwitchGameFlow.js";
import { CannotLeaveScript } from "application/messaging/flows/Notify/scripts/cannot_leave.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";
import { getKey } from "application/messaging/model/FlowInstance.js";
import { setPosition } from "discord.js";

export class CreateGameUsecase implements Usecase
{
	constructor(private readonly gameStore: GameStore,
				private readonly userStore: UserStore,
				private readonly flowRunner: FlowRunner,
				private readonly logger: Logger
	) {}


	async run<A extends AdapterKind>(authorId: LgonId<"user">, authorName: string, source: MessagingSource<A>): Promise<MessagingRequest<A>[]>
	{

		let gameId: LgonId<"game"> | null = null;

		let user: LgonUser = this.userStore.getOrCreate(authorId, authorName);

		const res = this.gameStore.new(user);
		
		switch ( res.status )
		{
			case "SUCCESS":
			{
				return ( [{
					msg: {
						kind: "flow",
						flow: LobbyFlow,
						stepMode: user.preferences.stepMode,
						data: { gameId: res.game.meta.id, gameStore: this.gameStore, logger: this.logger, key: getKey(res.game.meta.id) }
					},
					intention: "reply",
					source: source
				}] );

			}
			case "CANNOT_LEAVE":
			{
				return ( [{
					msg: {
						kind: "simple",
						script: CannotLeaveScript,
					},
					intention: "error",
					source: source
				}] );
			}
			case "SWITCH":
			{
				return ( [{
					msg: {
						kind: "flow",
						flow: SwitchGameFlow,
						stepMode: user.preferences.stepMode,
						data: { userId: user.id, userStore: this.userStore, gameStore: this.gameStore, logger: this.logger, key: getKey(makeLgonId("game", "nogame"), user.id) }
					},
					intention: "personal-reply",
					source: source
				}] );
			}
		}
		
		return ([]);
	}
}
