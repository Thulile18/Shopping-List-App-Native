import { texts } from "../constants/texts";
import { MIN_QUANTITY } from "../constants/config";

export function validateItem(name: string, quantity: string): string {
  if (name.trim() === "") {
    return texts.errorEmptyName;
  }

  const number = Number(quantity);
  if (quantity.trim() === "" || isNaN(number) || number < MIN_QUANTITY || !Number.isInteger(number)) {
    return texts.errorBadQuantity;
  }

  return "";
}