import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";

function EmptyState() {
  return (
    <View style={styles.box}>
      <View style={styles.circle}>
        <Ionicons name={icons.emptyCart} size={sizes.emptyIcon} color={colors.primary} />
      </View>
      <Text style={styles.title}>{texts.emptyList}</Text>
      <Text style={styles.hint}>{texts.emptyHint}</Text>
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