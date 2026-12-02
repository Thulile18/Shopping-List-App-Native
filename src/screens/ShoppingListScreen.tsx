import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import { addItem, editItem, deleteItem, toggleItem, setItems } from "../redux/actions";
import { validateItem } from "../utils/validate";
import { saveShoppingList, loadShoppingList } from "../utils/storage";
import { colors, sizes } from "../constants/theme";
import { texts } from "../constants/texts";
import { MESSAGE_DURATION } from "../constants/config";
import { Item, ShoppingState, MessageType } from "../types/items";

import AddItemForm from "../components/AddItemForm";
import ShoppingItem from "../components/ShoppingItem";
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
  let percent = 0;
  if (totalCount > 0) {
    percent = (boughtCount / totalCount) * 100;
  }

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
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          {texts.appTitle}
        </Text>
        <Text style={styles.subtitle}>{texts.subtitle}</Text>

        <Text style={styles.progressText}>
          {boughtCount} {texts.progressOf} {totalCount} {texts.progressEnd}
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>
      </View>

      <View style={styles.content}>
        <Message text={message.text} type={message.type} />

        <FlatList
          data={items}
          keyExtractor={(item: Item) => item.id}
          ListHeaderComponent={<AddItemForm onAdd={handleAdd} />}
          renderItem={({ item }) => (
            <ShoppingItem
              item={item}
              onToggle={handleToggle}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>{texts.emptyIcon}</Text>
              <Text style={styles.emptyTitle}>{texts.emptyList}</Text>
              <Text style={styles.emptyHint}>{texts.emptyHint}</Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.header,
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: sizes.padding,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  title: {
    fontSize: sizes.fontTitle,
    fontWeight: "bold",
    color: colors.white,
  },
  subtitle: {
    fontSize: sizes.fontText,
    color: colors.progressTrack,
    marginBottom: sizes.padding,
  },
  progressText: {
    fontSize: sizes.fontSmall,
    color: colors.white,
    marginBottom: 6,
  },
  progressTrack: {
    height: sizes.progressHeight,
    backgroundColor: colors.progressTrack,
    borderRadius: sizes.progressHeight,
    overflow: "hidden",
  },
  progressFill: {
    height: sizes.progressHeight,
    backgroundColor: colors.accent,
    borderRadius: sizes.progressHeight,
  },
  content: {
    flex: 1,
    padding: sizes.padding,
  },
  emptyBox: {
    alignItems: "center",
    marginTop: 30,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: sizes.fontName,
    fontWeight: "bold",
    color: colors.text,
    marginTop: 8,
  },
  emptyHint: {
    fontSize: sizes.fontText,
    color: colors.muted,
    marginTop: 4,
  },
});

export default ShoppingListScreen;