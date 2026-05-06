import { UUID } from '../shared/ids';


export type CategoriaId = UUID;


/* Response del backend */
export interface Categoria {
    id_categoria: CategoriaId;
    nombre: string;
    descripcion?: string | null;
}


/* DTO para POST */
export interface CategoriaCreateDto {
    nombre: string;
    descripcion?: string;
}


/* DTO para PUT/PATCH */
export interface CategoriaUpdateDto {
    nombre?: string;
    descripcion?: string;
}