import { LobbyControlsScript } from "../flows/Lobby/scripts/controls.js";
import { FlowData, GameFlowData, NoData, SwitchGameFlowData } from "./FlowInstance.js";

export type ScriptName = "lobby-players"
						| "lobby-controls"
						| "lobby-preset-roles"
						| "lobby-roles"
						| "switchGame";

export type Script =
{
	title: string,
	description?: string,
	fields: { name: string, value: string, inline?: boolean }[]
}

export type ScriptSwitch =
{
	kind: "const",
	script: Script
} |
{
	kind: "runtime",
	name: ScriptName
}

type FlowDataMap =
{
	"lobby-controls"		:	GameFlowData;
	"switch-game"			:	SwitchGameFlowData;
	"lobby-players"			:	GameFlowData;
	"lobby-preset-roles"	:	GameFlowData;
	"lobby-roles"			:	GameFlowData;
	"switchGame"			:	SwitchGameFlowData;
};

export type ScriptRequest = { [K in keyof FlowDataMap]: { name: K; data: FlowDataMap[K] }; } [keyof FlowDataMap];

export function getScriptMaker(request: ScriptRequest): () => Script
{
	switch (request.name)
	{
		case ("lobby-controls"):
			return () => LobbyControlsScript(request.data);
		default:
			return () => { return { title: "Not found", fields: [] } };
	}
}
