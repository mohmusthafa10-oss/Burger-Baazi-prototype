export interface MenuItem {
  id: number;
  name: string;
  desc: string;
  price: string;
  image: string;
  tag: string;
  cat: string;
  ingredients: string[];
  allergens: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItemInput {
  name: string;
  desc: string;
  price: string;
  image: string;
  tag?: string;
  cat: string;
  ingredients?: string[];
  allergens?: string;
  sortOrder?: number;
}
