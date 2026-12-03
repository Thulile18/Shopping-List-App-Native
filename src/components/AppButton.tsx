import React from "react";
import { Text, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights, buttonGradients, buttonDirection } from "../constants/theme";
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
  let gradient = buttonGradients.primary;
  if (type === "danger") {
    gradient = buttonGradients.danger;
  }
  if (type === "grey") {
    gradient = buttonGradients.grey;
  }

  return (
    <TouchableOpacity
      style={[styles.touch, style]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label || title}
    >
      <LinearGradient
        colors={gradient}
        start={buttonDirection.start}
        end={buttonDirection.end}
        style={styles.button}
      >
        {icon && <Ionicons name={icon} size={sizes.icon} color={colors.white} />}
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touch: {
    marginLeft: spacing.small,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    borderRadius: sizes.buttonRadius,
  },
  text: {
    color: colors.white,
    fontSize: sizes.fontText,
    fontWeight: fontWeights.bold,
    marginLeft: spacing.small,
  },
});

export default AppButton;
