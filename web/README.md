# 📚 BiblioTech — Sistema de Gestión Bibliotecaria

Bienvenido a **BiblioTech**, una plataforma moderna para la administración de bibliotecas.  
Construida con tecnologías actuales como Angular y PrimeNG, ofrece una experiencia fluida, visualmente atractiva y altamente funcional.

---

## ✨ Características Principales

- 👥 Gestión de usuarios
- 📖 Administración de libros y autores
- 🗂️ Organización por categorías
- 🔄 Control de préstamos y devoluciones
- 📌 Sistema de reservas
- 💰 Gestión de multas
- 🔔 Notificaciones en tiempo real

---

## 🧱 Stack Tecnológico

| Tecnología         | Descripción                                   |
| ------------------ | --------------------------------------------- |
| **Angular 18+**    | Framework principal con Standalone Components |
| **PrimeNG**        | Componentes UI modernos y profesionales       |
| **PrimeIcons**     | Librería oficial de iconos                    |
| **CSS3 + Flexbox** | Diseño responsive y estructurado              |

---

## 🎨 Diseño de Interfaz

### Identidad Visual

- **Color principal:** `#10b981` (Verde Esmeralda)
- **Tipografía:** Moderna y limpia
- **Distribución:** Sidebar lateral + panel principal

### Componentes Incluidos

- 📊 Tablas con paginación
- 🪟 Modales estilizados
- 🔔 Notificaciones toast
- 🔍 Búsquedas dinámicas
- 🧭 Navegación intuitiva

---

## 🔗 Configuración del Backend

Para conectar el frontend con tu servidor backend (FastAPI / Python), configura el archivo:

```ts
src / environments / environment.ts;
```

Contenido:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000',
};
```

### Ejemplo

Si tu backend corre en otra IP:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://192.168.1.50:8000',
};
```

---

## ⚙️ Instalación del Proyecto

### 1. Clonar el repositorio

```bash
git https://github.com/diego1286/frontend-biblioteca.git
cd biblioteca-frontend
```

---

### 2. Instalar dependencias

```bash
npm install
```

Esto instalará Angular, PrimeNG y todas las librerías necesarias.

---

## ▶️ Ejecutar el Frontend

Para levantar el proyecto:

```bash
ng serve -o
```

### ¿Qué hace este comando?

- Compila el proyecto
- Inicia el servidor de desarrollo
- Abre automáticamente el navegador

---

## 🌐 Puerto donde corre el Frontend

Por defecto Angular ejecuta el frontend en:

```bash
http://localhost:4200
```

---

### Cambiar el puerto

Si deseas usar otro puerto:

```bash
ng serve --port 4300
```

Entonces correrá en:

```bash
http://localhost:4300
```

---

## 🚀 Despliegue para Producción

Generar versión optimizada:

```bash
ng build --configuration production
```

Angular generará los archivos listos para desplegar en:

```bash
/dist/
```

---

## Opciones de Despliegue

### Servidor tradicional

Sube la carpeta `dist/` a:

- Nginx
- Apache
- VPS

---

### Plataformas modernas

Puedes desplegar en:

- Vercel
- Netlify
- Firebase Hosting

---

## 🏗️ Arquitectura del Sistema

```text
src/
 ├── app/
 │   ├── core/
 │   ├── shared/
 │   ├── modules/
 │   │   ├── usuarios/
 │   │   ├── libros/
 │   │   ├── prestamos/
 │   │   ├── reservas/
 │   │   └── multas/
 ├── environments/
```

---

## 🧠 Buenas Prácticas Implementadas

- ✔️ Arquitectura escalable
- ✔️ Separación de responsabilidades
- ✔️ Variables de entorno
- ✔️ Componentes reutilizables
- ✔️ Código mantenible

---

## 🔐 Recomendación para FastAPI

Configura CORS:

```python
from fastapi.middleware.cors import CORSMiddleware
```

Permite acceso desde:

```python
http://localhost:4200
```

---

## 🧪 Próximas Mejoras

- 🔑 Autenticación JWT
- 🌙 Modo oscuro
- 📈 Dashboard analítico
- 📄 Exportación PDF/Excel
- 📚 Historial de actividad

---

## 👨‍💻 Autor

Desarrollado con Angular + PrimeNG  
Enfoque profesional, escalable y moderno.

---

## ✨ url del video de la explicacion del Proyecto

> **(https://correoitmedu-my.sharepoint.com/:v:/g/personal/diegoardila1123372_correo_itm_edu_co/IQDivYh2BTl8RZskLFWRx6BqAbgacBthVXZFS-kMbWCQVEo?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=WEZrYi)**

---

# 🚀 Inicio Rápido

```bash
git clone https://github.com/diego1286/frontend-biblioteca.git
cd biblioteca-frontend
npm install
ng serve -o
```

Abrir:

```bash
http://localhost:4200
```
