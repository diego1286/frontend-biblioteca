import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Categoria,
  CategoriaCreateDto,
  CategoriaUpdateDto,
  CategoriaId
} from '../../models/categoria';


@Injectable({
  providedIn: 'root',
})
export class CategoriaService {

  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/categorias`;

  listar(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  obtenerPorId(id: CategoriaId): Observable<Categoria> {
    return this.http.get<Categoria>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: CategoriaCreateDto): Observable<Categoria> {
    return this.http.post<Categoria>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: CategoriaId,
    data: CategoriaUpdateDto
  ): Observable<Categoria> {

    return this.http.put<Categoria>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: CategoriaId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  buscar(nombre: string): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(
      `${this.apiUrl}?nombre=${nombre}`
    );
  }

}
