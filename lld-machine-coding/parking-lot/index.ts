export type VehicleType = "BIKE" | "CAR" | "TRUCK";
export type SpotType = "BIKE" | "COMPACT" | "LARGE";

export interface Vehicle {
  plateNumber: string;
  type: VehicleType;
}

export interface Ticket {
  id: string;
  vehicle: Vehicle;
  floorNumber: number;
  spotId: string;
  enteredAt: Date;
}

export class ParkingLot {
  park(_vehicle: Vehicle, _enteredAt?: Date): Ticket {
    throw new Error("Not implemented");
  }

  unpark(_ticketId: string, _exitedAt?: Date): number {
    throw new Error("Not implemented");
  }

  getAvailableCount(_spotType: SpotType): number {
    throw new Error("Not implemented");
  }
}
