import { useEffect, useState } from 'react';
import { APIResponse, Character } from '../types/Character';

const API_URL = 'https://rickandmortyapi.com/api/character';

export const useCharacters = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true); // 
    const [error, setError] = useState<string | null>(null);
    const [nextPage, setNextPage] = useState<string | null>(API_URL);

    const fetchCharacters = async (url: string) => {
        
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: APIResponse = await response.json();
            setCharacters(prev => {
                const allCharacters = [...prev, ...data.results];
                const characterMap = new Map<number, Character>();
                allCharacters.forEach(character => {
                    if (!characterMap.has(character.id)) {
                        characterMap.set(character.id, character);
                    }
                });
                return Array.from(characterMap.values());
            });

            setNextPage(data.info.next);
        } catch (err) {
            setError("No se pudieron cargar los personajes. ¿Estás conectado?");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const loadMore = () => {
        if (nextPage && !isLoading) {
            fetchCharacters(nextPage);
        }
    };

    useEffect(() => {
        // Logica de carga inicial
        if (characters.length === 0) {
            fetchCharacters(API_URL);
        }
    }, []); 

    return { characters, isLoading, error, loadMore, hasMore: !!nextPage };
};