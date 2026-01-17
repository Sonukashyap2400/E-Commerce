import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import Title from "./Title";
import Productitem from "./Productitem";

const Bestseller = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.products);
  const [bestSeller, setbestSeller] = React.useState([]);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  useEffect(() => {
    const bestproducts = products.filter((item) => item.bestseller === true);
    setbestSeller(bestproducts.slice(0, 5));
  }, [products]);

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      {/* Title */}
      <Title text1={"BEST"} text2={"SELLERS"} />

      {/* Products grid */}
      <div className="mt-8 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {bestSeller.map((item, index) => (
          <Productitem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default Bestseller;
