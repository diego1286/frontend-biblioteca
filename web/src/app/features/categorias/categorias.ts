import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmDialogModule } from 'primeng/confirmdialog'; // <--- ESTE FALTA
import { ToastModule } from 'primeng/toast';

import { ConfirmationService, MessageService } from 'primeng/api';
import { CategoriaService } from '../../core/services/categoria-service';
import { Categoria, CategoriaCreateDto, CategoriaUpdateDto } from '../../models/categoria';


@Component({
  selector: 'app-categorias',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [
    MessageService,
    ConfirmationService
  ],

  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias implements OnInit {
  private categoriaService = inject(CategoriaService);
  private cdr = inject(ChangeDetectorRef);

  categorias: Categoria[] = [];
  loading = false;
  visible = false;
  modoEdicion = false;

  categoriaEditandoId: string | null = null;
  categoriaForm: CategoriaCreateDto = this.crearFormulario();

  private crearFormulario(): CategoriaCreateDto {
    return {
      nombre: "",
      descripcion: " ",
    }
  }


  ngOnInit(): void {
    this.listarCategoria();

  }

  listarCategoria(): void {
    this.loading = true;

    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias = [...data];
        this, this.loading = false;
        this.cdr.detectChanges();
      },
      error: (e) => {
        console.error(e);
        this.loading = false;
      }
    })
  }

  nuevaCategoria(): void {
    this.modoEdicion = false;
    this.categoriaEditandoId = null;
    this.categoriaForm = this.crearFormulario();
    this.visible = true;
  }


  editarCategoria(cat: Categoria): void {
    this.modoEdicion = true;
    this.categoriaEditandoId = cat.id_categoria;

    this.categoriaForm = {
      nombre: cat.nombre,
      descripcion: cat.descripcion || " "
    };
    this.visible = true;

  }

  guardarCategoria(): void {
    if (!this.validarFormulario()) {
      return;
    }
    if (this.modoEdicion) {
      this.actualizarCategoria();
      return;
    }
    this.categoriaService
      .crear(this.categoriaForm)
      .subscribe({

        next: () => {
          this.visible = false;
          this.listarCategoria();
        },

        error: e => {
          console.error(e);
          alert('Error creando categoría');
        }

      });
  }

  actualizarCategoria(): void {

    if (!this.categoriaEditandoId) {
      return;
    }

    const payload: CategoriaUpdateDto = {
      ...this.categoriaForm
    };

    this.categoriaService
      .actualizar(
        this.categoriaEditandoId,
        payload
      )
      .subscribe({

        next: () => {
          this.visible = false;
          this.listarCategoria();
        },

        error: e => {
          console.error(e);
          alert('Error actualizando categoría');
        }

      });

  }

  eliminarCategoria(id: string): void {

    const confirmar =
      confirm('¿Eliminar categoría?');

    if (!confirmar) {
      return;
    }

    this.categoriaService
      .eliminar(id)
      .subscribe({

        next: () => this.listarCategoria(),

        error: e => {
          console.error(e);
          alert(
            'No se puede eliminar (puede tener libros asociados)'
          );
        }

      });

  }

  validarFormulario(): boolean {

    if (!this.categoriaForm.nombre
      || this.categoriaForm.nombre.trim().length < 2) {

      alert('Nombre inválido');
      return false;
    }

    return true;
  }

}






