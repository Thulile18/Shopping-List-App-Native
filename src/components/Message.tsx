import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights } from "../constants/theme";
import { icons } from "../constants/icons";
import { MessageType } from "../types/items";

type Props = {
  text: string;
  type: MessageType;
};

function Message({ text, type }: Props) {
  if (text === "") {
    return null;
  }

  const isError = type === "error";
  const backgroundColor = isError ? colors.danger : colors.primary;
  const iconName = isError ? icons.error : icons.success;

  return (
    <View
      style={[styles.box, { backgroundColor: backgroundColor }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Ionicons name={iconName} size={sizes.icon} color={colors.white} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.large,
    borderRadius: sizes.buttonRadius,
    marginHorizontal: spacing.large,
    marginTop: spacing.medium,
  },
  text: {
    flex: 1,
    color: colors.white,
    fontSize: sizes.fontText,
    fontWeight: fontWeights.medium,
    marginLeft: spacing.small,
  },
});

export default Message;