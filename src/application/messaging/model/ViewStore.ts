import type { MessageBlock, MessageDefinition, ModeDefinition, SelectBuild } from "./FlowDefinition.js";
import type { View, SelectView } from "./View.js";
import type { Logger } from "infra/Logger.js";
import { makeLgonId, type LgonId } from "types/LgonId.js";
import type { GameStore } from "application/context/modules/GameStore.js";
import type { UserStore } from "application/context/modules/UserStore.js";
import type { StepMode } from "core/game/entities/LgonUser/UserPreferences.js";
import type { FlowMessageDirective, SimpleMessageDirective } from "application/ports/MessagingDirective.js";
import { getScriptMaker, type ScriptRequest, type Script } from "./Script.js";
import type { FlowData } from "./FlowInstance.js";
import { getSelectMaker, type SelectRequest } from "./InteractionHandler.js";

export class ViewStore
{
	private views: Map<string, View>;
	static n: number = 0;
	private min: number;

	constructor(gameStore: GameStore, userStore: UserStore, private readonly logger: Logger)
	{
		this.views = new Map<string, View>();
		this.min = 0;
	}

	static makeViewId(): LgonId<"view">
	{
		const id: LgonId<"view"> = makeLgonId("view", this.n.toString());
		this.n ++;
		return (id);
	}

	private otherModes(modes: ModeDefinition[], mode: string): string[]
	{
		let otherModes: string[] = [];
		let i: number = 0;
		while (i < modes.length)
		{
			if (modes[i].mode != mode)
				otherModes.push(modes[i].mode);
			i ++;
		}
		return (otherModes);
	}

	private makeView(step: MessageDefinition, data: FlowData): View
	{
		const mode: ModeDefinition | undefined = step.modes.find(mode => mode.mode === step.defaultMode);
		if ( !mode )
			throw Error(""); // TODO

		let scriptMaker: () => Script;
		if (mode.scriptSwitch.kind === "runtime")	
			scriptMaker = getScriptMaker({ name: mode.scriptSwitch.name, data: data } as ScriptRequest);
		else
		{
			const script: Script = mode.scriptSwitch.script;
			scriptMaker = (() => script);
		}

		let selectMaker: () => SelectBuild;
		let select: SelectBuild;
		
		const view: View = {
			id: ViewStore.makeViewId(),
			key: data.key,
			script: scriptMaker,
			interactions: mode.interactions.map( row => row.map(interaction => {
					if (interaction.kind === 'button')
					return interaction;
				else
				{
					if (interaction.switch.kind === "const")
					{
						select = interaction.switch.build;
						selectMaker = () => select;
					}
					else
						selectMaker = getSelectMaker( { name: interaction.switch.name, data: data } as SelectRequest );
					return { ...interaction, build: selectMaker, selected: [] } as SelectView
				}
				}) ),
			otherModes: this.otherModes(step.modes, step.defaultMode),
			currentMode: step.defaultMode,
			step: 0,
		};
		
		this.views.set(view.id, view);
		return (view);
	}

	private compactView(msgBlock: MessageBlock, data: FlowData): View
	{
		return (this.makeView(msgBlock.steps[0], data));
	}

	private longViews(msgBlock: MessageBlock, data: FlowData): View[]
	{
		let views: View[] = [];

		let i: number = 0;
		while (i < msgBlock.steps.length)
		{
			const step: MessageDefinition = msgBlock.steps[i ++];
			views.push(this.makeView(step, data));
		}
		return (views);
	}

	public fromFlow(directive: FlowMessageDirective): View[]
	{
		let views: View[] = [];

		for (const msgBlock of directive.flow)
		{
			const stepMode: StepMode = directive.stepMode;

			if (stepMode === "compact")
				views.push( this.compactView( msgBlock, directive.data ) );
			else // "long"
				views.push( ...this.longViews( msgBlock, directive.data ) );

		}
		return (views);
	}

	public fromScript(directive: SimpleMessageDirective): View
	{
		return ({
			id: ViewStore.makeViewId(),
			key: "",
			script: (() => directive.script),
			interactions: [],
			otherModes: [],
			currentMode: "default",
			step: 0,
		});
	}

	public get(viewId: LgonId<"view">): View | undefined
	{
		return ( this.views.get(viewId) as View);
	}
};
