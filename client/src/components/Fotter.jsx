import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 py-14">

        {/* TOP GRID (Amazon-style) */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Column 1 – Brand */}
          <div className="space-y-5 lg:col-span-2">
            <img
              src={assets.logo}
              alt="Logo"
              className="h-12 w-auto object-contain"
            />
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-md">
              Discover curated fashion with quality you can trust and service you
              can rely on. New drops, bestsellers, and timeless essentials — all
              in one place.
            </p>
          </div>

          {/* Column 2 – Shop */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-neutral-500">
              Shop
            </h3>
            <ul className="space-y-3 text-neutral-700">
              <li className="hover:text-neutral-900 cursor-pointer">Men</li>
              <li className="hover:text-neutral-900 cursor-pointer">Women</li>
              <li className="hover:text-neutral-900 cursor-pointer">Kids</li>
              <li className="hover:text-neutral-900 cursor-pointer">
                New Arrivals
              </li>
            </ul>
          </div>

          {/* Column 3 – Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-neutral-500">
              Support
            </h3>
            <ul className="space-y-3 text-neutral-700">
              <li className="hover:text-neutral-900 cursor-pointer">Contact</li>
              <li className="hover:text-neutral-900 cursor-pointer">FAQs</li>
              <li className="hover:text-neutral-900 cursor-pointer">
                Shipping & Returns
              </li>
              <li className="hover:text-neutral-900 cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR (Amazon-like) */}
        <div className="mt-14 border-t border-neutral-200 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-neutral-500">
          <p>© {year} Your Store. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-neutral-900">
              Terms of Use
            </span>
            <span className="cursor-pointer hover:text-neutral-900">
              Privacy Policy
            </span>
            <span className="cursor-pointer hover:text-neutral-900">
              Cookies
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
