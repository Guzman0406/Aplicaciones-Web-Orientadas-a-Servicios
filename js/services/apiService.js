const BASE_URL = 'https://final-space-backend.onrender.com/api'

// Traer los personajes
export async function GETCharacters() {
    const response = await fetch(`${BASE_URL}/character`)
    if (response.ok) {
        return await response.json()
    }
    else {
        throw new Error('Error al obtener los personajes')
    }
}

// Traer los episodios
export async function GETEpisodes() {
    const response = await fetch(`${BASE_URL}/episode`)
    if (response.ok) {
        return await response.json()
    }
    else {
        throw new Error('Error al obtener los episodios')
    }
}

// Traer las ubicaciones
export async function GETLocations() {
    const response = await fetch(`${BASE_URL}/location`)
    if (response.ok) {
        return await response.json()
    }
    else {
        throw new Error('Error al obtener las ubicaciones')
    }
}

// Traer las frases
export async function GETQuotes() {
    const response = await fetch(`${BASE_URL}/quote`)
    if (response.ok) {
        return await response.json()
    }
    else {
        throw new Error('Error al obtener las frases')
    }
}
