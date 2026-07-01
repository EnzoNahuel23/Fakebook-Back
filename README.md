# Anti-Social Net API - Backend

API REST para la red social Fakebook, desarrollada con Node.js + Express + MongoDB para las materias Estrategia de Persistencia y Construcción de Interfaces de Usuario (UnaHur).

## Tecnologías

- Node.js + Express 5
- Mongoose 9 + MongoDB
- mongodb-memory-server (modo desarrollo sin MongoDB instalado)
- Redis (caché de publicaciones)
- Multer (subida de imágenes)
- Swagger (documentación interactiva)

## Instalación y uso

```bash
npm install
npm start
```

El servidor corre en `http://localhost:3000`.

Por defecto usa `mongodb-memory-server` (base en memoria con seed automático). Para usar una MongoDB propia o con Docker, configurar `MONGO_URI` en `.env`.

## Endpoints

Base: `http://localhost:3000/api`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/usuarios | Crear usuario |
| GET | /api/usuarios | Listar usuarios |
| GET | /api/usuarios/:nickName | Obtener usuario por nick |
| POST | /api/publicaciones | Crear publicación |
| GET | /api/publicaciones | Listar publicaciones |
| GET | /api/publicaciones/:id | Detalle de publicación |
| PUT | /api/publicaciones/:id/etiquetas | Agregar etiquetas |
| POST | /api/comentarios | Crear comentario |
| GET | /api/comentarios/publicacion/:postId | Comentarios de un post |
| GET | /api/etiquetas | Listar etiquetas |
| POST | /api/archivos | Subir imagen |

Documentación interactiva en `/api/docs`.

## Docker

```bash
docker compose up -d
```

Levanta MongoDB + Redis + Mongo-Express + RedisInsight.

## Seed

Al iniciar, si la base está vacía, se cargan automáticamente:
- 10 usuarios de prueba (`pixelhunter`, `codewizard`, etc.)
- 20 publicaciones con memes argentinos
- 8 etiquetas en español
- 20 comentarios

Usuarios disponibles: `pixelhunter`, `codewizard`, `neonbyte`, `bugslayer`, `devnoob`, `matrixghost`, `cloudrunner`, `debuggingking`, `syntheticmind`, `bytefury`.

## Variables de entorno (.env)

```
MONGO_ROOT_USERNAME=root
MONGO_ROOT_PASSWORD=example
REDIS_PASSWORD=redispass
MONGO_URI=mongodb://root:example@localhost:27017/redantisocial
```

## Repositorio del Frontend

[Fakebook - Interfaz de Usuario](https://github.com/tu-usuario/antiSocialNetInterfazDeUsuario)
