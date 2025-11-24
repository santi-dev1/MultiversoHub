import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet } from "react-native";

import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

import { useFavorites } from "@/src/context/favoritescontext";
import { useThemeContext } from "@/src/context/ThemeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";

export default function ExploreScreen() {
  const { theme, toggleTheme } = useThemeContext();
  const { dispatch } = useFavorites();
  const appVersion: string = Constants?.manifest?.version ?? "1.0.0";
  const primaryColors = theme === "light" ? ["#7ec845", "#cddc39"] : ["#1b5e20", "#2e7d32"];
  const infoColor = theme === "light" ? "#7ec845" : "#cddc39";
  const clearFavorites = async () => {
    try {
      await AsyncStorage.removeItem("favorites");
      dispatch({ type: "SET_FAVORITES", payload: [] });
    } catch (e) {
      console.error("Error clearing favorites:", e);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Centro de Control
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Personalizá tu experiencia en MultiversoHub
      </ThemedText>

      
      <GlassCard style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Preferencias
        </ThemedText>
        <GradientButton
          label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
          colors={primaryColors}
          onPress={toggleTheme}
        />
      </GlassCard>

      
      <GlassCard style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Información
        </ThemedText>
        <ThemedView style={styles.infoRow}>
          <Ionicons name="information-circle-outline" size={24} color={infoColor} />
          <ThemedText style={styles.infoText}>
            Esta app utiliza la API de Rick and Morty para mostrar personajes.
          </ThemedText>
        </ThemedView>
        <ThemedView style={styles.infoRow}>
          <Ionicons name="rocket-outline" size={24} color={infoColor} />
          <ThemedText style={styles.infoText}>
            Desarrollado con Expo y React Native.
          </ThemedText>
        </ThemedView>
        <ThemedView style={styles.infoRow}>
          <Ionicons name="bookmark-outline" size={24} color={infoColor} />
          <ThemedText style={styles.infoText}>
            Versión de la aplicación: {appVersion}
          </ThemedText>
        </ThemedView>
      </GlassCard>

      {/* Sección Datos - permite borrar favoritos */}
      <GlassCard style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Datos
        </ThemedText>
        <GradientButton
          label="Borrar favoritos"
          colors={primaryColors}
          onPress={clearFavorites}
        />
      </GlassCard>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.7,
    marginTop: -10,
    marginBottom: 10,
  },

  card: {
    padding: 20,
    borderRadius: 18,
    gap: 16,
  },
  cardTitle: {
    marginBottom: 6,
    textAlign: "center",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoText: {
    flex: 1,
  },
});
