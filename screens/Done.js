import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Done({ navigation, route }) {
  const phone = route.params?.phone;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>You’re in</Text>
      {phone ? <Text style={styles.helper}>Signed in as {phone}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Welcome")}>
        <Text style={styles.buttonText}>Go to home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0c0c0c", alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#f5f5f5", fontSize: 26, fontWeight: "700" },
  helper: { color: "#c9c9c9", marginTop: 8 },
  button: {
    backgroundColor: "#2dd36f",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    marginTop: 24
  },
  buttonText: { color: "#0c0c0c", fontWeight: "700", fontSize: 16 }
});
