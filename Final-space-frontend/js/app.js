import { GETCharacters } from "./services/apiService.js";
import { createCharacterCard } from "./components/card.js";
import { GETEpisodes } from "./services/apiService.js";
import { createEpisodeCard } from "./components/card.js";
import { GETLocations } from "./services/apiService.js";
import { createLocationCard } from "./components/card.js";
import { GETQuotes } from "./services/apiService.js";
import { createQuoteCard } from "./components/card.js";


/*
Lógica de la aplicación
*/
const contenedor = document.getElementById('character-container');
const botonCharacters = document.getElementById('btn-Characters');
const botonEpisodes = document.getElementById('btn-Episodes');
const botonUbications = document.getElementById('btn-Ubications');
const botonQuotes = document.getElementById('btn-Quotes');

async function init() {
  // Mostrar mensaje de estado 
  contenedor.innerHTML = '<div class="loader"></div><p><h1>Cargando personajes...</h1></p>';

  try {
    const characters = await GETCharacters();
    contenedor.innerHTML = "";
    // Recorremos los personajes y se crea una card por cada uno
    characters.forEach(character => {
      contenedor.innerHTML += createCharacterCard(character);
    })
  } catch (error) {
    contenedor.innerHTML = "<div class='error-msg'>Error al cargar los personajes</div>"
  }

  // Lógica para el boton de personajes
  botonCharacters.addEventListener('click', async () => {
    try {
      const characters = await GETCharacters();
      contenedor.innerHTML = "";
      characters.forEach(character => {
        contenedor.innerHTML += createCharacterCard(character);
      })
    } catch (error) {
      contenedor.innerHTML = "<div class='error-msg'>Error al cargar los personajes</div>"
    }

  })
}


//////////////////////////////////////////////
// Episodios
botonEpisodes.addEventListener('click', async () => {
  contenedor.innerHTML = '<div class="loader"></div><p><h1>Cargando episodios...</h1></p>';

  try {
    const episodes = await GETEpisodes();
    contenedor.innerHTML = "";
    episodes.forEach(episode => {
      contenedor.innerHTML += createEpisodeCard(episode);
    })
  } catch (error) {
    contenedor.innerHTML = "<div class='error-msg'>Error al cargar los episodios</div>"
  }

})



//////////////////////////////////////////////
// Ubicaciones
botonUbications.addEventListener('click', async () => {
  contenedor.innerHTML = '<div class="loader"></div><p><h1>Cargando ubicaciones...</h1></p>';

  try {
    const locations = await GETLocations();
    contenedor.innerHTML = "";
    locations.forEach(location => {
      contenedor.innerHTML += createLocationCard(location);
    })
  } catch (error) {
    contenedor.innerHTML = "<div class='error-msg'>Error al cargar las ubicaciones</div>"
  }

})


//////////////////////////////////////////////
// Frases
botonQuotes.addEventListener('click', async () => {
  contenedor.innerHTML = '<div class="loader"></div><p><h1>Cargando frases...</h1></p>';

  try {
    const quotes = await GETQuotes();
    contenedor.innerHTML = "";
    quotes.forEach(quote => {
      contenedor.innerHTML += createQuoteCard(quote);
    })
  } catch (error) {
    contenedor.innerHTML = "<div class='error-msg'>Error al cargar las frases</div>"
  }

})

init();
