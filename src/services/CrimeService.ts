
import { ICrime, ICrimeService, CrimeEvent } from '../models/Crime';

/**
 * SOLID: Single Responsibility Principle
 * This class is only responsible for data management.
 */
export class CrimeDataService implements ICrimeService {
  private crimes: ICrime[] = [
    new CrimeEvent('1', 'Theft', 'medium', '2024-05-10', { lat: 55.7558, lng: 37.6173, address: 'Red Square' }, 'Bicycle stolen from park'),
    new CrimeEvent('2', 'Vandalism', 'low', '2024-05-12', { lat: 55.7517, lng: 37.6178, address: 'Tverskaya St' }, 'Graffiti on storefront'),
    new CrimeEvent('3', 'Robbery', 'high', '2024-05-15', { lat: 55.7600, lng: 37.6300, address: 'Lubyanka Square' }, 'Street robbery at night'),
    new CrimeEvent('4', 'Theft', 'medium', '2024-05-18', { lat: 55.7400, lng: 37.6000, address: 'Gorky Park' }, 'Wallet stolen near fountain'),
    new CrimeEvent('5', 'Assault', 'high', '2024-05-20', { lat: 55.7700, lng: 37.6500, address: 'Kazansky Station' }, 'Physical altercation'),
    new CrimeEvent('6', 'Theft', 'low', '2024-05-22', { lat: 55.7300, lng: 37.6200, address: 'Yakimanka' }, 'Shoplifting in local store'),
    new CrimeEvent('7', 'Vandalism', 'low', '2024-05-25', { lat: 55.7800, lng: 37.6100, address: 'Maryina Roshcha' }, 'Park bench damaged'),
    new CrimeEvent('8', 'Theft', 'medium', '2024-05-28', { lat: 55.7200, lng: 37.5800, address: 'Khamovniki' }, 'Car window smashed'),
    new CrimeEvent('9', 'Assault', 'high', '2024-05-30', { lat: 55.7500, lng: 37.6800, address: 'Lefortovo' }, 'Fight in subway'),
    new CrimeEvent('10', 'Vandalism', 'medium', '2024-06-01', { lat: 55.7600, lng: 37.5500, address: 'Presnensky' }, 'Statue defaced'),
  ];

  async getCrimes(): Promise<ICrime[]> {
    // Simulate API delay
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.crimes), 500);
    });
  }

  async filterCrimes(type: string): Promise<ICrime[]> {
    if (!type || type === 'All') return this.getCrimes();
    return this.crimes.filter(crime => crime.type === type);
  }
}
