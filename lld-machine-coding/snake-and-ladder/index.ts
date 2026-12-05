export interface Jump {
  start: number;
  end: number;
}

export interface TurnResult {
  playerId: string;
  roll: number;
  from: number;
  to: number;
  won: boolean;
}

export class SnakeAndLadderGame {
  constructor(
    _boardSize: number,
    _snakes: Jump[],
    _ladders: Jump[],
    _playerIds: string[],
    _rollDice?: () => number
  ) {
    // TODO: initialize board and players
  }

  playTurn(): TurnResult {
    throw new Error("Not implemented");
  }

  getWinner(): string | null {
    throw new Error("Not implemented");
  }
}
