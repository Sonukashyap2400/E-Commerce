import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendurl } from '../App'

const Order = ({ token }) => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(backendurl + '/api/order/list', { headers: { token } })
        if (response.data.success) {
          setOrders(response.data.orders)
        }
      } catch (error) {
        toast.error(error.message)
      }
    }
    fetchOrders()
  }, [token])

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await axios.post(backendurl + '/api/order/status', { orderId, status: newStatus }, { headers: { token } })
      if (response.data.success) {
        toast.success('Order status updated')
        setOrders(orders.map(order => order._id === orderId ? { ...order, status: newStatus } : order))
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800'
      case 'Processing': return 'bg-blue-100 text-blue-800'
      case 'Shipped': return 'bg-green-100 text-green-800'
      case 'Delivered': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-6">Orders</h2>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
              
              {/* Order Image */}
              <div className="lg:col-span-1 flex justify-center lg:justify-start">
                {order.items[0]?.image && (
                  <img src={order.items[0].image} alt="Order" className="w-12 h-12 rounded-lg object-cover" />
                )}
              </div>

              {/* Order Details */}
              <div className="lg:col-span-7 space-y-2">
                <div>
                  <p className="font-semibold text-neutral-900 mb-1">
                    {order.items.map(item => item.name).join(', ')}
                  </p>
                  <p className="text-sm text-neutral-600">
                    <span className="font-medium">Address:</span> {order.address.street}, {order.address.city}, {order.address.state} {order.address.zipcode}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="text-neutral-600">Items: <span className="font-medium text-neutral-900">{order.items.length}</span></span>
                  <span className="text-neutral-600">Amount: <span className="font-medium text-neutral-900">RS {order.amount}</span></span>
                  <span className="text-neutral-600">Payment: <span className="font-medium text-neutral-900">{order.paymentMethod}</span></span>
                  <span className="text-neutral-600">Date: <span className="font-medium text-neutral-900">{new Date(order.date).toLocaleDateString()}</span></span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="lg:col-span-2 flex items-center justify-center lg:justify-start">
                <span className={`px-4 py-2 rounded-lg text-sm font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>

              {/* Status Dropdown */}
              <div className="lg:col-span-2 flex items-center justify-center lg:justify-end">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 text-sm font-medium bg-white"
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Order
