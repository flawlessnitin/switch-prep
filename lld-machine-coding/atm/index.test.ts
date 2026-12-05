import { describe, it } from "bun:test";

describe("ATM", () => {
  it.todo("transitions from IDLE -> CARD_INSERTED -> AUTHENTICATED");
  it.todo("rejects operations before authentication");
  it.todo("dispenses requested amount using available denominations");
  it.todo("fails withdrawal when account balance or ATM cash is insufficient");
});
