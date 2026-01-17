import axios from 'axios';
import { addToCart, removeFromCart, decreaseQuantity, setSyncing } from '../slices/cartSlice';
import { toast } from 'react-toastify';

const backendurl = import.meta.env.VITE_BACKEND_URL;

const cartSyncMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  const state = store.getState();
  const token = state.auth.token;
  
  if (!token) return result;
  
  if (action.type === addToCart.type) {
    const { itemId, size } = action.payload;
    
    axios.post(`${backendurl}/api/cart/add`, { itemId, size }, { headers: { token } })
      .then(response => {
        if (response.data.success) {
          toast.success('Added to cart');
        }
      })
      .catch(error => {
        toast.error(error.message);
      });
  }
  
  if (action.type === removeFromCart.type || action.type === decreaseQuantity.type) {
    const { itemId, size } = action.payload;
    const cartItems = state.cart.items;
    const quantity = cartItems[itemId]?.[size] || 0;
    
    axios.post(`${backendurl}/api/cart/update`, { itemId, size, quantity }, { headers: { token } })
      .catch(error => {
        toast.error(error.message);
      });
  }
  
  return result;
};

export default cartSyncMiddleware;
