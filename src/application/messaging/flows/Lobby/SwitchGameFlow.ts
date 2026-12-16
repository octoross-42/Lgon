import type { FlowDefinition } from "application/messaging/model/FlowDefinition.js";

export const SwitchGameFlow: FlowDefinition =
[{
	id: "SwitchGame",
	steps: [{
		defaultMode: "basic",
		modes: [{
			mode: "basic",
			scriptSwitch: {
				kind: "const",
				script: {
					title: "Change game",
					description: "You are already in a game",
					fields: [ { name: "", value: "Do you want to change game ?" } ]
				}
			},
			interactions: [[
			{
				actionName: "switch_game",
				kind: "button",
				build: {
					label: "Switch",
					style: "green",
					enabled: true
				}
			},
			{
				actionName: "cancel_msg",
				kind: "button",
				build: {
					label: "Don't",
					style: "red",
					enabled: true
				}
			}]]
		}]
	}]
}];