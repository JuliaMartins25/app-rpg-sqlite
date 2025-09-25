import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CharacterCard({ character, toggleRecruit, removeCharacter }) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        { borderColor: character.recruited ? "#e91e63" : "#f8bbd0" },
      ]}
      onPress={() => toggleRecruit(character)}
      onLongPress={() => removeCharacter(character)}
    >
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.details}>{character.description}</Text>
      <Text style={styles.details}>🌺 Categoria: {character.classe}</Text>
      <Text style={styles.details}>✨ Tipo: {character.elemento}</Text>
      <Text style={styles.details}>💖 Nível: {character.nex}</Text>
      <Text style={[styles.status, character.recruited ? styles.recruited : styles.available]}>
        {character.recruited ? "🌸 Favorito" : "Disponível"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    shadowColor: "#e91e63",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#e91e63",
    marginBottom: 6,
  },
  details: {
    fontSize: 14,
    color: "#880e4f",
    marginBottom: 4,
  },
  status: {
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 16,
  },
  recruited: {
    color: "#e91e63",
  },
  available: {
    color: "#ad1457",
  },
});
