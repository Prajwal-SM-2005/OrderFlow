// Mock data for the Order Tracking System

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'admin' | 'delivery';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  deliveryStaffId?: string;
  deliveryStaffName?: string;
  createdAt: string;
  updatedAt: string;
  address: string;
}

export interface DeliveryStaff {
  id: string;
  name: string;
  email: string;
  phone: string;
  ordersCompleted: number;
}

// Mock users
export const mockUsers: User[] = [
  { id: '1', email: 'customer@test.com', password: 'customer123', name: 'John Doe', role: 'customer' },
  { id: '2', email: 'admin@test.com', password: 'admin123', name: 'Admin User', role: 'admin' },
  { id: '3', email: 'delivery@test.com', password: 'delivery123', name: 'Mike Wilson', role: 'delivery' },
];

// Mock products
export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 299.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 25
  },
  {
    id: 'p2',
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with health tracking and notifications',
    price: 399.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 15
  },
  {
    id: 'p3',
    name: 'Laptop Stand',
    description: 'Ergonomic aluminum laptop stand with adjustable height',
    price: 49.99,
    image: '/placeholder.svg',
    category: 'Accessories',
    stock: 50
  },
  {
    id: 'p4',
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with tactile switches',
    price: 159.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 30
  },
  {
    id: 'p5',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 79.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 40
  },
  {
    id: 'p6',
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    price: 59.99,
    image: '/placeholder.svg',
    category: 'Accessories',
    stock: 35
  }
];

// Mock delivery staff
export const mockDeliveryStaff: DeliveryStaff[] = [
  { id: 'd1', name: 'Mike Wilson', email: 'delivery@test.com', phone: '+1-555-0101', ordersCompleted: 127 },
  { id: 'd2', name: 'Sarah Johnson', email: 'sarah@delivery.com', phone: '+1-555-0102', ordersCompleted: 95 },
  { id: 'd3', name: 'David Lee', email: 'david@delivery.com', phone: '+1-555-0103', ordersCompleted: 143 }
];

// Mock orders
export const mockOrders: Order[] = [
  {
    id: 'o1',
    customerId: '1',
    customerName: 'John Doe',
    items: [
      { productId: 'p1', productName: 'Wireless Headphones', quantity: 1, price: 299.99 },
      { productId: 'p3', productName: 'Laptop Stand', quantity: 1, price: 49.99 }
    ],
    total: 349.98,
    status: 'shipped',
    deliveryStaffId: 'd1',
    deliveryStaffName: 'Mike Wilson',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-16T14:20:00Z',
    address: '123 Main St, Apt 4B, New York, NY 10001'
  },
  {
    id: 'o2',
    customerId: '1',
    customerName: 'John Doe',
    items: [
      { productId: 'p4', productName: 'Mechanical Keyboard', quantity: 1, price: 159.99 }
    ],
    total: 159.99,
    status: 'delivered',
    deliveryStaffId: 'd2',
    deliveryStaffName: 'Sarah Johnson',
    createdAt: '2024-01-10T08:15:00Z',
    updatedAt: '2024-01-12T16:45:00Z',
    address: '123 Main St, Apt 4B, New York, NY 10001'
  },
  {
    id: 'o3',
    customerId: '4',
    customerName: 'Alice Smith',
    items: [
      { productId: 'p2', productName: 'Smart Watch', quantity: 1, price: 399.99 },
      { productId: 'p5', productName: 'Wireless Mouse', quantity: 1, price: 79.99 }
    ],
    total: 479.98,
    status: 'processing',
    createdAt: '2024-01-18T11:20:00Z',
    updatedAt: '2024-01-18T11:20:00Z',
    address: '456 Oak Ave, Los Angeles, CA 90001'
  },
  {
    id: 'o4',
    customerId: '5',
    customerName: 'Bob Wilson',
    items: [
      { productId: 'p6', productName: 'USB-C Hub', quantity: 2, price: 59.99 }
    ],
    total: 119.98,
    status: 'confirmed',
    createdAt: '2024-01-19T09:00:00Z',
    updatedAt: '2024-01-19T09:30:00Z',
    address: '789 Pine Rd, Chicago, IL 60601'
  },
  {
    id: 'o5',
    customerId: '6',
    customerName: 'Carol Davis',
    items: [
      { productId: 'p1', productName: 'Wireless Headphones', quantity: 1, price: 299.99 },
      { productId: 'p4', productName: 'Mechanical Keyboard', quantity: 1, price: 159.99 },
      { productId: 'p5', productName: 'Wireless Mouse', quantity: 1, price: 79.99 }
    ],
    total: 539.97,
    status: 'pending',
    createdAt: '2024-01-20T14:30:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    address: '321 Elm St, Houston, TX 77001'
  }
];
