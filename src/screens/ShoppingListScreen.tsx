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
import { filterItems } from "../utils/search";
import { saveShoppingList, loadShoppingList } from "../utils/storage";
import { colors, sizes, spacing, fontWeights, headerGradient } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { MESSAGE_DURATION } from "../constants/config";
import { Item, ShoppingState, MessageType } from "../types/items";

import AddItemForm from "../components/AddItemForm";
import SearchBar from "../components/SearchBar";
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
  const [searchText, setSearchText] = useState("");

  // The stats use the whole list, the list on screen uses the search
  const totalCount = items.length;
  const boughtCount = items.filter((item: Item) => item.purchased).length;
  const visibleItems = filterItems(items, searchText);

  // Pick the message to show when there is nothing to display
  let emptyView = (
    <EmptyState icon={icons.emptyCart} title={texts.emptyList} hint={texts.emptyHint} />
  );
  if (items.length > 0) {
    emptyView = (
      <EmptyState icon={icons.search} title={texts.noResultsTitle} hint={texts.noResultsHint} />
    );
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Green hills at the bottom (drawn first so the list sits on top) */}
      <View style={styles.footerLight} pointerEvents="none" />
      <View style={styles.footerDark} pointerEvents="none" />

      <LinearGradient
        colors={headerGradient.colors}
        start={headerGradient.start}
        end={headerGradient.end}
        style={styles.header}
      >
        <View style={styles.decorLarge} />
        <View style={styles.decorSmall} />
        <Ionicons
          name={icons.cart}
          size={sizes.bigCartIcon}
          color={colors.headerCircle}
          style={styles.bigCart}
        />

        <View style={styles.headerRow}>
          <View style={styles.logo}>
            <Ionicons name={icons.cart} size={sizes.logoIcon} color={colors.white} />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {texts.appTitle}
          </Text>
        </View>

        <Text style={styles.subtitle}>{texts.subtitle}</Text>
        <View style={styles.accentLine} />
      </LinearGradient>

      <View style={styles.statsWrapper}>
        <StatsCard total={totalCount} bought={boughtCount} />
      </View>

      <Message text={message.text} type={message.type} />

      <FlatList
        data={visibleItems}
        keyExtractor={(item: Item) => item.id}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <AddItemForm onAdd={handleAdd} />
            <View style={styles.listHeadingRow}>
              <Ionicons name={icons.list} size={sizes.icon} color={colors.text} />
              <Text style={styles.listHeading}>{texts.listHeading}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{visibleItems.length}</Text>
              </View>
            </View>
            <SearchBar value={searchText} onChangeText={setSearchText} />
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
        ListEmptyComponent={emptyView}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  footerLight: {
    position: "absolute",
    alignSelf: "center",
    bottom: -(sizes.footerWidth - sizes.footerHeight),
    width: sizes.footerWidth,
    height: sizes.footerWidth,
    borderRadius: sizes.footerWidth / 2,
    backgroundColor: colors.footerLight,
    transform: [{ translateX: sizes.footerOffset }],
  },
  footerDark: {
    position: "absolute",
    alignSelf: "center",
    bottom: -(sizes.footerWidth - sizes.footerHeight + spacing.xLarge),
    width: sizes.footerWidth,
    height: sizes.footerWidth,
    borderRadius: sizes.footerWidth / 2,
    backgroundColor: colors.footerDark,
    transform: [{ translateX: -sizes.footerOffset }],
  },
  header: {
    paddingTop: sizes.headerTop,
    paddingBottom: sizes.headerBottom,
    paddingHorizontal: spacing.large,
    borderBottomLeftRadius: sizes.headerRadius,
    borderBottomRightRadius: sizes.headerRadius,
    overflow: "hidden",
  },
  decorLarge: {
    position: "absolute",
    top: -sizes.decorLarge / 3,
    right: -sizes.decorLarge / 4,
    width: sizes.decorLarge,
    height: sizes.decorLarge,
    borderRadius: sizes.decorLarge / 2,
    backgroundColor: colors.headerCircle,
  },
  decorSmall: {
    position: "absolute",
    bottom: -sizes.decorSmall / 3,
    left: -sizes.decorSmall / 3,
    width: sizes.decorSmall,
    height: sizes.decorSmall,
    borderRadius: sizes.decorSmall / 2,
    backgroundColor: colors.headerCircle,
  },
  bigCart: {
    position: "absolute",
    right: spacing.large,
    bottom: spacing.large,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: sizes.logoBox,
    height: sizes.logoBox,
    borderRadius: sizes.logoRadius,
    backgroundColor: colors.logoBackground,
    borderWidth: sizes.logoBorder,
    borderColor: colors.logoBorder,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.medium,
  },
  title: {
    flex: 1,
    fontSize: sizes.fontTitle,
    fontWeight: fontWeights.bold,
    color: colors.white,
  },
  subtitle: {
    fontSize: sizes.fontText,
    color: colors.headerSubtitle,
    marginTop: spacing.large,
  },
  accentLine: {
    width: sizes.accentLineWidth,
    height: sizes.accentLineHeight,
    borderRadius: sizes.accentLineHeight / 2,
    backgroundColor: colors.accent,
    marginTop: spacing.small,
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
    marginLeft: spacing.small,
  },
  countBadge: {
    minWidth: sizes.countBadge,
    height: sizes.countBadge,
    borderRadius: sizes.countBadge / 2,
    backgroundColor: colors.primaryDark,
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
EOFcat > src/screens/ShoppingListScreen.tsx << 'EOF'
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
import { filterItems } from "../utils/search";
import { saveShoppingList, loadShoppingList } from "../utils/storage";
import { colors, sizes, spacing, fontWeights, headerGradient } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";
import { MESSAGE_DURATION } from "../constants/config";
import { Item, ShoppingState, MessageType } from "../types/items";

import AddItemForm from "../components/AddItemForm";
import SearchBar from "../components/SearchBar";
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
  const [searchText, setSearchText] = useState("");

  // The stats use the whole list, the list on screen uses the search
  const totalCount = items.length;
  const boughtCount = items.filter((item: Item) => item.purchased).length;
  const visibleItems = filterItems(items, searchText);

  // Pick the message to show when there is nothing to display
  let emptyView = (
    <EmptyState icon={icons.emptyCart} title={texts.emptyList} hint={texts.emptyHint} />
  );
  if (items.length > 0) {
    emptyView = (
      <EmptyState icon={icons.search} title={texts.noResultsTitle} hint={texts.noResultsHint} />
    );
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Green hills at the bottom (drawn first so the list sits on top) */}
      <View style={styles.footerLight} pointerEvents="none" />
      <View style={styles.footerDark} pointerEvents="none" />

      <LinearGradient
        colors={headerGradient.colors}
        start={headerGradient.start}
        end={headerGradient.end}
        style={styles.header}
      >
        <View style={styles.decorLarge} />
        <View style={styles.decorSmall} />
        <Ionicons
          name={icons.cart}
          size={sizes.bigCartIcon}
          color={colors.headerCircle}
          style={styles.bigCart}
        />

        <View style={styles.headerRow}>
          <View style={styles.logo}>
            <Ionicons name={icons.cart} size={sizes.logoIcon} color={colors.white} />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {texts.appTitle}
          </Text>
        </View>

        <Text style={styles.subtitle}>{texts.subtitle}</Text>
        <View style={styles.accentLine} />
      </LinearGradient>

      <View style={styles.statsWrapper}>
        <StatsCard total={totalCount} bought={boughtCount} />
      </View>

      <Message text={message.text} type={message.type} />

      <FlatList
        data={visibleItems}
        keyExtractor={(item: Item) => item.id}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <AddItemForm onAdd={handleAdd} />
            <View style={styles.listHeadingRow}>
              <Ionicons name={icons.list} size={sizes.icon} color={colors.text} />
              <Text style={styles.listHeading}>{texts.listHeading}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{visibleItems.length}</Text>
              </View>
            </View>
            <SearchBar value={searchText} onChangeText={setSearchText} />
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
        ListEmptyComponent={emptyView}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  footerLight: {
    position: "absolute",
    alignSelf: "center",
    bottom: -(sizes.footerWidth - sizes.footerHeight),
    width: sizes.footerWidth,
    height: sizes.footerWidth,
    borderRadius: sizes.footerWidth / 2,
    backgroundColor: colors.footerLight,
    transform: [{ translateX: sizes.footerOffset }],
  },
  footerDark: {
    position: "absolute",
    alignSelf: "center",
    bottom: -(sizes.footerWidth - sizes.footerHeight + spacing.xLarge),
    width: sizes.footerWidth,
    height: sizes.footerWidth,
    borderRadius: sizes.footerWidth / 2,
    backgroundColor: colors.footerDark,
    transform: [{ translateX: -sizes.footerOffset }],
  },
  header: {
    paddingTop: sizes.headerTop,
    paddingBottom: sizes.headerBottom,
    paddingHorizontal: spacing.large,
    borderBottomLeftRadius: sizes.headerRadius,
    borderBottomRightRadius: sizes.headerRadius,
    overflow: "hidden",
  },
  decorLarge: {
    position: "absolute",
    top: -sizes.decorLarge / 3,
    right: -sizes.decorLarge / 4,
    width: sizes.decorLarge,
    height: sizes.decorLarge,
    borderRadius: sizes.decorLarge / 2,
    backgroundColor: colors.headerCircle,
  },
  decorSmall: {
    position: "absolute",
    bottom: -sizes.decorSmall / 3,
    left: -sizes.decorSmall / 3,
    width: sizes.decorSmall,
    height: sizes.decorSmall,
    borderRadius: sizes.decorSmall / 2,
    backgroundColor: colors.headerCircle,
  },
  bigCart: {
    position: "absolute",
    right: spacing.large,
    bottom: spacing.large,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: sizes.logoBox,
    height: sizes.logoBox,
    borderRadius: sizes.logoRadius,
    backgroundColor: colors.logoBackground,
    borderWidth: sizes.logoBorder,
    borderColor: colors.logoBorder,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.medium,
  },
  title: {
    flex: 1,
    fontSize: sizes.fontTitle,
    fontWeight: fontWeights.bold,
    color: colors.white,
  },
  subtitle: {
    fontSize: sizes.fontText,
    color: colors.headerSubtitle,
    marginTop: spacing.large,
  },
  accentLine: {
    width: sizes.accentLineWidth,
    height: sizes.accentLineHeight,
    borderRadius: sizes.accentLineHeight / 2,
    backgroundColor: colors.accent,
    marginTop: spacing.small,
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
    marginLeft: spacing.small,
  },
  countBadge: {
    minWidth: sizes.countBadge,
    height: sizes.countBadge,
    borderRadius: sizes.countBadge / 2,
    backgroundColor: colors.primaryDark,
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
