# Etapa 1: Construcción de React
FROM node:18 AS builder
WORKDIR /app/client

#declarar build args que usará Vite
ARG VITE_API_URL
ARG VITE_APP_URL
ARG VITE_FIREBASE_APIKEY
ARG VITE_DISABLE_AUTH=false

#exportarlas como ENV para que Vite las lea
ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_APP_URL=${VITE_APP_URL}
ENV VITE_FIREBASE_APIKEY=${VITE_FIREBASE_APIKEY}
ENV VITE_DISABLE_AUTH=${VITE_DISABLE_AUTH}

# Copiamos solo los archivos necesarios para React
COPY ./client/package.json ./client/package-lock.json ./
RUN npm install

# Luego copiamos el resto del código fuente y construimos la aplicación
COPY ./client ./
RUN npm run build

# Etapa para el servidor Express
FROM node:18
WORKDIR /app/server

# Copiar solo package.json y package-lock.json del servidor
COPY ./server/package*.json ./

# Instalar las dependencias del servidor
RUN npm install

# Copiar el resto del código del servidor
COPY ./server ./

# Copiar los archivos construidos de React (dist) desde la etapa de construcción
# Asegurarse de copiar a /client/dist dentro del contenedor final
COPY --from=builder /app/client/dist /app/client/dist

# Exponer el puerto
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["node", "index.js"]
