import type { Script } from "application/messaging/model/Script.js";
import type { GameFlowData } from "application/messaging/model/FlowInstance.js";

export function LobbyControlsScript(data: GameFlowData): Script
{
	return ({
		title: "Controls",
		description: `*\`${data.gameId}\`*`,
		fields: [
			{
				name: "",
				value: ""
			}
		]
	});
}
