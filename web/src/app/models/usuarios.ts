import { UUID } from '../shared/ids';

export type UsuarioId = UUID;


export enum RolUsuario {
    ADMIN = 'Admin',
    EMPLEADO = 'Empleado'
}


/* Response */
export interface Usuario {
    id_usuario: UsuarioId;
    nombre_usuario: string;
    rol: RolUsuario;
    activo: boolean;
    fecha_creacion: string;
    fecha_edicion?: string | null;
}


/* POST */
export interface UsuarioCreateDto {
    nombre_usuario: string;
    rol: RolUsuario;
    contrasena: string;
    activo?: boolean;
}


/* PUT/PATCH */
export interface UsuarioUpdateDto {
    nombre_usuario?: string;
    rol?: RolUsuario;
    contrasena?: string;
    activo?: boolean;
}