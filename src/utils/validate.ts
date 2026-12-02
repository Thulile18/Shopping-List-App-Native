import { texts } from "../constants/texts";

export function validateItem(name: string, quantity: string): string {
  if (name.trim() === "") {
    return texts.errorEmptyName;
  }

  const number = Number(quantity);
  if (quantity.trim() === "" || isNaN(number) || number < 1 || !Number.isInteger(number)) {
    return texts.errorBadQuantity;
  }

  return "";
}