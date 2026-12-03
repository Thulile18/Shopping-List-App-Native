import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { sizes, spacing } from "../constants/theme";
import { IconName } from "../types/icon";

type Props = {
  icon: IconName;
  label: string;
  color: string;
  backgroundColor: string;
  onPress: () => void;
  role?: "button" | "checkbox";
  checked?: boolean;
};

function IconButton({ icon, label, color, backgroundColor, onPress, role, checked }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: backgroundColor }]}
      onPress={onPress}
      accessibilityRole={role || "button"}
      accessibilityLabel={label}
      accessibilityState={{ checked: checked }}
    >
      <Ionicons name={icon} size={sizes.icon} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: sizes.iconButton / 2,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: spacing.small,
  },
});

export default IconButton;
