import AsyncStorage
    from "@react-native-async-storage/async-storage";


// ==========================================
// GUARDAR CACHE
// ==========================================
export async function saveToCache(
    key,
    data,
    ttl = 600000
) {

    const item = {

        data,

        expiry: Date.now() + ttl
    };

    await AsyncStorage.setItem(
        key,
        JSON.stringify(item)
    );
}


// ==========================================
// OBTENER CACHE
// ==========================================
export async function getFromCache(
    key,
    allowExpired = false
) {

    const value =
        await AsyncStorage.getItem(key);

    if (!value) {
        return null;
    }

    const item = JSON.parse(value);

    const isExpired =
        Date.now() > item.expiry;

    if (!isExpired) {

        return {
            data: item.data,
            expired: false
        };
    }

    if (allowExpired) {

        return {
            data: item.data,
            expired: true
        };
    }

    return null;
}