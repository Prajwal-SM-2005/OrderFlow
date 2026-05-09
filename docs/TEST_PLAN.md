# Test Plan & Test Cases
## Order Tracking & Management System

### 1. Test Plan Overview

#### 1.1 Objectives
- Verify all functional requirements are implemented correctly
- Ensure UI responsiveness across devices
- Validate role-based access control
- Confirm data integrity in mock operations
- Test user workflows end-to-end

#### 1.2 Scope
**In Scope:**
- Functional testing of all user roles
- UI/UX testing across browsers and devices
- Navigation and routing
- Form validation
- State management
- Mock data operations

**Out of Scope:**
- Backend API testing (no backend)
- Performance load testing
- Security penetration testing
- Real payment processing
- Database transactions

#### 1.3 Test Environment
- **Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Devices**: Desktop (1920x1080), Tablet (768x1024), Mobile (375x667)
- **Operating Systems**: Windows 10/11, macOS, iOS, Android

#### 1.4 Test Levels
1. **Component Testing**: Individual React components
2. **Integration Testing**: Component interactions and state management
3. **System Testing**: Complete user workflows
4. **Acceptance Testing**: Business requirements validation

### 2. Test Cases

---

## TC-001: Customer Login

**Module**: Authentication  
**Priority**: High  
**Preconditions**: User is on home page

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Customer" card | Navigate to /customer/login |
| 2 | Enter email: customer@test.com | Email field populated |
| 3 | Enter password: customer123 | Password field populated (masked) |
| 4 | Click "Sign In" | Loading state shown |
| 5 | Wait for authentication | Success toast displayed |
| 6 | - | Redirect to /customer/products |

**Test Data:**
- Valid: customer@test.com / customer123
- Invalid: wrong@email.com / wrongpass

**Expected Results:**
- ✅ Valid credentials: Login successful, redirect to products
- ✅ Invalid credentials: Error toast, remain on login page

---

## TC-002: Admin Login

**Module**: Authentication  
**Priority**: High  
**Preconditions**: User is on home page

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Admin" card | Navigate to /admin/login |
| 2 | Enter email: admin@test.com | Email field populated |
| 3 | Enter password: admin123 | Password field populated |
| 4 | Click "Sign In" | Loading indicator shown |
| 5 | Wait for authentication | Success toast displayed |
| 6 | - | Redirect to /admin/dashboard |

**Expected Results:**
- ✅ Valid admin credentials: Login successful
- ✅ Admin-only routes become accessible
- ✅ Customer/Delivery routes remain protected

---

## TC-003: Delivery Staff Login

**Module**: Authentication  
**Priority**: High  
**Preconditions**: User is on home page

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Delivery Staff" card | Navigate to /delivery/login |
| 2 | Enter email: delivery@test.com | Email field populated |
| 3 | Enter password: delivery123 | Password field populated |
| 4 | Click "Sign In" | Loading state shown |
| 5 | Wait for authentication | Success toast displayed |
| 6 | - | Redirect to /delivery/orders |

**Expected Results:**
- ✅ Valid delivery credentials: Login successful
- ✅ Assigned orders displayed
- ✅ Other role routes remain protected

---

## TC-004: Browse Products

**Module**: Customer - Product Catalog  
**Priority**: High  
**Preconditions**: Logged in as customer

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Navigate to Products page | All 6 products displayed in grid |
| 2 | Verify product cards | Each shows name, description, price, stock |
| 3 | Check responsive layout | 1 col mobile, 2 tablet, 3 desktop |
| 4 | Hover over product card | Subtle elevation effect |

**Expected Results:**
- ✅ All products render correctly
- ✅ Images display (placeholder)
- ✅ Prices formatted with $
- ✅ Stock levels shown

---

## TC-005: Search Products

**Module**: Customer - Product Search  
**Priority**: Medium  
**Preconditions**: On products page as customer

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click search input | Input focused |
| 2 | Type "wireless" | Products filter in real-time |
| 3 | Verify results | Only "Wireless Headphones" and "Wireless Mouse" shown |
| 4 | Clear search | All products re-appear |
| 5 | Type "xyz123" | "No products found" message |

**Expected Results:**
- ✅ Search is case-insensitive
- ✅ Searches name and description
- ✅ Real-time filtering
- ✅ Empty state for no results

---

## TC-006: Add to Cart

**Module**: Customer - Shopping Cart  
**Priority**: High  
**Preconditions**: On products page as customer

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Add to Cart" on product | Success toast appears |
| 2 | Check cart badge | Badge shows "1" |
| 3 | Add same product again | Badge shows "2" |
| 4 | Add different product | Badge shows "3" |
| 5 | Click cart icon | Navigate to cart page |

**Expected Results:**
- ✅ Cart badge updates immediately
- ✅ Toast notification confirms addition
- ✅ Quantity increments for duplicate products

---

## TC-007: Manage Cart

**Module**: Customer - Cart Management  
**Priority**: High  
**Preconditions**: Cart has items

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | View cart | All items displayed with details |
| 2 | Click "+" on item | Quantity increases, subtotal updates |
| 3 | Click "-" on item | Quantity decreases, subtotal updates |
| 4 | Manually type quantity | Accepts valid number, updates total |
| 5 | Click delete icon | Item removed, toast shown |
| 6 | Verify totals | Subtotal, shipping, total accurate |

**Expected Results:**
- ✅ Quantity controls work correctly
- ✅ Price calculations accurate
- ✅ Free shipping displayed
- ✅ Delete removes item immediately

---

## TC-008: Checkout Process

**Module**: Customer - Checkout  
**Priority**: High  
**Preconditions**: Cart has items

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Proceed to Checkout" | Navigate to checkout page |
| 2 | Verify pre-filled data | Name and address pre-populated |
| 3 | Fill payment details | Card number, expiry, CVV fields |
| 4 | Click "Place Order" | Loading state shown |
| 5 | Wait for processing | Success toast appears |
| 6 | - | Cart cleared, redirect to orders |

**Expected Results:**
- ✅ All form fields validate correctly
- ✅ Order created successfully
- ✅ Cart emptied after order
- ✅ Order appears in history

---

## TC-009: View Order History

**Module**: Customer - Orders  
**Priority**: High  
**Preconditions**: Customer has placed orders

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "My Orders" | Navigate to orders page |
| 2 | Verify order list | All customer's orders displayed |
| 3 | Check order details | ID, date, items, total, status shown |
| 4 | Click on order | Navigate to tracking page |

**Expected Results:**
- ✅ Only customer's orders shown
- ✅ Most recent orders first
- ✅ Status badge correct color
- ✅ Accurate order details

---

## TC-010: Track Order

**Module**: Customer - Order Tracking  
**Priority**: High  
**Preconditions**: Order exists

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Navigate to order tracking | Order details displayed |
| 2 | Verify status timeline | Visual progress bar shown |
| 3 | Check completed steps | Past steps highlighted |
| 4 | Check current step | Current step emphasized |
| 5 | Verify delivery info | Address and staff name shown |

**Expected Results:**
- ✅ Timeline accurately reflects status
- ✅ Timestamps shown for completed steps
- ✅ Delivery staff info displayed when assigned
- ✅ Order items list correct

---

## TC-011: Admin Dashboard

**Module**: Admin - Dashboard  
**Priority**: Medium  
**Preconditions**: Logged in as admin

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Login as admin | Redirect to dashboard |
| 2 | Verify statistics | Total orders, pending, products, revenue |
| 3 | Check calculations | Numbers match mock data |
| 4 | Click "Manage Orders" | Navigate to orders page |
| 5 | Click "Manage Products" | Navigate to products page |

**Expected Results:**
- ✅ All metrics display correctly
- ✅ Quick action cards clickable
- ✅ Icons and labels clear
- ✅ Responsive layout

---

## TC-012: Manage Orders (Admin)

**Module**: Admin - Order Management  
**Priority**: High  
**Preconditions**: Logged in as admin

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Navigate to Manage Orders | Table of all orders shown |
| 2 | Verify columns | ID, Customer, Items, Total, Status, Staff, Actions |
| 3 | Select status dropdown | Status options appear |
| 4 | Change order status | Status updates, toast shown |
| 5 | Select delivery staff | Staff dropdown shows all staff |
| 6 | Assign staff to order | Assignment saved, toast shown |

**Expected Results:**
- ✅ All orders visible to admin
- ✅ Status updates persist
- ✅ Staff assignment works
- ✅ Real-time UI updates

---

## TC-013: Manage Products (Admin)

**Module**: Admin - Product Management  
**Priority**: High  
**Preconditions**: Logged in as admin

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Navigate to Manage Products | Product table displayed |
| 2 | Click "Add Product" | Modal opens with empty form |
| 3 | Fill product details | All fields accept input |
| 4 | Click "Add" | Product added, modal closes, toast shown |
| 5 | Click edit icon | Modal opens with product data |
| 6 | Update product | Changes saved, toast shown |
| 7 | Click delete icon | Product removed, toast shown |

**Expected Results:**
- ✅ CRUD operations work correctly
- ✅ Form validation prevents invalid data
- ✅ Modal UX smooth
- ✅ Table updates immediately

---

## TC-014: Delivery Staff - View Orders

**Module**: Delivery - Assigned Orders  
**Priority**: High  
**Preconditions**: Logged in as delivery staff

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Login as delivery staff | Navigate to orders page |
| 2 | Verify order list | Only assigned orders shown |
| 3 | Check order details | Customer, address, items visible |
| 4 | Verify empty state | Shows when no orders assigned |

**Expected Results:**
- ✅ Only assigned orders displayed
- ✅ Customer contact info shown
- ✅ Delivery address visible
- ✅ Order items list correct

---

## TC-015: Update Delivery Status

**Module**: Delivery - Status Update  
**Priority**: High  
**Preconditions**: Order assigned to delivery staff

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | View assigned orders | Orders displayed |
| 2 | Select order | Order details shown |
| 3 | Open status dropdown | Status options appear |
| 4 | Change to "Shipped" | Status updates immediately |
| 5 | Change to "Delivered" | Status updates, toast shown |
| 6 | Verify persistence | Reload page, status persists |

**Expected Results:**
- ✅ Status updates work
- ✅ Toast notifications shown
- ✅ Limited to allowed statuses
- ✅ Changes reflect in customer view

---

## TC-016: Protected Routes

**Module**: Security - Access Control  
**Priority**: Critical  
**Preconditions**: None

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Access /customer/products (logged out) | Redirect to / |
| 2 | Access /admin/dashboard (as customer) | Redirect to / |
| 3 | Access /delivery/orders (as admin) | Redirect to / |
| 4 | Login as customer | Access customer routes only |
| 5 | Logout | Protected routes become inaccessible |

**Expected Results:**
- ✅ Role-based access enforced
- ✅ Unauthorized redirects work
- ✅ No route bypasses possible
- ✅ Logout clears access

---

## TC-017: Logout Functionality

**Module**: Authentication - Logout  
**Priority**: High  
**Preconditions**: Logged in as any role

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Click "Logout" button | Confirmation (none needed) |
| 2 | - | User session cleared |
| 3 | - | Redirect to home page |
| 4 | Try accessing protected route | Redirect to home |
| 5 | Check localStorage | Session data removed |

**Expected Results:**
- ✅ Session cleared completely
- ✅ Protected routes inaccessible
- ✅ Can login again immediately
- ✅ Previous state not retained

---

## TC-018: Responsive Design

**Module**: UI - Responsiveness  
**Priority**: Medium  
**Preconditions**: Any page loaded

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Resize to mobile (375px) | Layout adapts to 1 column |
| 2 | Check navigation | Compact header, functional buttons |
| 3 | Resize to tablet (768px) | 2-column grid for products |
| 4 | Resize to desktop (1920px) | 3-column grid, full features |
| 5 | Test touch interactions | All buttons tappable |

**Expected Results:**
- ✅ No horizontal scroll
- ✅ Text readable at all sizes
- ✅ Buttons accessible
- ✅ Images scale correctly

---

## TC-019: Form Validation

**Module**: UI - Input Validation  
**Priority**: High  
**Preconditions**: On any form

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Submit empty login form | Error messages shown |
| 2 | Enter invalid email | "Invalid email" error |
| 3 | Enter short password | Minimum length error |
| 4 | Submit empty checkout | Required field errors |
| 5 | Enter negative quantity | Validation prevents |

**Expected Results:**
- ✅ Client-side validation works
- ✅ Error messages clear
- ✅ Invalid data rejected
- ✅ Success only with valid data

---

## TC-020: Navigation Flow

**Module**: UI - Navigation  
**Priority**: Medium  
**Preconditions**: Logged in as customer

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Browse products | Products page loads |
| 2 | Add item to cart | Cart badge updates |
| 3 | Click cart icon | Navigate to cart |
| 4 | Click "Continue Shopping" | Return to products |
| 5 | Click "My Orders" | Navigate to orders |
| 6 | Click "Back to Products" | Return to products |

**Expected Results:**
- ✅ Navigation links work
- ✅ Back buttons functional
- ✅ Browser back/forward work
- ✅ URLs update correctly

---

### 3. Test Execution Summary

#### Pass/Fail Criteria
- **Pass**: Test case meets all expected results
- **Fail**: Any expected result not met
- **Blocked**: Cannot execute due to dependency
- **Skip**: Not applicable to current build

#### Defect Severity Levels
- **Critical**: System unusable, no workaround
- **High**: Major functionality broken, workaround exists
- **Medium**: Minor functionality affected
- **Low**: Cosmetic or minor issue

### 4. Test Metrics

#### Coverage Goals
- Functional Coverage: 100%
- Code Coverage: 80%+
- Browser Coverage: Chrome, Firefox, Safari, Edge
- Device Coverage: Desktop, Tablet, Mobile

#### Exit Criteria
- All critical and high priority test cases pass
- No critical or high severity defects open
- All user stories acceptance criteria met
- Documentation complete

### 5. Test Deliverables

1. Test Plan (this document)
2. Test Cases (above)
3. Test Execution Report
4. Defect Log
5. Test Summary Report

### 6. Testing Tools

| Tool | Purpose |
|------|---------|
| Chrome DevTools | Browser testing, responsive design |
| Firefox DevTools | Cross-browser testing |
| React DevTools | Component inspection |
| Manual Testing | User workflow validation |

### 7. Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Browser compatibility issues | High | Test on all major browsers |
| Mobile responsiveness problems | Medium | Test on real devices |
| Mock data limitations | Low | Document assumptions |
| Time constraints | Medium | Prioritize critical paths |
