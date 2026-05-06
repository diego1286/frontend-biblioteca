import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageService, ConfirmationService } from 'primeng/api';

import { MultaService } from '../../core/services/multa-service';
import { AuditContextService } from '../../core/audit-context.service';
import { Multa, MultaCreateDto, MultaId, MotivoMulta } from '../../models/multa';

@Component({
  selector: 'app-multas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    ToastModule,
    ConfirmDialogModule,
    SelectModule,
    InputNumberModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './multas.html'
})
export class Multas implements OnInit {
  private multaService = inject(MultaService);
  private audit = inject(AuditContextService);
  private cdr = inject(ChangeDetectorRef);
  private toast = inject(MessageService);
  private confirm = inject(ConfirmationService);

  multas: Multa[] = [];
  loading = true;
  visible = false;
  modoEdicion = false;
  multaEditandoId: MultaId | null = null;

  // Opciones del Enum
  motivos = Object.values(MotivoMulta).map(m => ({ label: m, value: m }));

  get usuarioId() {
    return this.audit.usuarioId();
  }

  multaForm: MultaCreateDto = this.resetForm();

  private resetForm(): MultaCreateDto {
    return {
      monto: 0,
      motivo: MotivoMulta.RETRASO,
      id_prestamo: '' as any,
      id_usuario_crea: this.usuarioId as any
    };
  }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.multaService.listar().subscribe({
      next: (data) => {
        this.multas = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => this.loading = false
    });
  }

  nuevaMulta(): void {
    this.modoEdicion = false;
    this.multaEditandoId = null;
    this.multaForm = this.resetForm();
    this.visible = true;
  }

  editarMulta(multa: Multa): void {
    this.modoEdicion = true;
    this.multaEditandoId = multa.id_multa;
    this.multaForm = {
      monto: multa.monto,
      motivo: multa.motivo,
      id_prestamo: multa.id_prestamo,
      id_usuario_crea: this.usuarioId as any
    };
    this.visible = true;
  }

  guardar(): void {
    if (this.modoEdicion && this.multaEditandoId) {
      this.multaService.actualizar(this.multaEditandoId, {
        monto: this.multaForm.monto,
        motivo: this.multaForm.motivo
      }).subscribe({
        next: () => {
          this.toast.add({ severity: 'success', summary: 'Actualizado', detail: 'Multa actualizada correctamente' });
          this.finalizarAccion();
        }
      });
    } else {
      this.multaService.crear(this.multaForm).subscribe({
        next: () => {
          this.toast.add({ severity: 'success', summary: 'Creado', detail: 'Multa registrada con éxito' });
          this.finalizarAccion();
        }
      });
    }
  }

  eliminar(id: MultaId): void {
    this.confirm.confirm({
      message: '¿Está seguro de eliminar esta multa?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.multaService.eliminar(id).subscribe({
          next: () => {
            this.toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Registro borrado' });
            this.listar();
          }
        });
      }
    });
  }

  private finalizarAccion(): void {
    this.visible = false;
    this.listar();
  }
}