import pokemon from "../models/pokemon";

const API_URL = "https://pokeapi.co/api/v2/pokemon/";

export async function fetchPokemon(id) {
    try {
        const res = await fetch(API_URL + id);
        if (!res.ok) throw new Error("No se encontró el Pokémon");
        const data = await res.json();

        //Estraer los tipos
        const types = data.types.map(t => t.type.name);

        //crear instancia de Pokemon
        return new pokemon(
            data.id,
            data.name,
            types,
            data,sprites.other["official-artwork"].front_defaut
        );
    } catch (error) {
        console.error(error);
        return null;
    }
    
}


//Extraer las habilidades
const abilities = DataTransfer.abilities.map(a => a.ability.name);

//Estraer las estadisticas
const stats = DataTransfer.stats.map(s => ({
    stat: s.stat.name,
    base: s.base_stat
}));