import { Routes } from '@angular/router';

import { auditUserGuard } from './core/audit-user.guard';


export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        loadComponent: () =>
            import('./features/login/login')
                .then(m => m.Login)
    },

    {
        path: 'app',
        canActivate: [auditUserGuard],

        loadComponent: () =>
            import('./features/shell/shell')
                .then(m => m.Shell),

        children: [

            {
                path: '',
                redirectTo: 'usuarios',
                pathMatch: 'full'
            },

            {
                path: 'usuarios',
                loadComponent: () =>
                    import('./features/usuarios/usuarios')
                        .then(m => m.Usuarios)
            },

            {
                path: 'libros',
                loadComponent: () =>
                    import('./features/libros/libros')
                        .then(m => m.Libros)
            },

            {
                path: 'categorias',
                loadComponent: () =>
                    import('./features/categorias/categorias')
                        .then(m => m.Categorias)
            },
            {
                path: 'autores',
                loadComponent: () =>
                    import('./features/autores/autores')
                        .then(m => m.Autores)
            },
            {
                path: 'prestamos',
                loadComponent: () =>
                    import("./features/prestamos/prestamos")
                        .then(m => m.Prestamos)
            },
            {
                path: "reservas",
                loadComponent: () =>
                    import("./features/reservas/reservas")
                        .then(m => m.Reservas)
            },
            {
                path: "multas",
                loadComponent: () =>
                    import("./features/multas/multas")
                        .then(m => m.Multas)
            }
        ]
    },

    {
        path: '**',
        redirectTo: 'login'
    }

];