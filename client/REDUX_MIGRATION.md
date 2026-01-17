# Redux Toolkit Migration Guide

## 📋 Overview
This document outlines the complete migration from Context API to Redux Toolkit for state management in the E-Commerce client application.

---

## 🎯 Current State (Context API)

### Current Context Structure:
```
src/context/
└── Shopcontext.jsx (handles everything)
```

### Current State Management:
- **Products**: List of all products
- **Cart**: Cart items with nested structure `{itemId: {size: quantity}}`
- **Auth**: User token
- **Search**: Search query and visibility
- **UI**: Currency, delivery fee

### Issues with Current Approach:
1. **Single large context** - Everything in one place
2. **Re-renders** - Any state change re-renders all consumers
3. **No DevTools** - Hard to debug state changes
4. **Complex logic** - Cart operations mixed with API calls
5. **No middleware** - Can't intercept actions easily

---

## 🚀 Target State (Redux Toolkit)

### New Redux Structure:
```
src/redux/
├── store.js                    # Redux store configuration
├── slices/
│   ├── productSlice.js        # Products state & actions
│   ├── cartSlice.js           # Cart state & actions
│   ├── authSlice.js           # Authentication state & actions
│   └── uiSlice.js             # UI state (search, modals, etc.)
└── middleware/
    └── cartSyncMiddleware.js  # Sync cart with backend
```

---

## 📦 What We Need to Create

### 1. **Install Dependencies**
```bash
npm install @reduxjs/toolkit react-redux
```

### 2. **Redux Store** (`src/redux/store.js`)
- Configure Redux store
- Combine all slices
- Add middleware
- Enable Redux DevTools

### 3. **Product Slice** (`src/redux/slices/productSlice.js`)
**State:**
```javascript
{
  products: [],
  loading: false,
  error: null
}
```
**Actions:**
- `fetchProducts` (async thunk)
- `setProducts`
- `setLoading`
- `setError`

### 4. **Cart Slice** (`src/redux/slices/cartSlice.js`)
**State:**
```javascript
{
  items: {},  // {itemId: {size: quantity}}
  syncing: false
}
```
**Actions:**
- `addToCart(itemId, size)`
- `removeFromCart(itemId, size)`
- `decreaseQuantity(itemId, size)`
- `setCart(cartData)`
- `clearCart()`
- `getCartCount()` (selector)

### 5. **Auth Slice** (`src/redux/slices/authSlice.js`)
**State:**
```javascript
{
  token: null,
  user: null,
  isAuthenticated: false
}
```
**Actions:**
- `setToken(token)`
- `logout()`
- `setUser(userData)`

### 6. **UI Slice** (`src/redux/slices/uiSlice.js`)
**State:**
```javascript
{
  search: "",
  showSearch: false,
  currency: "₹",
  deliveryFee: 30
}
```
**Actions:**
- `setSearch(query)`
- `toggleSearch()`
- `setShowSearch(boolean)`

### 7. **Cart Sync Middleware** (`src/redux/middleware/cartSyncMiddleware.js`)
- Intercepts cart actions
- Syncs with backend when user is authenticated
- Handles API calls for cart operations

---

## 🔄 Migration Steps

### Step 1: Setup Redux Store
1. Create `src/redux/store.js`
2. Create all slice files
3. Configure store with slices

### Step 2: Wrap App with Provider
Update `src/main.jsx`:
```javascript
import { Provider } from 'react-redux'
import store from './redux/store'

<Provider store={store}>
  <App />
</Provider>
```

### Step 3: Migrate Components One by One
**Priority Order:**
1. **Auth components** (Login, Navbar) - Start with auth
2. **Product components** (Home, Collection, Product) - Then products
3. **Cart components** (Cart, Placeorder) - Then cart
4. **Search components** (Navbar, Collection) - Finally UI

### Step 4: Replace Context Hooks
**Before (Context API):**
```javascript
const { products, addtocart, token } = useShop()
```

**After (Redux):**
```javascript
import { useSelector, useDispatch } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'

const products = useSelector(state => state.products.products)
const token = useSelector(state => state.auth.token)
const dispatch = useDispatch()

dispatch(addToCart(itemId, size))
```

### Step 5: Remove Context API
1. Delete `src/context/Shopcontext.jsx`
2. Remove ShopProvider from App.jsx
3. Remove all `useShop()` imports

---

## 📝 Detailed File Structure

### **store.js**
```javascript
import { configureStore } from '@reduxjs/toolkit'
import productReducer from './slices/productSlice'
import cartReducer from './slices/cartSlice'
import authReducer from './slices/authSlice'
import uiReducer from './slices/uiSlice'
import cartSyncMiddleware from './middleware/cartSyncMiddleware'

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    ui: uiReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cartSyncMiddleware)
})
```

### **productSlice.js**
- Initial state: `{ products: [], loading: false, error: null }`
- Async thunk: `fetchProducts` - calls `/api/product/list`
- Reducers: `setProducts`, `setLoading`, `setError`

### **cartSlice.js**
- Initial state: `{ items: {}, syncing: false }`
- Reducers: `addToCart`, `removeFromCart`, `decreaseQuantity`, `setCart`, `clearCart`
- Selectors: `selectCartCount`, `selectCartItems`

### **authSlice.js**
- Initial state: `{ token: localStorage.getItem('token'), user: null, isAuthenticated: false }`
- Reducers: `setToken`, `logout`, `setUser`
- Side effects: Save token to localStorage

### **uiSlice.js**
- Initial state: `{ search: "", showSearch: false, currency: "₹", deliveryFee: 30 }`
- Reducers: `setSearch`, `toggleSearch`, `setShowSearch`

### **cartSyncMiddleware.js**
- Listens to: `addToCart`, `removeFromCart`, `decreaseQuantity`
- If user authenticated: Makes API call to sync cart
- Handles: `/api/cart/add`, `/api/cart/update`

---

## 🎨 Benefits After Migration

### 1. **Performance**
- Components only re-render when their specific state changes
- No unnecessary re-renders from unrelated state updates

### 2. **Developer Experience**
- Redux DevTools for time-travel debugging
- Clear action history
- State inspection

### 3. **Maintainability**
- Separated concerns (products, cart, auth, UI)
- Easier to test individual slices
- Clear data flow

### 4. **Scalability**
- Easy to add new features
- Can add more middleware (logging, analytics)
- Better code organization

---

## 🔍 Component Migration Examples

### Example 1: Product List Component
**Before:**
```javascript
const { products } = useShop()
```

**After:**
```javascript
const products = useSelector(state => state.products.products)
```

### Example 2: Add to Cart
**Before:**
```javascript
const { addtocart } = useShop()
addtocart(itemId, size)
```

**After:**
```javascript
const dispatch = useDispatch()
dispatch(addToCart({ itemId, size }))
```

### Example 3: Cart Count
**Before:**
```javascript
const { getcartcount } = useShop()
const count = getcartcount()
```

**After:**
```javascript
const count = useSelector(selectCartCount)
```

---

## ⚠️ Important Notes

1. **Keep Context for now** - Don't delete until migration is complete
2. **Test each component** - After migrating, test thoroughly
3. **Backend sync** - Ensure cart middleware syncs properly
4. **LocalStorage** - Auth slice should handle token persistence
5. **Error handling** - Add proper error handling in async thunks

---

## 📊 Migration Checklist

### Phase 1: Setup
- [ ] Install Redux Toolkit & React-Redux
- [ ] Create redux folder structure
- [ ] Create store.js
- [ ] Create all slice files
- [ ] Create middleware
- [ ] Wrap App with Provider

### Phase 2: Auth Migration
- [ ] Migrate Login component
- [ ] Migrate Navbar (token check)
- [ ] Test authentication flow

### Phase 3: Products Migration
- [ ] Migrate Home component
- [ ] Migrate Collection component
- [ ] Migrate Product component
- [ ] Test product fetching

### Phase 4: Cart Migration
- [ ] Migrate Cart component
- [ ] Migrate Placeorder component
- [ ] Test cart operations
- [ ] Test backend sync

### Phase 5: UI Migration
- [ ] Migrate search functionality
- [ ] Test search in Navbar & Collection

### Phase 6: Cleanup
- [ ] Remove Context API
- [ ] Remove all useShop() hooks
- [ ] Delete Shopcontext.jsx
- [ ] Final testing

---

## 🚦 Ready to Start?

Once you approve this plan, we'll start with:
1. Installing dependencies
2. Creating the Redux store
3. Creating all slices
4. Migrating components one by one

**Estimated Time:** 30-45 minutes for complete migration

**Do you want to proceed with this migration plan?**
