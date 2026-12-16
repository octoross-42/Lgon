import type { GameStore } from "application/context/modules/GameStore.js";
import type { FlowRunner } from "application/messaging/model/FlowRunner.js";
import { ButtonHandler } from "application/messaging/model/InteractionHandler.js";
import type { View, SelectView } from "application/messaging/model/View.js";
import type { ViewStore } from "application/messaging/model/ViewStore.js";
import type { Game } from "core/game/entities/Game/Game.js";
import type { Logger } from "infra/Logger.js";
import { type LgonId, makeLgonId, makeLgonIdFrom } from "types/LgonId.js";
import type { MessagingSource } from "application/ports/MessagingDirective.js";

import { InteractionCode, INTERACTION_CODES } from "application/errors/InteractionError.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";

// ADD_ROLE KEY: /GAMEID

export class AddRoleHandler extends ButtonHandler
{
	constructor(private readonly gameStore: GameStore,
				viewStore: ViewStore,
				flowRunner: FlowRunner,
				logger: Logger) { super("update", viewStore, flowRunner, logger); }
	
	async run(viewId: LgonId<"view">, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>): Promise<InteractionCode>
	{
		const view: View | undefined = this.viewStore.get(viewId);
		let	code: InteractionCode = INTERACTION_CODES.OK;

		if ( !view )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: `In add_role handler triggered by ${authorId}, view "${viewId}" was not found` } } );
			return (INTERACTION_CODES.VIEW_NOT_FOUND);
		}

		if (keys.length < 1)
			return (INTERACTION_CODES.KEY_MISSING);

		const gameId: LgonId<"game"> = keys[0] as LgonId<"game">;
		
		const game: Game | undefined = this.gameStore.get(gameId);
		if ( !game )
		{
			this.logger.event( { code: "NOT_FOUND", data: { what: "game", whatId: `${gameId}`, ctx: `add_role handler triggered by ${authorId}` } } );
			return (INTERACTION_CODES.GAME_NOT_FOUND);
		}

		const select_roles: SelectView | undefined = view.interactions.flat().find(interaction => ((interaction as SelectView).localId === "choose_role") && (interaction.kind === "select")) as SelectView | undefined;
		if ( select_roles === undefined )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: `In add_role handler triggered by ${authorId}, select interaction "select role" needed to add role was not found in the view` } } );
			return (INTERACTION_CODES.DISCORD_COMPONENT_NOT_FOUND);
		}
		else if ( !select_roles )
		{
			return (INTERACTION_CODES.NO_ROLE_SELECTED);
		}
		
		let count: number = 1;
		const select_count: SelectView | undefined = view.interactions.flat().find(interaction => ((interaction as SelectView).localId === "role_count") && (interaction.kind === "select")) as SelectView | undefined;
		if ( !select_count )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: `In add_role handler triggered by ${authorId}, select interaction "select role count" needed to add role was not found in the view` } } );	
			code = INTERACTION_CODES.DISCORD_COMPONENT_DESIGN_ERROR;
		}

		else if ( select_count.selected.length > 1 )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: "Select number component has multiple selections" } } );
			return (INTERACTION_CODES.DISCORD_COMPONENT_DESIGN_ERROR);
		}

		else if ( select_count.selected.length === 1 )
		{
			count = Number(select_count.selected[0]);
			if (Number.isNaN(count) || (count < 1))
			{
				count = 1;

				this.logger.event( { code: "DESIGN_ERROR", data: { error: "Number selected is nan or < 1" } } );
				code = INTERACTION_CODES.DISCORD_COMPONENT_DESIGN_ERROR;
			}
		}

		// this.logger.event( { code: "" } );
		if ( !game.add_roles(select_roles.selected as LgonId<"role">[], count) )
			return (INTERACTION_CODES.ROLE_NOT_FOUND);

		this.flowRunner.run(
			[{
				msg: { kind: "view", viewId: viewId },
				source: source,
				intention: "auto-update",
				propagateIds: new Set([ makeLgonId("property", game.meta.id) ])
			}],

		);
	
		return (INTERACTION_CODES.OK);
	}
}
