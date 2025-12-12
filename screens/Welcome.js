import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Welcome({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gibela</Text>
        <Text style={styles.subtitle}>Taxi change made simple</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.primary]}
          onPress={() => navigation.navigate("Phone", { mode: "signin" })}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.secondary]}
          onPress={() => navigation.navigate("Phone", { mode: "signup" })}
        >
          <Text style={styles.secondaryText}>Create account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0c0c0c",
    padding: 24,
    justifyContent: "space-between"
  },
  header: { marginTop: 120 },
  title: { color: "#f5f5f5", fontSize: 34, fontWeight: "700" },
  subtitle: { color: "#c9c9c9", fontSize: 16, marginTop: 8 },
  actions: { marginBottom: 60 },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 14
  },
  primary: { backgroundColor: "#2dd36f" },
  secondary: { borderWidth: 1, borderColor: "#2dd36f" },
  buttonText: { color: "#0c0c0c", fontWeight: "700", fontSize: 16 },
  secondaryText: { color: "#2dd36f", fontWeight: "700", fontSize: 16 }
});
