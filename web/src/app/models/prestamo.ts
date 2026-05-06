import { UUID } from '../shared/ids';

export type PrestamoId = UUID;
export type UsuarioId = UUID;


/* Estados permitidos */
export enum EstadoPrestamo {
    ACTIVO = 'activo',
    DEVUELTO = 'devuelto',
    VENCIDO = 'vencido'
}


/* Respuesta del backend */
export interface Prestamo {
    id_prestamo: PrestamoId;

    id_usuario: UsuarioId;

    fecha_prestamo: string;
    fecha_devolucion_estimada: string;
    fecha_devolucion_real?: string | null;

    estado: EstadoPrestamo;

    fecha_creacion?: string | null;
}


/* POST */
export interface PrestamoCreateDto {
    id_usuario: UsuarioId;

    fecha_prestamo: string;
    fecha_devolucion_estimada: string;

    estado: EstadoPrestamo;

    id_usuario_crea?: UsuarioId;
}


/* PUT/PATCH */
export interface PrestamoUpdateDto {
    fecha_devolucion_real?: string;
    estado?: EstadoPrestamo;
    id_usuario_edita: UsuarioId;
}