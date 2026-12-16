import type { Game } from "core/game/entities/Game/Game.js";
import type { RoleStock } from "core/game/entities/Game/modules/PickedRoleRegistry.js";
import type { GameFlowData } from "application/messaging/model/FlowInstance.js";
import type { Script } from "application/messaging/model/Script.js";

export function LobbyRolesScript(data: GameFlowData): Script
{
	const game: Game | undefined = data.gameStore.get(data.gameId);
	if ( !game )
		return ({
			title: "Roles",
				fields: [
					{
						name: "",
						value: "Game not found"
					}
				]
		});

	const stocks: RoleStock[] = game.pickedRoles.getStock();
	const rolesStr: string = (stocks.length > 0) ? ("- " + stocks.map( stock => stock.gen.meta.name ).join("\n- ")): "*(null)*";
	const countStr: string = (stocks.length > 0) ? (stocks.map( stock => stock.qty.toString() ).join("\n")) : "0";
	
	return ({
		title: "Roles",
		description: `*\`${data.gameId}\`*`,
		fields: [
			{
				name: "Role",
				value: `${rolesStr}`,
				inline: true
			},
			{
				name: "Count",
				value: `${countStr}`,
				inline: true
			}
		]
	});
}
