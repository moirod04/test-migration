# Security API v2

API de seguridad para el sistema SGS - Versión migrada a Vite + Express + TypeScript.

## 🚀 Características

-    ✅ TypeScript con tipado estricto
-    ✅ Express.js para el servidor HTTP
-    ✅ Sequelize para acceso a base de datos (SQL Server)
-    ✅ JWT para autenticación
-    ✅ Swagger/OpenAPI para documentación
-    ✅ Jest para testing
-    ✅ Caché con node-cache
-    ✅ Validación de variables de entorno
-    ✅ Manejo de errores robusto
-    ✅ Middleware de seguridad (Helmet, CORS, Rate Limiting)

## 📋 Requisitos Previos

-    Node.js >= 18.0.0
-    SQL Server
-    npm o yarn

## 🛠️ Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Configurar variables de entorno:

```bash
cp env.example .env
```

Editar `.env` con tus credenciales de base de datos y configuración.

## 🏃 Ejecución

### Desarrollo

```bash
npm run dev
```

### Producción

```bash
npm run build
npm start
```

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

## 📚 Documentación

La documentación de la API está disponible en:

```
http://localhost:7071/documentation
```

## 📁 Estructura del Proyecto

```
src/
├── config/          # Configuraciones (DB, env, swagger)
├── controllers/     # Controladores HTTP
├── services/        # Lógica de negocio
├── repositories/    # Acceso a datos
├── models/          # Modelos de Sequelize
│   └── db/          # Modelos de base de datos
│       └── security/
├── middleware/      # Middlewares (auth, error)
├── routes/          # Definición de rutas
├── types/           # Tipos e interfaces TypeScript
├── utils/           # Utilidades
├── validators/      # Validadores de entrada
└── tests/           # Tests
```

## 🔐 Endpoints Principales

### Autenticación

-    `POST /login` - Iniciar sesión
-    `POST /forgot-password` - Solicitar restablecimiento de contraseña
-    `POST /reset-password` - Restablecer contraseña
-    `POST /check-reset-token` - Validar token de restablecimiento
-    `GET /my-info` - Obtener información del usuario actual
-    `GET /my-info/:userId` - Obtener información de un usuario
-    `GET /access-token/check` - Verificar token de acceso

## 🔧 Configuración

### Variables de Entorno

Ver `env.example` para la lista completa de variables de entorno requeridas.

### Base de Datos

La aplicación usa Sequelize con SQL Server. Los modelos se encuentran en `src/models/db/security/`.

## 📝 Scripts Disponibles

-    `npm run dev` - Iniciar servidor en modo desarrollo
-    `npm run build` - Compilar TypeScript
-    `npm start` - Iniciar servidor en producción
-    `npm test` - Ejecutar tests
-    `npm run test:watch` - Ejecutar tests en modo watch
-    `npm run test:coverage` - Generar reporte de cobertura
-    `npm run lint` - Ejecutar linter
-    `npm run lint:fix` - Corregir errores de linting
-    `npm run type-check` - Verificar tipos TypeScript

## 🔄 Diferencias con la Versión Original

Esta es una versión completamente independiente del proyecto original (`security-api`).

**Características principales:**

-    Proyecto independiente sin dependencias del código original
-    Modelos de Sequelize copiados localmente
-    Arquitectura moderna y modular
-    Sin dependencias de BeyondJS

## 📄 Licencia

ISC

## 👥 Contribución

Ver `MEJORAS_Y_RECOMENDACIONES.md` para la lista de mejoras y recomendaciones.
