# Roles API

Base path: `/api/v1/roles`

Semua endpoint role membutuhkan header `Authorization: Bearer <accessToken>`.

## Create Role

### `POST /api/v1/roles/`

Membuat role baru.

**Permission:** `role.create`

**Request Body**

```json
{
  "name": "admin",
  "description": "Administrator role"
}
```

**Validasi**

- `name`: wajib, 3-100 karakter
- `description`: opsional, maksimal 255 karakter

**Response 201**

```json
{
  "statusCode": 201,
  "status": "success",
  "message": "Role created successfully",
  "data": {
    "id": 1,
    "name": "admin",
    "description": "Administrator role",
    "created_at": "2026-04-18T00:00:00Z",
    "updated_at": "2026-04-18T00:00:00Z",
    "deleted_at": null
  }
}
```

## Get All Roles

### `GET /api/v1/roles/`

Mengambil semua role.

**Permission:** `role.read`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "super_admin",
      "description": "Super Administrator",
      "created_at": "2026-04-18T00:00:00Z",
      "updated_at": "2026-04-18T00:00:00Z",
      "deleted_at": null
    }
  ]
}
```

## Get Role by ID

### `GET /api/v1/roles/{id}`

Mengambil detail role berdasarkan ID.

**Permission:** `role.read`

**Response 200:** object role dengan format sama seperti item pada daftar role.

**Error umum:** `400` ID tidak valid, `404` role tidak ditemukan.

## Update Role

### `PUT /api/v1/roles/{id}`

Mengubah data role.

**Permission:** `role.update`

**Request Body**

```json
{
  "name": "manager",
  "description": "Manager role"
}
```

**Response 200:** object role terbaru.

**Error umum:** `400` request tidak valid atau nama role sudah digunakan, `404` role tidak ditemukan.

## Delete Role

### `DELETE /api/v1/roles/{id}`

Menghapus role berdasarkan ID.

**Permission:** `role.delete`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "role deleted successfully",
  "data": null
}
```
