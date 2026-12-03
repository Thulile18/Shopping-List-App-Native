import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { colors, sizes, spacing, fontWeights, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { DEFAULT_QUANTITY } from "../constants/config";
import AppButton from "./AppButton";

type Props = {
  onAdd: (name: string, quantity: string) => boolean;
};

function AddItemForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(DEFAULT_QUANTITY);

  function handleAdd() {
    const worked = onAdd(name, quantity);
    if (worked) {
      setName("");
      setQuantity(DEFAULT_QUANTITY);
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{texts.formHeading}</Text>

      <View style={styles.row}>
        <View style={styles.nameColumn}>
          <Text style={styles.fieldLabel}>{texts.fieldItem}</Text>
          <TextInput
            style={styles.input}
            placeholder={texts.namePlaceholder}
            placeholderTextColor={colors.muted}
            value={name}
            onChangeText={setName}
            accessibilityLabel={texts.labelName}
          />
        </View>

        <View style={styles.quantityColumn}>
          <Text style={styles.fieldLabel}>{texts.fieldQuantity}</Text>
          <TextInput
            style={[styles.input, styles.quantityInput]}
            placeholder={texts.quantityPlaceholder}
            placeholderTextColor={colors.muted}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
            accessibilityLabel={texts.labelQuantity}
          />
        </View>
      </View>

      <AppButton
        title={texts.addButton}
        icon={icons.add}
        onPress={handleAdd}
        label={texts.labelAdd}
        style={styles.addButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    padding: spacing.large,
    marginBottom: spacing.xLarge,
    ...cardShadow,
  },
  heading: {
    fontSize: sizes.fontHeading,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginBottom: spacing.large,
  },
  row: {
    flexDirection: "row",
  },
  nameColumn: {
    flex: 3,
    marginRight: spacing.medium,
  },
  quantityColumn: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: sizes.fontSmall,
    fontWeight: fontWeights.medium,
    color: colors.muted,
    marginBottom: spacing.small,
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    borderRadius: sizes.buttonRadius,
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    fontSize: sizes.fontText,
    color: colors.text,
  },
  quantityInput: {
    textAlign: "center",
  },
  addButton: {
    marginLeft: 0,
    marginTop: spacing.large,
  },
});

export default AddItemForm;