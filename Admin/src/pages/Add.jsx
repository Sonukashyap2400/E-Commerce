import React, { useState, useRef } from "react";
import { assets } from "../assets/assets";
import {backendurl} from "../App";
import axios from "axios";
import {toast} from "react-toastify";


const Add = ({token}) => {
  const fileInputRef = useRef(null);

  const [images, setImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  /* ---------- SIZE TOGGLE ---------- */
  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.filter((s) => s !== size)
        : [...prev, size]
    );
  };

  /* ---------- OPEN FILE PICKER ---------- */
  const openFilePicker = (index) => {
    setActiveIndex(index);
    fileInputRef.current.click();
  };

  /* ---------- IMAGE CHANGE ---------- */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file || activeIndex === null) return;

    setImages((prev) => {
      const updated = [...prev];
      updated[activeIndex] = file;
      return updated;
    });

    e.target.value = ""; // reset input
  };

  /* ---------- SUBMIT ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // Append images with correct field names
      images.forEach((image, index) => {
        formData.append(`image${index + 1}`, image);
      });

      // Append other fields
      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('bestseller', bestseller);
      formData.append('sizes', JSON.stringify(sizes));

      const response = await axios.post(backendurl + "/api/product/add", formData, {
        headers: { token }
      });

      if(response.data.success){
        toast.success(response.data.message);
        console.log("data uploaded succesfully");
        // Reset all fields
        setImages([]);
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubCategory("Topwear");
        setBestseller(false);
        setSizes([]);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="max-w-5xl px-4 sm:px-6 py-4 sm:py-0">
      <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-6 sm:mb-8">
        Add Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-10">

        {/* ================= IMAGE UPLOAD ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold text-neutral-800 mb-3 sm:mb-4">
            Product Images
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                onClick={() => openFilePicker(index)}
                className="w-full aspect-square rounded-xl border-2 border-dashed
                           border-neutral-300 flex items-center justify-center
                           hover:border-neutral-400 transition bg-white
                           cursor-pointer"
              >
                <img
                  src={
                    images[index]
                      ? URL.createObjectURL(images[index])
                      : assets.upload_area
                  }
                  alt="Upload"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            ))}
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={handleImageChange}
          />
        </section>

        {/* ================= PRODUCT DETAILS ================= */}
        <section className="space-y-4 sm:space-y-6">
          <h3 className="text-base sm:text-lg font-semibold text-neutral-800">
            Product Details
          </h3>

          <div>
            <label className="block text-sm font-medium mb-2">
              Product Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-neutral-300
                         focus:ring-2 focus:ring-neutral-900 text-sm sm:text-base"
              placeholder="Enter product name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-neutral-300
                         focus:ring-2 focus:ring-neutral-900 min-h-[100px] sm:min-h-[140px] text-sm sm:text-base"
              placeholder="Enter product description"
              required
            />
          </div>
        </section>

        {/* ================= CATEGORY & PRICE ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold text-neutral-800 mb-3 sm:mb-4">
            Category & Pricing
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-neutral-300 text-sm sm:text-base"
            >
              <option>Men</option>
              <option>Women</option>
              <option>Kids</option>
            </select>

            <select
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-neutral-300 text-sm sm:text-base"
            >
              <option>Topwear</option>
              <option>Bottomwear</option>
              <option>Winterwear</option>
            </select>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-neutral-300 text-sm sm:text-base"
              placeholder="Price"
              required
            />
          </div>
        </section>

        {/* ================= SIZES ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold text-neutral-800 mb-3 sm:mb-4">
            Available Sizes
          </h3>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`px-4 sm:px-6 py-2 rounded-xl border-2 font-medium transition text-sm sm:text-base
                  ${
                    sizes.includes(size)
                      ? "bg-neutral-900 text-white border-neutral-900"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-400"
                  }`}
              >
                {size}
              </button>
            ))}
          </div>
        </section>

        {/* ================= BESTSELLER ================= */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={bestseller}
            onChange={(e) => setBestseller(e.target.checked)}
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
          <span className="text-sm font-medium">
            Mark as Bestseller
          </span>
        </div>

        {/* ================= SUBMIT ================= */}
        <button
          type="submit"
          className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-neutral-900 text-white
                     rounded-xl text-base sm:text-lg font-semibold
                     hover:bg-neutral-800 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default Add;
