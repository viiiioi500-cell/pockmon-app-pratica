
import { Pokemon, PokemonListResponse } from '../types/pokemon';

const API_URL = 'https://pokeapi.co/api/v2/pokemon';

export async function getRandomPokemons(): Promise<Pokemon[]> {
  // Busca a lista de Pokémon disponíveis
  const response = await fetch(`${API_URL}?limit=100000`);

  if (!response.ok) {
    throw new Error('Não foi possível buscar os Pokémon.');
  }

  const data: PokemonListResponse = await response.json();

  // Embaralha a lista
  const shuffled = [...data.results];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  // Seleciona até 20 Pokémon
  const selected = shuffled.slice(0, 20);

  // Busca os detalhes de cada Pokémon
  const pokemons = await Promise.all(
    selected.map(async (item) => {
      const detailResponse = await fetch(item.url);

      if (!detailResponse.ok) {
        throw new Error('Erro ao buscar um Pokémon.');
      }

      const detail = await detailResponse.json();

      return {
        id: detail.id,
        name: detail.name,
        image:
          detail.sprites.other?.['official-artwork']?.front_default ||
          detail.sprites.front_default,
        types: detail.types.map(
          (type: any) => type.type.name
        ),
        height: detail.height,
        weight: detail.weight,
      };
    })
  );

  return pokemons;
}
