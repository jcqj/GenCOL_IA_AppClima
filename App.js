import React,
{
    {
        weather.description
    }
                    </Text >

{
    weather.cached && (
        <Text style={styles.cached
        }>
            📦 Datos obtenidos desde caché
        </Text>
    )
}

{
    weather.offline && (
        <Text style={styles.offline
        }>
            📴 Modo offline
        </Text>
    )
}

                </View >
            )
}

        </ScrollView >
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