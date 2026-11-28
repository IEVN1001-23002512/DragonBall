import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Personaje, PersonajeDetalle } from './personaje';

export interface RespuestaPersonajes {
  items: Personaje[];

  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };

  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DragonballService {

  private apiUrl = 'https://dragonballflask.onrender.com/api/personajes';

  constructor(private http: HttpClient) { }

  getPersonajes(): Observable<RespuestaPersonajes> {

    const params = new HttpParams()
      .set('page', '1')
      .set('limit', '100');

    return this.http.get<RespuestaPersonajes>(
      this.apiUrl,
      { params }
    );
  }

  // Obtener los detalles y transformaciones de un personaje
  getPersonaje(id: number): Observable<PersonajeDetalle> {

    return this.http.get<PersonajeDetalle>(
      `${this.apiUrl}/${id}`
    );

  }
}