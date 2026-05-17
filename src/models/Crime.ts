
/**
 * SOLID: Interface Segregation Principle
 * We define small, specific interfaces for our crime data.
 */
export interface ILocation {
  lat: number;
  lng: number;
  address: string;
}

export type CrimeSeverity = 'low' | 'medium' | 'high';

export interface ICrime {
  id: string;
  type: string;
  severity: CrimeSeverity;
  date: string;
  location: ILocation;
  description: string;
}

/**
 * SOLID: Dependency Inversion Principle
 * Our UI will depend on this interface, not the concrete implementation.
 */
export interface ICrimeService {
  getCrimes(): Promise<ICrime[]>;
  filterCrimes(type: string): Promise<ICrime[]>;
}

/**
 * OOP: Class representing a Crime Event
 */
export class CrimeEvent implements ICrime {
  constructor(
    public id: string,
    public type: string,
    public severity: CrimeSeverity,
    public date: string,
    public location: ILocation,
    public description: string
  ) {}

  /**
   * OOP: Encapsulation
   * Logic to determine if the crime is recent
   */
  isRecent(): boolean {
    const crimeDate = new Date(this.date);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - crimeDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
  }
}
