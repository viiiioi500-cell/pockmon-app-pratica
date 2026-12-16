
import AsyncStorage from '@react-native-async-storage/async-storage';

import { CapturedPokemon } from '../types/pokemon';

const STORAGE_KEY = '@caca_pokemon:capturados';

// Busca todos os Pokémon salvos
export async function getCapturedPokemons(): Promise<CapturedPokemon[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

// Salva um novo Pokémon
export async function savePokemon(
  pokemon: CapturedPokemon
): Promise<void> {
  const current = await getCapturedPokemons();

  const updated = [...current, pokemon];

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}

// Remove um Pokémon da coleção
export async function removePokemon(
  captureId: string
): Promise<void> {
  const current = await getCapturedPokemons();

  const updated = current.filter(
    (pokemon) => pokemon.captureId !== captureId
  );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}
