/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ActiveTab = 'home' | 'shop' | 'create' | 'profile' | 'about';

export interface ApparelItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  specifications: string[];
}

export interface CustomDesign {
  id: string;
  apparelType: string;
  colorName: string;
  colorHex: string;
  text: string;
  font: string;
  textPosition: 'chest' | 'back' | 'sleeve';
  textColor: string;
  motif: string;
  quantity: number;
  createdAt: string;
}

export interface OrderInquiry {
  id: string;
  design?: CustomDesign;
  apparelName?: string;
  name: string;
  email: string;
  message: string;
  quantity: number;
  totalEstimate: number;
  status: 'Pending Review' | 'Quote Sent' | 'In Production' | 'Completed';
  createdAt: string;
}

export interface CartItem {
  id: string;
  apparelId: string;
  name: string;
  image: string;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
  price: number;
}
