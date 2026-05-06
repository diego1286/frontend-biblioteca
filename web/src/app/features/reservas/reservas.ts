
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { SelectModule } from 'primeng/select';



import { ConfirmationService, MessageService } from 'primeng/api';

import { ReservaService } from '../../core/services/reserva-service';
import {
  Reserva,
  ReservaCreateDto,
  ReservaId,
  EstadoReserva
} from '../../models/reserva';

import { AuditContextService } from '../../core/audit-context.service';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TagModule,
    ToastModule,
    SelectModule
  ],
  providers: [
    MessageService,
    ConfirmationService
  ],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css',
})
export class Reservas implements OnInit {
  private reservaService = inject(ReservaService);
  private audit = inject(AuditContextService);
  private cdr = inject(ChangeDetectorRef);

  reservas: Reserva[] = [];
  loading = true;

  visible = false;
  modoEdicion = false;

  reservaEditandoId: ReservaId | null = null;

  estados = Object.values(EstadoReserva);

  get usuarioId() {
    return this.audit.usuarioId();
  }

  reservaForm: ReservaCreateDto = this.resetForm();

  private resetForm(): ReservaCreateDto {
    return {
      id_usuario: '' as any,
      id_libro: '' as any,
      estado: EstadoReserva.ACTIVA,
      id_usuario_crea: this.usuarioId!
    };
  }

  ngOnInit(): void {
    this.listar();
  }

  /* =========================
     LISTAR
  ========================= */
  listar(): void {
    this.reservaService.listar().subscribe({
      next: (data) => {
        this.reservas = data;
        this.loading = false;

        // 🔥 evita NG0100
        this.cdr.detectChanges();
      }
    });
  }

  /* =========================
     NUEVO
  ========================= */
  nuevaReserva(): void {
    this.modoEdicion = false;
    this.reservaEditandoId = null;
    this.reservaForm = this.resetForm();
    this.visible = true;
  }

  /* =========================
     EDITAR
  ========================= */
  editarReserva(reserva: Reserva): void {
    this.modoEdicion = true;
    this.reservaEditandoId = reserva.id_reserva;

    this.reservaForm = {
      id_usuario: reserva.id_usuario,
      id_libro: reserva.id_libro,
      estado: reserva.estado,
      id_usuario_crea: this.usuarioId!
    };

    this.visible = true;
  }

  /* =========================
     GUARDAR
  ========================= */
  guardar(): void {

    if (this.modoEdicion) {
      this.actualizar();
      return;
    }

    this.reservaService.crear(this.reservaForm).subscribe({
      next: () => {
        this.visible = false;
        this.listar();
      }
    });
  }

  /* =========================
     ACTUALIZAR
  ========================= */
  actualizar(): void {

    if (!this.reservaEditandoId) return;

    const payload = {
      estado: this.reservaForm.estado
    };

    this.reservaService
      .actualizar(this.reservaEditandoId, payload)
      .subscribe({
        next: () => {
          this.visible = false;
          this.listar();
        }
      });
  }

  /* =========================
     ELIMINAR
  ========================= */
  eliminar(id: ReservaId): void {

    if (!confirm('¿Eliminar reserva?')) return;

    this.reservaService.eliminar(id).subscribe({
      next: () => this.listar()
    });
  }

  /* =========================
     ACCIONES NEGOCIO
  ========================= */
  confirmar(reserva: Reserva): void {
    this.reservaService.confirmar(reserva.id_reserva).subscribe({
      next: () => this.listar()
    });
  }

  cancelar(reserva: Reserva): void {
    this.reservaService.cancelar(reserva.id_reserva).subscribe({
      next: () => this.listar()
    });
  }

  /* =========================
     UI helpers
  ========================= */
  getSeverity(estado: EstadoReserva) {
    switch (estado) {
      case EstadoReserva.ACTIVA:
        return 'info';
      case EstadoReserva.COMPLETADA:
        return 'success';
      case EstadoReserva.CANCELADA:
        return 'danger';
      default:
        return 'secondary';
    }
  }
}
