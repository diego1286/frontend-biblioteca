import { UUID } from '../shared/ids';

export type MultaId = UUID;
export type PrestamoId = UUID;
export type UsuarioId = UUID;


/* =========================
catálogo motivos
========================= */

export enum MotivoMulta {
    RETRASO = 'Retraso',
    DANO = 'Daño',
    PERDIDA = 'Pérdida',
    OTRO = 'Otro'
}



/* =========================
Modelo dominio (GET)
========================= */

export interface Multa {
    id_multa: MultaId;

    monto: number;

    motivo: MotivoMulta | string;

    id_prestamo: PrestamoId;
}



/* =========================
DTO Crear
========================= */

export interface MultaCreateDto {
    monto: number;

    motivo: MotivoMulta | string;

    id_prestamo: PrestamoId;

    id_usuario_crea: UsuarioId;
}



/* =========================
DTO Actualizar
========================= */

export interface MultaUpdateDto {
    monto?: number;

    motivo?: MotivoMulta | string;
}