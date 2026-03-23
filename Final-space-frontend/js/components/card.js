export function createCharacterCard(character) {
    return `
    <div class="card">
        <img src="${character.img_url}" alt="${character.name}" style="width: 100%;">
        <h3> ${character.name} </h3>
        <p><strong>Especie:</strong> ${character.species}</p>
        <p><strong>Estado:</strong> ${character.status}</p>
        <p><strong>Genero:</strong> ${character.gender}</p>
        <p><strong>Origen:</strong> ${character.origin}</p>
        <p><strong>Habilidades:</strong> ${character.abilities.join(', ')}</p>
    </div>
    `
}

export function createEpisodeCard(episode){
 return `
    <div class="card">
        <img src="${episode.img_url}" alt="${episode.name}" style="width: 100%;">
        <h3> ${episode.name} </h3>  
        <p><strong>Fecha de emisión:</strong> ${episode.air_date}</p>
        <p><strong>Director:</strong> ${episode.director}</p>
        <p><strong>Escritor:</strong> ${episode.writer}</p>
        <p><strong>Personajes:</strong> ${episode.characters.length}</p>
    </div>
    `
}

export function createLocationCard(location){
 return `
    <div class="card">
       <img src="${location.img_url}" alt="${location.name}" style="width: 100%;"> <h3> ${location.name} </h3>  
        <p><strong>Nombre:</strong> ${location.name}</p>
        <p><strong>Tipo:</strong> ${location.type}</p>
        <p><strong>Habitantes:</strong> ${location.inhabitants}</p>
        <p><strong>Residentes:</strong> ${location.notable_residents.length}</p>
    </div>
    `
}

export function createQuoteCard(quote){
    return `
    <div class="card">
         <img src="${quote.image}" alt="${quote.name}" style="width: 100%;"> 
        <p><strong>Frase:</strong> ${quote.quote}</p>
        <p><strong>Dicho por:</strong> ${quote.by}</p>
    </div>
    `
}
