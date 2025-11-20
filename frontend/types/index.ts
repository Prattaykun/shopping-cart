// src/types.ts
export type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
};

export type User = {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;

  username?: string;
  first_name?: string;
  last_name?: string;
};
