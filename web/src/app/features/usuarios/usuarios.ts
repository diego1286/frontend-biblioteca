import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';

import {
  ConfirmationService,
  MessageService
} from 'primeng/api';

import { UsuarioService } from '../../core/services/usuario-service';
import {
  Usuario, UsuarioCreateDto,
  UsuarioUpdateDto
} from '../../models/usuarios';

@Component({
  selector: 'app-usuarios',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    DialogModule,
    InputTextModule,
    ToastModule,
    ConfirmDialogModule,
    PasswordModule,
    DividerModule,
    SelectModule
  ],
  providers: [
    ConfirmationService,
    MessageService
  ],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);
  private confirm = inject(ConfirmationService);
  private toast = inject(MessageService);

  usuarios: Usuario[] = [];

  loading: boolean = false;
  mostrarDialog = false;
  editando = false;

  usuarioForm: any = {
    nombre_usuario: '',
    rol: 'Empleado',
    contrasena: '',
    activo: true
  };

  usuarioEditId = '';

  roles = [
    { label: 'Administrador', value: 'Administrador' },
    { label: 'Empleado', value: 'Empleado' }
  ];


  ngOnInit(): void {
    this.listarUsuarios();


  }
  listarUsuarios(): void {

    this.loading = true;

    this.usuarioService.listar().subscribe({
      next: (data) => {

        this.usuarios = data;
        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error('Error consultando usuarios:', err);
        this.loading = false;
      }
    });

  }
  nuevoUsuario() {

    this.editando = false;

    this.usuarioForm = {
      nombre_usuario: '',
      rol: 'Empleado',
      contrasena: '',
      activo: true
    };

    this.mostrarDialog = true;
  }

  editarUsuario(usuario: Usuario) {

    this.editando = true;

    this.usuarioEditId = usuario.id_usuario;

    this.usuarioForm = {
      nombre_usuario: usuario.nombre_usuario,
      rol: usuario.rol,
      activo: usuario.activo,
      contrasena: ''
    };

    this.mostrarDialog = true;
  }

  guardarUsuario() {

    if (this.editando) {

      const payload: UsuarioUpdateDto = {
        ...this.usuarioForm
      };

      this.usuarioService.actualizar(
        this.usuarioEditId,
        payload
      ).subscribe(() => {

        this.toast.add({
          severity: 'success',
          summary: 'Actualizado'
        });

        this.mostrarDialog = false;
        this.listarUsuarios();

      });

    } else {

      const payload: UsuarioCreateDto = {
        ...this.usuarioForm
      };

      this.usuarioService.crear(payload)
        .subscribe(() => {

          this.toast.add({
            severity: 'success',
            summary: 'Usuario creado'
          });

          this.mostrarDialog = false;
          this.listarUsuarios();

        });

    }

  }

  eliminarUsuario(id: string) {

    this.confirm.confirm({

      message: 'Eliminar usuario?',

      accept: () => {

        this.usuarioService.eliminar(id)
          .subscribe(() => {

            this.toast.add({
              severity: 'success',
              summary: 'Eliminado'
            });

            this.listarUsuarios();

          });

      }

    });

  }


  getSeverity(
    activo: boolean
  ): 'success' | 'danger' {

    return activo
      ? 'success'
      : 'danger';
  }



}
