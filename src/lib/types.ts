export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url?: string;
  is_available?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItemPayload {
  product_id: number;
  quantity: number;
  price: number;
}

export interface OrderPayload {
  customer_name: string;
  customer_room?: string;
  items: OrderItemPayload[];
  total: number;
}

export type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled";

export interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_room?: string;
  status: OrderStatus;
  total: number;
  created_at: string;
  items: OrderItem[];
}