import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

function SearchBar({ value, onChangeText }: Props) {
  return (
    <View style={styles.box}>
      <Ionicons name={icons.search} size={sizes.icon} color={colors.muted} />

      <TextInput
        style={styles.input}
        placeholder={texts.searchPlaceholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        accessibilityLabel={texts.labelSearch}
      />

      {value !== "" && (
        <TouchableOpacity
          onPress={() => onChangeText("")}
          accessibilityRole="button"
          accessibilityLabel={texts.labelClearSearch}
        >
          <Ionicons name={icons.clear} size={sizes.icon} color={colors.muted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    borderRadius: sizes.buttonRadius,
    paddingHorizontal: spacing.medium,
    marginBottom: spacing.medium,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.medium,
    marginHorizontal: spacing.small,
    fontSize: sizes.fontText,
    color: colors.text,
  },
});

export default SearchBar;
