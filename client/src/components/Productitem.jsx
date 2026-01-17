import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from "react-router-dom";

const Productitem = ({id,image,name,price}) => {

  const currency = useSelector(state => state.ui.currency);

  return (
    <Link
      to={`/product/${id}`}
      className="group block rounded-2xl border border-neutral-200 bg-white p-3 sm:p-4 transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl bg-neutral-50 aspect-/[4/5] flex items-center justify-center">
        <img
          src={image[0]}
          alt={name}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Info */}
      <div className="mt-3 space-y-1.5">
        <p className="text-sm md:text-base lg:text-lg font-medium text-neutral-900 line-clamp-2">
          {name}
        </p>
        <p className="text-lg md:text-xl lg:text-2xl font-semibold text-neutral-900">
          {currency}
          {price}
        </p>
      </div>
    </Link>
  )
}

export default Productitem
