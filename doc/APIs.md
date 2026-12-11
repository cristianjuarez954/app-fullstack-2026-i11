# Documentación de la API - Gestión de Dispositivos (Devices)

Esta API RESTful desarrollada en **Node.js** con **Express** y **MySQL** permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre una base de datos de dispositivos (`Devices`).

* **URL Base:** `http://localhost:8000`
* **Formato de datos:** `JSON` (`application/json`)

---

## Tabla de Contenidos
1. [Obtener todos los dispositivos](#1-obtener-todos-los-dispositivos)
2. [Obtener un dispositivo por ID](#2-obtener-un-dispositivo-por-id)
3. [Crear un nuevo dispositivo](#3-crear-un-nuevo-dispositivo)
4. [Actualizar un dispositivo](#4-actualizar-un-dispositivo)
5. [Eliminar un dispositivo](#5-eliminar-un-dispositivo)
6. [Modelo de Datos](#modelo-de-datos)

---

## Endpoints

### 1. Obtener todos los dispositivos
Devuelve el listado completo de dispositivos registrados en la base de datos.

* **Método:** `GET`
* **Ruta:** `/devices/`
* **Parámetros:** Ninguno

#### Respuestas
* **200 OK:** Consulta exitosa. Devuelve un arreglo de objetos.
  ```json
  [
    {
      "id": 1,
      "name": "Lámpara Living",
      "description": "Luz principal del salón",
      "state": 1,
      "type": 0
    },
    {
      "id": 2,
      "name": "Persiana Dormitorio",
      "description": "Persiana automatizada",
      "state": 0,
      "type": 1
    }
  ]
  ```
* **500 Internal Server Error:** Error al ejecutar la consulta en la base de datos.
  ```json
  {
    "mensaje": "No funciono la consulta"
  }
  ```

---

### 2. Obtener un dispositivo por ID
Busca y devuelve un dispositivo específico según su identificador único (`id`).

* **Método:** `GET`
* **Ruta:** `/devices/:id`
* **Parámetros de Ruta (URL):**
  * `id` *(requerido)*: ID numérico del dispositivo a consultar.

#### Ejemplo de Petición
`GET http://localhost:8000/devices/1`

#### Respuestas
* **200 OK:** Devuelve un arreglo con el objeto del dispositivo encontrado (o vacío `[]` si no existe).
  ```json
  [
    {
      "id": 1,
      "name": "Lámpara Living",
      "description": "Luz principal del salón",
      "state": 1,
      "type": 0
    }
  ]
  ```
* **500 Internal Server Error:** Error en la consulta SQL.
  ```json
  {
    "mensaje": "No funciono la consulta <detalle_del_error>"
  }
  ```

---

### 3. Crear un nuevo dispositivo
Registra un nuevo dispositivo en la tabla `Devices`.

* **Método:** `POST`
* **Ruta:** `/devices/`
* **Headers:** `Content-Type: application/json`
* **Cuerpo de la Petición (Body):**
  ```json
  {
    "name": "Aire Acondicionado",
    "description": "Split frío/calor habitación",
    "state": 0,
    "type": 1
  }
  ```

#### Respuestas
* **200 OK:** Dispositivo insertado correctamente. Devuelve la metadata de inserción de MySQL.
  ```json
  {
    "fieldCount": 0,
    "affectedRows": 1,
    "insertId": 3,
    "serverStatus": 2,
    "warningCount": 0,
    "message": "",
    "protocol41": true,
    "changedRows": 0
  }
  ```
* **500 Internal Server Error:** Error al insertar en la base de datos.
  ```json
  {
    "mensaje": "No funciono la consulta <detalle_del_error>"
  }
  ```

---

### 4. Actualizar un dispositivo
Modifica todos los campos de un dispositivo existente identificado por su `id`.

* **Método:** `PUT`
* **Ruta:** `/devices/:id`
* **Headers:** `Content-Type: application/json`
* **Parámetros de Ruta (URL):**
  * `id` *(requerido)*: ID del dispositivo a actualizar.
* **Cuerpo de la Petición (Body):**
  ```json
  {
    "name": "Aire Acondicionado",
    "description": "Split frío/calor habitación principal",
    "state": 1,
    "type": 1
  }
  ```

#### Ejemplo de Petición
`PUT http://localhost:8000/devices/3`

#### Respuestas
* **200 OK:** Actualización ejecutada. Devuelve la metadata de MySQL.
  ```json
  {
    "fieldCount": 0,
    "affectedRows": 1,
    "insertId": 0,
    "serverStatus": 2,
    "warningCount": 0,
    "message": "(Rows matched: 1  Changed: 1  Warnings: 0",
    "protocol41": true,
    "changedRows": 1
  }
  ```
* **500 Internal Server Error:** Error al actualizar el registro.
  ```json
  {
    "mensaje": "No funciono la consulta <detalle_del_error>"
  }
  ```

---

### 5. Eliminar un dispositivo
Elimina permanentemente un dispositivo de la base de datos según su `id`.

* **Método:** `DELETE`
* **Ruta:** `/devices/:id`
* **Parámetros de Ruta (URL):**
  * `id` *(requerido)*: ID del dispositivo a eliminar.

#### Ejemplo de Petición
`DELETE http://localhost:8000/devices/3`

#### Respuestas
* **200 OK:** Eliminación ejecutada. Devuelve la metadata de MySQL.
  ```json
  {
    "fieldCount": 0,
    "affectedRows": 1,
    "insertId": 0,
    "serverStatus": 2,
    "warningCount": 0,
    "message": "",
    "protocol41": true,
    "changedRows": 0
  }
  ```
* **500 Internal Server Error:** Error al eliminar el registro.
  ```json
  {
    "mensaje": "No funciono la consulta <detalle_del_error>"
  }
  ```

---

## Modelo de Datos

Estructura esperada para el objeto `Device`:

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | `Integer` | Identificador único autogenerado (Clave Primaria). |
| `name` | `String` | Nombre del dispositivo. |
| `description` | `String` | Breve descripción o ubicación del dispositivo. |
| `state` | `Integer / Boolean` | Estado actual del dispositivo (ej. `0` = apagado/cerrado, `1` = encendido/abierto, o valor numérico de intensidad). |
| `type` | `Integer` | Categoría o tipo de dispositivo (ej. `0` = luz/interruptor, `1` = regulable/persiana). |

---