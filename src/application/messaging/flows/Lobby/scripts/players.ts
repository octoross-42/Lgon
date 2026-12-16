import type { Game } from "core/game/entities/Game/Game.js";
import type { Script } from "application/messaging/model/Script.js";
import type { GameFlowData } from "application/messaging/model/FlowInstance.js";

export function LobbyPlayersScript(data: GameFlowData): Script
{
	const game: Game | undefined = data.gameStore.get(data.gameId);
	if ( !game )
		return ({
			title: "Players",
				fields: [
					{
						name: "",
						value: "Game not found"
					}
				]
		});

	const playersIds: string[] = game.players.getIds();
	const playersStr: string = ((playersIds.length > 0) ? "- <@" : "") + playersIds.join(">\n- <@") + ((playersIds.length > 0) ? ">" : "");
	
	return ({
		title: "Players",
		description: `*\`${data.gameId}\`*`,
		fields: [
			{
				name: "",
				value: playersStr
			}
		]
	});
}
