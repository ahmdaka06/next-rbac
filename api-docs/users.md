# Users API

Base path: `/api/v1/users`

Semua endpoint user membutuhkan header `Authorization: Bearer <accessToken>`.

## Create User

### `POST /api/v1/users/`

Membuat user baru dengan role tertentu.

**Permission:** `user.create`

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
  "message": "user created successfully",
  "data": {
    "id": 2,
    "name": "Admin User",
    "email": "admin@example.com",
    "role_id": 1,
    "role": {
      "id": 1,
      "name": "super_admin",
      "description": "Super Administrator",
      "created_at": "2026-04-18T00:00:00Z",
      "updated_at": "2026-04-18T00:00:00Z",
      "deleted_at": null
    },
    "created_at": "2026-04-18T00:00:00Z",
    "updated_at": "2026-04-18T00:00:00Z",
    "deleted_at": null
  }
}
```

Field `password` tidak dikirim pada response JSON.

**Error umum:** `400` email sudah digunakan, `404` role tidak ditemukan.

## Get All Users

### `GET /api/v1/users/`

Mengambil daftar user dengan pagination dan filter.

**Permission:** `user.read`

**Query Parameters**

- `page`: nomor halaman, default `1`
- `page_size`: jumlah data per halaman, default `10`
- `search`: pencarian user
- `sort_by`: kolom sorting, default `created_at`
- `sort_dir`: arah sorting, default `desc`
- `deleted_at`: isi `true` atau `1` untuk hanya mengambil data soft-deleted
- `role_id`: filter berdasarkan role

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": {
    "items": [
      {
        "id": 1,
        "name": "Admin User",
        "email": "admin@example.com",
        "role_id": 1,
        "role": {
          "id": 1,
          "name": "admin",
          "description": "Administrator role"
        },
        "created_at": "2026-04-18T00:00:00Z",
        "updated_at": "2026-04-18T00:00:00Z",
        "deleted_at": null
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 10,
    "total_pages": 1
  }
}
```

## Get User by ID

### `GET /api/v1/users/{id}`

Mengambil detail user berdasarkan ID.

**Permission:** `user.read`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": {
    "id": 1,
    "name": "Super Admin",
    "email": "superadmin@mail.com",
    "role_id": 1,
    "role": {
      "id": 1,
      "name": "super_admin",
      "description": "Super Administrator",
      "created_at": "2026-04-18T00:00:00Z",
      "updated_at": "2026-04-18T00:00:00Z",
      "deleted_at": null
    },
    "created_at": "2026-04-18T00:00:00Z",
    "updated_at": "2026-04-18T00:00:00Z",
    "deleted_at": null
  }
}
```

**Error umum:** `400` ID tidak valid, `404` user tidak ditemukan.

## Update User

### `PUT /api/v1/users/{id}`

Mengubah data user. Password tidak diubah lewat endpoint ini.

**Permission:** `user.update`

**Request Body**

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "role_id": 1
}
```

**Response 200:** object user terbaru dengan message `user updated successfully`.

**Error umum:** `400` email sudah digunakan, `404` user/role tidak ditemukan.

## Delete User

### `DELETE /api/v1/users/{id}`

Menghapus user berdasarkan ID.

**Permission:** `user.delete`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "user deleted successfully",
  "data": null
}
```
