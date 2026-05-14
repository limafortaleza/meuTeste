import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GhibliService {
  constructor() {}

  private http = inject(HttpClient);

  private apiURL = 'https://ghibliapi.vercel.app/films';

  exibirFilmes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiURL).pipe(delay(1000));
  }

  buscarFilmePorId(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiURL}/${id}`).pipe(delay(2000));
  }
}
