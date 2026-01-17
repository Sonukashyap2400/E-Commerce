import React from 'react'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import Title from './Title'
import Productitem from './Productitem'

const Latest = () => {

    const dispatch = useDispatch();
    const products = useSelector(state => state.products.products);
    const [latestproducts, setlatestproducts] = React.useState([]);

    useEffect(() => {
      if (products.length === 0) {
        dispatch(fetchProducts());
      }
    }, [dispatch, products.length]);

    useEffect(() => {
      setlatestproducts(products.slice(0,8))
    }, [products]);

  return (
    <section className="m-5 sm:m-10 lg:m-20">
      {/* Title */}
      <Title text1={"LATEST"} text2={"COLLECTION"} />

      {/* Products grid */}
      <div className="mt-8 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {latestproducts.map((item, index) => (
          <Productitem
            key={index}
            id={item._id}
            image={item.image}
            price={item.price}
            name={item.name}
          />
        ))}
      </div>
    </section>
  )
}

export default Latest
