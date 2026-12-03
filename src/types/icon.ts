import { Ionicons } from "@expo/vector-icons";

export type IconName = keyof typeof Ionicons.glyphMap;

export type Category = {
  icon: IconName;
  words: string[];
};
