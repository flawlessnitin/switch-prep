# Parking Lot

## Requirements
- Multiple floors, each with typed parking spots (`BIKE`, `COMPACT`, `LARGE`).
- Vehicles (`BIKE`, `CAR`, `TRUCK`) map to compatible spot sizes.
- Entry gate issues a `Ticket` with timestamp and assigned spot.
- Exit gate frees the spot and calculates fee based on duration and vehicle/spot type.
- Support multiple spot-allocation strategies (e.g., nearest floor first).
- Reject entry cleanly when no compatible spot is available.
