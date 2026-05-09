# UML Diagrams - Order Tracking & Management System

## 1. Use Case Diagram

```mermaid
graph TB
    Customer((Customer))
    Admin((Admin))
    DeliveryStaff((Delivery Staff))
    
    Customer --> UC1[Browse Products]
    Customer --> UC2[Search Products]
    Customer --> UC3[Add to Cart]
    Customer --> UC4[Checkout]
    Customer --> UC5[View Orders]
    Customer --> UC6[Track Order]
    
    Admin --> UC7[View Dashboard]
    Admin --> UC8[Manage Products]
    Admin --> UC9[Manage Orders]
    Admin --> UC10[Assign Delivery Staff]
    Admin --> UC11[Update Order Status]
    
    DeliveryStaff --> UC12[View Assigned Orders]
    DeliveryStaff --> UC13[Update Delivery Status]
    DeliveryStaff --> UC14[View Customer Info]
    
    UC8 --> UC8A[Create Product]
    UC8 --> UC8B[Edit Product]
    UC8 --> UC8C[Delete Product]
```

## 2. Class Diagram

```mermaid
classDiagram
    class User {
        +string id
        +string email
        +string password
        +string name
        +string role
        +login()
        +logout()
    }
    
    class Product {
        +string id
        +string name
        +string description
        +number price
        +string image
        +string category
        +number stock
    }
    
    class Order {
        +string id
        +string customerId
        +string customerName
        +OrderItem[] items
        +number total
        +string status
        +string deliveryStaffId
        +string deliveryStaffName
        +string createdAt
        +string updatedAt
        +string address
        +updateStatus()
        +assignDeliveryStaff()
    }
    
    class OrderItem {
        +string productId
        +string productName
        +number quantity
        +number price
    }
    
    class Cart {
        +CartItem[] items
        +number totalItems
        +number totalPrice
        +addToCart()
        +removeFromCart()
        +updateQuantity()
        +clearCart()
    }
    
    class CartItem {
        +Product product
        +number quantity
    }
    
    class DeliveryStaff {
        +string id
        +string name
        +string email
        +string phone
        +number ordersCompleted
    }
    
    User "1" -- "0..*" Order : places
    Order "1" -- "1..*" OrderItem : contains
    OrderItem "1" -- "1" Product : references
    Cart "1" -- "0..*" CartItem : contains
    CartItem "1" -- "1" Product : references
    Order "1" -- "0..1" DeliveryStaff : assigned to
```

## 3. Activity Diagram - Customer Order Placement

```mermaid
flowchart TD
    Start([Start]) --> Login[Login as Customer]
    Login --> Browse[Browse Products]
    Browse --> Search{Search or Filter?}
    Search -->|Yes| FilterProducts[Apply Filters]
    Search -->|No| ViewProduct[View Product Details]
    FilterProducts --> ViewProduct
    
    ViewProduct --> AddCart{Add to Cart?}
    AddCart -->|Yes| UpdateCart[Update Cart]
    AddCart -->|No| Browse
    UpdateCart --> MoreShopping{Continue Shopping?}
    MoreShopping -->|Yes| Browse
    MoreShopping -->|No| ViewCart[View Cart]
    
    ViewCart --> ModifyCart{Modify Cart?}
    ModifyCart -->|Yes| UpdateQuantity[Update Quantities]
    ModifyCart -->|No| Checkout[Proceed to Checkout]
    UpdateQuantity --> ViewCart
    
    Checkout --> EnterDetails[Enter Shipping Details]
    EnterDetails --> EnterPayment[Enter Payment Info]
    EnterPayment --> Review[Review Order]
    Review --> Submit{Submit Order?}
    Submit -->|No| ViewCart
    Submit -->|Yes| ProcessOrder[Process Order]
    
    ProcessOrder --> ClearCart[Clear Cart]
    ClearCart --> ShowConfirmation[Show Confirmation]
    ShowConfirmation --> End([End])
```

## 4. Activity Diagram - Admin Order Management

```mermaid
flowchart TD
    Start([Start]) --> Login[Login as Admin]
    Login --> Dashboard[View Dashboard]
    Dashboard --> Choice{Select Action}
    
    Choice -->|Manage Orders| ViewOrders[View All Orders]
    Choice -->|Manage Products| ViewProducts[View Products]
    Choice -->|View Analytics| Analytics[View Dashboard Analytics]
    
    ViewOrders --> SelectOrder[Select Order]
    SelectOrder --> OrderActions{Action Type}
    OrderActions -->|Update Status| UpdateStatus[Update Order Status]
    OrderActions -->|Assign Staff| AssignStaff[Assign Delivery Staff]
    
    UpdateStatus --> SaveOrder[Save Changes]
    AssignStaff --> SaveOrder
    SaveOrder --> NotifyStaff[Notify Delivery Staff]
    NotifyStaff --> Dashboard
    
    ViewProducts --> ProductActions{Action Type}
    ProductActions -->|Add| AddProduct[Add New Product]
    ProductActions -->|Edit| EditProduct[Edit Product]
    ProductActions -->|Delete| DeleteProduct[Delete Product]
    
    AddProduct --> ValidateProduct[Validate Product Data]
    EditProduct --> ValidateProduct
    ValidateProduct --> SaveProduct[Save Product]
    SaveProduct --> Dashboard
    
    DeleteProduct --> ConfirmDelete{Confirm?}
    ConfirmDelete -->|Yes| RemoveProduct[Remove Product]
    ConfirmDelete -->|No| ViewProducts
    RemoveProduct --> Dashboard
    
    Analytics --> Dashboard
    Dashboard --> Logout{Logout?}
    Logout -->|Yes| End([End])
    Logout -->|No| Dashboard
```

## 5. Activity Diagram - Delivery Staff Workflow

```mermaid
flowchart TD
    Start([Start]) --> Login[Login as Delivery Staff]
    Login --> ViewAssigned[View Assigned Orders]
    ViewAssigned --> HasOrders{Orders Available?}
    
    HasOrders -->|No| Wait[Wait for Assignment]
    Wait --> Refresh[Refresh List]
    Refresh --> ViewAssigned
    
    HasOrders -->|Yes| SelectOrder[Select Order]
    SelectOrder --> ViewDetails[View Order Details]
    ViewDetails --> CheckAddress[View Delivery Address]
    CheckAddress --> StartDelivery{Start Delivery?}
    
    StartDelivery -->|No| ViewAssigned
    StartDelivery -->|Yes| UpdateToShipped[Update Status: Shipped]
    UpdateToShipped --> InTransit[Out for Delivery]
    InTransit --> AtLocation{At Location?}
    
    AtLocation -->|No| Navigate[Navigate to Address]
    Navigate --> InTransit
    
    AtLocation -->|Yes| DeliverPackage[Deliver Package]
    DeliverPackage --> Delivered{Delivered?}
    
    Delivered -->|No| RetryDelivery[Note Delivery Issue]
    RetryDelivery --> InTransit
    
    Delivered -->|Yes| UpdateDelivered[Update Status: Delivered]
    UpdateDelivered --> NotifyCustomer[Notify Customer]
    NotifyCustomer --> ViewAssigned
    
    ViewAssigned --> Logout{Logout?}
    Logout -->|Yes| End([End])
    Logout -->|No| ViewAssigned
```

## 6. Sequence Diagram - Customer Order Placement

```mermaid
sequenceDiagram
    participant C as Customer
    participant UI as UI Layer
    participant Auth as Auth Context
    participant Cart as Cart Context
    participant API as Mock API
    
    C->>UI: Click Login
    UI->>Auth: login(email, password)
    Auth->>API: validateCredentials()
    API-->>Auth: User Object
    Auth-->>UI: Login Success
    UI-->>C: Navigate to Products
    
    C->>UI: Browse Products
    UI->>API: getProducts()
    API-->>UI: Product List
    UI-->>C: Display Products
    
    C->>UI: Add to Cart
    UI->>Cart: addToCart(product)
    Cart-->>UI: Cart Updated
    UI-->>C: Show Toast Notification
    
    C->>UI: Proceed to Checkout
    UI->>Cart: getCartItems()
    Cart-->>UI: Cart Items & Total
    UI-->>C: Display Checkout Form
    
    C->>UI: Submit Order
    UI->>API: createOrder(orderData)
    API-->>UI: Order Confirmation
    UI->>Cart: clearCart()
    Cart-->>UI: Cart Cleared
    UI-->>C: Show Success Message
    UI-->>C: Navigate to Order Tracking
```

## 7. Sequence Diagram - Admin Assigns Delivery Staff

```mermaid
sequenceDiagram
    participant A as Admin
    participant UI as UI Layer
    participant Auth as Auth Context
    participant API as Mock API
    participant DS as Delivery Staff
    
    A->>UI: Login to Admin Portal
    UI->>Auth: login(email, password)
    Auth->>API: validateCredentials()
    API-->>Auth: Admin User
    Auth-->>UI: Login Success
    UI-->>A: Navigate to Dashboard
    
    A->>UI: Click Manage Orders
    UI->>API: getAllOrders()
    API-->>UI: Order List
    UI-->>A: Display Orders Table
    
    A->>UI: Select Delivery Staff
    UI->>API: getDeliveryStaff()
    API-->>UI: Staff List
    UI-->>A: Show Staff Dropdown
    
    A->>UI: Assign Staff to Order
    UI->>API: assignDeliveryStaff(orderId, staffId)
    API->>API: Update Order
    API-->>UI: Update Confirmation
    UI-->>A: Show Success Toast
    
    API-->>DS: Notify New Assignment
    DS->>UI: Login to Delivery Portal
    UI->>API: getAssignedOrders(staffId)
    API-->>UI: Assigned Orders
    UI-->>DS: Display Orders
```

## 8. Sequence Diagram - Order Status Update

```mermaid
sequenceDiagram
    participant DS as Delivery Staff
    participant UI as UI Layer
    participant API as Mock API
    participant C as Customer
    
    DS->>UI: View Assigned Orders
    UI->>API: getAssignedOrders(staffId)
    API-->>UI: Order List
    UI-->>DS: Display Orders
    
    DS->>UI: Select Order
    UI-->>DS: Show Order Details
    
    DS->>UI: Update Status to "Shipped"
    UI->>API: updateOrderStatus(orderId, "shipped")
    API->>API: Update Order Data
    API-->>UI: Update Success
    UI-->>DS: Show Confirmation
    
    API-->>C: Notify Status Change
    
    C->>UI: Check Order Tracking
    UI->>API: getOrderById(orderId)
    API-->>UI: Order with Updated Status
    UI-->>C: Display Timeline with New Status
```

## 9. State Diagram - Order Status Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: Order Placed
    Pending --> Confirmed: Admin Confirms
    Pending --> Cancelled: Customer/Admin Cancels
    
    Confirmed --> Processing: Admin Processes
    Confirmed --> Cancelled: Customer/Admin Cancels
    
    Processing --> Shipped: Delivery Staff Picks Up
    Processing --> Cancelled: Admin Cancels
    
    Shipped --> Delivered: Successfully Delivered
    Shipped --> Pending: Delivery Failed
    
    Delivered --> [*]
    Cancelled --> [*]
    
    note right of Pending
        Initial state when
        customer places order
    end note
    
    note right of Shipped
        Package is with
        delivery staff
    end note
    
    note right of Delivered
        Final success state
    end note
```

## 10. Deployment Diagram

```mermaid
graph TB
    subgraph "Client Device"
        Browser[Web Browser]
    end
    
    subgraph "Frontend Application"
        React[React App]
        Router[React Router]
        Context[Context Providers]
        Components[UI Components]
        MockData[Mock Data Layer]
    end
    
    subgraph "Local Storage"
        LS[Browser localStorage]
    end
    
    Browser -->|HTTPS| React
    React --> Router
    React --> Context
    React --> Components
    Components --> MockData
    Context --> LS
    
    style Browser fill:#e1f5ff
    style React fill:#61dafb
    style Router fill:#ca4245
    style Context fill:#7c3aed
    style Components fill:#06b6d4
    style MockData fill:#f59e0b
    style LS fill:#10b981
```
