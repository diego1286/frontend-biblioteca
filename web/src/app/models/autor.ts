import { UUID } from '../shared/ids';


export type AutorId = UUID;
export type UsuarioId = UUID;



export enum Nacionalidad {
    COLOMBIANA = 'Colombiana',
    ARGENTINA = 'Argentina',
    MEXICANA = 'Mexicana',
    PERUANA = 'Peruana',
    CHILENA = 'Chilena',
    ECUATORIANA = 'Ecuatoriana',
    VENEZOLANA = 'Venezolana',
    ESPANOLA = 'Española'
}


/* Respuesta del backend */
export interface Autor {
    id_autor: AutorId;
    nombre: string;
    apellido: string;
    nacionalidad: Nacionalidad;
    fecha_creacion?: Date | null;
}


/*POST */
export interface AutorCreateDto {
    nombre: string;
    apellido: string;
    nacionalidad: Nacionalidad;
    id_usuario_crea?: UsuarioId;
}


/*  PUT/PATCH */
export interface AutorUpdateDto {
    nombre?: string;
    apellido?: string;
    nacionalidad?: Nacionalidad;
    id_usuario_edita: UsuarioId;
}