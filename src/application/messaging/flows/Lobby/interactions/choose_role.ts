import type { RoleDescription } from "application/context/modules/LgonRoleGeneratorRegistry.js";
import type { SelectBuild, SelectOption } from "application/messaging/model/FlowDefinition.js";
import type { GameFlowData } from "application/messaging/model/FlowInstance.js";

export function ChooseRoleOptions(data: GameFlowData): SelectBuild
{
	let options: SelectOption[] = [];

	const descriptions: RoleDescription[] = data.gameStore.availableRoles.getDescriptions();
	for (const description of descriptions)
		options.push( { label: description.name, value: description.id, description: description.description } );

	return ({
		placeholder: "Please choose a role",
		minValues: 1,
		maxValues: descriptions.length,
		options: options,
		enabled: true
	});
}
