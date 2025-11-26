# Documentación de API - Security API

## Información General

- **Base URL**: `http://localhost:7071`
- **Versión**: 2.0.0
- **Formato**: JSON
- **Autenticación**: Bearer Token (JWT)

## Endpoints de Autenticación

### POST /login

Inicia sesión con credenciales de usuario.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response 200:**
```json
{
  "status": true,
  "data": {
    "user": {
      "id": 1,
      "username": "testuser",
      "nombre": "Test",
      "apellido": "User",
      "email": "test@example.com",
      "esactivedirectory": false
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Response 404:**
```json
{
  "status": false,
  "error": {
    "code": 404,
    "message": "User does not exist"
  }
}
```

---

### POST /forgot-password

Solicita el restablecimiento de contraseña enviando un email con un token.

**Request Body:**
```json
{
  "username": "string"
}
```

**Response 200:**
```json
{
  "status": true,
  "data": {
    "email": "user@example.com"
  }
}
```

**Response 404:**
```json
{
  "status": false,
  "error": {
    "code": 404,
    "message": "User does not exist"
  }
}
```

**Response 403:**
```json
{
  "status": false,
  "error": {
    "code": 403,
    "message": "Active Directory user cannot reset password"
  }
}
```

---

### POST /reset-password

Restablece la contraseña usando el token recibido por email.

**Request Body:**
```json
{
  "token": "string",
  "password": "string"
}
```

**Response 200:**
```json
{
  "status": true,
  "data": null
}
```

**Response 400:**
```json
{
  "status": false,
  "error": {
    "code": 400,
    "message": "Token and password are required"
  }
}
```

**Response 401:**
```json
{
  "status": false,
  "error": {
    "code": 401,
    "message": "Token has expired"
  }
}
```

---

### POST /check-reset-token

Valida si un token de restablecimiento de contraseña es válido.

**Request Body:**
```json
{
  "token": "string"
}
```

**Response 200:**
```json
{
  "status": true,
  "data": null
}
```

**Response 401:**
```json
{
  "status": false,
  "error": {
    "code": 401,
    "message": "Token has expired"
  }
}
```

---

### GET /my-info

Obtiene la información del usuario autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response 200:**
```json
{
  "status": true,
  "data": {
    "id": 1,
    "username": "testuser",
    "nombre": "Test",
    "apellido": "User",
    "email": "test@example.com",
    "esactivedirectory": false,
    "roles": [
      {
        "id": 1,
        "name": "Admin"
      }
    ],
    "hierarchy": [...]
  }
}
```

**Response 401:**
```json
{
  "status": false,
  "error": {
    "code": 401,
    "message": "Token not provided"
  }
}
```

---

### GET /my-info/:userId

Obtiene la información de un usuario específico por ID.

**Headers:**
```
Authorization: Bearer {token}
```

**Path Parameters:**
- `userId` (number): ID del usuario

**Response 200:**
```json
{
  "status": true,
  "data": {
    "id": 1,
    "username": "testuser",
    "nombre": "Test",
    "apellido": "User",
    "email": "test@example.com",
    ...
  }
}
```

---

### GET /access-token/check

Verifica si un token de acceso es válido.

**Query Parameters:**
- `token` (string): Token JWT a verificar

**Response 200:**
```json
{
  "status": true,
  "data": {
    "user": {
      "id": 1,
      "username": "testuser",
      ...
    }
  }
}
```

**Response 401:**
```json
{
  "status": false,
  "error": {
    "code": 401,
    "message": "Token is not valid"
  }
}
```

---

## Códigos de Estado HTTP

- `200` - OK: Solicitud exitosa
- `400` - Bad Request: Parámetros inválidos o faltantes
- `401` - Unauthorized: Token inválido o faltante
- `403` - Forbidden: Acceso denegado
- `404` - Not Found: Recurso no encontrado
- `500` - Internal Server Error: Error del servidor

## Autenticación

La mayoría de los endpoints requieren autenticación mediante JWT. Para autenticarse:

1. Realizar login en `/login` para obtener un token
2. Incluir el token en el header `Authorization`:

```
Authorization: Bearer {token}
```

## Manejo de Errores

Todos los errores siguen el siguiente formato:

```json
{
  "status": false,
  "error": {
    "code": 400,
    "message": "Descripción del error",
    "details": {} // Opcional
  }
}
```

## Rate Limiting

La API implementa rate limiting para prevenir abuso:
- **Límite**: 100 solicitudes por IP cada 15 minutos
- **Endpoint afectado**: `/api/*`

## Documentación Interactiva

Para documentación interactiva completa, visita:
```
http://localhost:7071/documentation
```

## Ejemplos de Uso

### Login y obtención de token

```bash
curl -X POST http://localhost:7071/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### Obtener información del usuario

```bash
curl -X GET http://localhost:7071/my-info \
  -H "Authorization: Bearer {token}"
```

### Solicitar restablecimiento de contraseña

```bash
curl -X POST http://localhost:7071/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser"
  }'
```

