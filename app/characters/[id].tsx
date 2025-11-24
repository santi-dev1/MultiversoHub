import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View
} from "react-native";

import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

import { Character } from "@/src/types/Character";

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const characterId = Array.isArray(id) ? id[0] : id;

  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!characterId) return;

    const fetchDetail = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
        const data: Character = await response.json();
        setCharacter(data);
      } catch (error) {
        console.error("Error fetching character detail:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [characterId]);

  if (isLoading) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator size="large" color="#7ec845" />
        <ThemedText style={{ marginTop: 10 }}>Cargando personaje...</ThemedText>
      </ThemedView>
    );
  }

  if (!character) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="title">Personaje no encontrado</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <GradientButton
          label="← Volver"
          colors={["#7ec845", "#cddc39"]}
          onPress={() => router.back()}
        />

        <View style={styles.imageWrapper}>
          <Image source={{ uri: character.image }} style={styles.image} />
        </View>

        <GlassCard style={styles.infoCard}>
          <ThemedText type="title" style={styles.name}>
            {character.name}
          </ThemedText>

          <ThemedText style={styles.label}>
            Estado: <ThemedText style={styles.value}>{character.status}</ThemedText>
          </ThemedText>

          <ThemedText style={styles.label}>
            Especie: <ThemedText style={styles.value}>{character.species}</ThemedText>
          </ThemedText>

          <ThemedText style={styles.label}>
            Género: <ThemedText style={styles.value}>{character.gender}</ThemedText>
          </ThemedText>

          <ThemedText style={styles.label}>
            Origen: <ThemedText style={styles.value}>{character.origin.name}</ThemedText>
          </ThemedText>

          <ThemedText style={styles.label}>
            Ubicación: <ThemedText style={styles.value}>{character.location.name}</ThemedText>
          </ThemedText>

          <ThemedText style={styles.episodes}>
            Aparece en {character.episode.length} episodios.
          </ThemedText>
        </GlassCard>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  scrollContent: {
    paddingBottom: 40,
    gap: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  imageWrapper: {
    borderRadius: 20,
    overflow: "hidden",
    alignSelf: "center",
    width: "100%",
    height: 330,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  image: {
    width: "100%",
    height: "100%",
  },
  infoCard: {
    marginTop: 10,
    padding: 20,
  },
  name: {
    textAlign: "center",
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 4,
  },
  value: {
    fontWeight: "bold",
    opacity: 1,
  },
  episodes: {
    marginTop: 16,
    fontSize: 16,
    textAlign: "center",
    opacity: 0.8,
  },
});
