import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";

import { useCharacters } from "@/src/api/useCharacters";
import { useFavorites } from "@/src/context/favoritescontext";

export default function HomeScreen() {
  const router = useRouter();
  const { characters } = useCharacters();
  const { state } = useFavorites();

  const loadedCount = characters?.length || 0;
  const favoritesCount = state?.favorites?.length || 0;
  const aliveCount = characters?.filter(c => c.status === "Alive").length || 0;
  const unknownCount = characters?.filter(c => c.status === "unknown").length || 0;

  return (
    <ThemedView style={styles.container}>
      <GlassCard style={styles.headerCard}>
        <ThemedText type="title" style={styles.title}>
          MultiversoHub
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Vista General
        </ThemedText>
      </GlassCard>

      
      <View style={styles.row}>
        <GlassCard style={styles.statCard}>
          <ThemedText type="defaultSemiBold" style={styles.statNumber}>
            {loadedCount}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Personajes Cargados</ThemedText>
        </GlassCard>

        <GlassCard style={styles.statCard}>
          <ThemedText type="defaultSemiBold" style={styles.statNumber}>
            {favoritesCount}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Favoritos</ThemedText>
        </GlassCard>
      </View>

      
      <GlassCard style={styles.filterCard}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Filtros Comunes
        </ThemedText>

        <View style={styles.row}>
          <GlassCard style={styles.smallCard}>
            <ThemedText type="defaultSemiBold" style={styles.smallValue}>
              {aliveCount}
            </ThemedText>
            <ThemedText style={styles.smallLabel}>Vivos</ThemedText>
          </GlassCard>

          <GlassCard style={styles.smallCard}>
            <ThemedText type="defaultSemiBold" style={styles.smallValue}>
              {unknownCount}
            </ThemedText>
            <ThemedText style={styles.smallLabel}>Desconocidos</ThemedText>
          </GlassCard>
        </View>
      </GlassCard>

      
      <GradientButton
        label="Explorar personajes"
        colors={["#7ec845", "#cddc39"]}
        onPress={() => router.push("/(tabs)/characters")}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  headerCard: {
    alignItems: "center",
    paddingVertical: 30,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    marginTop: 4,
    opacity: 0.7,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
  },
  statNumber: {
    fontSize: 28,
  },
  statLabel: {
    opacity: 0.7,
  },
  filterCard: {
    paddingVertical: 20,
  },
  sectionTitle: {
    marginBottom: 16,
    textAlign: "center",
  },
  smallCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
  },
  smallValue: {
    fontSize: 22,
  },
  smallLabel: {
    opacity: 0.7,
    fontSize: 14,
    marginTop: 2,
  },
});
