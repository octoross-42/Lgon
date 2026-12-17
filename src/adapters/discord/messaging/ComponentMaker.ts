import { ActionRowBuilder, type MessageActionRowComponentBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder, userMention } from "discord.js";
import type { Logger } from "infra/Logger.js";
import type { LgonButtonStyle, SelectOption, ButtonBuild, SelectBuild } from "application/messaging/model/FlowDefinition.js";
import type { InteractionView, SelectView,  } from "application/messaging/model/View.js";
import type { LgonId } from "types/LgonId.js";

export type InteractionBuilder = ButtonBuilder | StringSelectMenuBuilder;

const DISCORD_BUTTON_STYLES: Record<LgonButtonStyle, ButtonStyle> =
{
	"blue": ButtonStyle.Primary,
	"red": ButtonStyle.Danger,
	"green": ButtonStyle.Success,
	"grey": ButtonStyle.Secondary,
	"link": ButtonStyle.Link
} as const;

export class ComponentMaker
{
	constructor(private readonly logger: Logger) {}

	private makeComponentId(interaction: InteractionView, viewId: LgonId<"view">, key: string): string
	{
		let id: string = interaction.actionName + ":" + viewId + ":" + (interaction.kind == "select" ? interaction.localId : "") + ":" + key;
		return (id);
	}

	private	componentMaker(interaction: InteractionView, viewId: LgonId<"view">, key: string): InteractionBuilder | undefined
	{
		const customId: string = this.makeComponentId(interaction, viewId, key);
		if (customId.length > 100)
		{
			this.logger.event({ code: "COMPONENTS_ERROR", data: { error_on: `component ${customId}`, reason: "customId lenght > 100" } });
			return ;
		}

		if (interaction.kind === "button")
			return new ButtonBuilder()
				.setCustomId(customId) // 1-100
				.setLabel(interaction.build.label.slice(0, 34)) // 34 without icon or emoji, 38 with
				.setDisabled(!interaction.build.enabled)
				.setStyle(DISCORD_BUTTON_STYLES[interaction.build.style]);
		
		
		const build: SelectBuild = interaction.build();

		if (build.options.length < 1)
			return (undefined);				// discord accepte pas


		const maxValues: number = (build.maxValues >= 0) ? build.maxValues: build.options.length;
		const minValues: number = Math.max(build.minValues, 0);

		if ( interaction.selected.length === 0 )
			return (new StringSelectMenuBuilder()
				.setCustomId(customId) // 1-100
				.setPlaceholder(build.placeholder.slice(0, 150)) //150 max
				.setMinValues(minValues) // 0-25
				.setMaxValues(maxValues) // 25
				.setDisabled(!build.enabled)
				.addOptions(build.options.slice(0, 25).map(option => { return { // 25 options max
						label: option.label.slice(0, 100), // max 100
						value: option.value.slice(0, 100), // max 100
						default: option.default,
						description: option.description?.slice(0, 100) } }))); // max 100

		else
		{
			return (new StringSelectMenuBuilder()
				.setCustomId(customId) // 1-100
				.setPlaceholder(build.placeholder.slice(0, 150)) //150 max
				.setMinValues(minValues) // 0-25
				.setMaxValues(maxValues) // 25
				.setDisabled(!build.enabled)
				.addOptions(build.options.slice(0, 25).map(option => {
					const optionValue = option.value.slice(0, 100);
					return { // 25 options max
						label: option.label.slice(0, 100), // max 100
						value: optionValue, // max 100
						default: (interaction.selected.includes(optionValue)),
						description: option.description?.slice(0, 100) } }))); // max 100
		}
	}


	public make(interactions: InteractionView[][], viewId: LgonId<"view">, key: string): ActionRowBuilder<MessageActionRowComponentBuilder>[]
	{
		if (interactions.length === 0)
			return [];
		
		const components = [];
		let actionRow: ActionRowBuilder<MessageActionRowComponentBuilder>;
		let component: MessageActionRowComponentBuilder | undefined;

		let nbrSelectByRow: number;
		let nbrButtonByRow: number;
		
		let i: number = 0;
		let j: number;
		while (i < interactions.length)
		{
			j = 0;
			actionRow  = new ActionRowBuilder<MessageActionRowComponentBuilder>();
			
			nbrSelectByRow = 0;
			nbrButtonByRow = 0;

			while (j < interactions[i].length)
			{
				if ((j >= 5) || (nbrSelectByRow >= 1) || (nbrButtonByRow >= 5))
				{
					this.logger.event( { code: "COMPONENTS_ERROR", data: { error_on: `${interactions[i][j].kind}`, reason: `too many components a row (select: ${nbrSelectByRow}, buttons: ${nbrButtonByRow})` } } )
					return (components);
				}

				component = this.componentMaker(interactions[i][j], viewId, key);
				if ( !component )
				{
					j ++;
					continue;
				}
				actionRow.addComponents(component);
				
				if (interactions[i][j].kind === "select")
					nbrSelectByRow ++;
				else if (interactions[i][j].kind === "button")
					nbrButtonByRow ++;

				j ++;
			}
			if (nbrSelectByRow + nbrButtonByRow > 0)
				components.push(actionRow);
			i ++;
		}
		return (components);
	}
}
