import { UUID } from '../shared/ids';

import { Autor } from './autor';
import { Categoria } from './categoria';

export type LibroId = UUID;
export type UsuarioId = UUID;
export type EditorialId = UUID;


/* =========================
   Modelo base
========================= */

export interface Libro {

    id_libro: LibroId;

    titulo: string;

    isbn: string;

    anio_publicacion: number;

    id_categoria?: UUID;

    id_editorial?: UUID;

    fecha_creacion?: Date;

}




export interface LibroDetalle extends Libro {

    categoria?: Categoria;

    autores?: Autor[];

    editorial?: EditorialResumen;

}





export interface LibroCreateDto {
    titulo: string;
    isbn: string;
    anio_publicacion: number;
    id_usuario_crea?: UsuarioId;
}





export interface LibroUpdateDto {
    titulo?: string;
    isbn?: string;
    anio_publicacion?: number;
    id_usuario_edita: UsuarioId;
}




export interface EditorialResumen {

    id_editorial: EditorialId;

    nombre: string;

}