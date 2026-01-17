import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  return (
    <aside
      className="
        fixed left-0
        top-28 sm:top-32 lg:top-40
        bottom-0
        w-20 md:w-72 lg:w-80
        bg-neutral-100
        border-r border-neutral-200
        overflow-y-auto
      "
    >
      <div className="p-4 md:p-6 lg:p-8 space-y-4">

        {/* Add Product */}
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `
              flex items-center
              justify-center md:justify-start
              gap-0 md:gap-5 lg:gap-6
              px-3 md:px-5 lg:px-6
              py-4 lg:py-5
              rounded-2xl
              transition
              ${
                isActive
                  ? "bg-neutral-300 text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-200"
              }
            `
          }
        >
          <img
            src={assets.add_icon}
            alt="Add Product"
            className="w-7 h-7 lg:w-10 lg:h-10 object-contain"
          />

          <span className="hidden md:inline text-lg lg:text-xl font-semibold">
            Add Product
          </span>
        </NavLink>

        {/* Product List */}
        <NavLink
          to="/list"
          className={({ isActive }) =>
            `
              flex items-center
              justify-center md:justify-start
              gap-0 md:gap-5 lg:gap-6
              px-3 md:px-5 lg:px-6
              py-4 lg:py-5
              rounded-2xl
              transition
              ${
                isActive
                  ? "bg-neutral-300 text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-200"
              }
            `
          }
        >
          <img
            src={assets.parcel_icon}
            alt="Product List"
            className="w-7 h-7 lg:w-10 lg:h-10 object-contain"
          />

          <span className="hidden md:inline text-lg lg:text-xl font-semibold">
            Product List
          </span>
        </NavLink>

        {/* Orders */}
        <NavLink
          to="/order"
          className={({ isActive }) =>
            `
              flex items-center
              justify-center md:justify-start
              gap-0 md:gap-5 lg:gap-6
              px-3 md:px-5 lg:px-6
              py-4 lg:py-5
              rounded-2xl
              transition
              ${
                isActive
                  ? "bg-neutral-300 text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-200"
              }
            `
          }
        >
          <img
            src={assets.order_icon}
            alt="Orders"
            className="w-7 h-7 lg:w-10 lg:h-10 object-contain"
          />

          <span className="hidden md:inline text-lg lg:text-xl font-semibold">
            Orders
          </span>
        </NavLink>

      </div>
    </aside>
  );
};

export default Sidebar;
