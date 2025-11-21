export interface JewelleryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';
}

export interface CartItem extends JewelleryItem {
  quantity: number;
}

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}