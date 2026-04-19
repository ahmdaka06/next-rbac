# Permissions API

Base path permission: `/api/v1/permissions`

Base path role-permission: `/api/v1/roles`

Semua endpoint permission membutuhkan header `Authorization: Bearer <accessToken>`.

## Create Permission

### `POST /api/v1/permissions/`

Membuat permission baru.

**Permission:** `permission.create`

**Request Body**

```json
{
  "name": "role.create",
  "description": "Create role"
}
```

**Validasi**

- `name`: wajib, 3-100 karakter
- `description`: opsional, maksimal 255 karakter

**Response 201:** object permission.

**Error umum:** `400` request tidak valid atau nama sudah digunakan.

## Get All Permissions

### `GET /api/v1/permissions/`

Mengambil semua permission.

**Permission:** `permission.read`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "success",
  "data": []
}
```

## Get Permission By ID

### `GET /api/v1/permissions/{id}`

Mengambil detail permission berdasarkan ID.

**Permission:** `permission.read`

**Response 200:** object permission.

**Error umum:** `400` ID tidak valid, `404` permission tidak ditemukan.

## Update Permission

### `PUT /api/v1/permissions/{id}`

Mengubah data permission.

**Permission:** `permission.update`

**Request Body**

```json
{
  "name": "role.update",
  "description": "Update role"
}
```

**Response 200:** object permission terbaru.

## Delete Permission

### `DELETE /api/v1/permissions/{id}`

Menghapus permission berdasarkan ID.

**Permission:** `permission.delete`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "permission deleted successfully",
  "data": null
}
```

## Assign Permission To Role

### `POST /api/v1/roles/{role_id}/permissions`

Menambahkan permission ke role.

**Permission:** `permission.update`

**Request Body**

```json
{
  "permission_id": 1
}
```

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "permission assigned to role successfully",
  "data": null
}
```

**Error umum:** `404` role/permission tidak ditemukan, `400` permission sudah terpasang.

## Get Permissions By Role

### `GET /api/v1/roles/{role_id}/permissions`

Mengambil daftar permission milik role.

**Permission:** `permission.read`

**Response 200:** array permission.

## Remove Permission From Role

### `DELETE /api/v1/roles/{role_id}/permissions/{permission_id}`

Menghapus permission dari role.

**Permission:** `permission.update`

**Response 200**

```json
{
  "statusCode": 200,
  "status": "success",
  "message": "permission removed from role successfully",
  "data": null
}
```
