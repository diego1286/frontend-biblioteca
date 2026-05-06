import { UUID } from '../shared/ids';
import { Libro } from './libro';

export type EditorialId = UUID;


/* =========================
   Enum país 
========================= */

export enum PaisEditorial {
    COLOMBIA = 'Colombia',
    ARGENTINA = 'Argentina',
    MEXICO = 'México',
    PERU = 'Perú',
    CHILE = 'Chile',
    ECUADOR = 'Ecuador',
    ESPANA = 'España'
}



/* =========================
   Modelo dominio (GET)
========================= */

export interface Editorial {
    id_editorial: EditorialId;
    nombre: string;
    pais: PaisEditorial;
}



/* =========================
   DTO creación
========================= */

export interface EditorialCreateDto {
    nombre: string;
    pais: PaisEditorial;
}



/* =========================
   DTO actualización
========================= */

export interface EditorialUpdateDto {
    nombre?: string;
    pais?: PaisEditorial;
}


export interface EditorialDetalle extends Editorial {
    libros?: Libro[];
}