# ATM Machine

## Requirements
- State machine for ATM lifecycle (`IDLE`, `CARD_INSERTED`, `AUTHENTICATED`, `DISPENSING`).
- Authenticate card with PIN; lock or reject after max failed attempts.
- Support balance inquiry, cash withdrawal, and deposit.
- Dispense cash using available denominations (greedy / chain of responsibility) and reject if ATM lacks exact notes.
- Eject card and reset state cleanly on cancel or completion.
