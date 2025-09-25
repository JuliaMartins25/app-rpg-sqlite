import React from "react";
import { View, TextInput, StyleSheet, Button, Text } from "react-native";

export default function AddCharacterForm({
  newCharacter,
  setNewCharacter,
  description,
  setDescription,
  classe,
  setClasse,
  elemento,
  setElemento,
  nex,
  setNex,
  addCharacter,
  error,
}) {
  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="🌸 Nome"
        placeholderTextColor="#ad1457"
        value={newCharacter}
        onChangeText={setNewCharacter}
      />
      <TextInput
        style={styles.input}
        placeholder="🌷 Descrição"
        placeholderTextColor="#ad1457"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="🌺 Categoria"
        placeholderTextColor="#ad1457"
        value={classe}
        onChangeText={setClasse}
      />
      <TextInput
        style={styles.input}
        placeholder="💖 Tipo"
        placeholderTextColor="#ad1457"
        value={elemento}
        onChangeText={setElemento}
      />
      <TextInput
        style={styles.input}
        placeholder="✨ Nível"
        placeholderTextColor="#ad1457"
        value={nex}
        onChangeText={setNex}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Adicionar 🌸" onPress={addCharacter} color="#e91e63" />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
    backgroundColor: "#ffe6f0",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#e91e63",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#f8bbd0",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fff0f6",
    color: "#880e4f",
  },
  error: {
    color: "#e91e63",
    marginBottom: 8,
    textAlign: "center",
    fontWeight: "bold",
  },
});
