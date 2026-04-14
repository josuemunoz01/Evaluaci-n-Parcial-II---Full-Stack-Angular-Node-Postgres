import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PerfilService {
  private apiUrl = 'http://localhost:3000/api/perfil';

  constructor(private http: HttpClient) {}

  obtenerPerfil(usuario_id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}?usuario_id=${usuario_id}`);
  }

  crearPerfil(perfil: any): Observable<any> {
    return this.http.post(this.apiUrl, perfil);
  }

  actualizarPerfil(perfil: any): Observable<any> {
    return this.http.put(this.apiUrl, perfil);
  }
}
