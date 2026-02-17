import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Astronaut } from '../models/astronaut';

@Injectable({
  providedIn: 'root',
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const astronauts = [
      { id: 12, name: 'Buzz Lightyear' },
      { id: 13, name: 'Mira Nova' },
      { id: 14, name: 'XR' },
      { id: 15, name: 'Booster' },
      { id: 16, name: 'Commander Nebula' },
    ];
    return {astronauts};
  }

  // Overrides the genId method to ensure that a astronaut always has an id.
  // If the astronauts array is empty,
  // the method below returns the initial number (11).
  // if the astronauts array is not empty, the method below returns the highest
  // astronaut id + 1.
  genId(astronauts: Astronaut[]): number {
    return astronauts.length > 0 ? Math.max(...astronauts.map(astronaut => astronaut.id)) + 1 : 11;
  }
}
