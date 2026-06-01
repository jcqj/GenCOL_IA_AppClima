# 🌦️ WeatherApp - Aplicación del Clima con Open-Meteo

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![React Native](https://img.shields.io/badge/React%20Native-0.7x-blue)
![Expo](https://img.shields.io/badge/Expo-Latest-black)
![Open-Meteo](https://img.shields.io/badge/API-OpenMeteo-green)
![License](https://img.shields.io/badge/License-MIT-brightgreen)

## 📋 Descripción

WeatherApp es una aplicación móvil desarrollada con React Native y Expo que permite consultar información meteorológica en tiempo real utilizando la API de Open-Meteo.

La aplicación recibe el nombre de una ciudad, obtiene sus coordenadas geográficas mediante la API de Geocodificación de Open-Meteo y posteriormente consulta las condiciones meteorológicas actuales para mostrar información relevante al usuario.

Además, incorpora mecanismos de almacenamiento en caché y soporte para funcionamiento sin conexión, mejorando el rendimiento y la experiencia de uso.

---

## ✨ Características

* 🔍 Búsqueda de ciudades por nombre.
* 🌡️ Consulta de temperatura actual.
* 💧 Visualización de humedad relativa.
* 🌬️ Consulta de velocidad del viento.
* ☁️ Interpretación de códigos meteorológicos.
* 📦 Almacenamiento en caché con expiración.
* 📴 Soporte para funcionamiento offline.
* ⚠️ Manejo de errores y validación de entradas.
* 🔄 Reutilización inteligente de datos almacenados.
* 📱 Compatible con React Native y Expo.

---

## 🏗️ Arquitectura del Proyecto

```text
WeatherApp/
│
├── src/
│   │
│   ├── app/
│   │   └── index.tsx
│   │
│   ├── services/
│   │   └── weatherService.js
│   │
│   └── utils/
│       └── cache.js
│
├── package.json
├── app.json
└── README.md
```

### Componentes principales

| Archivo             | Responsabilidad                  |
| ------------------- | -------------------------------- |
| `index.tsx`         | Interfaz principal de usuario    |
| `weatherService.js` | Consultas a Open-Meteo           |
| `cache.js`          | Gestión del almacenamiento local |
| `AsyncStorage`      | Persistencia de datos            |
| `NetInfo`           | Detección de conectividad        |

---

## 🚀 Tecnologías Utilizadas

* React Native
* Expo
* JavaScript (ES6+)
* AsyncStorage
* NetInfo
* Open-Meteo Geocoding API
* Open-Meteo Weather API

---

## 🌐 APIs Utilizadas

### Geocoding API

Obtiene las coordenadas geográficas de una ciudad.

```http
https://geocoding-api.open-meteo.com/v1/search
```

Ejemplo:

```http
https://geocoding-api.open-meteo.com/v1/search?name=Bogota&count=1
```

---

### Weather API

Obtiene información meteorológica utilizando coordenadas geográficas.

```http
https://api.open-meteo.com/v1/forecast
```

Ejemplo:

```http
https://api.open-meteo.com/v1/forecast?latitude=4.61&longitude=-74.08&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code
```

---

## ⚙️ Instalación

### 1. Clonar repositorio

```bash
git clone https://github.com/usuario/weatherapp.git
```

### 2. Entrar al proyecto

```bash
cd weatherapp
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Instalar dependencias adicionales

```bash
npm install @react-native-async-storage/async-storage
npm install @react-native-community/netinfo
```

---

## ▶️ Ejecución

### Iniciar Expo

```bash
npx expo start
```

### Ejecutar en navegador

```bash
npx expo start --web
```

o presionar:

```text
w
```

desde la terminal de Expo.

---

## 📸 Capturas de Pantalla

### Pantalla principal

> Agregar captura aquí

### Consulta meteorológica

> Agregar captura aquí

### Uso de caché

> Agregar captura aquí

### Funcionamiento offline

> Agregar captura aquí

### Manejo de errores

> Agregar captura aquí

---

## 🧪 Casos de Prueba Considerados

### Entradas válidas

* Bogotá
* Medellín
* Madrid
* Tokio
* São Paulo

### Entradas inválidas

* CiudadInventada123
* Cadena vacía
* Espacios en blanco

### Casos límite

* Caracteres especiales
* Nombres con acentos
* Ciudades con nombres compuestos
* Pérdida de conexión a internet
* Caché expirado
* Caché inexistente

---

## 📦 Sistema de Caché

La aplicación implementa almacenamiento local mediante AsyncStorage.

Características:

* Tiempo de expiración configurable.
* Recuperación rápida de consultas frecuentes.
* Reducción de llamadas a la API.
* Soporte para funcionamiento offline.
* Eliminación automática de datos expirados.

Flujo:

```text
Usuario
   │
   ▼
¿Existe en caché?
   │
 ┌─┴─┐
 │Sí │
 └─┬─┘
   ▼
Mostrar datos

   │No
   ▼

Consultar API
   │
Guardar caché
   │
Mostrar datos
```

---

## 🔒 Seguridad y Buenas Prácticas

Durante el desarrollo se implementaron las siguientes medidas:

* Validación de entradas del usuario.
* Manejo de excepciones mediante try/catch.
* Verificación de respuestas HTTP.
* Gestión de errores de conectividad.
* Control de expiración del almacenamiento local.
* Uso de funciones reutilizables y desacopladas.

---

## 🎯 Aprendizajes del Proyecto

Este proyecto permitió fortalecer conocimientos en:

* Consumo de APIs REST.
* Manejo de JSON.
* Programación asíncrona con async/await.
* React Native.
* Expo.
* Persistencia local.
* Arquitectura modular.
* Manejo de errores.
* Desarrollo asistido por IA.

---

## 🔮 Mejoras Futuras

* Pronóstico de varios días.
* Geolocalización automática.
* Historial de búsquedas.
* Temas claro/oscuro.
* Gráficos meteorológicos.
* Notificaciones climáticas.
* Internacionalización.
* Pruebas automatizadas.
* Integración con GPS del dispositivo.

---

## 👨‍💻 Autor

Desarrollado como proyecto académico para el aprendizaje de integración de APIs, desarrollo móvil y uso responsable de herramientas de Inteligencia Artificial en el proceso de desarrollo de software.

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT.

```text
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge,
to any person obtaining a copy of this software...
```
