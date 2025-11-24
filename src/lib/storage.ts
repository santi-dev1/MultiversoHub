import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@MultiversoHub:favorites';


export const saveFavorites = async (favoriteIds: number[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(favoriteIds);
    await AsyncStorage.setItem(FAVORITES_KEY, jsonValue);
    console.log('Favoritos guardados exitosamente.');
  } catch (e) {
    console.error('Error al guardar favoritos:', e);
  }
};
export const loadFavorites = async (): Promise<number[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
    if (jsonValue != null) {
      return JSON.parse(jsonValue) as number[];
    }
    return [];
  } catch (e) {
    console.error('Error al cargar favoritos:', e);
    return [];
  }
};