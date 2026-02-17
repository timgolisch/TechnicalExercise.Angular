import { Component, OnInit } from '@angular/core';
import { Astronaut } from '../models/astronaut';
import { AstronautService } from '../services/astronaut.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: [ './dashboard.component.css' ],
  standalone: false
})
export class DashboardComponent implements OnInit {
  astronauts: Astronaut[] = [];

  constructor(private astronautService: AstronautService) { }

  ngOnInit(): void {
    this.getAstronauts();
  }

  getAstronauts(): void {
    this.astronautService.getAstronauts()
      .subscribe(astronauts => this.astronauts = astronauts.slice(1, 5));
  }
}
