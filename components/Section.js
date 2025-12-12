import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Section({ title, children, required }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
        {required ? " *" : ""}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 18 },
  title: { color: "#f5f5f5", fontSize: 15, fontWeight: "700", marginBottom: 8 }
});
