import {ComponentFixture, TestBed, waitForAsync} from '@angular/core/testing';
import {RouterModule} from '@angular/router';
import {of} from 'rxjs';

import {AstronautSearchComponent} from '../astronaut-search/astronaut-search.component';
import {AstronautService} from '../astronaut.service';
import {ASTRONAUTS} from '../mock-astronauts';

import {DutiesComponent} from './duties.component';

describe('DutiesComponent', () => {
  let component: DutiesComponent;
  let fixture: ComponentFixture<DutiesComponent>;
  let astronautService;
  let getAstronautsSpy: jasmine.Spy;

  beforeEach(waitForAsync(() => {
    astronautService = jasmine.createSpyObj('AstronautService', ['getAstronauts']);
    getAstronautsSpy = astronautService.getAstronauts.and.returnValue(of(ASTRONAUTS));
    TestBed
        .configureTestingModule({
          declarations: [DutiesComponent, AstronautSearchComponent],
          imports: [RouterModule.forRoot([])],
          providers: [
            {provide: AstronautService, useValue: astronautService},
          ]
        })
        .compileComponents();

    fixture = TestBed.createComponent(DutiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should display "Top Astronauts" as headline', () => {
    expect(fixture.nativeElement.querySelector('h2').textContent).toEqual('Top Astronauts');
  });

  it('should call astronautService', waitForAsync(() => {
       expect(getAstronautsSpy.calls.any()).toBe(true);
     }));

  it('should display 4 links', waitForAsync(() => {
       expect(fixture.nativeElement.querySelectorAll('a').length).toEqual(4);
     }));
});
