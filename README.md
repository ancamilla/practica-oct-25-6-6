# CreatiMatch - Backend y Frontend

Este es un proyecto de **CreatiMatch**, que incluye un **backend** en **Node.js** con **Express** y un **frontend** en **React.js** con **Vite**. El proyecto está organizado para ser desplegado en un solo repositorio y en un solo servidor.

---

## Índice

- [CreatiMatch - Backend y Frontend](#creatimatch---backend-y-frontend)
  - [Índice](#índice)
  - [Guía Rápida para Levantar el proyecto](#guía-rápida-para-levantar-el-proyecto)
    - [Prerrequisitos](#prerrequisitos)
    - [Scripts Útiles](#scripts-útiles)
  - [🌐 Variables de Entorno](#-variables-de-entorno)
    - [🧩 Template de archivo `.env`:](#-template-de-archivo-env)
  - [Tecnologías Utilizadas](#tecnologías-utilizadas)
    - [Server (Node.js con Express)](#server-nodejs-con-express)
    - [Client (React.js con Vite)](#client-reactjs-con-vite)
  - [Estructura del Proyecto](#estructura-del-proyecto)
  - [Endpoints de la API](#endpoints-de-la-api)
    - [URL de Documentación](#url-de-documentación)
  - [Ramas del Proyecto](#ramas-del-proyecto)
  - [Proveedor de Pasarela de Pago: Paga en Línea](#proveedor-de-pasarela-de-pago-paga-en-línea)
    - [Integración en el Proyecto](#integración-en-el-proyecto)
    - [Flujo Básico de Pago](#flujo-básico-de-pago)
    - [Consideraciones de Seguridad](#consideraciones-de-seguridad)
  - [Despliegue y Construcción](#despliegue-y-construcción)

---

## Guía Rápida para Levantar el proyecto

### Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js y npm](https://nodejs.org/)
- [Git](https://git-scm.com/) (opcional, para clonar repositorios)

Verifica las versiones instaladas:

```bash
node -v
npm -v
```

### Scripts Útiles

- `npm run dev` — Inicia el servidor de desarrollo
- `npm start` — Inicia el servidor de desarrollo
- `npm run build` — Compila para producción

## 🌐 Variables de Entorno

Puedes definentir variables de orno en un archivo `.env` en la raíz del proyecto.

### 🧩 Template de archivo `.env`:

```env
VITE_API_URL=
VITE_APP_URL=
VITE_APP_GOOGLE_CLIENT_ID=
VITE_APP_GOOGLE_SECRET_ID=
NODE_ENV=
VITE_NODE_ENV=
VITE_FIREBASE_APIKEY=
VITE_APP_TWITTER_CLIENT_ID=
```

## Tecnologías Utilizadas

### Server (Node.js con Express)

- **Express.js**: Para el manejo de rutas y la API.
- **Swagger**: Para la documentación de la API.
- **AWS S3**: Para el almacenamiento de archivos.
- **dotenv**: Para la gestión de variables de entorno.
- **Sequelize**: Para la gestión de base de datos.

### Client (React.js con Vite)

- **Vite**: Como herramienta de desarrollo para el frontend.
- **React.js**: Para la interfaz de usuario.
- **Tailwind CSS**: Para el diseño y la maquetación del frontend.
- **Axios**: Para la comunicación con el backend.
- **JWT**: Para el manejo de token de sesión.

---

## Estructura del Proyecto

La estructura de las carpetas en el backend y frontend está organizada de la siguiente manera:

<div style="display:flex; gap:10px;">
<img src="https://i.ibb.co/fqw53dd/Backend-Folder-Diagram.png" alt="Texto alternativo" width="200" />

<img src="https://i.ibb.co/GJ8R3Ph/client-Folder-Diagram.png" alt="Texto alternativo" width="200" />
</div>

## Endpoints de la API

La documentación de los endpoints de la API está disponible a través de Swagger, una herramienta interactiva que permite visualizar, probar y entender fácilmente todas las rutas del backend.

### URL de Documentación

La documentación está disponible en:

Url:
``
https://<tu-dominio>/api/v1/doc
``

Reemplaza `<tu-dominio>` con la URL base de tu entorno desplegado en Render.

Desde esta ruta podrás acceder a todos los endpoints disponibles en la API, tanto para autenticación como para funcionalidades específicas de la plataforma.

## Ramas del Proyecto

- **`main`**: Rama principal destinada a entornos de producción. Solo se hacen _merge_ de versiones estables.
- **`devel`**: Rama de desarrollo donde se integran nuevas funcionalidades y se realizan pruebas antes de pasar a producción.

---\*\*\*\*

## Proveedor de Pasarela de Pago: Paga en Línea

Utilizamos **Paga en Línea** como nuestro proveedor de pasarela de pago para procesar transacciones de forma segura dentro de la plataforma.

### Integración en el Proyecto

La integración se realiza desde el frontend, donde se genera la solicitud de pago y se redirige al usuario a la plataforma de Paga en Línea. Desde el backend, se valida la respuesta del pago y se actualiza el estado de la transacción.

### Flujo Básico de Pago

1. El cliente inicia el proceso de compra.
2. El frontend genera los datos requeridos y redirige al portal de Paga en Línea.
3. El usuario completa el pago en Paga en Línea.
4. Se recibe una notificación (callback) en el backend.
5. Se valida la información de la transacción y se actualiza el estado en la base de datos.

### Consideraciones de Seguridad

- Se utilizan tokens y claves privadas proporcionadas por Paga en Línea, almacenadas en variables de entorno.
- Las respuestas se verifican mediante firma digital para garantizar su autenticidad.
- Toda la comunicación se realiza bajo HTTPS.

## Despliegue y Construcción

La aplicación está desplegada en [**Render**](https://render.com) utilizando contenedores Docker. El flujo de construcción y despliegue es el siguiente:

1. **Construcción de la imagen Docker**:

   En la raíz del proyecto, ejecutar:

   ```bash
   docker build -t creatimatch-app .

   ```

2. **Subida de imagen a Docker Hub**:

   Primero, asegúrate de haber iniciado sesión en Docker Hub:

   ```bash
   docker login
   ```

   Luego, etiqueta la imagen que construiste para que apunte a tu repositorio de Docker Hub (reemplaza `<tu-usuario>` con tu nombre de usuario real):

   ```bash
   docker tag creatimatch-app <tu-usuario>/creatimatch-app:latest
   ```

   Finalmente, sube la imagen al repositorio:

   ```bash
   docker push <tu-usuario>/creatimatch-app:latest
   ```

3. **Despliegue en Render**:

   - Construir imagen docker.
   - Ingresa el nombre de la imagen que subiste (`<tu-usuario>/creatimatch-app:latest`).
   - Configura las variables de entorno necesarias (como `NODE_ENV`, `PORT`, claves de acceso, etc.).
   - Render descargará la imagen y la ejecutará automáticamente.

