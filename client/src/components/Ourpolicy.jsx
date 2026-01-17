import React from "react";
import { assets } from "../assets/assets";

const Ourpolicy = () => {
  const items = [
    {
      icon: assets.exchange_icon,
      title: "Easy Exchange",
      desc: "Hassle‑free returns and exchanges within 7 days on eligible items.",
    },
    {
      icon: assets.quality_icon,
      title: "Best Quality",
      desc: "Curated products with strict quality checks on every order.",
    },
    {
      icon: assets.support_img,
      title: "24/7 Support",
      desc: "Dedicated support team to help you with orders and queries.",
    },
  ];

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      <div className="grid gap-6 sm:gap-8 sm:grid-cols-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center rounded-3xl border border-neutral-200 bg-white px-6 py-8 sm:px-8 sm:py-10 shadow-sm hover:shadow-md transition"
          >
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-50">
              <img
                src={item.icon}
                alt={item.title}
                className="max-h-12 max-w-12 object-contain"
              />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
              {item.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 max-w-xs">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ourpolicy;
