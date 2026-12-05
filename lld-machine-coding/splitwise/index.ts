export type SplitType = "EQUAL" | "EXACT" | "PERCENT";

export interface SplitInput {
  userId: string;
  value?: number;
}

export interface Balance {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

export class ExpenseManager {
  addUser(_userId: string, _name: string): void {
    throw new Error("Not implemented");
  }

  addExpense(
    _paidBy: string,
    _amount: number,
    _splitType: SplitType,
    _splits: SplitInput[]
  ): void {
    throw new Error("Not implemented");
  }

  getBalances(_userId: string): Balance[] {
    throw new Error("Not implemented");
  }

  settle(_fromUserId: string, _toUserId: string, _amount: number): void {
    throw new Error("Not implemented");
  }
}
