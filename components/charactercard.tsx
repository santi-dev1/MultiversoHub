import { useFavorites } from "@/src/context/favoritescontext";
import { Character } from "@/src/types/Character";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";

type CharacterCardProps = {
  character: Character;
};

export default function CharacterCard({ character }: CharacterCardProps) {
  const { state, dispatch } = useFavorites();

  const isFavorite = state.favorites.includes(character.id);

  const toggleFavorite = () => {
    dispatch({
      type: isFavorite ? "REMOVE_FAVORITE" : "ADD_FAVORITE",
      payload: character.id,
    });
  };

  
  const nameColor = useThemeColor({}, "text");

  return (
    <ThemedView variant="glass" style={styles.card}>
      <Image source={{ uri: character.image }} style={styles.image} />

      <TouchableOpacity style={styles.heartButton} onPress={toggleFavorite}>
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={28}
          color={isFavorite ? "red" : "#fff"}
        />
      </TouchableOpacity>

      <ThemedView style={styles.contentContainer}>
        <ThemedText
          style={[styles.name, { color: nameColor }]}
          numberOfLines={1}
        >
          {character.name}
        </ThemedText>

        <Link href={`/characters/${character.id}`} asChild>
          <TouchableOpacity>
            <LinearGradient
              colors={["#7ec845", "#cddc39"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.detailButton}
            >
              <Text style={styles.detailText}>Ver Detalle</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Link>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
  },
  image: {
    width: "100%",
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  heartButton: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  contentContainer: {
    padding: 10,
    alignItems: "center",
  },
  name: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },
  detailButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  detailText: {
    color: "white",
    fontWeight: "700",
  },
});