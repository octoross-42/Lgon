import type { Logger } from "infra/Logger.js";
import type { ButtonActionName, SelectActionName } from "application/messaging/loadInteractions.js";
import type { ButtonHandler, SelectHandler } from "application/messaging/model/InteractionHandler.js";
import { LgonId } from "types/LgonId.js";
import type { InteractionCode } from "application/errors/InteractionError.js";
import type { MessagingSource } from "application/ports/MessagingDirective.js";
import { AdapterKind } from "application/ports/MessagingPort.js";

export interface Usecase
{
	run(...args: any): Promise<void> | void;
}

export class InteractionRegistry
{
	constructor(private readonly buttons: Record<ButtonActionName, ButtonHandler>,
				private readonly selects: Record<SelectActionName, SelectHandler>,
				private readonly logger: Logger) {}

	has(actionName: string): boolean
	{
		return ( ( actionName in this.buttons ) || ( actionName in this.selects ) );
	}

	async button(actionName: ButtonActionName, viewId: LgonId<"view">, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>): Promise<InteractionCode>
	{
		this.logger.event( { code: "BUTTON", data: { userId: authorId, actionName: actionName } } );
		return (await this.buttons[actionName].run(viewId, keys, authorId, source));
	}

	async select(actionName: SelectActionName, viewId: LgonId<"view">, localId: string, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>, selected: string[]): Promise<InteractionCode>
	{
		this.logger.event( { code: "SELECT", data: { userId: authorId, actionName: actionName, localId: localId } } );
		return (await this.selects[actionName].run(viewId, localId, keys, authorId, source, selected));
	}
}
