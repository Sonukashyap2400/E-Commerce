import React, { useEffect, useState } from 'react'
import {backendurl} from '../App';
import {toast} from 'react-toastify';
import axios from 'axios';

const List = ({token}) => {
  
  const [list, setlist] = useState([]);

  const fetchlist = async () => {
      
    try {
      const response = await axios.get(backendurl+"/api/product/list" ,{headers:{token}})
      console.log('API Response:', response.data)
      if(response.data.success){
        setlist(response.data.products)
      }

    } catch (error) {
      console.log('Error:', error)
      toast.error(error.message)
    }
     
  }

  const handleDelete = async (id) => {
    try {
      const response = await axios.post(backendurl + "/api/product/remove", {id}, {headers: {token}})
      console.log("button clicked")
      if(response.data.success){
        toast.success(response.data.message)
        console.log('Delete product with :', id)
        await fetchlist() // Refresh the list after deletion
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
     
  useEffect(() => {
    fetchlist()

  }, []);


  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl sm:text-4xl font-bold text-neutral-900 mb-6 sm:mb-8">Product List</h2>
      
      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-100 border-b border-neutral-200">
            <tr>
              <th className="text-left px-8 py-6 text-base font-semibold text-neutral-700">Image</th>
              <th className="text-left px-8 py-6 text-base font-semibold text-neutral-700">Name</th>
              <th className="text-left px-8 py-6 text-base font-semibold text-neutral-700">Category</th>
              <th className="text-left px-8 py-6 text-base font-semibold text-neutral-700">Price</th>
              <th className="text-center px-8 py-6 text-base font-semibold text-neutral-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {list.length > 0 ? list.map((products) => (
              <tr key={products._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition">
                <td className="px-8 py-6">
                  <img src={products.image?.[0]} alt={products.name} className="w-24 h-24 object-cover rounded-xl shadow-md" />
                </td>
                <td className="px-8 py-6 text-lg text-neutral-900 font-medium">{products.name}</td>
                <td className="px-8 py-6 text-base text-neutral-600">{products.category}</td>
                <td className="px-8 py-6 text-lg text-neutral-900 font-semibold">${products.price}</td>
                <td className="px-8 py-6 text-center">
                  <button
                    onClick={() => handleDelete(products._id)}
                    className="px-6 cursor-pointer py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-base font-medium shadow-md hover:shadow-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="text-center py-12 text-neutral-500 text-lg">No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {list.length > 0 ? list.map((product) => (
          <div key={product._id} className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex gap-4 mb-3">
              <img src={product.image?.[0]} alt={product.name} className="w-20 h-20 object-cover rounded-lg shadow-md flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-neutral-900 mb-1 truncate">{product.name}</h3>
                <p className="text-sm text-neutral-600 mb-1">{product.category}</p>
                <p className="text-lg font-bold text-neutral-900">${product.price}</p>
              </div>
            </div>
            <button
              onClick={() => handleDelete(product._id)}
              className="w-full cursor-pointer px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-medium shadow-md hover:shadow-lg"
            >
              Delete
            </button>
          </div>
        )) : (
          <p className="text-center text-neutral-500 text-base">No products found</p>
        )}
      </div>
    </div>
  )
}

export default List
