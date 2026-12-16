import type { Script } from "application/messaging/model/Script.js";
import type { SwitchGameFlowData } from "application/messaging/model/FlowInstance.js";
import type { LgonUser } from "core/game/entities/LgonUser/LgonUser.js";

export function SwitchGameScript(data: SwitchGameFlowData): Script
{	
	const user: LgonUser | undefined = data.userStore.get(data.userId);
	if ( !user )
	{
		return ({
			title: "Switch Game",
			fields: [
				{
					name: "",
					value: "User not found"
				}
			]
		});
	}

	return ({
		title: "Switch Game",
		fields: [
			{
				name: "\u200b",
				value: `Do you want to switch game ?\n*From ${(user.game)? user.game.meta.id: "null"}*`
			}
		]
	});
}
