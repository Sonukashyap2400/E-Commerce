import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Title from "../components/Title";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Order = () => {
  const currency = useSelector(state => state.ui.currency);
  const token = useSelector(state => state.auth.token);
  const backendurl = import.meta.env.VITE_BACKEND_URL;
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!token) return;
        const response = await axios.get(backendurl + "/api/order/user", { headers: { token } });
        if (response.data.success) {
          setOrders(response.data.orders);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchOrders();
  }, [token, backendurl]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-neutral-100 text-neutral-800";
    }
  };

  if (orders.length === 0) {
    return (
      <section className="m-10 sm:m-12 lg:m-20">
        <Title text1={"My"} text2={"Orders"} />
        <div className="mt-12 text-center">
          <p className="text-xl sm:text-2xl text-neutral-600 mb-6">
            You haven't placed any orders yet
          </p>
          <Link
            to="/collection"
            className="inline-block rounded-full bg-neutral-900 px-10 py-4 text-xl text-white hover:bg-neutral-800 transition cursor-pointer"
          >
            Browse Collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="m-10 sm:m-12 lg:m-20">
      <Title text1={"My"} text2={"Orders"} />

      <div className="mt-10 space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="rounded-2xl border border-neutral-200/60 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition"
          >
            {/* Order Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-neutral-200">
              <div>
                <p className="text-sm sm:text-base text-neutral-500 mb-1">
                  Date
                </p>
                <p className="text-base sm:text-lg font-medium text-neutral-900">
                  {new Date(order.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 sm:gap-6 items-center"
                >
                  {/* Product Image */}
                  {item.image && (
                    <div className="flex-shrink-0">
                      <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-xl border border-neutral-200 bg-neutral-50 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Size: {item.size} • Qty: {item.quantity}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-neutral-900 mt-2">
                      {currency}{item.price} x {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-neutral-200">
              <div>
                <p className="text-sm sm:text-base text-neutral-500 mb-1">
                  Total Amount
                </p>
                <p className="text-2xl sm:text-3xl font-semibold text-neutral-900">
                  {currency}{order.amount}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Order;
