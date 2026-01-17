import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
  syncing: false
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { itemId, size } = action.payload;
      
      if (!state.items[itemId]) {
        state.items[itemId] = {};
      }
      
      if (state.items[itemId][size]) {
        state.items[itemId][size] += 1;
      } else {
        state.items[itemId][size] = 1;
      }
    },
    
    removeFromCart: (state, action) => {
      const { itemId, size } = action.payload;
      
      if (state.items[itemId] && state.items[itemId][size]) {
        delete state.items[itemId][size];
        
        if (Object.keys(state.items[itemId]).length === 0) {
          delete state.items[itemId];
        }
      }
    },
    
    decreaseQuantity: (state, action) => {
      const { itemId, size } = action.payload;
      
      if (state.items[itemId] && state.items[itemId][size]) {
        state.items[itemId][size] -= 1;
        
        if (state.items[itemId][size] <= 0) {
          delete state.items[itemId][size];
        }
        
        if (Object.keys(state.items[itemId]).length === 0) {
          delete state.items[itemId];
        }
      }
    },
    
    setCart: (state, action) => {
      state.items = action.payload;
    },
    
    clearCart: (state) => {
      state.items = {};
    },
    
    setSyncing: (state, action) => {
      state.syncing = action.payload;
    }
  }
});

export const { 
  addToCart, 
  removeFromCart, 
  decreaseQuantity, 
  setCart, 
  clearCart, 
  setSyncing 
} = cartSlice.actions;

// Selectors
export const selectCartCount = (state) => {
  let totalCount = 0;
  for (const itemId in state.cart.items) {
    for (const size in state.cart.items[itemId]) {
      totalCount += state.cart.items[itemId][size];
    }
  }
  return totalCount;
};

export const selectCartItems = (state) => state.cart.items;

export default cartSlice.reducer;
