import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CaronaService {
private apiUrl = 'https://https://ufape-caronas-api.onrender.com/api/caronas';

  constructor(private http: HttpClient) { }

  listar(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  criar(carona: any): Observable<any> { return this.http.post<any>(this.apiUrl, carona); }
}