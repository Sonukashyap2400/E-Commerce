import React from "react";
import { useSelector } from "react-redux";

const Carttotal = ({
  subtotal,
  deliveryFee,
  total,
  buttonLabel,
  onButtonClick,
}) => {
  const currency = useSelector(state => state.ui.currency);

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-32 rounded-2xl bg-white p-8 border border-neutral-200/60 shadow-sm">
        <h2 className="text-3xl font-semibold mb-6">Order Summary</h2>

        <div className="space-y-4 text-lg">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold">
              {currency}
              {subtotal}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Delivery</span>
            <span className="font-semibold">
              {currency}
              {deliveryFee}
            </span>
          </div>

          <div className="border-t pt-4 flex justify-between text-xl font-semibold">
            <span>Total</span>
            <span>
              {currency}
              {total}
            </span>
          </div>
        </div>

        {buttonLabel && (
          <button
            onClick={onButtonClick}
            className="mt-8 w-full rounded-full bg-neutral-900 py-4 text-xl text-white hover:bg-neutral-800 transition cursor-pointer"
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </div>
  );
};

export default Carttotal;
