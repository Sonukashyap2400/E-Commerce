import React from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";
import Releatedproducts from "../components/Releatedproducts";

const Product = () => {
  const { productid } = useParams();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.products);
  const currency = useSelector(state => state.ui.currency);

  React.useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const [productData, setProductData] = React.useState(null);
  const [activeImage, setActiveImage] = React.useState("");
  const [activeSize, setActiveSize] = React.useState("");

  React.useEffect(() => {
    const found = products.find((item) => item._id === productid);
    if (found) {
      // Parse sizes - handle HTML entities and JSON strings
      let parsedSizes = found.sizes;
      
      if (Array.isArray(found.sizes)) {
        // If array, decode each element
        parsedSizes = found.sizes.map(size => {
          if (typeof size === 'string') {
            return size.replace(/&quot;/g, '').replace(/"/g, '').replace(/\[/g, '').replace(/\]/g, '').trim();
          }
          return size;
        }).filter(s => s); // Remove empty strings
      } else if (typeof found.sizes === 'string') {
        // Decode HTML entities first
        const decoded = found.sizes
          .replace(/&quot;/g, '"')
          .replace(/&#34;/g, '"')
          .replace(/\\&quot;/g, '"');
        
        try {
          parsedSizes = JSON.parse(decoded);
        } catch {
          parsedSizes = decoded.split(',').map(s => s.trim());
        }
      }
      
      setProductData({ ...found, sizes: parsedSizes });
      setActiveImage(found.image?.[0] || "");
      setActiveSize(parsedSizes?.[0] || "");
    } else {
      setProductData(null);
    }
    // Scroll to top when product changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productid, products]);

  if (!productData) {
    return (
      <div className="m-5 sm:m-10 lg:m-20 text-center text-neutral-500">
        Loading product...
      </div>
    );
  }

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* LEFT: Images */}
        <div className="flex flex-col gap-4">
          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {productData.image?.map((img, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`h-20 w-20 shrink-0 rounded-xl border transition ${
                  activeImage === img
                    ? "border-neutral-900"
                    : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <img
                  src={img}
                  alt={productData.name}
                  className="h-full w-full object-cover rounded-xl"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="rounded-3xl border border-neutral-200 bg-neutral-100 p-4">
            <img
              src={activeImage}
              alt={productData.name}
              className="w-full h-full max-h-145 object-contain"
            />
          </div>
        </div>

        {/* RIGHT: Info */}
        <div className="space-y-6">
          {/* Title + category */}
          <div>
            <p className="text-sm sm:text-base font-semibold tracking-[0.3em] uppercase text-neutral-500">
              {productData.category} • {productData.subCategory}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl lg:text-6xl font-semibold text-neutral-900">
              {productData.name}
            </h1>
          </div>

          {/* Price */}
          <div className="text-3xl sm:text-5xl font-semibold text-neutral-900">
            {currency}
            {productData.price}
          </div>

          {/* Description */}
          <p className="text-base sm:text-2xl text-neutral-600 leading-relaxed">
            {productData.description}
          </p>

          {/* Sizes */}
          {productData.sizes?.length > 0 && (
            <div className="space-y-2">
              <p className="text-base sm:text-2xl font-semibold text-neutral-900">
                Select size
              </p>
              <div className="flex flex-wrap gap-2">
                {productData.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setActiveSize(size)}
                    className={`px-5 py-2 rounded-2xl border text-base sm:text-xl font-medium transition ${
                      activeSize === size
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-300 hover:border-neutral-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions (no real cart yet, just UI) */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
            onClick={()=>dispatch(addToCart({ itemId: productData._id, size: activeSize }))}
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-8 py-3 text-base sm:text-2xl font-semibold text-white hover:bg-neutral-700 transition"
            >
              Add to Cart
            </button>
           
          </div>
        </div>
      </div>
      {/* display releated products */}
      <div>
           <Releatedproducts/>
      </div>
    </section>
  );
};

export default Product;
