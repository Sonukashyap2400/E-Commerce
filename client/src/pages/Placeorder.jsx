import React from "react";
import Title from "../components/Title";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/slices/cartSlice";
import Carttotal from "../components/Carttotal";
import {assets} from "../assets/assets";
import axios from "axios";
import {toast} from "react-toastify";

const Placeorder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartitems = useSelector(state => state.cart.items);
  const products = useSelector(state => state.products.products);
  const token = useSelector(state => state.auth.token);
  const backendurl = import.meta.env.VITE_BACKEND_URL;
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState("cod");
     
  const [formdata, setformdata] = React.useState({
    firstname:"",
    lastname:"",
    email:"",
    phonenumber:"",
    state:"",
    city:"",
    pincode:"",
  });
         
  const onchangehandler = (e) => {
    setformdata({...formdata, [e.target.name]: e.target.value});
  };

  const cartItemsList = React.useMemo(() => {
    const items = [];
    for (const itemId in cartitems) {
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;
      for (const size in cartitems[itemId]) {
        items.push({
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image?.[0],
          size,
          quantity: cartitems[itemId][size],
        });
      }
    }
    return items;
  }, [cartitems, products]);

  const subtotal = cartItemsList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 30;
  const total = subtotal + deliveryFee;



  const handlePlaceOrder = async () => {
    try {
      if (!token) {
        toast.error("Please login to place order");
        return;
      }

      // Validate form
      if (!formdata.firstname || !formdata.lastname || !formdata.email || !formdata.phonenumber || !formdata.state || !formdata.city || !formdata.pincode) {
        toast.error("Please fill all delivery details");
        return;
      }

      const orderData = {
        items: cartItemsList,
        amount: total,
        address: formdata,
      };

      if (selectedPaymentMethod === "cod") {
        const response = await axios.post(backendurl + "/api/order/place", orderData, { headers: { token } });
        if (response.data.success) {
          dispatch(clearCart());
          toast.success("Order placed successfully!");
          navigate("/order");
        } else {
          toast.error(response.data.message);
        }
      } else if (selectedPaymentMethod === "razorpay") {
        const response = await axios.post(backendurl + "/api/order/razorpay", orderData, { headers: { token } });
        
        if (response.data.success) {
          const options = {
            key: response.data.keyId,
            amount: response.data.order.amount,
            currency: response.data.order.currency,
            name: "E-Commerce",
            description: "Order Payment",
            order_id: response.data.order.id,
            handler: async function (razorpayResponse) {
              try {
                const verifyResponse = await axios.post(
                  backendurl + "/api/order/verifyrazorpay",
                  { razorpay_order_id: razorpayResponse.razorpay_order_id },
                  { headers: { token } }
                );
                if (verifyResponse.data.success) {
                  dispatch(clearCart());
                  toast.success("Payment successful!");
                  navigate("/order");
                } else {
                  toast.error("Payment verification failed");
                }
              } catch (error) {
                toast.error(error.message+"Payment verification failed");
              }
            },
          };
          const rzp = new window.Razorpay(options);
          rzp.open();
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="m-10 sm:m-12 lg:m-20">
      <div className="grid gap-6 lg:gap-8 lg:grid-cols-3">
        
        {/* Left: form */}
        <div className="lg:col-span-2 w-full bg-white p-8 sm:p-12
                        rounded-2xl border border-neutral-200/60 shadow-sm">
          <form className="space-y-6">
            <div className="mb-10">
              <Title text1={"Delivery"} text2={"Information"} />
            </div>

            {/* Name */}
            <div className="grid gap-6 sm:grid-cols-2">
              <input
                required
                type="text"
                name="firstname"
                value={formdata.firstname}
                onChange={onchangehandler}
                placeholder="First Name"
                className="w-full rounded-xl border border-neutral-300 px-4 py-3
                           sm:text-3xl outline-none focus:border-neutral-900"
              />
              <input
                required
                type="text"
                name="lastname"
                value={formdata.lastname}
                onChange={onchangehandler}
                placeholder="Last Name"
                className="w-full rounded-xl border border-neutral-300 px-4 py-3
                          sm:text-3xl outline-none focus:border-neutral-900"
              />
            </div>

            {/* Email */}
            <input
              required
              type="email"
              name="email"
              value={formdata.email}
              onChange={onchangehandler}
              placeholder="Email Address"
              className="w-full rounded-xl border border-neutral-300 px-4 py-3
                        sm:text-3xl outline-none focus:border-neutral-900"
            />

            {/* Phone */}
            <input
              required
              type="number"
              name="phonenumber"
              value={formdata.phonenumber}
              onChange={onchangehandler}
              placeholder="Phone Number"
              className="w-full rounded-xl border border-neutral-300 px-4 py-3
                        sm:text-3xl outline-none focus:border-neutral-900"
            />

            {/* Address */}
            <div className="grid gap-6 sm:grid-cols-3">
              <input
                required
                type="text"
                name="state"
                value={formdata.state}
                onChange={onchangehandler}
                placeholder="State"
                className="w-full rounded-xl border border-neutral-300 px-4 py-3
                          sm:text-3xl outline-none focus:border-neutral-900"
              />
              <input
                required
                type="text"
                name="city"
                value={formdata.city}
                onChange={onchangehandler}
                placeholder="City"
                className="w-full rounded-xl border border-neutral-300 px-4 py-3
                          sm:text-3xl outline-none focus:border-neutral-900"
              />
              <input
                required
                type="number"
                name="pincode"
                value={formdata.pincode}
                onChange={onchangehandler}
                placeholder="Pincode"
                className="w-full rounded-xl border border-neutral-300 px-4 py-3
                          sm:text-3xl outline-none focus:border-neutral-900"
              />
            </div>

            {/* Submit */}
            
          </form>
        </div>

        {/* Right: order summary */}
        <div className="space-y-6">
          <Carttotal
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            buttonLabel={"Place Order"}
            onButtonClick={handlePlaceOrder}
          />

          {/* Payment Method */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-neutral-200/60 shadow-sm">
            <Title text1={"PAYMENT"} text2={"METHOD"} />

            <div className="mt-6 space-y-3">
              {/* Cash on Delivery */}
              <button
                type="button"
                onClick={() => setSelectedPaymentMethod("cod")}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition ${
                  selectedPaymentMethod === "cod"
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <div className="shrink-0">
                  <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                    {selectedPaymentMethod === "cod" && (
                      <div className="w-3 h-3 rounded-full bg-neutral-900" />
                    )}
                  </div>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-lg sm:text-xl font-semibold text-neutral-900">
                    Cash On Delivery
                  </p>
                  <p className="text-sm text-neutral-500">Pay when you receive</p>
                </div>
              </button>

              {/* Razorpay */}
              <button
                type="button"
                onClick={() => setSelectedPaymentMethod("razorpay")}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition ${
                  selectedPaymentMethod === "razorpay"
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <div className="shrink-0">
                  <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                    {selectedPaymentMethod === "razorpay" && (
                      <div className="w-3 h-3 rounded-full bg-neutral-900" />
                    )}
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-3">
                  <img
                    src={assets.razorpay_logo}
                    alt="Razorpay"
                    className="h-8 w-auto object-contain"
                  />
                 
                </div>
              </button>


            </div>
          </div>
        </div>

      
       </div>
    </div>
  );
};

export default Placeorder;
