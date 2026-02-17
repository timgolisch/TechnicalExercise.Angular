import { Component, OnInit } from '@angular/core';
import { Astronaut } from '../models/astronaut';
import { AstronautService } from '../services/astronaut.service';

@Component({
  selector: 'app-duties',
  templateUrl: './duties.component.html',
  styleUrls: [ './duties.component.css' ],
  standalone: false
})
export class DutiesComponent implements OnInit {
  astronauts: Astronaut[] = [];

  constructor(private astronautService: AstronautService) { }

  ngOnInit(): void {
    this.getAstronauts();
  }

  getAstronauts(): void {
    this.astronautService.getAstronauts()
      .subscribe(astronauts => this.astronauts = astronauts.slice(1, 10));
  }
}
