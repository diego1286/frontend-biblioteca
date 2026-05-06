import { UUID } from '../shared/ids';

export type DetallePrestamoId = UUID;
export type PrestamoId = UUID;
export type EjemplarId = UUID;
export type UsuarioId = UUID;


/* Response */
export interface DetallePrestamo {
    id_detalle: DetallePrestamoId;

    id_prestamo: PrestamoId;
    id_ejemplar: EjemplarId;

    fecha_creacion?: string | null;
}


/* POST */
export interface DetallePrestamoCreateDto {
    id_prestamo: PrestamoId;
    id_ejemplar: EjemplarId;

    id_usuario_crea?: UsuarioId;
}


/* PUT/PATCH */
export interface DetallePrestamoUpdateDto {
    id_usuario_edita: UsuarioId;
}