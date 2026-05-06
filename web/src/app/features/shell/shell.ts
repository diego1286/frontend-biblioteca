import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

import { AuditContextService } from '../../core/audit-context.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    RippleModule
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {

  private router = inject(Router);
  private audit = inject(AuditContextService);

  logout(): void {
    this.audit.clear();              // 🔐 limpia usuario
    this.router.navigate(['/login']); // 🚀 redirige
  }

}