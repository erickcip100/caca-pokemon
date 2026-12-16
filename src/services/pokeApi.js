import { spriteUrl } from '../models/pokemon';

const BASE = 'https://pokeapi.co/api/v2/pokemon';

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
  return response.json();
}

// Sorteia até `amount` Pokémon diferentes.
export async function fetchRandomPokemon(amount = 20) {
  const { results } = await getJson(`${BASE}?limit=1025`);
  const pool = [...results];
  // Embaralhamento parcial (Fisher-Yates): não repete itens
  const total = Math.min(amount, pool.length);
  for (let i = 0; i < total; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, total).map(({ name, url }) => {
    const id = Number(url.split('/').filter(Boolean).pop());
    return { id, name, sprite: spriteUrl(id) };
  });
}

export async function fetchPokemonDetails(id) {
  const data = await getJson(`${BASE}/${id}`);
  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.other?.['official-artwork']?.front_default || data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    height: data.height / 10, // decímetros -> metros
    weight: data.weight / 10, // hectogramas -> kg
  };
}
