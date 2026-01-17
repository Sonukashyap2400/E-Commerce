import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearch, setShowSearch } from "../redux/slices/uiSlice";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const dispatch = useDispatch();
  const search = useSelector(state => state.ui.search);
  const showsearch = useSelector(state => state.ui.showSearch);
  const location = useLocation();

  // Hide search bar automatically when route changes
          
   const removesearch=()=>{
      dispatch(setShowSearch(false));
      dispatch(setSearch(""));
   }
  
  React.useEffect(() => {
    dispatch(setShowSearch(false));
    dispatch(setSearch(""));
  }, [location.pathname, dispatch]);

  if (!showsearch) return null;

  return (
    <div className="w-full px-4 sm:px-8 lg:px-24 mt-4 mb-2 flex justify-center">
      <div className="flex w-full max-w-3xl items-center gap-3 rounded-2xl border border-neutral-300 bg-white/90 backdrop-blur-sm px-5 py-2.5 shadow-sm">
        {/* Search icon */}
        <img
          src={assets.search_icon}
          alt="search"
          className="w-5 h-5 opacity-70"
        />

        {/* Input */}
        <input
          type="text"
          autoFocus
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="w-full bg-transparent outline-none text-base sm:text-lg"
        />

        {/* Close icon */}
        <button
          type="button"
          onClick={() => removesearch()}
          className="p-1.5 rounded-full hover:bg-neutral-100 transition"
        >
          <img
            src={assets.cross_icon}
            alt="close"
            className="w-4 h-4 opacity-70"
          />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;

