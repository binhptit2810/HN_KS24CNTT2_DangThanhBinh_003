export type Product = {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
};

export type NewProductInput = {
  name: string;
  price: number;
  inStock: boolean;
};
