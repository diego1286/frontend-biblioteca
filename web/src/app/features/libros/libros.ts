import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { ConfirmDialogModule } from 'primeng/confirmdialog'; // <--- ESTE FALTA
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';

import { ConfirmationService, MessageService } from 'primeng/api';

import { LibroService } from '../../core/services/libro-service';
import { CategoriaService } from '../../core/services/categoria-service';
import { AutorService } from '../../core/services/autor-service';

import {
  LibroDetalle,
  LibroCreateDto,
  LibroUpdateDto,
  UsuarioId
} from '../../models/libro';

import { Categoria } from '../../models/categoria';
import { Autor } from '../../models/autor';


@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    SelectModule,
    ConfirmDialogModule,
    ToastModule,
    TagModule
  ],
  providers: [
    MessageService,
    ConfirmationService
  ],
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class Libros implements OnInit {

  private libroService = inject(LibroService);
  private categoriaService = inject(CategoriaService);
  private autorService = inject(AutorService);

  private cdr = inject(ChangeDetectorRef);


  /* =====================
     Estado
   ===================== */

  libros: LibroDetalle[] = [];

  categorias: Categoria[] = [];

  autores: Autor[] = [];

  loading = false;

  visible = false;

  modoEdicion = false;

  libroEditandoId: string | null = null;


  usuarioActualId: UsuarioId =
    'b8374146-0ed6-4f8f-a450-2d0c47325d3a';



  /* =====================
     Formulario
  ===================== */

  libroForm: LibroCreateDto =
    this.crearFormularioLibro();


  private crearFormularioLibro(): LibroCreateDto {

    return {
      titulo: '',
      isbn: '',
      anio_publicacion: 0,
      id_usuario_crea: undefined
    };

  }


  ngOnInit(): void {

    this.inicializarDatos();

  }


  inicializarDatos(): void {

    this.listarLibros();

    this.cargarCatalogos();

  }




  listarLibros(): void {

    this.loading = true;

    this.libroService
      .listar()
      .subscribe({

        next: (data) => {

          this.libros = [...data];

          this.loading = false;

          this.cdr.detectChanges();

        },

        error: (e) => {
          console.error(
            'Error consultando libros',
            e
          );

          this.loading = false;
        }

      });

  }


  cargarCatalogos(): void {

    this.categoriaService
      .listar()
      .subscribe(r => this.categorias = r);


    this.autorService
      .listar()
      .subscribe(r => this.autores = r);

  }





  nuevoLibro(): void {

    this.modoEdicion = false;

    this.libroEditandoId = null;

    this.libroForm =
      this.crearFormularioLibro();

    this.visible = true;

  }


  editarLibro(libro: LibroDetalle): void {

    this.modoEdicion = true;

    this.libroEditandoId =
      libro.id_libro;
    this.libroForm = {
      titulo: libro.titulo,
      isbn: libro.isbn,
      anio_publicacion:
        libro.anio_publicacion,
    };

    this.visible = true;

  }



  /* =====================
     Guardar
  ===================== */

  guardarLibro(): void {

    if (this.modoEdicion) {
      this.actualizarLibro();
      return;
    }

    const payload: LibroCreateDto = {
      ...this.libroForm,
      id_usuario_crea: this.usuarioActualId
    };

    this.libroService
      .crear(payload)
      .subscribe({
        next: () => {
          this.visible = false;
          this.listarLibros();
        },
        error: e => console.error(e)
      });

  }



  actualizarLibro(): void {

    if (!this.libroEditandoId) {
      return;
    }

    const payload: LibroUpdateDto = {

      ...this.libroForm,

      id_usuario_edita:
        this.usuarioActualId

    };


    this.libroService
      .actualizar(
        this.libroEditandoId,
        payload
      )
      .subscribe({

        next: () => {

          this.visible = false;

          this.listarLibros();

        },

        error: e => console.error(e)

      });

  }



  eliminarLibro(id: string): void {

    const confirmar =
      confirm(
        '¿Desea eliminar este libro?'
      );

    if (!confirmar) {
      return;
    }

    this.libroService
      .eliminar(id)
      .subscribe({

        next: () => this.listarLibros(),

        error: e => console.error(e)

      });

  }

}