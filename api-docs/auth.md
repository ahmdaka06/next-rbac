# Auth API

Base path: `/api/v1/auth`

## Register

### `POST /api/v1/auth/register`

Mendaftarkan user baru dan mengaitkannya dengan role.

**Request Body**

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "secret123",
  "role_id": 1
}
```

**Validasi**

- `name`: wajib, 3-100 karakter
- `email`: wajib, format email
- `password`: wajib, minimal 6 karakter
- `role_id`: wajib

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
        "id": 1,
        "name": "admin"
      }
    },
    "accessToken": "<jwt-token>"
  }
}
```

**Error umum:** `400` email sudah digunakan, `404` role tidak ditemukan.

## Login

### `POST /api/v1/auth/login`

Login user dan mendapatkan access token.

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
        "name": "admin"
      }
    },
    "accessToken": "<jwt-token>"
  }
}
```

**Error umum:** `401` kredensial salah.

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

**Error umum:** `401` token tidak ada/tidak valid, `404` user tidak ditemukan.
