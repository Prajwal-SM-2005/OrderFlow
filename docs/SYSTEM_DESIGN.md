# System Design Document (SDD)
## Order Tracking & Management System

### 1. Executive Summary

This document describes the system architecture and design for a frontend-only Order Tracking & Management System. The application simulates a complete e-commerce and logistics platform with role-based access for Customers, Administrators, and Delivery Staff.

**Key Characteristics:**
- Frontend-only architecture (no backend server)
- React-based Single Page Application (SPA)
- Mock data layer simulating database operations
- Responsive, mobile-first design
- Role-based authentication and routing

### 2. System Architecture

#### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Web Browser                          │
│  ┌───────────────────────────────────────────────────┐  │
│  │           React Application Layer                 │  │
│  │  ┌──────────────┐  ┌──────────────┐              │  │
│  │  │  Components  │  │  Pages       │              │  │
│  │  │  - Reusable  │  │  - Customer  │              │  │
│  │  │  - UI Library│  │  - Admin     │              │  │
│  │  │  - Shadcn    │  │  - Delivery  │              │  │
│  │  └──────────────┘  └──────────────┘              │  │
│  │                                                   │  │
│  │  ┌──────────────────────────────────────────┐    │  │
│  │  │        State Management Layer            │    │  │
│  │  │  - Auth Context (User Session)           │    │  │
│  │  │  - Cart Context (Shopping Cart)          │    │  │
│  │  │  - React Query (Data Fetching)           │    │  │
│  │  └──────────────────────────────────────────┘    │  │
│  │                                                   │  │
│  │  ┌──────────────────────────────────────────┐    │  │
│  │  │        Routing Layer                     │    │  │
│  │  │  - React Router DOM                      │    │  │
│  │  │  - Protected Routes                      │    │  │
│  │  │  - Role-based Access Control             │    │  │
│  │  └──────────────────────────────────────────┘    │  │
│  │                                                   │  │
│  │  ┌──────────────────────────────────────────┐    │  │
│  │  │        Mock Data Layer                   │    │  │
│  │  │  - Mock Users                            │    │  │
│  │  │  - Mock Products                         │    │  │
│  │  │  - Mock Orders                           │    │  │
│  │  │  - Mock Delivery Staff                   │    │  │
│  │  └──────────────────────────────────────────┘    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│              Browser Local Storage                      │
│  - User Session                                         │
│  - Authentication Token (Mock)                          │
└─────────────────────────────────────────────────────────┘
```

#### 2.2 Component Architecture

```
App (Root)
├── Providers
│   ├── QueryClientProvider (React Query)
│   ├── TooltipProvider (UI)
│   ├── AuthProvider (Authentication)
│   └── CartProvider (Shopping Cart)
│
├── Router (React Router DOM)
│   ├── Public Routes
│   │   ├── Landing Page (/)
│   │   ├── Customer Login (/customer/login)
│   │   ├── Admin Login (/admin/login)
│   │   └── Delivery Login (/delivery/login)
│   │
│   ├── Customer Routes (Protected)
│   │   ├── Products (/customer/products)
│   │   ├── Cart (/customer/cart)
│   │   ├── Checkout (/customer/checkout)
│   │   ├── Orders (/customer/orders)
│   │   └── Order Tracking (/customer/orders/:id)
│   │
│   ├── Admin Routes (Protected)
│   │   ├── Dashboard (/admin/dashboard)
│   │   ├── Manage Orders (/admin/orders)
│   │   └── Manage Products (/admin/products)
│   │
│   └── Delivery Routes (Protected)
│       └── Delivery Orders (/delivery/orders)
│
└── Toast Notifications
    ├── Toaster (Standard)
    └── Sonner (Success/Error)
```

### 3. Design Patterns

#### 3.1 Context Provider Pattern
Used for global state management:

```typescript
// Auth Context Pattern
<AuthProvider>
  <App />
</AuthProvider>

// Cart Context Pattern  
<CartProvider>
  <CustomerRoutes />
</CartProvider>
```

**Benefits:**
- Centralized state management
- Avoid prop drilling
- Easy to test and maintain

#### 3.2 Protected Route Pattern
Implements role-based access control:

```typescript
<ProtectedRoute allowedRoles={['customer']}>
  <Products />
</ProtectedRoute>
```

**Benefits:**
- Security through route protection
- Role-based access control
- Automatic redirection

#### 3.3 Compound Component Pattern
Used in Shadcn UI components:

```typescript
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

**Benefits:**
- Flexible composition
- Clear component hierarchy
- Reusability

### 4. Data Flow

#### 4.1 Authentication Flow

```
User Login
    ↓
AuthContext.login(email, password)
    ↓
Validate against mockUsers array
    ↓
Store user in state & localStorage
    ↓
Redirect to role-specific dashboard
    ↓
ProtectedRoute validates user role
    ↓
Render protected component
```

#### 4.2 Shopping Cart Flow

```
Customer adds product
    ↓
CartContext.addToCart(product)
    ↓
Update items state (React state)
    ↓
Calculate totalItems & totalPrice
    ↓
Display toast notification
    ↓
Update cart badge counter
```

#### 4.3 Order Placement Flow

```
Customer proceeds to checkout
    ↓
CartContext provides items & total
    ↓
Customer fills shipping/payment form
    ↓
Submit order (simulated API call)
    ↓
Add order to mockOrders array
    ↓
Clear cart state
    ↓
Navigate to order tracking
```

### 5. State Management Strategy

#### 5.1 Local State (useState)
Used for:
- Component-specific UI state
- Form inputs
- Modal open/close state
- Loading indicators

#### 5.2 Context State (useContext)
Used for:
- User authentication
- Shopping cart
- Global UI preferences

#### 5.3 React Query (TanStack Query)
Used for:
- Future server data fetching
- Cache management
- Optimistic updates

### 6. Mock API Design

#### 6.1 Mock Data Structure

```typescript
// lib/mockData.ts
export const mockUsers: User[] = [
  // Customer, Admin, Delivery Staff users
];

export const mockProducts: Product[] = [
  // Product catalog
];

export const mockOrders: Order[] = [
  // Order history
];

export const mockDeliveryStaff: DeliveryStaff[] = [
  // Delivery personnel
];
```

#### 6.2 Simulated API Operations

All "API" operations use setTimeout to simulate network latency:

```typescript
// Simulated login
const login = async (email: string, password: string) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const user = mockUsers.find(u => u.email === email);
  return user || null;
};

// Simulated order creation
const createOrder = async (orderData: OrderData) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newOrder = { id: generateId(), ...orderData };
  mockOrders.push(newOrder);
  return newOrder;
};
```

### 7. Design System

#### 7.1 Color Palette

```css
/* Primary Colors */
--primary: 231 48% 48%;        /* Deep indigo */
--primary-foreground: 0 0% 100%; /* White */

/* Accent Colors */
--accent: 217 91% 60%;         /* Vibrant blue */
--accent-foreground: 0 0% 100%; /* White */

/* Semantic Colors */
--success: 142 71% 45%;        /* Green */
--warning: 38 92% 50%;         /* Amber */
--destructive: 0 84% 60%;      /* Red */

/* Neutral Colors */
--background: 220 25% 98%;     /* Light gray */
--foreground: 222 47% 11%;     /* Dark text */
--muted: 220 14% 96%;          /* Muted gray */
--border: 220 13% 91%;         /* Border gray */
```

#### 7.2 Typography

```css
/* Font Family */
font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;

/* Font Sizes */
text-xs: 0.75rem;    /* 12px */
text-sm: 0.875rem;   /* 14px */
text-base: 1rem;     /* 16px */
text-lg: 1.125rem;   /* 18px */
text-xl: 1.25rem;    /* 20px */
text-2xl: 1.5rem;    /* 24px */
text-3xl: 1.875rem;  /* 30px */
text-4xl: 2.25rem;   /* 36px */
text-5xl: 3rem;      /* 48px */
```

#### 7.3 Spacing System

Tailwind's default spacing scale (0.25rem increments):
- `p-2` = 0.5rem (8px)
- `p-4` = 1rem (16px)
- `p-6` = 1.5rem (24px)
- `p-8` = 2rem (32px)

#### 7.4 Component Variants

Buttons, Cards, and other components use the Class Variance Authority (CVA) pattern:

```typescript
const buttonVariants = cva(
  "base-button-classes",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-input bg-background",
        ghost: "hover:bg-accent hover:text-accent-foreground"
      }
    }
  }
);
```

### 8. Responsive Design Strategy

#### 8.1 Breakpoints

```typescript
screens: {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1400px' // Extra large
}
```

#### 8.2 Mobile-First Approach

All styles are written mobile-first with progressive enhancement:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
</div>
```

### 9. Performance Optimization

#### 9.1 Code Splitting
- Route-based code splitting via React.lazy (future enhancement)
- Component-level lazy loading for heavy components

#### 9.2 Asset Optimization
- SVG icons from Lucide React (tree-shakeable)
- Minimal external dependencies
- Tailwind CSS purging of unused styles

#### 9.3 Rendering Optimization
- React.memo for expensive components
- useCallback for event handlers
- useMemo for computed values

### 10. Security Considerations

#### 10.1 Frontend Security
- Input validation on all forms
- XSS prevention through React's built-in escaping
- CSRF protection not applicable (no backend)
- Role-based route protection

#### 10.2 Mock Authentication
```typescript
// Passwords stored in plain text (ACCEPTABLE ONLY for demo)
// In production, never store passwords on frontend
const mockUsers = [
  { email: 'customer@test.com', password: 'customer123' }
];
```

**Production Recommendation:**
- Use JWT tokens
- Implement OAuth2/OpenID Connect
- Store only encrypted tokens
- Implement refresh token rotation

### 11. Error Handling

#### 11.1 Error Boundaries
Future enhancement to catch React component errors:

```typescript
<ErrorBoundary fallback={<ErrorPage />}>
  <App />
</ErrorBoundary>
```

#### 11.2 User Feedback
- Toast notifications for success/error states
- Inline form validation errors
- Loading states during async operations
- Empty states for no data scenarios

### 12. Testing Strategy (Conceptual)

#### 12.1 Unit Tests
- Component rendering tests
- Context provider tests
- Utility function tests

#### 12.2 Integration Tests
- User flow tests (login → browse → checkout)
- Protected route tests
- Form submission tests

#### 12.3 E2E Tests
- Complete user journeys
- Cross-browser compatibility
- Mobile responsiveness

### 13. Future Enhancements

#### 13.1 Backend Integration
When connecting to a real backend:

1. Replace mock data with API calls
2. Implement real authentication (JWT)
3. Add data persistence
4. Implement real-time updates (WebSockets)
5. Add file upload for product images

#### 13.2 Additional Features
- Email notifications
- SMS delivery updates
- Payment gateway integration
- Advanced analytics dashboard
- Multi-language support
- Dark mode toggle
- Export reports (PDF/CSV)

#### 13.3 Performance Enhancements
- Service worker for offline capability
- Progressive Web App (PWA)
- Image lazy loading
- Virtual scrolling for large lists
- Redis caching (backend)

### 14. Deployment Architecture

```
┌─────────────────────────────────────┐
│     Static Hosting Service          │
│  (Vercel / Netlify / GitHub Pages)  │
│                                      │
│  ┌────────────────────────────────┐ │
│  │   Build Artifacts              │ │
│  │   - index.html                 │ │
│  │   - main.[hash].js             │ │
│  │   - main.[hash].css            │ │
│  │   - assets/                    │ │
│  └────────────────────────────────┘ │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│         CDN Distribution             │
│  (CloudFlare / AWS CloudFront)      │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│        User's Browser                │
└─────────────────────────────────────┘
```

### 15. Technology Stack Summary

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Framework | React | 18.3.1 | UI framework |
| Language | TypeScript | 5.x | Type safety |
| Build Tool | Vite | 5.x | Dev server & bundling |
| Styling | Tailwind CSS | 3.x | Utility-first CSS |
| UI Library | Shadcn UI | Latest | Component library |
| Icons | Lucide React | 0.462.0 | Icon system |
| Routing | React Router | 6.30.1 | Client-side routing |
| State | React Context | Built-in | Global state |
| Data Fetching | TanStack Query | 5.83.0 | Async state management |
| Forms | React Hook Form | 7.61.1 | Form handling |
| Validation | Zod | 3.25.76 | Schema validation |
| Notifications | Sonner | 1.7.4 | Toast notifications |

### 16. File Structure

```
src/
├── components/          # Reusable components
│   ├── ui/             # Shadcn UI components
│   ├── ProductCard.tsx
│   ├── OrderStatusBadge.tsx
│   ├── NavLink.tsx
│   └── ProtectedRoute.tsx
│
├── contexts/           # React contexts
│   ├── AuthContext.tsx
│   └── CartContext.tsx
│
├── pages/              # Route pages
│   ├── Index.tsx
│   ├── NotFound.tsx
│   ├── customer/
│   │   ├── Login.tsx
│   │   ├── Products.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── Orders.tsx
│   │   └── OrderTracking.tsx
│   ├── admin/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── ManageOrders.tsx
│   │   └── ManageProducts.tsx
│   └── delivery/
│       ├── Login.tsx
│       └── DeliveryOrders.tsx
│
├── lib/                # Utilities
│   ├── mockData.ts     # Mock data definitions
│   └── utils.ts        # Helper functions
│
├── hooks/              # Custom hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── App.tsx             # Root component
├── main.tsx           # Entry point
└── index.css          # Global styles
```
