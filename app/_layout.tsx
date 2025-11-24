import { FavoritesProvider } from '@/src/context/favoritescontext';
import { ThemeProvider } from "@/src/context/ThemeContext";
import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useNetInfo } from '../src/api/useNetInfo';
const OfflineBanner = () => {
  const isConnected = useNetInfo();

  if (isConnected === null || isConnected === true) {
    return null; 
  }

  // Mensaje cuando no hay conexión
  return (
    <View style={offlineStyles.banner}>
      <Text style={offlineStyles.text}>
        ¡Modo Offline! No tienes conexión a internet.
      </Text>
    </View>
  );
};

export default function RootLayout() {
  return (
    <ThemeProvider>
    <FavoritesProvider>
      <StatusBar barStyle="light-content" backgroundColor="red" />
      
      <OfflineBanner />

      
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="characters/[id]" options={{ title: "Detalles" }} />
      </Stack>
    </FavoritesProvider>
    </ThemeProvider>
  );
}

const offlineStyles = StyleSheet.create({
  banner: {
    backgroundColor: 'red',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40, 
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
