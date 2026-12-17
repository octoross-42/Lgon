import type { LgonId } from "types/LgonId.js";
import type { FlowDefinition } from "../messaging/model/FlowDefinition.js";
import type { View } from "../messaging/model/View.js";
import type { AdapterKind, AdapterSourceKind } from "./MessagingPort.js";
import type { FlowData } from "application/messaging/model/FlowInstance.js";
import type { StepMode } from "core/game/entities/LgonUser/UserPreferences.js";
import type { Script } from "application/messaging/model/Script.js";

export type MessageDirectiveKind = "flow" | "simple" | "view";

export type SimpleMessageDirective =
{
	kind: "simple",
	script: Script
};

export type FlowMessageDirective =
{
	kind: "flow",
	flow: FlowDefinition,
	data: FlowData,
	stepMode: StepMode
};

export type ViewMessageDirective =
{
	kind: "view",
	viewId: LgonId<"view">
};

export type MessageDirective = SimpleMessageDirective | FlowMessageDirective | ViewMessageDirective;


export type MessagingSource<A extends AdapterKind> =
{
	adapterId: LgonId<"adapter">,
	adapter: A,
	kind: AdapterSourceKind<A>,
	rsc: any
}
export type AnyMessagingSource = AdapterKind extends infer A ? A extends AdapterKind ? MessagingSource<A>: never : never;


export type DiscordTargetKind = "reply" | "edit-reply" | "update" | "delete" | "dm" | "follow-up" | "delete-reply";
export type MessagingTargetKind<A extends AdapterKind> =
	A extends "discord" ? DiscordTargetKind:
	never;

export type MessagingIntention = "reply" | "error" | "auto-update" | "update" | "delete" | "dm" | "personal-reply";
type StraightIntention = Exclude<MessagingIntention, "auto-update">;

export type MessagingRoute<A extends AdapterKind> =
{
	intention: MessagingIntention,
	sourceKind: AdapterSourceKind<A>,
	adapterId: LgonId<"adapter">,
	originAdapter: A
};
// export type AnyMessagingRoute = AdapterKind extends infer A ? A extends AdapterKind ? MessagingRoute<A>: never: never;

export type MessagingTarget<A extends AdapterKind> =
{
	kind: MessagingTargetKind<A>;
	adapterId: LgonId<"adapter">,
};

export type MessagingRequest<A extends AdapterKind> =
{
	msg: MessageDirective,
	intention: StraightIntention,
	source: MessagingSource<A>
} |
{
	msg: MessageDirective,
	intention: "auto-update",
	source: MessagingSource<A>
	propagateIds: Set<LgonId<"property">>
}

export type MessagingDirective<A extends AdapterKind> =
{
	views: View[],
	route: MessagingRoute<A>,
};
