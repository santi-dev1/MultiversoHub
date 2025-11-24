import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

import { useFavorites } from "@/src/context/favoritescontext";
import { Character } from "@/src/types/Character";
import { useIsFocused } from "@react-navigation/native";

import CharacterCard from "@/components/charactercard";

const API_URL = "https://rickandmortyapi.com/api/character";

export default function ProfileScreen() {
  const { state } = useFavorites();
  const { favorites: favoriteIds } = state;

  const [favoriteCharacters, setFavoriteCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (!isFocused) return;

    const fetchFavorites = async () => {
      if (!favoriteIds || favoriteIds.length === 0) {
        setFavoriteCharacters([]);
        return;
      }

      setIsLoading(true);
      try {
        const ids = favoriteIds.join(",");
        const response = await fetch(`${API_URL}/${ids}`);
        const data = await response.json();

        setFavoriteCharacters(Array.isArray(data) ? data : [data]);
      } catch (e) {
        console.error("Error fetching favorites:", e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFavorites();
  }, [favoriteIds, isFocused]);

  if (isLoading) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator size="large" color="#7ec845" />
        <ThemedText style={styles.loadingText}>Buscando favoritos</ThemedText>
      </ThemedView>
    );
  }

  if (favoriteCharacters.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="title">Sin favoritos aún</ThemedText>
        <ThemedText style={styles.subtitle}>
          ¡Selecciona el corazón en un personaje para agregarlo a tus favoritos!
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Tus Favoritos
      </ThemedText>

      <FlatList
        data={favoriteCharacters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CharacterCard character={item} />}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={{ gap: 12 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  loadingText: {
    marginTop: 12,
    opacity: 0.7,
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.7,
    marginTop: 6,
  },
  listContainer: {
    paddingBottom: 40,
    gap: 12,
  },
});
