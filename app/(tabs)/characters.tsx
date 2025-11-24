import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

import CharacterCard from "@/components/charactercard";
import { useCharacters } from "@/src/api/useCharacters";

export default function CharactersScreen() {
  const { characters, isLoading, error, loadMore, hasMore } = useCharacters();

  const renderFooter = () => {
    if (!hasMore) return null;
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#7ec845" />
        <ThemedText style={styles.loadingText}>Cargando más...</ThemedText>
      </View>
    );
  };

  if (error) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="subtitle" style={{ color: "red" }}>
          Error: {error}
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CharacterCard character={item} />}
        numColumns={2}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={{ gap: 12 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  listContainer: {
    paddingVertical: 16,
    gap: 12,
  },
  loading: {
    padding: 20,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 8,
    opacity: 0.7,
  },
});
