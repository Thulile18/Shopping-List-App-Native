import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { Item } from "../types/items";
import { IconName } from "../types/icon";
import { getItemIcon } from "../utils/itemIcon";
import AppButton from "./AppButton";
import IconButton from "./IconButton";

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
      <View style={styles.editCard}>
        <View style={styles.inputRow}>
          <View style={styles.nameColumn}>
            <Text style={styles.fieldLabel}>{texts.fieldItem}</Text>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              accessibilityLabel={texts.labelName}
            />
          </View>
          <View style={styles.quantityColumn}>
            <Text style={styles.fieldLabel}>{texts.fieldQuantity}</Text>
            <TextInput
              style={[styles.input, styles.quantityInput]}
              value={editQuantity}
              onChangeText={setEditQuantity}
              keyboardType="numeric"
              accessibilityLabel={texts.labelQuantity}
            />
          </View>
        </View>

        <View style={styles.buttonRow}>
          <AppButton title={texts.cancelButton} icon={icons.cancel} type="grey" onPress={handleCancel} />
          <AppButton title={texts.saveButton} icon={icons.save} onPress={handleSave} />
        </View>
      </View>
    );
  }

  // Colors and icon for the tick button change when the item is bought
  let tickIcon: IconName = icons.done;
  let tickColor = colors.primary;
  let tickBackground = colors.primaryLight;
  if (item.purchased) {
    tickIcon = icons.success;
    tickColor = colors.white;
    tickBackground = colors.primary;
  }

  return (
    <View style={[styles.card, item.purchased ? styles.cardPurchased : styles.cardPending]}>
      <View style={styles.avatar}>
        <Ionicons name={getItemIcon(item.name)} size={sizes.avatarIcon} color={colors.primaryDark} />
      </View>

      <View style={styles.textBox}>
        <Text style={[styles.itemName, item.purchased && styles.itemNamePurchased]}>
          {item.name}
        </Text>
        <View style={[styles.pill, item.purchased ? styles.pillPurchased : styles.pillPending]}>
          <Text style={[styles.pillText, item.purchased ? styles.pillTextPurchased : styles.pillTextPending]}>
            {texts.quantityPrefix}
            {item.quantity}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <IconButton
          icon={tickIcon}
          label={texts.labelCheckbox + ": " + item.name}
          color={tickColor}
          backgroundColor={tickBackground}
          role="checkbox"
          checked={item.purchased}
          onPress={() => onToggle(item.id)}
        />
        <IconButton
          icon={icons.edit}
          label={texts.labelEdit + ": " + item.name}
          color={colors.primaryDark}
          backgroundColor={colors.primaryLight}
          onPress={() => setIsEditing(true)}
        />
        <IconButton
          icon={icons.delete}
          label={texts.labelDelete + ": " + item.name}
          color={colors.danger}
          backgroundColor={colors.dangerLight}
          onPress={() => onDelete(item.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.cardGlass,
    borderRadius: sizes.radius,
    padding: spacing.medium,
    marginBottom: spacing.medium,
    borderLeftWidth: sizes.accentStripe,
    ...cardShadow,
  },
  cardPending: {
    borderLeftColor: colors.accent,
  },
  cardPurchased: {
    borderLeftColor: colors.primary,
  },
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: sizes.avatar / 2,
    backgroundColor: colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.medium,
  },
  textBox: {
    flex: 1,
  },
  itemName: {
    fontSize: sizes.fontName,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  itemNamePurchased: {
    textDecorationLine: "line-through",
    color: colors.muted,
  },
  pill: {
    alignSelf: "flex-start",
    borderRadius: sizes.pillRadius,
    paddingVertical: spacing.tiny,
    paddingHorizontal: spacing.medium,
    marginTop: spacing.small,
  },
  pillPending: {
    backgroundColor: colors.accentLight,
  },
  pillPurchased: {
    backgroundColor: colors.primaryLight,
  },
  pillText: {
    fontSize: sizes.fontSmall,
    fontWeight: fontWeights.bold,
  },
  pillTextPending: {
    color: colors.accentDark,
  },
  pillTextPurchased: {
    color: colors.primary,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  editCard: {
    backgroundColor: colors.cardGlass,
    borderRadius: sizes.radius,
    padding: spacing.large,
    marginBottom: spacing.medium,
    borderLeftWidth: sizes.accentStripe,
    borderLeftColor: colors.primary,
    ...cardShadow,
  },
  inputRow: {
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
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: spacing.large,
  },
});

export default ShoppingItem;
