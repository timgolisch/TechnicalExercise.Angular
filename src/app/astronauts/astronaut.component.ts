import { Component, OnInit } from '@angular/core';

import { Astronaut } from '../models/astronaut';
import { AstronautService } from '../services/astronaut.service';

@Component({
  selector: 'app-astronauts',
  templateUrl: './astronaut.component.html',
  styleUrls: ['./astronaut.component.css'],
  standalone: false
})
export class AstronautsComponent implements OnInit {
  astronauts: Astronaut[] = [];

  constructor(private astronautService: AstronautService) { }

  ngOnInit(): void {
    this.getAstronauts();
  }

  getAstronauts(): void {
    this.astronautService.getAstronauts()
    .subscribe(astronauts => this.astronauts = astronauts);
  }

  add(name: string): void {
    name = name.trim();
    if (!name) { return; }
    this.astronautService.addAstronaut({ name } as Astronaut)
      .subscribe(astronaut => {
        this.astronauts.push(astronaut);
      });
  }

  delete(astronaut: Astronaut): void {
    this.astronauts = this.astronauts.filter(h => h !== astronaut);
    this.astronautService.deleteAstronaut(astronaut.id).subscribe();
  }

}
