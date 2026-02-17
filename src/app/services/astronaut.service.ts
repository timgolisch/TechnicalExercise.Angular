import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

import { Astronaut } from '../models/astronaut';
import { MessageService } from './message.service';


@Injectable({ providedIn: 'root' })
export class AstronautService {

  private astronautsUrl = 'api/astronauts';  // URL to web api

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(
    private http: HttpClient,
    private messageService: MessageService) { }

  /** GET astronauts from the server */
  getAstronauts(): Observable<Astronaut[]> {
    return this.http.get<Astronaut[]>(this.astronautsUrl)
      .pipe(
        tap(_ => this.log('fetched astronauts')),
        catchError(this.handleError<Astronaut[]>('getAstronauts', []))
      );
  }

  /** GET astronaut by id. Return `undefined` when id not found */
  getAstronautNo404<Data>(id: number): Observable<Astronaut> {
    const url = `${this.astronautsUrl}/?id=${id}`;
    return this.http.get<Astronaut[]>(url)
      .pipe(
        map(astronauts => astronauts[0]), // returns a {0|1} element array
        tap(h => {
          const outcome = h ? 'fetched' : 'did not find';
          this.log(`${outcome} astronaut id=${id}`);
        }),
        catchError(this.handleError<Astronaut>(`getAstronaut id=${id}`))
      );
  }

  /** GET astronaut by id. Will 404 if id not found */
  getAstronaut(id: number): Observable<Astronaut> {
    const url = `${this.astronautsUrl}/${id}`;
    return this.http.get<Astronaut>(url).pipe(
      tap(_ => this.log(`fetched astronaut id=${id}`)),
      catchError(this.handleError<Astronaut>(`getAstronaut id=${id}`))
    );
  }

  /* GET astronauts whose name contains search term */
  searchAstronauts(term: string): Observable<Astronaut[]> {
    if (!term.trim()) {
      // if not search term, return empty astronaut array.
      return of([]);
    }
    return this.http.get<Astronaut[]>(`${this.astronautsUrl}/?name=${term}`).pipe(
      tap(x => x.length ?
         this.log(`found astronauts matching "${term}"`) :
         this.log(`no astronauts matching "${term}"`)),
      catchError(this.handleError<Astronaut[]>('searchAstronauts', []))
    );
  }

  //////// Save methods //////////

  /** POST: add a new astronaut to the server */
  addAstronaut(astronaut: Astronaut): Observable<Astronaut> {
    return this.http.post<Astronaut>(this.astronautsUrl, astronaut, this.httpOptions).pipe(
      tap((newAstronaut: Astronaut) => this.log(`added astronaut w/ id=${newAstronaut.id}`)),
      catchError(this.handleError<Astronaut>('addAstronaut'))
    );
  }

  /** DELETE: delete the astronaut from the server */
  deleteAstronaut(id: number): Observable<Astronaut> {
    const url = `${this.astronautsUrl}/${id}`;

    return this.http.delete<Astronaut>(url, this.httpOptions).pipe(
      tap(_ => this.log(`deleted astronaut id=${id}`)),
      catchError(this.handleError<Astronaut>('deleteAstronaut'))
    );
  }

  /** PUT: update the astronaut on the server */
  updateAstronaut(astronaut: Astronaut): Observable<any> {
    return this.http.put(this.astronautsUrl, astronaut, this.httpOptions).pipe(
      tap(_ => this.log(`updated astronaut id=${astronaut.id}`)),
      catchError(this.handleError<any>('updateAstronaut'))
    );
  }

  /**
   * Handle Http operation that failed.
   * Let the app continue.
   *
   * @param operation - name of the operation that failed
   * @param result - optional value to return as the observable result
   */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      // TODO: send the error to remote logging infrastructure
      console.error(error); // log to console instead

      // TODO: better job of transforming error for user consumption
      this.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  /** Log a AstronautService message with the MessageService */
  private log(message: string) {
    this.messageService.add(`AstronautService: ${message}`);
  }
}
