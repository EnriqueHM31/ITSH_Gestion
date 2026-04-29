# 📌 ITSH_Gestion - Sistema de Gestión de Espacios Académicos

## 🧾 Nombre del proyecto

**ITSH_Gestion**

Sistema web para la gestión de espacios académicos, horarios, incidencias y mantenimiento dentro de una institución educativa.

---

## 🛠️ Tecnologías utilizadas

### Frontend

- React
- TypeScript
- React Router DOM
- Zustand
- TailwindCSS
- Framer Motion
- Sonner (notificaciones)

### Backend

- Node.js
- Express.js
- MySQL
- MySQL2 (promesas)

---

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/Concurso.git
cd Concurso
2. Backend
cd backend
npm install
🔐 Crear archivo .env

Crear un archivo .env dentro de la carpeta backend con:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=concurso
PORT=3000
▶️ Ejecutar backend
npm run dev
3. Frontend
cd frontend
npm install
npm run dev
🌐 Ejecución del proyecto
Frontend: http://localhost:5173
Backend: http://localhost:3000
👤 Usuarios de prueba
Rol	Correo	Contraseña
Administrador	juan.perez@escuela.edu
	pass123
Académico	maria.lopez@escuela.edu
	pass123
Prefecto	carlos.ramirez@escuela.edu
	pass123
🔐 Autenticación
Login con correo y contraseña
Sesión almacenada en localStorage
Control de acceso por roles
Redirección automática al dashboard si hay sesión activa
📁 Estructura del proyecto
frontend/
├── pages/
├── components/
├── store/
├── routes/

backend/
├── routes/
├── database/
├── index.js

```
