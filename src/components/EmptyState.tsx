import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights } from "../constants/theme";
import { IconName } from "../types/icon";

type Props = {
  icon: IconName;
  title: string;
  hint: string;
};

function EmptyState({ icon, title, hint }: Props) {
  return (
    <View style={styles.box}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={sizes.emptyIcon} color={colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    paddingVertical: spacing.xLarge,
  },
  circle: {
    width: sizes.emptyCircle,
    height: sizes.emptyCircle,
    borderRadius: sizes.emptyCircle / 2,
    backgroundColor: colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.large,
  },
  title: {
    fontSize: sizes.fontName,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  hint: {
    fontSize: sizes.fontText,
    color: colors.muted,
    marginTop: spacing.small,
  },
});

export default EmptyState;
