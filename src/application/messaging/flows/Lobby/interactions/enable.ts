import type { GameFlowData, SwitchGameFlowData } from "application/messaging/model/FlowInstance.js";
import type { Game } from "core/game/entities/Game/Game.js";
import type { LgonUser } from "core/game/entities/LgonUser/LgonUser.js";

export function enableGameSetupInteraction(data: GameFlowData)
{
	const game: Game | undefined = data.gameStore.get(data.gameId);
	if ( !game )
		return (false);
	return (game.phase === "setup");
}

export function enableLeaveGameInteraction(data: GameFlowData)
{
	const game: Game | undefined = data.gameStore.get(data.gameId);
	if ( !game )
		return (false);
	return (game.phase === "setup");
}

export function enableSwitchToNewGameInteraction(data: SwitchGameFlowData)
{
	const user: LgonUser | undefined = data.userStore.get(data.userId);
	if ( !user )
		return (false);
	if ( !user.game )
		return (true);
	return (user.game.phase === "setup");
}