# API Documentation

Dokumentasi ini mengikuti endpoint yang terdaftar di aplikasi Fiber pada base path:

```text
/api/v1
```

Default port berasal dari `APP_PORT`; jika kosong aplikasi memakai port `5000`.

## Format Response

Semua response sukses memakai format berikut:

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": {}
}
```

Response error memakai format:

```json
{
  "statusCode": 400,
  "status": "error",
  "message": "validation failed",
  "errors": {}
}
```

## Authentication

Endpoint berikut bersifat public:

- `GET /api/v1/health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`

Endpoint `GET /api/v1/auth/me` dan semua endpoint role, permission, serta user membutuhkan access token pada header:

```http
Authorization: Bearer <accessToken>
```

Endpoint protected di luar `/auth/me` juga membutuhkan permission sesuai modul, misalnya `role.read`, `permission.update`, atau `user.delete`.

## Modules

- [Auth](./auth.md)
- [Roles](./roles.md)
- [Permissions](./permissions.md)
- [Users](./users.md)

## Health Check

### `GET /api/v1/health`

Mengecek API dapat diakses.

**Response 200**

```json
{
  "message": "Welcome to the RBAC API"
}
```
