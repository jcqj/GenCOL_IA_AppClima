import NetInfo
    from "@react-native-community/netinfo";

import {
    getFromCache,
    saveToCache
}
    from "../utils/cache.js";


// ==========================================
// OBTENER CLIMA
// ==========================================
export async function getWeather(city) {

    try {

        // ==========================================
        // VALIDAR ENTRADA
        // ==========================================
        if (!city || city.trim() === "") {

            throw new Error(
                "Debes ingresar una ciudad."
            );
        }

        const cacheKey =
            `weather-${city.toLowerCase()}`;


        // ==========================================
        // VERIFICAR INTERNET
        // ==========================================
        const networkState =
            await NetInfo.fetch();

        const isConnected =
            networkState.isConnected;


        // ==========================================
        // MODO OFFLINE
        // ==========================================
        if (!isConnected) {

            const offlineCache =
                await getFromCache(
                    cacheKey,
                    true
                );

            if (offlineCache) {

                return {

                    ...offlineCache.data,

                    offline: true
                };
            }

            throw new Error(
                "No hay conexión a internet."
            );
        }


        // ==========================================
        // VERIFICAR CACHE
        // ==========================================
        const cachedData =
            await getFromCache(cacheKey);

        if (cachedData) {

            console.log(
                "📦 Datos desde cache"
            );

            return {

                ...cachedData.data,

                cached: true
            };
        }


        // ==========================================
        // API GEOLOCALIZACIÓN
        // ==========================================
        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=es&format=json`;

        console.log("🌍 Geocoding:", geoUrl);

        const geoResponse =
            await fetch(geoUrl);


        if (!geoResponse.ok) {

            throw new Error(
                "Error consultando ubicación."
            );
        }


        const geoData =
            await geoResponse.json();

        console.log(
            "📍 GEO DATA:",
            geoData
        );


        if (
            !geoData.results ||
            geoData.results.length === 0
        ) {

            throw new Error(
                "Ciudad no encontrada."
            );
        }


        const location =
            geoData.results[0];


        // ==========================================
        // API CLIMA
        // ==========================================
        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        console.log(
            "☁️ WEATHER URL:",
            weatherUrl
        );

        const weatherResponse =
            await fetch(weatherUrl);


        if (!weatherResponse.ok) {

            throw new Error(
                "Error consultando clima."
            );
        }


        const weatherData =
            await weatherResponse.json();

        console.log(
            "🌦️ WEATHER DATA:",
            weatherData
        );


        // ==========================================
        // DESCRIPCIONES CLIMA
        // ==========================================
        const weatherDescriptions = {

            0: "Cielo despejado",

            1: "Mayormente despejado",

            2: "Parcialmente nublado",

            3: "Nublado",

            45: "Niebla",

            48: "Niebla con escarcha",

            51: "Llovizna ligera",

            61: "Lluvia ligera",

            63: "Lluvia moderada",

            65: "Lluvia fuerte",

            71: "Nevada ligera",

            80: "Chubascos",

            95: "Tormenta eléctrica"
        };


        // ==========================================
        // RESULTADO FINAL
        // ==========================================
        const result = {

            city: location.name,

            country: location.country,

            temperature:
                weatherData.current.temperature_2m,

            humidity:
                weatherData.current.relative_humidity_2m,

            windSpeed:
                weatherData.current.wind_speed_10m,

            description:
                weatherDescriptions[
                weatherData.current.weather_code
                ] || "Clima desconocido"
        };


        console.log(
            "✅ RESULT:",
            result
        );


        // ==========================================
        // GUARDAR CACHE
        // ==========================================
        await saveToCache(
            cacheKey,
            result,
            600000
        );


        return result;

    } catch (error) {

        console.error(
            "❌ WEATHER ERROR:",
            error
        );

        throw error;
    }
}