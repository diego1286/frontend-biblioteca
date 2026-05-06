import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Editorial,
  EditorialCreateDto,
  EditorialUpdateDto,
  EditorialId
} from '../../models/editorial';


@Injectable({
  providedIn: 'root',
})
export class EditorialService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/editoriales`;


  listar(): Observable<Editorial[]> {
    return this.http.get<Editorial[]>(this.apiUrl);
  }

  obtenerPorId(id: EditorialId): Observable<Editorial> {
    return this.http.get<Editorial>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: EditorialCreateDto): Observable<Editorial> {

    return this.http.post<Editorial>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: EditorialId,
    data: EditorialUpdateDto
  ): Observable<Editorial> {

    return this.http.put<Editorial>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: EditorialId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }


}
