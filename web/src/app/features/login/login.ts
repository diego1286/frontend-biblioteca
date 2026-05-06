import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

import { AuditContextService } from '../../core/audit-context.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private router = inject(Router);
  private audit = inject(AuditContextService);

  usuario = '';
  password = '';

  login() {

    if (!this.usuario || !this.password) {
      alert('Ingrese usuario y contraseña');
      return;
    }

    /*  SIMULACIÓN */
    const usuarioIdFake = 'b8374146-0ed6-4f8f-a450-2d0c47325d3a';

    /*  AQUÍ ESTÁ LA CLAVE */
    this.audit.select(usuarioIdFake);

    /*  REDIRECCIÓN */
    this.router.navigate(['/app/usuarios']);

  }

}