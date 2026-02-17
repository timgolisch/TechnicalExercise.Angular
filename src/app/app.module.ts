import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryDataService } from './services/in-memory-data.service';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DutiesComponent } from './duties/duties.component';
import { AstronautDetailComponent } from './astronaut-detail/astronaut-detail.component';
import { AstronautsComponent } from './astronauts/astronaut.component';
import { AstronautSearchComponent } from './astronaut-search/astronaut-search.component';
import { MessagesComponent } from './messages/messages.component';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,

    // The HttpClientInMemoryWebApiModule module intercepts HTTP requests
    // and returns simulated server responses.
    // Remove it when a real server is ready to receive requests.
    HttpClientInMemoryWebApiModule.forRoot(
      InMemoryDataService, { dataEncapsulation: false }
    )
  ],
  declarations: [
    AppComponent,
    DashboardComponent,
    DutiesComponent,
    AstronautsComponent,
    AstronautDetailComponent,
    MessagesComponent,
    AstronautSearchComponent
  ],
  bootstrap: [ AppComponent ]
})
export class AppModule { }
