# Auth API

Base path: `/api/v1/auth`

## Register

### `POST /api/v1/auth/register`

Mendaftarkan user baru. Role otomatis menggunakan role bernama `user` dari database.

**Request Body**

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "secret123"
}
```

**Validasi**

- `name`: wajib, 3-100 karakter
- `email`: wajib, format email
- `password`: wajib, minimal 6 karakter

**Response 201**

```json
{
  "statusCode": 201,
  "status": "success",
  "message": "Register success",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": {
        "id": 2,
        "name": "user"
      }
    },
    "accessToken": "<jwt-token>",
    "refreshToken": "<refresh-token>"
  }
}
```

**Error umum:** `400` email sudah digunakan atau validasi gagal, `404` role `user` tidak ditemukan.

## Login

### `POST /api/v1/auth/login`

Login user dan mendapatkan access token serta refresh token.

**Request Body**

```json
{
  "email": "admin@example.com",
  "password": "secret123"
}
```

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "login success",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": {
        "id": 1,
        "name": "super_admin"
      }
    },
    "accessToken": "<jwt-token>",
    "refreshToken": "<refresh-token>"
  }
}
```

**Error umum:** `400` request/validasi tidak valid, `401` kredensial salah.

## Refresh Token

### `POST /api/v1/auth/refresh`

Menukar refresh token yang masih aktif dengan access token dan refresh token baru. Refresh token lama akan dicabut setelah berhasil dipakai.

**Request Body**

```json
{
  "refresh_token": "<refresh-token>"
}
```

**Validasi**

- `refresh_token`: wajib

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "token refreshed",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": {
        "id": 1,
        "name": "super_admin"
      }
    },
    "accessToken": "<new-jwt-token>",
    "refreshToken": "<new-refresh-token>"
  }
}
```

**Error umum:** `400` request/validasi tidak valid, `401` refresh token tidak valid.

## Logout

### `POST /api/v1/auth/logout`

Mencabut refresh token. Endpoint ini public, tetapi request body sebaiknya tetap memakai refresh token yang ingin dicabut.

**Request Body**

```json
{
  "refresh_token": "<refresh-token>"
}
```

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "logout success",
  "data": null
}
```

## Me

### `GET /api/v1/auth/me`

Mengambil profil user login beserta daftar permission role-nya.

**Headers**

```http
Authorization: Bearer <accessToken>
```

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": {
        "id": 1,
        "name": "admin"
      },
      "permissions": [
        {
          "id": 1,
          "name": "role.create",
          "description": "Create role"
        }
      ]
    }
  }
}
```

**Error umum:** `401` token tidak ada/tidak valid.
