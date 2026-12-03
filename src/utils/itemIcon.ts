import { categories } from "../constants/categories";
import { icons } from "../constants/icons";
import { IconName } from "../types/icon";

export function getItemIcon(name: string): IconName {
  const lowerName = name.toLowerCase();

  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];

    for (let j = 0; j < category.words.length; j++) {
      if (lowerName.includes(category.words[j])) {
        return category.icon;
      }
    }
  }

  return icons.defaultItem;
}
