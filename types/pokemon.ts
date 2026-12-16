export interface CapturedPokemon {
  captureId: string;
  id: number;
  name: string;
  nickname: string;
  image: string;
  types: string[];
  capturedAt: string;
}
export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
}

export interface PokemonListResponse {
  count: number;
  results: {
    name: string;
    url: string;
  }[];
}
