import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet } from "react-native";

export default function TabLayout() {
  return (
    <ImageBackground
      source={require("../../assets/images/fondo.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <BlurView intensity={20} tint="dark" style={{ flex: 1 }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: styles.tabBar,
            tabBarActiveTintColor: "#7ec845",
            tabBarInactiveTintColor: "#ccc",
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Inicio",
              tabBarIcon: ({ color }) => (
                <Ionicons name="home" size={24} color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="characters"
            options={{
              title: "Personajes",
              tabBarIcon: ({ color }) => (
                <Ionicons name="people" size={24} color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="profile"
            options={{
              title: "Perfil",
              tabBarIcon: ({ color }) => (
                <Ionicons name="settings" size={24} color={color} />
              ),
            }}
          />
        </Tabs>
      </BlurView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1b5e20",
    borderTopWidth: 0,
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    borderRadius: 20,
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 4 },
  },
});
