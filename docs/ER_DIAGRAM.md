# Entity-Relationship Diagram
## Order Tracking & Management System

> **Note**: This is a conceptual ER diagram showing how data would be structured in a backend database. The current implementation uses frontend mock data only.

## ER Diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER {
        string id PK
        string email UK
        string password
        string name
        enum role
        timestamp created_at
        timestamp updated_at
    }
    
    CUSTOMER ||--o{ ORDER : "has"
    CUSTOMER {
        string id PK
        string user_id FK
        string phone
        string default_address
        timestamp created_at
    }
    
    ADMIN {
        string id PK
        string user_id FK
        string department
        enum permissions
        timestamp created_at
    }
    
    DELIVERY_STAFF ||--o{ ORDER : "assigned to"
    DELIVERY_STAFF {
        string id PK
        string user_id FK
        string phone
        string vehicle_type
        int orders_completed
        decimal rating
        boolean is_available
        timestamp created_at
    }
    
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER {
        string id PK
        string customer_id FK
        string delivery_staff_id FK
        decimal total_amount
        enum status
        string delivery_address
        string customer_notes
        timestamp created_at
        timestamp updated_at
        timestamp delivered_at
    }
    
    ORDER_ITEM }o--|| PRODUCT : references
    ORDER_ITEM {
        string id PK
        string order_id FK
        string product_id FK
        int quantity
        decimal unit_price
        decimal subtotal
    }
    
    PRODUCT ||--o{ ORDER_ITEM : "ordered as"
    PRODUCT {
        string id PK
        string name
        text description
        decimal price
        string image_url
        string category
        int stock_quantity
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
    
    CATEGORY ||--o{ PRODUCT : contains
    CATEGORY {
        string id PK
        string name
        text description
        string parent_id FK
        int display_order
    }
    
    ORDER ||--o{ ORDER_STATUS_HISTORY : tracks
    ORDER_STATUS_HISTORY {
        string id PK
        string order_id FK
        enum status
        string notes
        string updated_by FK
        timestamp created_at
    }
    
    USER ||--o{ ORDER_STATUS_HISTORY : updates
```

## Entity Descriptions

### USER
Central authentication table storing all system users regardless of role.
- **Primary Key**: id
- **Unique Constraints**: email
- **Enum role**: 'customer', 'admin', 'delivery_staff'
- **Relationships**: One user can have one customer/admin/delivery_staff profile

### CUSTOMER
Extended profile for users with customer role.
- **Primary Key**: id
- **Foreign Key**: user_id → USER(id)
- **Purpose**: Stores customer-specific information and preferences

### ADMIN
Extended profile for administrative users.
- **Primary Key**: id
- **Foreign Key**: user_id → USER(id)
- **Enum permissions**: Can define granular access levels

### DELIVERY_STAFF
Extended profile for delivery personnel.
- **Primary Key**: id
- **Foreign Key**: user_id → USER(id)
- **Purpose**: Tracks delivery staff performance and availability

### ORDER
Core transaction entity representing customer orders.
- **Primary Key**: id
- **Foreign Keys**: 
  - customer_id → CUSTOMER(id)
  - delivery_staff_id → DELIVERY_STAFF(id) [nullable]
- **Enum status**: 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'
- **Indexes**: customer_id, delivery_staff_id, status, created_at

### ORDER_ITEM
Line items within an order.
- **Primary Key**: id
- **Foreign Keys**:
  - order_id → ORDER(id) [cascade delete]
  - product_id → PRODUCT(id)
- **Computed**: subtotal = quantity × unit_price

### PRODUCT
Product catalog entries.
- **Primary Key**: id
- **Foreign Key**: category_id → CATEGORY(id) [nullable]
- **Indexes**: category, is_active, price
- **Validation**: price > 0, stock_quantity >= 0

### CATEGORY
Hierarchical product categorization.
- **Primary Key**: id
- **Foreign Key**: parent_id → CATEGORY(id) [self-referencing, nullable]
- **Purpose**: Enables multi-level category trees

### ORDER_STATUS_HISTORY
Audit trail for order status changes.
- **Primary Key**: id
- **Foreign Keys**:
  - order_id → ORDER(id) [cascade delete]
  - updated_by → USER(id)
- **Purpose**: Complete order lifecycle tracking

## Database Constraints

### Referential Integrity
```sql
-- All foreign keys enforce CASCADE on delete for dependent entities
-- Nullable foreign keys (e.g., delivery_staff_id) allow null values

ALTER TABLE ORDER_ITEM
  ADD CONSTRAINT fk_order
  FOREIGN KEY (order_id) REFERENCES ORDER(id) ON DELETE CASCADE;

ALTER TABLE ORDER
  ADD CONSTRAINT fk_delivery_staff
  FOREIGN KEY (delivery_staff_id) REFERENCES DELIVERY_STAFF(id) ON DELETE SET NULL;
```

### Check Constraints
```sql
-- Ensure positive prices and quantities
ALTER TABLE PRODUCT
  ADD CONSTRAINT check_price CHECK (price > 0),
  ADD CONSTRAINT check_stock CHECK (stock_quantity >= 0);

ALTER TABLE ORDER_ITEM
  ADD CONSTRAINT check_quantity CHECK (quantity > 0),
  ADD CONSTRAINT check_unit_price CHECK (unit_price > 0);

-- Ensure valid order total
ALTER TABLE ORDER
  ADD CONSTRAINT check_total CHECK (total_amount >= 0);
```

### Unique Constraints
```sql
-- Prevent duplicate emails
ALTER TABLE USER
  ADD CONSTRAINT unique_email UNIQUE (email);

-- Prevent duplicate order items for same product
ALTER TABLE ORDER_ITEM
  ADD CONSTRAINT unique_order_product UNIQUE (order_id, product_id);
```

## Indexes for Performance

```sql
-- Frequently queried fields
CREATE INDEX idx_order_customer ON ORDER(customer_id);
CREATE INDEX idx_order_status ON ORDER(status);
CREATE INDEX idx_order_created ON ORDER(created_at DESC);
CREATE INDEX idx_product_category ON PRODUCT(category_id);
CREATE INDEX idx_product_active ON PRODUCT(is_active);

-- Composite indexes for common queries
CREATE INDEX idx_order_customer_status ON ORDER(customer_id, status);
CREATE INDEX idx_delivery_staff_orders ON ORDER(delivery_staff_id, status);
```

## Row Level Security (RLS) Policies

### Customer Access
```sql
-- Customers can only view their own orders
CREATE POLICY customer_orders ON ORDER
  FOR SELECT
  USING (customer_id = auth.uid());

-- Customers can only update their own profile
CREATE POLICY customer_profile ON CUSTOMER
  FOR UPDATE
  USING (user_id = auth.uid());
```

### Admin Access
```sql
-- Admins have full access to orders
CREATE POLICY admin_all_orders ON ORDER
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM ADMIN WHERE user_id = auth.uid()
    )
  );
```

### Delivery Staff Access
```sql
-- Delivery staff can view assigned orders
CREATE POLICY staff_assigned_orders ON ORDER
  FOR SELECT
  USING (
    delivery_staff_id IN (
      SELECT id FROM DELIVERY_STAFF WHERE user_id = auth.uid()
    )
  );

-- Delivery staff can update status of assigned orders
CREATE POLICY staff_update_status ON ORDER
  FOR UPDATE
  USING (
    delivery_staff_id IN (
      SELECT id FROM DELIVERY_STAFF WHERE user_id = auth.uid()
    )
  )
  WITH CHECK (
    status IN ('shipped', 'delivered')
  );
```

## Data Relationships Summary

| Relationship Type | Description | Example |
|------------------|-------------|---------|
| One-to-Many | USER to ORDER | One customer places multiple orders |
| One-to-Many | ORDER to ORDER_ITEM | One order contains multiple items |
| Many-to-One | ORDER_ITEM to PRODUCT | Multiple order items reference same product |
| One-to-Many | DELIVERY_STAFF to ORDER | One staff member handles multiple deliveries |
| One-to-Many | ORDER to ORDER_STATUS_HISTORY | One order has multiple status updates |
| Self-Referencing | CATEGORY to CATEGORY | Categories can have parent categories |

## Normalization Level

The schema follows **Third Normal Form (3NF)**:
- ✅ 1NF: All attributes contain atomic values
- ✅ 2NF: No partial dependencies (all non-key attributes depend on entire primary key)
- ✅ 3NF: No transitive dependencies (non-key attributes don't depend on other non-key attributes)

## Sample Queries

### Get Customer Order History
```sql
SELECT 
  o.id,
  o.total_amount,
  o.status,
  o.created_at,
  COUNT(oi.id) as item_count
FROM ORDER o
LEFT JOIN ORDER_ITEM oi ON oi.order_id = o.id
WHERE o.customer_id = ?
GROUP BY o.id
ORDER BY o.created_at DESC;
```

### Get Delivery Staff Assigned Orders
```sql
SELECT 
  o.id,
  o.delivery_address,
  o.total_amount,
  o.status,
  c.name as customer_name,
  c.phone as customer_phone
FROM ORDER o
JOIN CUSTOMER c ON c.id = o.customer_id
WHERE o.delivery_staff_id = ?
  AND o.status IN ('confirmed', 'processing', 'shipped')
ORDER BY o.created_at ASC;
```

### Product Sales Report
```sql
SELECT 
  p.name,
  p.category,
  SUM(oi.quantity) as units_sold,
  SUM(oi.subtotal) as revenue
FROM PRODUCT p
JOIN ORDER_ITEM oi ON oi.product_id = p.id
JOIN ORDER o ON o.id = oi.order_id
WHERE o.status = 'delivered'
  AND o.created_at >= NOW() - INTERVAL '30 days'
GROUP BY p.id, p.name, p.category
ORDER BY revenue DESC
LIMIT 10;
```
