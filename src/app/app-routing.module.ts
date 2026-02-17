import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard.component';
import { DutiesComponent } from './duties/duties.component';
import { AstronautsComponent } from './astronauts/astronaut.component';
import { AstronautDetailComponent } from './astronaut-detail/astronaut-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'duties', component: DutiesComponent },
  { path: 'detail/:id', component: AstronautDetailComponent },
  { path: 'astronauts', component: AstronautsComponent }
];

@NgModule({
  imports: [ RouterModule.forRoot(routes) ],
  exports: [ RouterModule ]
})
export class AppRoutingModule {}
