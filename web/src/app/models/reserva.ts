import { UUID } from '../shared/ids';

export type ReservaId = UUID;
export type UsuarioId = UUID;
export type LibroId = UUID;


/* =========================
   Enum estados
========================= */

export enum EstadoReserva {
    ACTIVA = 'activa',
    CANCELADA = 'cancelada',
    COMPLETADA = 'completada'
}

export interface Reserva {
    id_reserva: ReservaId;

    id_usuario: UsuarioId;
    id_libro: LibroId;

    estado: EstadoReserva;
}



/* =========================
   DTO Crear
========================= */

export interface ReservaCreateDto {
    id_usuario: UsuarioId;
    id_libro: LibroId;

    estado?: EstadoReserva;

    id_usuario_crea: UsuarioId;
}



/* =========================
   DTO Actualizar
========================= */

export interface ReservaUpdateDto {
    estado?: EstadoReserva;
}