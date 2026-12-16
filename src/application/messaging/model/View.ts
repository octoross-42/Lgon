import type { LgonId } from "types/LgonId.js";
import type { SelectBuild, ButtonDefinition } from "./FlowDefinition.js";
import type { Script } from "./Script.js";
import type { SelectActionName } from "../loadInteractions.js";

// export type ButtonView = ButtonDefinition donc useless
// {
// 	kind: "button",
// 	build: ButtonBuild,
// 	id: ButtonActionName
// }
export type SelectView =
{
	kind: "select",
	build: () => SelectBuild,
	actionName: SelectActionName,
	localId: string,
	selected: string[]
}

export type InteractionView = SelectView | ButtonDefinition;


export type View =
{
	id: LgonId<"view">,
	script: () => Script,
	interactions: InteractionView[][],
	otherModes: string[],
	currentMode: string,
	step: number,
	key: string						// ensemble de LgonId -> gameId / gameId:userId / ...
	// pour le moment pas de multipaging pour gerer les limites de caracteres -> TODO
}

