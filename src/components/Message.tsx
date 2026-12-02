import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, sizes } from "../constants/theme";
import { MessageType } from "../types/items";

type Props = {
  text: string;
  type: MessageType;
};

function Message({ text, type }: Props) {
  if (text === "") {
    return null;
  }

  const backgroundColor = type === "error" ? colors.danger : colors.primary;

  return (
    <View
      style={[styles.box, { backgroundColor: backgroundColor }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: sizes.padding,
    borderRadius: sizes.radius,
    marginBottom: sizes.margin,
  },
  text: {
    color: colors.white,
    fontSize: sizes.fontText,
  },
});

export default Message;