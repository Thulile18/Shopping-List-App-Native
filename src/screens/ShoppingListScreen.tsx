import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import { addItem, editItem, deleteItem, toggleItem, setItems } from "../redux/actions";
import { validateItem } from "../utils/validate";
import { saveShoppingList, loadShoppingList } from "../utils/storage";
import { colors, sizes, spacing, fontWeights, headerGradient } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { MESSAGE_DURATION } from "../constants/config";
import { Item, ShoppingState, MessageType } from "../types/items";

import AddItemForm from "../components/AddItemForm";
import ShoppingItem from "../components/ShoppingItem";
import StatsCard from "../components/StatsCard";
import EmptyState from "../components/EmptyState";
import Message from "../components/Message";

type MessageState = {
  text: string;
  type: MessageType;
};

function ShoppingListScreen() {
  const items = useSelector((state: ShoppingState) => state.items);
  const dispatch = useDispatch();

  const [isLoaded, setIsLoaded] = useState(false);
  const [message, setMessage] = useState<MessageState>({ text: "", type: "success" });

  const totalCount = items.length;
  const boughtCount = items.filter((item: Item) => item.purchased).length;

  // Load saved list when the app opens
  useEffect(() => {
    async function loadItems() {
      try {
        const savedItems = await loadShoppingList();
        dispatch(setItems(savedItems));
      } catch (error) {
        showMessage(texts.errorLoading, "error");
      }
      setIsLoaded(true);
    }
    loadItems();
  }, []);

  // Save the list every time it changes (after the first load is finished)
  useEffect(() => {
    async function saveItems() {
      try {
        await saveShoppingList(items);
      } catch (error) {
        showMessage(texts.errorSaving, "error");
      }
    }
    if (isLoaded) {
      saveItems();
    }
  }, [items, isLoaded]);

  function showMessage(text: string, type: MessageType) {
    setMessage({ text: text, type: type });
    setTimeout(function () {
      setMessage({ text: "", type: "success" });
    }, MESSAGE_DURATION);
  }

  function handleAdd(name: string, quantity: string): boolean {
    const error = validateItem(name, quantity);
    if (error !== "") {
      showMessage(error, "error");
      return false;
    }
    dispatch(addItem(name.trim(), Number(quantity)));
    showMessage(texts.messageAdded, "success");
    return true;
  }

  function handleSave(id: string, name: string, quantity: string): boolean {
    const error = validateItem(name, quantity);
    if (error !== "") {
      showMessage(error, "error");
      return false;
    }
    dispatch(editItem(id, name.trim(), Number(quantity)));
    showMessage(texts.messageEdited, "success");
    return true;
  }

  function handleDelete(id: string) {
    dispatch(deleteItem(id));
    showMessage(texts.messageDeleted, "success");
  }

  function handleToggle(id: string) {
    dispatch(toggleItem(id));
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={headerGradient.colors}
        start={headerGradient.start}
        end={headerGradient.end}
        style={styles.header}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title} accessibilityRole="header">
              {texts.appTitle}
            </Text>
            <Text style={styles.subtitle}>{texts.subtitle}</Text>
          </View>
          <View style={styles.headerBadge}>
            <Ionicons name={icons.cart} size={sizes.headerIcon} color={colors.white} />
          </View>
        </View>
      </LinearGradient>

      <View style={styles.statsWrapper}>
        <StatsCard total={totalCount} bought={boughtCount} />
      </View>

      <Message text={message.text} type={message.type} />

      <FlatList
        data={items}
        keyExtractor={(item: Item) => item.id}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <AddItemForm onAdd={handleAdd} />
            <View style={styles.listHeadingRow}>
              <Text style={styles.listHeading}>{texts.listHeading}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{totalCount}</Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ShoppingItem
            item={item}
            onToggle={handleToggle}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={<EmptyState />}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: sizes.headerTop,
    paddingBottom: sizes.headerBottom,
    paddingHorizontal: spacing.large,
    borderBottomLeftRadius: sizes.headerRadius,
    borderBottomRightRadius: sizes.headerRadius,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: sizes.fontTitle,
    fontWeight: fontWeights.bold,
    color: colors.white,
  },
  subtitle: {
    fontSize: sizes.fontText,
    color: colors.headerSubtitle,
    marginTop: spacing.small,
  },
  headerBadge: {
    width: sizes.headerBadge,
    height: sizes.headerBadge,
    borderRadius: sizes.headerBadge / 2,
    backgroundColor: colors.headerBadge,
    justifyContent: "center",
    alignItems: "center",
  },
  statsWrapper: {
    marginTop: -sizes.statsOverlap,
    paddingHorizontal: spacing.large,
  },
  listContent: {
    padding: spacing.large,
    paddingBottom: spacing.huge,
  },
  listHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.medium,
  },
  listHeading: {
    fontSize: sizes.fontHeading,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  countBadge: {
    minWidth: sizes.countBadge,
    height: sizes.countBadge,
    borderRadius: sizes.countBadge / 2,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: spacing.small,
    paddingHorizontal: spacing.small,
  },
  countText: {
    fontSize: sizes.fontSmall,
    fontWeight: fontWeights.bold,
    color: colors.white,
  },
});

export default ShoppingListScreen;