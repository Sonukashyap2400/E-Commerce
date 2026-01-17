import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import { assets } from "../assets/assets";
import Productitem from "../components/Productitem";
import SearchBar from "../components/SearchBar";

const Collection = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.products);
  const search = useSelector(state => state.ui.search);

  React.useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);


  const [showFilter, setShowFilter] = React.useState(false);
  const [selectedCategories, setSelectedCategories] = React.useState([]);
  const [selectedTypes, setSelectedTypes] = React.useState([]);
  const [priceSort, setPriceSort] = React.useState(""); // "low-high" | "high-low" | ""

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleTypeChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filteredProducts = products.filter((product) => {
  const matchCategory =
    selectedCategories.length === 0 ||
    selectedCategories.includes(product.category);

  const matchType =
    selectedTypes.length === 0 ||
    selectedTypes.includes(product.subCategory);

  const matchSearch =
    search.trim() === "" ||
    product.name.toLowerCase().includes(search.toLowerCase());

  return matchCategory && matchType && matchSearch;
});


  // Apply price sort
  const sortedProducts = React.useMemo(() => {
    const result = [...filteredProducts];
    if (priceSort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [filteredProducts, priceSort]);

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      <SearchBar />
      <div className="flex mt-10 items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900">
         ALL Collection
        </h1>

        {/* Filter toggle only visible on small screens */}
        <button
          type="button"
          className="flex items-center gap-2 text-sm font-medium text-neutral-800 border border-neutral-300 px-3 py-1.5 rounded-full lg:hidden"
          onClick={() => setShowFilter((prev) => !prev)}
        >
          <span>Filter</span>
          <img
            src={assets.dropdown_icon}
            alt="Toggle filter"
            className={`h-3 w-3 transition-transform ${
              showFilter ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      <div className="lg:flex lg:gap-12">
        {/* Filters sidebar */}
        <aside
          className={`mb-8 lg:mb-0 lg:w-80 xl:w-96 lg:block ${
            showFilter ? "block" : "hidden"
          }`}
        >
          <div className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <p className="text-xl font-semibold tracking-[0.25em] uppercase text-neutral-500">
                Filter
              </p>
            </div>

            {/* Category filter */}
            <div className="space-y-4">
              <p className="text-xl font-semibold text-neutral-900">
                Category
              </p>
              <div className="space-y-3 text-base sm:text-xl text-neutral-700">
                {["Men", "Women", "Kids"].map((category) => (
                  <label
                    key={category}
                    className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Type filter */}
            <div className="mt-8 space-y-4">
              <p className="text-xl font-semibold text-neutral-900">
                Type
              </p>
              <div className="space-y-3 text-base sm:text-xl text-neutral-700">
                {["Topwear", "Winterwear", "Bottomwear"].map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                      checked={selectedTypes.includes(type)}
                      onChange={() => handleTypeChange(type)}
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price sort */}
            <div className="mt-8 space-y-4">
              <p className="text-xl font-semibold text-neutral-900">
                Sort by Price
              </p>
              <div className="space-y-2 text-base sm:text-xl text-neutral-700">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="priceSort"
                    className="h-4 w-4 border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                    checked={priceSort === "low-high"}
                    onChange={() => setPriceSort("low-high")}
                  />
                  <span>Low to High</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="priceSort"
                    className="h-4 w-4 border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                    checked={priceSort === "high-low"}
                    onChange={() => setPriceSort("high-low")}
                  />
                  <span>High to Low</span>
                </label>
                <button
                  type="button"
                  className="mt-2 text-2xl text-neutral-500 underline"
                  onClick={() => setPriceSort("")}
                >
                  Clear 
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <main className="flex-1">
          <div className="grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((item) => (
              <Productitem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="mt-10 text-center text-sm text-neutral-500">
              No products match the selected filters.
            </p>
          )}
        </main>
      </div>
    </section>
  );
};

export default Collection;
