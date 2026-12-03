import React from "react";
import { Text, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights } from "../constants/theme";
import { IconName } from "../types/icon";

type Props = {
  title: string;
  onPress: () => void;
  type?: "primary" | "danger" | "grey";
  label?: string;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
};

function AppButton({ title, onPress, type, label, icon, style }: Props) {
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
      {icon && <Ionicons name={icon} size={sizes.icon} color={colors.white} />}
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    borderRadius: sizes.buttonRadius,
    marginLeft: spacing.small,
  },
  text: {
    color: colors.white,
    fontSize: sizes.fontText,
    fontWeight: fontWeights.bold,
    marginLeft: spacing.small,
  },
});

export default AppButton;