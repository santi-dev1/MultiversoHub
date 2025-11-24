export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface LocationInfo {
  name: string;
  url: string;
}

// Estructura del Personaje
export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  origin: LocationInfo;
  location: LocationInfo;
  image: string; 
  episode: string[]; 
  url: string;
  created: string;
}

// Estructura de la respuesta de la API 
export interface APIResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[]; 
}