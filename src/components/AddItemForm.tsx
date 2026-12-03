import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { DEFAULT_QUANTITY, MIN_QUANTITY, QUANTITY_STEP } from "../constants/config";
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

  function changeQuantity(amount: number) {
    let number = Number(quantity);
    if (isNaN(number)) {
      number = MIN_QUANTITY;
    }

    const newNumber = number + amount;
    if (newNumber >= MIN_QUANTITY) {
      setQuantity(String(newNumber));
    }
  }

  return (
    <View style={styles.card}>
      <View style={styles.headingRow}>
        <View style={styles.headingCircle}>
          <Ionicons name={icons.addPlain} size={sizes.headingIcon} color={colors.white} />
        </View>
        <Text style={styles.heading}>{texts.formHeading}</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.nameColumn}>
          <Text style={styles.fieldLabel}>{texts.fieldItem}</Text>
          <View style={styles.inputBox}>
            <Ionicons name={icons.tag} size={sizes.smallIcon} color={colors.muted} />
            <TextInput
              style={styles.input}
              placeholder={texts.namePlaceholder}
              placeholderTextColor={colors.muted}
              value={name}
              onChangeText={setName}
              accessibilityLabel={texts.labelName}
            />
          </View>
        </View>

        <View style={styles.quantityColumn}>
          <Text style={styles.fieldLabel}>{texts.fieldQuantity}</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={[styles.input, styles.quantityInput]}
              placeholder={texts.quantityPlaceholder}
              placeholderTextColor={colors.muted}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              accessibilityLabel={texts.labelQuantity}
            />
            <View style={styles.stepper}>
              <TouchableOpacity
                onPress={() => changeQuantity(QUANTITY_STEP)}
                accessibilityRole="button"
                accessibilityLabel={texts.labelIncrease}
              >
                <Ionicons name={icons.up} size={sizes.smallIcon} color={colors.primaryDark} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => changeQuantity(-QUANTITY_STEP)}
                accessibilityRole="button"
                accessibilityLabel={texts.labelDecrease}
              >
                <Ionicons name={icons.down} size={sizes.smallIcon} color={colors.primaryDark} />
              </TouchableOpacity>
            </View>
          </View>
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
    backgroundColor: colors.cardGlass,
    borderRadius: sizes.radius,
    borderWidth: sizes.borderWidth,
    borderColor: colors.white,
    padding: spacing.large,
    marginBottom: spacing.xLarge,
    ...cardShadow,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.large,
  },
  headingCircle: {
    width: sizes.headingCircle,
    height: sizes.headingCircle,
    borderRadius: sizes.headingCircle / 2,
    backgroundColor: colors.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.medium,
  },
  heading: {
    fontSize: sizes.fontHeading,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  row: {
    flexDirection: "row",
  },
  nameColumn: {
    flex: 3,
    marginRight: spacing.medium,
  },
  quantityColumn: {
    flex: 2,
  },
  fieldLabel: {
    fontSize: sizes.fontSmall,
    fontWeight: fontWeights.medium,
    color: colors.muted,
    marginBottom: spacing.small,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.inputBackground,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    borderRadius: sizes.buttonRadius,
    paddingHorizontal: spacing.medium,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.medium,
    marginLeft: spacing.small,
    fontSize: sizes.fontText,
    color: colors.text,
  },
  quantityInput: {
    marginLeft: 0,
    textAlign: "center",
  },
  stepper: {
    justifyContent: "center",
    alignItems: "center",
  },
  addButton: {
    marginLeft: 0,
    marginTop: spacing.large,
  },
});

export default AddItemForm;
