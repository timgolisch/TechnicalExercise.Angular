import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

import { Astronaut } from '../models/astronaut';
import { AstronautService } from '../services/astronaut.service';

@Component({
  selector: 'app-astronaut-detail',
  templateUrl: './astronaut-detail.component.html',
  styleUrls: [ './astronaut-detail.component.css' ],
  standalone: false
})
export class AstronautDetailComponent implements OnInit {
  astronaut: Astronaut | undefined;

  constructor(
    private route: ActivatedRoute,
    private astronautService: AstronautService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getAstronaut();
  }

  getAstronaut(): void {
    const id = parseInt(this.route.snapshot.paramMap.get('id')!, 10);
    this.astronautService.getAstronaut(id)
      .subscribe(astronaut => this.astronaut = astronaut);
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.astronaut) {
      this.astronautService.updateAstronaut(this.astronaut)
        .subscribe(() => this.goBack());
    }
  }
}
