import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  search: '',
  showSearch: false,
  currency: '₹',
  deliveryFee: 30
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    toggleSearch: (state) => {
      state.showSearch = !state.showSearch;
    },
    setShowSearch: (state, action) => {
      state.showSearch = action.payload;
    }
  }
});

export const { setSearch, toggleSearch, setShowSearch } = uiSlice.actions;
export default uiSlice.reducer;
