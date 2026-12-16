import type { FlowDefinition } from "application/messaging/model/FlowDefinition.js";

// playersIds // TODO max 1024 caracteres -> envoyer plusieurs fields
// 				.map(id => `- <@${id}>`)
// 				.join("\n"),

export const LobbyFlow: FlowDefinition = 
[{
	id: "Lobby-controls",
	steps: [
	{
		defaultMode: "basic",
		modes: [
		{
			mode: "basic",
			scriptSwitch: { kind: "runtime", name: "lobby-controls" },
			interactions: [
				[
					{
						actionName: "start_game",
						kind: "button",
						build: {
							label: "Start",
							style: "green",
							enabled: true
						},
					},
					{
						actionName: "pause_game",
						kind: "button",
						build: {
							label: "Pause",
							style: "grey",
							enabled: true
						},
					},
					{
						actionName: "restart_game",
						kind: "button",
						build: {
							label: "Restart",
							style: "grey",
							enabled: true			
						},
					},
					// {
					// 	id: "reset_game",
		
					// 	kind: "button",
					// 	build: {
					// 		label: "Reset",
					// 		style: "grey"
					// 	},
					// 	// onSubmit: (userId: string) => TODO(userId)
					// },
					// {
					// 	id: "delete_game",
		
					// 	kind: "button",
					// 	build: {
					// 		label: "Delete",
					// 		style: "red"				
					// 	},
					// 	// onSubmit: (userId: string) => TODO(userId)
					// }
				]
			]
		}],
	},
	]
},
{
	id: "Lobby-players",
	steps: [
	{
		defaultMode: "basic",
		modes: [
		{
			mode: "basic",
			scriptSwitch: { kind: "runtime", name: "lobby-players" },
			interactions: [ 
			[
				{
					actionName: "join_game",
					kind: "button",
					build: {
						label: "Join",
						style: "green",
							enabled: true	
					},
				},
				{
					actionName: "leave_game",
					kind: "button",
					build: {
						label: "Leave",
						style: "grey",
						enabled: true
					},
				}
			]]
		}
	],}]
},
{
	id: "Lobby-roles",
	steps: [
	{
		defaultMode: "manual",
		modes: [
		{
			mode: "manual",
			scriptSwitch: { kind: "runtime", name: "lobby-roles" },
			interactions: [
			[
				{
					actionName: "basic_select",
					localId: "choose_role",
					kind: "select",
					switch: {
						kind: "runtime",
						name: "choose_role"
					},
				}
			],
			[
				{
					actionName: "basic_select",
					localId: "role_count",
					kind: "select",
					switch: {
						kind: "runtime",
						name: "choose_role_count"
					},
				}
			],
			[
				{
					actionName: "add_role",
					kind: "button",
					build: {
						label: "+",
						style: "green",
						enabled: true
					},
				},
				{
					actionName: "rm_role",
					kind: "button",
					build: {
						label: "-",
						style: "grey",
						enabled: true
					},
				}
			]]
		},
		{
			mode: "preset",
			scriptSwitch: { kind: "runtime", name: "lobby-preset-roles" },
			interactions: [
			[
				{
					actionName: "basic_select",
					localId: "choose_role",
					kind: "select",
					switch: {
						kind: "runtime",
						name: "choose_role"
					},
				}
			],
			[
				{
					actionName: "add_role",
					kind: "button",
					build: {
						label: "+",
						style: "green",
						enabled: true
					},
				},
				{
					actionName: "rm_role",
					kind: "button",
					build: {
						label: "-",
						style: "grey",
						enabled: true
					},
				}
			]]
		}
	]}]
}]
