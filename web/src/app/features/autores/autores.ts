import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ConfirmDialogModule } from 'primeng/confirmdialog'; // <--- ESTE FALTA
import { ToastModule } from 'primeng/toast';

import { ConfirmationService, MessageService } from 'primeng/api';

import { AutorService } from '../../core/services/autor-service';
import {
  Autor, AutorCreateDto, AutorId,
  AutorUpdateDto, Nacionalidad, UsuarioId
} from '../../models/autor';
import { AuditContextService } from '../../core/audit-context.service';

@Component({
  selector: 'app-autores',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [
    MessageService,
    ConfirmationService
  ],
  templateUrl: './autores.html',
  styleUrl: './autores.css',
})
export class Autores implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private AutorService = inject(AutorService);
  private audit = inject(AuditContextService);

  autores: Autor[] = [];
  loading = true;
  visible = false;
  modoEdicion = false;

  autorEditandoId: AutorId | null = null;
  nacionalidades = Object.values(Nacionalidad);
  get usuarioId() {
    return this.audit.usuarioId();
  }

  autorForm: AutorCreateDto = this.restForm();

  private restForm(): AutorCreateDto {
    return {
      nombre: "",
      apellido: "",
      nacionalidad: Nacionalidad.COLOMBIANA,
      id_usuario_crea: this.usuarioId ?? undefined
    };
  }

  ngOnInit(): void {
    this.listarAutores();
  }

  listarAutores(): void {
    this.AutorService.listar().subscribe({
      next: data => {
        this.autores = data;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
  /*Modal*/
  nuevoAutor(): void {
    this.modoEdicion = false;
    this.autorEditandoId = null;
    this.autorForm = this.restForm();
    this.visible = true;
  }
  editarAutor(autor: Autor): void {
    this.modoEdicion = true;
    this.autorEditandoId = autor.id_autor;
    this.autorForm = {
      nombre: autor.nombre,
      apellido: autor.apellido,
      nacionalidad: autor.nacionalidad,
      id_usuario_crea: this.usuarioId ?? undefined
    };
    this.visible = true;
  }

  guardar(): void {

    if (this.modoEdicion) {
      this.actualizarAutor();
      return;
    }

    this.AutorService.crear(this.autorForm).subscribe({
      next: () => {
        this.visible = false;
        this.listarAutores();
      }
    });
  }

  actualizarAutor(): void {

    if (!this.autorEditandoId) return;

    if (!this.usuarioId) {
      console.error('No hay usuario logueado');
      return;
    }

    const payload: AutorUpdateDto = {
      nombre: this.autorForm.nombre,
      apellido: this.autorForm.apellido,
      nacionalidad: this.autorForm.nacionalidad,
      id_usuario_edita: this.usuarioId
    };

    this.AutorService
      .actualizar(this.autorEditandoId, payload)
      .subscribe({
        next: () => {
          this.visible = false;
          this.listarAutores();
        }
      });
  }

  /* ===================== */
  eliminarAutor(id: AutorId): void {

    if (!confirm('¿Eliminar autor?')) return;

    this.AutorService.eliminar(id).subscribe({
      next: () => this.listarAutores()
    });
  }





}
