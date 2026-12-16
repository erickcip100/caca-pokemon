const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export const spriteUrl = (id) => `${SPRITES}/${id}.png`;

export const formatName = (name) => name.charAt(0).toUpperCase() + name.slice(1);

export const formatNumber = (id) => `#${String(id).padStart(4, '0')}`;

// Registro salvo no aparelho. captureId é único para cada captura.
export const createCapture = (pokemon, nickname) => ({
  captureId: `${pokemon.id}-${Date.now()}`,
  pokemonId: pokemon.id,
  originalName: pokemon.name,
  nickname: nickname.trim() || formatName(pokemon.name),
  sprite: pokemon.sprite,
  types: pokemon.types,
  capturedAt: new Date().toISOString(),
});
