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

import { PrestamoService } from '../../core/services/prestamo-service';
import {
  Prestamo,
  PrestamoCreateDto,
  PrestamoUpdateDto,
  PrestamoId,
  EstadoPrestamo
} from '../../models/prestamo';

import { AuditContextService } from '../../core/audit-context.service';
@Component({
  selector: 'app-prestamos',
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
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css',
})
export class Prestamos implements OnInit {
  private prestamoService = inject(PrestamoService);
  private audit = inject(AuditContextService);
  private cdr = inject(ChangeDetectorRef);

  prestamos: Prestamo[] = [];
  loading = true;

  visible = false;
  modoEdicion = false;

  prestamoEditandoId: PrestamoId | null = null;

  estados = Object.values(EstadoPrestamo);

  get usuarioId() {
    return this.audit.usuarioId();
  }

  prestamoForm: PrestamoCreateDto = this.resetForm();

  private resetForm(): PrestamoCreateDto {
    return {
      id_usuario: this.usuarioId as string,
      fecha_prestamo: this.hoy(),
      fecha_devolucion_estimada: '',
      estado: EstadoPrestamo.ACTIVO,
      id_usuario_crea: this.usuarioId ?? undefined
    };
  }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.prestamoService.listar().subscribe({
      next: (data) => {
        this.prestamos = data;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  nuevo(): void {
    this.modoEdicion = false;
    this.prestamoEditandoId = null;
    this.prestamoForm = this.resetForm();
    this.visible = true;
  }

  editar(p: Prestamo): void {
    this.modoEdicion = true;
    this.prestamoEditandoId = p.id_prestamo;

    this.prestamoForm = {
      id_usuario: p.id_usuario,
      fecha_prestamo: p.fecha_prestamo,
      fecha_devolucion_estimada: p.fecha_devolucion_estimada,
      estado: p.estado,
      id_usuario_crea: this.usuarioId ?? undefined
    };

    this.visible = true;
  }

  guardar(): void {

    if (this.modoEdicion) {
      this.actualizar();
      return;
    }

    this.prestamoService.crear(this.prestamoForm).subscribe({
      next: () => {
        this.visible = false;
        this.listar();
      }
    });
  }

  actualizar(): void {

    if (!this.prestamoEditandoId) return;

    if (!this.usuarioId) {
      console.error('No hay usuario logueado');
      return;
    }

    const payload: PrestamoUpdateDto = {
      estado: this.prestamoForm.estado,
      id_usuario_edita: this.usuarioId
    };

    this.prestamoService
      .actualizar(this.prestamoEditandoId, payload)
      .subscribe({
        next: () => {
          this.visible = false;
          this.listar();
        }
      });
  }

  devolver(p: Prestamo): void {

    if (!this.usuarioId) return;

    const payload: PrestamoUpdateDto = {
      estado: EstadoPrestamo.DEVUELTO,
      fecha_devolucion_real: this.hoy(),
      id_usuario_edita: this.usuarioId
    };

    this.prestamoService
      .actualizar(p.id_prestamo, payload)
      .subscribe(() => this.listar());
  }

  eliminar(id: PrestamoId): void {
    if (!confirm('¿Eliminar préstamo?')) return;

    this.prestamoService.eliminar(id).subscribe({
      next: () => this.listar()
    });
  }

  /* ===================== */
  /* Helpers */
  /* ===================== */

  getSeverity(estado: EstadoPrestamo) {
    switch (estado) {
      case EstadoPrestamo.ACTIVO:
        return 'info';
      case EstadoPrestamo.DEVUELTO:
        return 'success';
      case EstadoPrestamo.VENCIDO:
        return 'danger';
      default:
        return 'secondary';
    }
  }

  private hoy(): string {
    return new Date().toISOString().split('T')[0];
  }
}
