import type { FlowRunner } from "application/messaging/model/FlowRunner.js";
import { SelectHandler } from "application/messaging/model/InteractionHandler.js";
import type { SelectView, View } from "application/messaging/model/View.js";
import type { ViewStore } from "application/messaging/model/ViewStore.js"
import type { Logger } from "infra/Logger.js";
import type { LgonId } from "types/LgonId.js";
import { type InteractionCode, INTERACTION_CODES } from "application/errors/InteractionError.js";
import type { MessagingSource } from "application/ports/MessagingDirective.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";

export class BasicSelectHandler extends SelectHandler
{
	constructor(viewStore: ViewStore,
				flowRunner: FlowRunner,
				logger: Logger) { super("update", viewStore, flowRunner, logger); }
	
	async run(viewId: LgonId<"view">, localId: string, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>, selected: string[]): Promise<InteractionCode>
	{
		const view: View | undefined = this.viewStore.get(viewId);
		if ( !view )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: `In basic select handler triggered by '${authorId}', view '${viewId}' of "${localId}" was not found` } } );
			return (INTERACTION_CODES.DISCORD_COMPONENT_DESIGN_ERROR);
		}

		const select_interaction: SelectView | undefined = view.interactions.flat().find(interaction => ( (interaction.kind === "select") && (interaction.actionName === "basic_select") && ((interaction as SelectView).localId === localId) )) as SelectView | undefined;
		if ( !select_interaction )
		{
			this.logger.event( { code: "DESIGN_ERROR", data: { error: `In basic select handler triggered by ${authorId}, select interaction "${localId}" was not found in the view` } } );
			return (INTERACTION_CODES.DISCORD_COMPONENT_DESIGN_ERROR);
		}

		select_interaction.selected = selected;
		return (INTERACTION_CODES.OK);
	}
}

