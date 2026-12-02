import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { colors, sizes, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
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
        <TextInput
          style={[styles.input, styles.nameInput]}
          placeholder={texts.namePlaceholder}
          value={name}
          onChangeText={setName}
          accessibilityLabel={texts.labelName}
        />
        <TextInput
          style={[styles.input, styles.quantityInput]}
          placeholder={texts.quantityPlaceholder}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          accessibilityLabel={texts.labelQuantity}
        />
      </View>

      <AppButton
        title={texts.addButton}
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
    padding: sizes.padding,
    marginBottom: sizes.margin,
    ...cardShadow,
  },
  heading: {
    fontSize: sizes.fontName,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: sizes.margin,
  },
  row: {
    flexDirection: "row",
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: sizes.buttonRadius,
    padding: 10,
    fontSize: sizes.fontText,
    color: colors.text,
  },
  nameInput: {
    flex: 3,
    marginRight: 8,
  },
  quantityInput: {
    flex: 1,
    textAlign: "center",
  },
  addButton: {
    marginLeft: 0,
    marginTop: sizes.margin,
  },
});

export default AddItemForm;