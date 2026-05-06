import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Usuario,
  UsuarioCreateDto,
  UsuarioUpdateDto,
  UsuarioId
} from "../../models/usuarios"


@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/usuarios`;

  /*obtener datos desde la api*/
  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  obtenerXId(id: Usuario): Observable<Usuario> {
    return this.http.get<Usuario>(
      `${this.apiUrl}/${id}`
    )
  }
  crear(data: UsuarioCreateDto): Observable<Usuario> {
    return this.http.post<Usuario>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: UsuarioId,
    data: UsuarioUpdateDto
  ): Observable<Usuario> {
    return this.http.put<Usuario>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: UsuarioId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

}
