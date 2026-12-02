import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, sizes } from "../constants/theme";

function AppButton({ title, onPress, type, label, style }) {
  let backgroundColor = colors.primary;
  if (type === "danger") {
    backgroundColor = colors.danger;
  }
  if (type === "grey") {
    backgroundColor = colors.muted;
  }

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: backgroundColor }, style]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label || title}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: sizes.buttonRadius,
    alignItems: "center",
    marginLeft: 8,
  },
  text: {
    color: colors.white,
    fontSize: sizes.fontText,
    fontWeight: "bold",
  },
});

export default AppButton;