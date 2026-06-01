import React, {
    useEffect,
    useState
} from "react";

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
    ScrollView
} from "react-native";

import { getWeather }
    from "../services/weatherService";


export default function HomeScreen() {

    const [city, setCity] =
        useState("Bogotá");

    const [weather, setWeather] =
        useState<any>(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    async function searchWeather() {

        try {

            setLoading(true);

            setError("");

            const data =
                await getWeather(city);

            setWeather(data);

        } catch (err: any) {

            setError(err.message);

        } finally {

            setLoading(false);
        }
    }


    useEffect(() => {

        searchWeather();

    }, []);


    return (

        <ScrollView
            contentContainerStyle={styles.container}
        >

            <Text style={styles.title}>
                🌦️ Aplicación del Clima
            </Text>

            <TextInput
                placeholder="Ingresa una ciudad"
                value={city}
                onChangeText={setCity}
                style={styles.input}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={searchWeather}
            >

                <Text style={styles.buttonText}>
                    Consultar clima
                </Text>

            </TouchableOpacity>


            {loading && (

                <ActivityIndicator
                    size="large"
                    style={{ marginTop: 20 }}
                />
            )}


            {error !== "" && (

                <Text style={styles.error}>
                    {error}
                </Text>
            )}


            {weather && !loading && (

                <View style={styles.card}>

                    <Text style={styles.city}>
                        {weather.city}
                    </Text>

                    <Text style={styles.text}>
                        🌡️ Temperatura:
                        {" "}
                        {weather.temperature} °C
                    </Text>

                    <Text style={styles.text}>
                        💧 Humedad:
                        {" "}
                        {weather.humidity}%
                    </Text>

                    <Text style={styles.text}>
                        🌬️ Viento:
                        {" "}
                        {weather.windSpeed} km/h
                    </Text>

                    <Text style={styles.text}>
                        ☁️ Clima:
                        {" "}
                        {weather.description}
                    </Text>


                    {weather.cached && (

                        <Text style={styles.cached}>
                            📦 Datos obtenidos desde caché
                        </Text>
                    )}


                    {weather.offline && (

                        <Text style={styles.offline}>
                            📴 Modo offline
                        </Text>
                    )}

                </View>
            )}

        </ScrollView>
    );
}


const styles = StyleSheet.create({

    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f2f2f2"
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 30
    },

    input: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16
    },

    button: {
        backgroundColor: "#007AFF",
        padding: 15,
        borderRadius: 10,
        alignItems: "center"
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16
    },

    card: {
        backgroundColor: "white",
        marginTop: 30,
        padding: 20,
        borderRadius: 15
    },

    city: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20
    },

    text: {
        fontSize: 18,
        marginBottom: 10
    },

    error: {
        color: "red",
        marginTop: 20,
        textAlign: "center"
    },

    cached: {
        color: "green",
        marginTop: 15,
        fontWeight: "bold"
    },

    offline: {
        color: "orange",
        marginTop: 10,
        fontWeight: "bold"
    }
});