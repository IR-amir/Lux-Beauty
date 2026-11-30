export type Discount = {
  percentage: number;
  originalPrice: number;
};

export type Product = {
  id: number;
  Name: string;
  Sulg: string;
  Price: number;
  Discount?: Discount;
  SpecialOffer?: { freeShipping: boolean; isNew: boolean };
  Tag?: { bestSeller: boolean };
  Brand: string;
  Color: string;
  Star: number;
  Count: number;
  Src: string;
  Abut: string;
  Feature: string;
  PersianDescription: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type User = {
  id: string;
  fullname: string;
  email: string;
  Status: string;
};