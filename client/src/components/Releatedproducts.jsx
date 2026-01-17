import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Title from "./Title";
import Productitem from "./Productitem";

const Releatedproducts = ({ selectedcategory, selectedtype, currentId }) => {
  const products = useSelector(state => state.products.products);
  const [related, setRelated] = React.useState([]);

  useEffect(() => {
    if (!products?.length) return;

    const list = products
      .filter((p) => (currentId ? p._id !== currentId : true))
      .filter((p) =>
        selectedcategory ? p.category === selectedcategory : true
      )
      .filter((p) => (selectedtype ? p.subCategory === selectedtype : true))
      .slice(0, 4);

    setRelated(list);
  }, [products, selectedcategory, selectedtype, currentId]);

  if (!related.length) return null;

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      <Title text1={"RELATED"} text2={"PRODUCTS"} />

      <div className="mt-8 grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {related.map((item) => (
          <Productitem
            key={item._id}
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

export default Releatedproducts;
