export type ATMState = "IDLE" | "CARD_INSERTED" | "AUTHENTICATED";

export interface Card {
  cardNumber: string;
  accountId: string;
}

export type DenominationMap = Record<number, number>;

export class ATM {
  insertCard(_card: Card): void {
    throw new Error("Not implemented");
  }

  enterPin(_pin: string): boolean {
    throw new Error("Not implemented");
  }

  checkBalance(): number {
    throw new Error("Not implemented");
  }

  withdraw(_amount: number): DenominationMap {
    throw new Error("Not implemented");
  }

  ejectCard(): void {
    throw new Error("Not implemented");
  }
}
