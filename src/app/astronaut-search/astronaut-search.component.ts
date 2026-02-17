import { Component, OnInit } from '@angular/core';

import { Observable, Subject } from 'rxjs';

import {
   debounceTime, distinctUntilChanged, switchMap
 } from 'rxjs/operators';

import { Astronaut } from '../models/astronaut';
import { AstronautService } from '../services/astronaut.service';

@Component({
  selector: 'app-astronaut-search',
  templateUrl: './astronaut-search.component.html',
  styleUrls: [ './astronaut-search.component.css' ],
  standalone: false
})
export class AstronautSearchComponent implements OnInit {
  astronauts$!: Observable<Astronaut[]>;
  private searchTerms = new Subject<string>();

  constructor(private astronautService: AstronautService) {}

  // Push a search term into the observable stream.
  search(term: string): void {
    this.searchTerms.next(term);
  }

  ngOnInit(): void {
    this.astronauts$ = this.searchTerms.pipe(
      // wait 300ms after each keystroke before considering the term
      debounceTime(300),

      // ignore new term if same as previous term
      distinctUntilChanged(),

      // switch to new search observable each time the term changes
      switchMap((term: string) => this.astronautService.searchAstronauts(term)),
    );
  }
}
