import type { GameStore } from "application/context/modules/GameStore.js";
import type { UserStore } from "application/context/modules/UserStore.js";
import type { Logger } from "infra/Logger.js";
import type { LgonId, LgonIdKind } from "types/LgonId.js";

interface FlowDataBase
{
	key: string;
}

export interface GameFlowData extends FlowDataBase
{
	gameId: LgonId<"game">;
	gameStore: GameStore;
	logger: Logger;
}  

export interface SwitchGameFlowData extends FlowDataBase
{
	userId: LgonId<"user">;
	userStore: UserStore;
	gameStore: GameStore;
	logger: Logger;
}

export interface NoData extends FlowDataBase { key: "" }

export type FlowData = GameFlowData | SwitchGameFlowData | NoData;

export function getKey(...ids: LgonId<LgonIdKind>[]): string
{
	return (ids.join("."));
}
