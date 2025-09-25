import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFonts, BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import AppLoading from "expo-app-loading";

export default function Header({ title, subtitle }) {
  let [fontsLoaded] = useFonts({
    BebasNeue_400Regular,
  });
  if (!fontsLoaded) {
    return <AppLoading />;
  }
  return (
    <View style={styles.header}>
      <MaterialCommunityIcons name="flower" size={42} color="#e91e63" style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 28,
    marginTop: 12,
    alignItems: "center",
    backgroundColor: "#ffe6f0",
    paddingVertical: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#f48fb1",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  icon: {
    marginBottom: 4,
  },
  title: {
    fontSize: 64,
    fontFamily: "BebasNeue_400Regular",
    textAlign: "center",
    color: "#e91e63",
    letterSpacing: 2,
    textShadowColor: "#f8bbd0",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: "#ad1457",
    fontWeight: "bold",
    letterSpacing: 1,
    textShadowColor: "#f8bbd0",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
});
