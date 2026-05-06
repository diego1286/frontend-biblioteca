import { UUID } from '../shared/ids';

export type EjemplarId = UUID;
export type LibroId = UUID;
export type UsuarioId = UUID;


/* Estados posibles */
export enum EstadoEjemplar {
    DISPONIBLE = 'disponible',
    PRESTADO = 'prestado',
    DANADO = 'danado',
    EXTRAVIADO = 'extraviado',
    MANTENIMIENTO = 'mantenimiento'
}


/* Response */
export interface Ejemplar {
    id_ejemplar: EjemplarId;

    id_libro: LibroId;

    codigo_barra: string;
    estado: EstadoEjemplar;
    ubicacion: string;

    fecha_creacion?: string | null;
}


/* POST */
export interface EjemplarCreateDto {
    id_libro: LibroId;

    codigo_barra: string;
    estado: EstadoEjemplar;
    ubicacion: string;

    id_usuario_crea?: UsuarioId;
}


/* PUT/PATCH */
export interface EjemplarUpdateDto {
    id_libro?: LibroId;

    codigo_barra?: string;
    estado?: EstadoEjemplar;
    ubicacion?: string;

    id_usuario_edita: UsuarioId;
}