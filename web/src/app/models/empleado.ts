import { UUID } from '../shared/ids';

export type EmpleadoId = UUID;
export type UsuarioId = UUID;


/* =========================
   Enums
========================= */

export enum EstadoEmpleado {
    ACTIVO = 'activo',
    INACTIVO = 'inactivo',
    SUSPENDIDO = 'suspendido'
}

export enum TipoContrato {
    TERMINO_FIJO = 'Termino fijo',
    TERMINO_INDEFINIDO = 'Termino indefinido',
    PRESTACION_SERVICIOS = 'Prestacion servicios',
    TEMPORAL = 'Temporal'
}



/* =========================
   Modelo dominio (GET)
========================= */

export interface Empleado {
    id_empleado: EmpleadoId;

    id_usuario: UsuarioId;

    cargo: string;


    salario?: number | null;

    /*
    Date python -> string ISO
    Ej: 2024-06-10
    */
    fecha_contratacion: string;

    tipo_contrato: TipoContrato;

    estado: EstadoEmpleado;

    fecha_creacion: string;
}



/* =========================
   DTO Crear
========================= */

export interface EmpleadoCreateDto {
    id_usuario: UsuarioId;

    cargo: string;
    salario?: number | null;
    fecha_contratacion: string;

    tipo_contrato: TipoContrato;

    estado?: EstadoEmpleado;

    id_usuario_creacion: UsuarioId;
}



/* =========================
   DTO Actualizar
========================= */

export interface EmpleadoUpdateDto {
    cargo?: string;

    salario?: number | null;

    tipo_contrato?: TipoContrato;

    estado?: EstadoEmpleado;

    id_usuario_edita?: UsuarioId;
}