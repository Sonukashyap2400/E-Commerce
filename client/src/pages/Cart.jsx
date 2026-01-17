import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart, decreaseQuantity } from "../redux/slices/cartSlice";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import Carttotal from "../components/Carttotal";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartitems = useSelector(state => state.cart.items);
  const products = useSelector(state => state.products.products);
  const currency = useSelector(state => state.ui.currency);

  // Convert cart object to flat list
  const cartItemsList = React.useMemo(() => {
    const items = [];

    for (const itemId in cartitems) {
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;

      for (const size in cartitems[itemId]) {
        items.push({
          product,
          size,
          quantity: cartitems[itemId][size],
        });
      }
    }
    return items;
  }, [cartitems, products]);

  // Totals
  const subtotal = cartItemsList.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = 30;
  const total = subtotal + deliveryFee;

  // Empty cart
  if (cartItemsList.length === 0) {
    return (
      <div className="m-10 sm:m-20 lg:m-40 text-center">
        <h1 className="text-4xl sm:text-6xl font-semibold mb-6">
          Your Cart is Empty
        </h1>
        <p className="text-xl sm:text-2xl text-neutral-600 mb-10">
          Add some items to get started
        </p>
        <Link
          to="/collection"
          className="inline-block rounded-full bg-neutral-900 px-10 py-4
                     text-xl text-white hover:bg-neutral-800 transition cursor-pointer"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="m-6 sm:m-12 lg:m-20">
      <h1 className="text-3xl sm:text-5xl font-semibold mb-12">
        Shopping Cart
      </h1>

      <div className="grid gap-12 lg:grid-cols-3">
        {/* CART ITEMS */}
        <div className="lg:col-span-2 space-y-6">
          {cartItemsList.map((item, index) => (
            <div
              key={`${item.product._id}-${item.size}-${index}`}
              className="flex flex-col sm:flex-row gap-6 rounded-2xl bg-white p-6 sm:p-8
                         border border-neutral-200/60 shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <Link to={`/product/${item.product._id}`} className="cursor-pointer">
                <div className="h-40 w-full sm:h-56 sm:w-56 rounded-xl overflow-hidden bg-neutral-50">
                  <img
                    src={item.product.image?.[0]}
                    alt={item.product.name}
                    className="h-full w-full object-contain"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    to={`/product/${item.product._id}`}
                    className="cursor-pointer"
                  >
                    <h3 className="text-2xl font-semibold hover:text-neutral-600 transition">
                      {item.product.name}
                    </h3>
                  </Link>

                  <p className="text-lg text-neutral-500 mt-2">
                    {item.product.category} • {item.product.subCategory}
                  </p>

                  <p className="mt-3 text-lg">
                    Size: <span className="font-semibold">{item.size}</span>
                  </p>

                  {/* Quantity controls */}
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-5 rounded-full px-5 py-2
                                    bg-neutral-100/80 shadow-inner">
                      <button
                        onClick={() => {
                          if (item.quantity === 1) {
                            dispatch(removeFromCart({ itemId: item.product._id, size: item.size }));
                          } else {
                            dispatch(decreaseQuantity({ itemId: item.product._id, size: item.size }));
                          }
                        }}
                        className="text-2xl font-semibold hover:text-neutral-600
                                   transition cursor-pointer"
                      >
                        −
                      </button>

                      <span className="text-xl font-semibold min-w-[2ch] text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(addToCart({ itemId: item.product._id, size: item.size }))
                        }
                        className="text-2xl font-semibold hover:text-neutral-600
                                   transition cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Price + Remove */}
                <div className="flex items-center justify-between mt-6">
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {currency}
                    {item.product.price * item.quantity}
                  </p>

                  <button
                    onClick={() =>
                      dispatch(removeFromCart({ itemId: item.product._id, size: item.size }))
                    }
                    className="p-3 rounded-full hover:bg-neutral-100/70
                               transition cursor-pointer"
                  >
                    <img
                      src={assets.bin_icon}
                      alt="Remove"
                      className="w-7 h-7 opacity-70"
                    />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ORDER SUMMARY */}
        <Carttotal
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          buttonLabel="Proceed to Checkout"
          onButtonClick={() => navigate("/placeorder")}
        />
        
      </div>
    </div>
  );
};

export default Cart;
