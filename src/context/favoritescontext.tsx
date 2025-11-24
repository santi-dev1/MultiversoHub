import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useReducer } from 'react';


type State = {
  favorites: number[];
};
const initialState = { favorites: [] };
type Action =
  | { type: 'ADD_FAVORITE'; payload: number }
  | { type: 'REMOVE_FAVORITE'; payload: number }
  | { type: 'SET_FAVORITES'; payload: number[] };

const FavoritesContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: { favorites: [] },
  dispatch: () => {},
});

function favoritesReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return { ...state, favorites: [...state.favorites, action.payload] };
    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter((id) => id !== action.payload) };
    case 'SET_FAVORITES':
      return { ...state, favorites: action.payload };
    default:
      return state;
  }
}

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(favoritesReducer, { favorites: [] });

  useEffect(() => {
    const loadFavorites = async () => {
      const saved = await AsyncStorage.getItem('favorites');
      if (saved) dispatch({ type: 'SET_FAVORITES', payload: JSON.parse(saved) });
    };
    loadFavorites();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('favorites', JSON.stringify(state.favorites));
  }, [state.favorites]);

  return (
    <FavoritesContext.Provider value={{ state, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
