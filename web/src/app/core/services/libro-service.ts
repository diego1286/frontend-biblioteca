import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  Libro,
  LibroUpdateDto,
  LibroCreateDto,
  LibroDetalle,
  LibroId
} from '../../models/libro';


@Injectable({
  providedIn: 'root',
})
export class LibroService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/libros`;

  listar(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.apiUrl);
  }

  obtenerPorId(id: LibroId): Observable<Libro> {
    return this.http.get<Libro>(
      `${this.apiUrl}/${id}`
    )
  }

  crear(data: LibroCreateDto): Observable<Libro> {
    return this.http.post<Libro>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: LibroId,
    data: LibroUpdateDto
  ): Observable<Libro> {

    return this.http.put<Libro>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: LibroId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  obtenerDetalle(id: LibroId): Observable<LibroDetalle> {
    return this.http.get<LibroDetalle>(
      `${this.apiUrl}/${id}`
    );
  }

  buscarPorIsbn(isbn: string): Observable<Libro[]> {
    return this.http.get<Libro[]>(
      `${this.apiUrl}?isbn=${isbn}`
    );
  }

  filtrarPorCategoria(idCategoria: string) {
    return this.http.get<Libro[]>(
      `${this.apiUrl}?id_categoria=${idCategoria}`
    );
  }

}
