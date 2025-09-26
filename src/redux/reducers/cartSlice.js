import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // shopping cart items
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
        // check if item already exists in cart
        const existingItem = state.items.find(item => item.id === action.payload.id);
        if (existingItem) {
            // if it exists, you might want to increase quantity or ignore
            return; // ignoring for now
        }
        
      state.items.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
