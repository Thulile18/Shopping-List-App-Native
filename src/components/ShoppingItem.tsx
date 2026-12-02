import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { colors, sizes, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
import { Item } from "../types/items";
import AppButton from "./AppButton";

type Props = {
  item: Item;
  onToggle: (id: string) => void;
  onSave: (id: string, name: string, quantity: string) => boolean;
  onDelete: (id: string) => void;
};

function ShoppingItem({ item, onToggle, onSave, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editQuantity, setEditQuantity] = useState(String(item.quantity));

  function handleSave() {
    const worked = onSave(item.id, editName, editQuantity);
    if (worked) {
      setIsEditing(false);
    }
  }

  function handleCancel() {
    setEditName(item.name);
    setEditQuantity(String(item.quantity));
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <View style={[styles.card, styles.cardEditing]}>
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, styles.nameInput]}
            value={editName}
            onChangeText={setEditName}
            accessibilityLabel={texts.labelName}
          />
          <TextInput
            style={[styles.input, styles.quantityInput]}
            value={editQuantity}
            onChangeText={setEditQuantity}
            keyboardType="numeric"
            accessibilityLabel={texts.labelQuantity}
          />
        </View>

        <View style={styles.buttonRow}>
          <AppButton title={texts.cancelButton} type="grey" onPress={handleCancel} />
          <AppButton title={texts.saveButton} onPress={handleSave} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, item.purchased && styles.cardPurchased]}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={[styles.checkbox, item.purchased && styles.checkboxChecked]}
          onPress={() => onToggle(item.id)}
          accessibilityRole="checkbox"
          accessibilityLabel={texts.labelCheckbox + ": " + item.name}
          accessibilityState={{ checked: item.purchased }}
        >
          {item.purchased && <Text style={styles.tick}>✓</Text>}
        </TouchableOpacity>

        <View style={styles.textBox}>
          <Text style={[styles.itemName, item.purchased && styles.itemNamePurchased]}>
            {item.name}
          </Text>
          <Text style={styles.itemQuantity}>
            {texts.quantityLabel} {item.quantity}
          </Text>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <AppButton title={texts.editButton} onPress={() => setIsEditing(true)} />
        <AppButton title={texts.deleteButton} type="danger" onPress={() => onDelete(item.id)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    padding: sizes.padding,
    marginBottom: sizes.margin,
    borderLeftWidth: 6,
    borderLeftColor: colors.accent,
    ...cardShadow,
  },
  cardPurchased: {
    borderLeftColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  cardEditing: {
    borderLeftColor: colors.primary,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: sizes.checkbox,
    height: sizes.checkbox,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: sizes.buttonRadius,
    justifyContent: "center",
    alignItems: "center",
    marginRight: sizes.margin,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
  },
  tick: {
    color: colors.white,
    fontSize: sizes.fontText,
    fontWeight: "bold",
  },
  textBox: {
    flex: 1,
  },
  itemName: {
    fontSize: sizes.fontName,
    fontWeight: "bold",
    color: colors.text,
  },
  itemNamePurchased: {
    textDecorationLine: "line-through",
    color: colors.muted,
  },
  itemQuantity: {
    fontSize: sizes.fontSmall,
    color: colors.muted,
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: sizes.margin,
  },
  inputRow: {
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
});

export default ShoppingItem;