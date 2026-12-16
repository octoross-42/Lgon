import type { LgonId } from "types/LgonId.js";
import type { ViewStore } from "./ViewStore.js";
import type { Logger } from "infra/Logger.js";
import type { FlowRunner } from "./FlowRunner.js";
import { InteractionCode } from "application/errors/InteractionError.js";
import type { MessagingSource } from "application/ports/MessagingDirective.js";
import type { AdapterKind } from "application/ports/MessagingPort.js";
import type { GameFlowData } from "./FlowInstance.js";
import type { SelectBuild } from "./FlowDefinition.js";
import { ChooseRoleOptions } from "../flows/Lobby/interactions/choose_role.js";

export type SelectName = "choose_role"
						| "choose_role_count";

type FlowDataMap =
{
	"choose_role"		:	GameFlowData;
	"choose_role_count"			:	GameFlowData;
};

export type SelectRequest = { [K in keyof FlowDataMap]: { name: K; data: FlowDataMap[K] }; } [keyof FlowDataMap];

export function getSelectMaker(request: SelectRequest): () => SelectBuild
{
	switch (request.name)
	{
		case ("choose_role"):
			return () => ChooseRoleOptions(request.data);
		default:
			return () => { return { placeholder: "", minValues: 0, maxValues: 0, options: [], enabled: false } };
	}
}


export abstract class InteractionHandler
{
	constructor(public readonly deferKind: "update" | "reply",
			public readonly kind: "button" | "select",
			protected readonly viewStore: ViewStore,
			protected readonly flowRunner: FlowRunner,
			protected readonly logger: Logger) {}
	
	abstract run(...args: any): Promise<InteractionCode> | InteractionCode;
}

export abstract class ButtonHandler extends InteractionHandler
{
	constructor(deferKind: "update" | "reply", viewStore: ViewStore, flowRunner: FlowRunner, logger: Logger) { super(deferKind, "button", viewStore, flowRunner ,logger); }

	abstract run(viewId: LgonId<"view">, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>): Promise<InteractionCode> | InteractionCode;
}

export abstract class SelectHandler extends InteractionHandler
{
	constructor(deferKind: "update" | "reply", viewStore: ViewStore, flowRunner: FlowRunner, logger: Logger) { super(deferKind, "select", viewStore, flowRunner, logger); }

	abstract run(viewId: LgonId<"view">, localId: string, keys: string[], authorId: LgonId<"user">, source: MessagingSource<AdapterKind>, selected: string[]): Promise<InteractionCode> | InteractionCode;
}
