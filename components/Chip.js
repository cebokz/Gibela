import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2dd36f",
    marginRight: 10,
    marginBottom: 10
  },
  selected: { backgroundColor: "#2dd36f" },
  text: { color: "#c9c9c9", fontSize: 14 },
  selectedText: { color: "#0c0c0c", fontWeight: "700" }
});
