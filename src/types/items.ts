export type Item = {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
};

export type ShoppingState = {
  items: Item[];
};

export type MessageType = "success" | "error";