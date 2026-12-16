import type { ButtonActionName, SelectActionName } from "../loadInteractions.js";
import type { SelectName } from "./InteractionHandler.js";
import type { ScriptSwitch } from "./Script.js";

// INTERACTIONS : BUTTON / SELECT //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export type InteractionKind = "button" | "select";

export type LgonButtonStyle = "blue" | "red" | "green" | "grey" | "link";
export type ButtonBuild =
{
	label: string,
	style: LgonButtonStyle,
	enabled: boolean
};

export type SelectOption = { label: string; value: string; description?: string, default?: boolean };
export type SelectBuild =
{
	placeholder: string,
	minValues: number,
	maxValues: number,
	options: SelectOption[],
	enabled: boolean
};
export type SelectSwitch =
{
	kind: "const",
	build: SelectBuild
} |
{
	kind: "runtime",
	name: SelectName
};

export type InteractionIdKind = "game" | "user";
export type ButtonDefinition =
{
	kind: "button",
	build: ButtonBuild,
	actionName: ButtonActionName
}
export type SelectDefinition =
{
	kind: "select",
	switch: SelectSwitch,		// only variable here
	actionName: SelectActionName,
	localId: string			// localId pour stocker selected (view a potentiellement plusieurs select -> unique id within view)
}
export type InteractionDefinition = ButtonDefinition | SelectDefinition;

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// MESSAGE BLOCK ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


export type ModeDefinition =
{
	mode: string,
	scriptSwitch: ScriptSwitch,
	interactions: InteractionDefinition[][]	// def par row d'interactions, a la construction, check de si c'est possible -> 5 row max sur discord
}

export type MessageDefinition =
{
	modes: ModeDefinition[];
	defaultMode: string;
};

export type MessageBlock =
{
	id: string;
	steps: MessageDefinition[];
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export type FlowDefinition = MessageBlock[];